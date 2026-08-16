import { useEffect, useMemo, useState } from 'react';
import { roadmaps, type Roadmap, type SkillNode } from './data/roadmaps';

type ProgressMap = Record<string, boolean>;

function loadProgress(roadmapId: string): ProgressMap {
  try {
    const raw = localStorage.getItem(`roadmap-progress:${roadmapId}`);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

function saveProgress(roadmapId: string, p: ProgressMap) {
  try {
    localStorage.setItem(`roadmap-progress:${roadmapId}`, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

function nodeKey(path: string): string {
  return path;
}

function countNodes(node: SkillNode): number {
  let n = 1;
  if (node.children) for (const c of node.children) n += countNodes(c);
  return n;
}

function flattenKeys(node: SkillNode, prefix: string): string[] {
  const key = prefix;
  const keys = [key];
  if (node.children) {
    node.children.forEach((c, i) => {
      keys.push(...flattenKeys(c, `${key}/${i}`));
    });
  }
  return keys;
}

function Home({
  onOpen,
}: {
  onOpen: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('All');

  const categories = useMemo(() => {
    const set = new Set(roadmaps.map((r) => r.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return roadmaps.filter((r) => {
      const matchesCat = cat === 'All' || r.category === cat;
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, cat]);

  return (
    <>
      <section className="hero fade">
        <h1>
          Your path to <span className="grad">tech mastery</span>, mapped out.
        </h1>
        <p>
          Interactive, structured roadmaps for developers and IT professionals. Track your progress,
          explore curated resources, and follow a clear path from beginner to expert.
        </p>
        <div className="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search roadmaps — frontend, devops, data..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search roadmaps"
          />
        </div>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`chip ${cat === c ? 'chip--active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <div className="container">
        <h2 className="section-title">
          {filtered.length} roadmap{filtered.length === 1 ? '' : 's'}
        </h2>
        {filtered.length === 0 ? (
          <div className="empty">No roadmaps match your search.</div>
        ) : (
          <div className="grid">
            {filtered.map((r) => (
              <div
                key={r.id}
                className="card fade"
                style={{ ['--card-color' as string]: r.color }}
                onClick={() => onOpen(r.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onOpen(r.id);
                }}
              >
                <span className="card__icon">{r.icon}</span>
                <h3 className="card__title">{r.title}</h3>
                <p className="card__tagline">{r.tagline}</p>
                <div className="card__meta">
                  <span className="tag">{r.category}</span>
                  <span className={`tag tag--diff-${r.difficulty}`}>{r.difficulty}</span>
                  <span className="tag">{r.estWeeks} wks</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function TreeNode({
  node,
  prefix,
  progress,
  onToggle,
  isRoot,
}: {
  node: SkillNode;
  prefix: string;
  progress: ProgressMap;
  onToggle: (key: string) => void;
  isRoot?: boolean;
}) {
  const key = nodeKey(prefix);
  const done = !!progress[key];

  return (
    <div className={`node ${isRoot ? 'node--root' : ''}`}>
      <div className={`node__box ${done ? 'node__box--done' : ''}`}>
        <button
          className={`node__check ${done ? 'node__check--done' : ''}`}
          onClick={() => onToggle(key)}
          aria-pressed={done}
          aria-label={done ? `Mark ${node.name} incomplete` : `Mark ${node.name} complete`}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </button>
        <div className="node__body">
          <h4 className={`node__name ${done ? 'node__name--done' : ''}`}>{node.name}</h4>
          <p className="node__desc">{node.description}</p>
          {node.resources && node.resources.length > 0 && (
            <div className="node__resources">
              {node.resources.map((res) => (
                <a
                  key={res.url}
                  className="node__res"
                  href={res.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                  {res.title}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      {node.children && node.children.length > 0 && (
        <div className="node__children">
          {node.children.map((child, i) => (
            <TreeNode
              key={i}
              node={child}
              prefix={`${prefix}/${i}`}
              progress={progress}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Detail({
  roadmap,
  onBack,
}: {
  roadmap: Roadmap;
  onBack: () => void;
}) {
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress(roadmap.id));

  useEffect(() => {
    setProgress(loadProgress(roadmap.id));
  }, [roadmap.id]);

  const total = useMemo(() => countNodes(roadmap.tree), [roadmap.tree]);
  const allKeys = useMemo(() => flattenKeys(roadmap.tree, 'root'), [roadmap.tree]);
  const doneCount = allKeys.filter((k) => progress[k]).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  const toggle = (key: string) => {
    setProgress((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!next[key]) delete next[key];
      saveProgress(roadmap.id, next);
      return next;
    });
  };

  const reset = () => {
    setProgress({});
    saveProgress(roadmap.id, {});
  };

  return (
    <div className="container detail fade">
      <button className="back" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="m15 18-6-6 6-6" />
        </svg>
        All roadmaps
      </button>

      <div className="detail__head">
        <div className="detail__icon">{roadmap.icon}</div>
        <div>
          <h1 className="detail__title">{roadmap.title}</h1>
          <p className="detail__tagline">{roadmap.tagline}</p>
        </div>
      </div>

      <div className="detail__meta">
        <span className="tag">{roadmap.category}</span>
        <span className={`tag tag--diff-${roadmap.difficulty}`}>{roadmap.difficulty}</span>
        <span className="tag">~{roadmap.estWeeks} weeks</span>
      </div>

      <p className="detail__desc">{roadmap.description}</p>

      <div className="progress-bar">
        <div className="progress-bar__track">
          <div className="progress-bar__fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="progress-bar__label">
          {doneCount}/{total} skills · {pct}%
        </span>
        <button className="progress-bar__reset" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="tree">
        <TreeNode
          node={roadmap.tree}
          prefix="root"
          progress={progress}
          onToggle={toggle}
          isRoot
        />
      </div>
    </div>
  );
}

export default function App() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = activeId ? roadmaps.find((r) => r.id === activeId) ?? null : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeId]);

  return (
    <div>
      <header className="site-header">
        <div className="site-header__inner">
          <div className="brand" onClick={() => setActiveId(null)} role="button" tabIndex={0}>
            <span className="brand__logo">D</span>
            <span>Dev Roadmaps</span>
          </div>
          <nav className="nav">
            <a href="#roadmaps" onClick={() => setActiveId(null)}>
              Roadmaps
            </a>
            <a
              href="https://github.com/kamranahmedse/developer-roadmap"
              target="_blank"
              rel="noreferrer noopener"
            >
              Community
            </a>
          </nav>
        </div>
      </header>

      <main id="roadmaps">
        {active ? (
          <Detail roadmap={active} onBack={() => setActiveId(null)} />
        ) : (
          <Home onOpen={setActiveId} />
        )}
      </main>

      <footer className="site-footer">
        Built as an interactive learning hub · Progress saved locally in your browser
      </footer>
    </div>
  );
}
