import { startTransition, useDeferredValue, useMemo, useState } from 'react';
import { Bookmark, Clock3, Filter, Search } from 'lucide-react';
import { categories, levels, resources, type Resource } from '../constants';
import { ResourceCard } from '../components/ResourceCard';

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function LibraryPage({
  bookmarks,
  bookmarkedResources,
  onToggleBookmark,
}: {
  bookmarks: string[];
  bookmarkedResources: Resource[];
  onToggleBookmark: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number] | 'All'>('All');
  const [activeLevel, setActiveLevel] = useState<(typeof levels)[number] | 'All'>('All');
  const deferredQuery = useDeferredValue(query);

  const filteredResources = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    return resources.filter((resource) => {
      const categoryMatch =
        activeCategory === 'All' || resource.category === activeCategory;
      const levelMatch = activeLevel === 'All' || resource.level === activeLevel;
      const queryMatch =
        normalizedQuery.length === 0 ||
        [
          resource.title,
          resource.provider,
          resource.summary,
          resource.category,
          resource.level,
          resource.tags.join(' '),
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery);

      return categoryMatch && levelMatch && queryMatch;
    });
  }, [activeCategory, activeLevel, deferredQuery]);

  return (
    <>
      <section className="page-header">
        <div>
          <p className="section-kicker">Library</p>
          <h1 className="section-title">Filterable resource explorer</h1>
        </div>
        <p className="section-note">
          Search by topic, stack, level, or tag. This page owns discovery and
          bookmarking so the other pages can stay focused.
        </p>
      </section>

      <section className="content-panel" aria-labelledby="library-heading">
        <div className="toolbar">
          <label className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => {
                const nextValue = event.target.value;
                startTransition(() => setQuery(nextValue));
              }}
              placeholder="Search React, Docker, distributed systems, LLMs..."
              aria-label="Search resources"
            />
          </label>

          <div className="filter-group">
            <div className="filter-label">
              <Filter size={15} />
              Filters
            </div>
            <div className="chip-row">
              {['All', ...categories].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    startTransition(() =>
                      setActiveCategory(category as (typeof categories)[number] | 'All'),
                    )
                  }
                  className={cn('filter-chip', activeCategory === category && 'filter-chip-active')}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="chip-row">
              {['All', ...levels].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() =>
                    startTransition(() =>
                      setActiveLevel(level as (typeof levels)[number] | 'All'),
                    )
                  }
                  className={cn('filter-chip', activeLevel === level && 'filter-chip-active')}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="library-grid">
          <div className="space-y-5">
            <div className="panel-caption">
              <span>{filteredResources.length} matching resources</span>
              <span>Links verified May 1, 2026</span>
            </div>

            <div className="space-y-4">
              {filteredResources.map((resource) => (
                <div key={resource.id}>
                  <ResourceCard
                    resource={resource}
                    bookmarked={bookmarks.includes(resource.id)}
                    onToggleBookmark={onToggleBookmark}
                  />
                </div>
              ))}
            </div>
          </div>

          <aside className="sidebar-stack">
            <div className="mini-panel">
              <div className="mini-panel-title">
                <Bookmark size={16} />
                Saved stack
              </div>
              <div className="mini-panel-body">
                {bookmarkedResources.length === 0 ? (
                  <p className="text-sm leading-7 text-[var(--muted)]">
                    Save a few resources to turn this portal into your working
                    study desk, not just a browsing page.
                  </p>
                ) : (
                  bookmarkedResources.map((resource) => (
                    <a
                      key={resource.id}
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="sidebar-link"
                    >
                      <span>{resource.title}</span>
                    </a>
                  ))
                )}
              </div>
            </div>

            <div className="mini-panel">
              <div className="mini-panel-title">
                <Clock3 size={16} />
                Use this page well
              </div>
              <div className="mini-panel-body space-y-3 text-sm leading-7 text-[var(--muted)]">
                <p>Search for a need, not for everything you might learn one day.</p>
                <p>Favor official docs first, then use community references for acceleration.</p>
                <p>Keep your saved list short enough to review weekly.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
