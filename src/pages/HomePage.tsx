import { ArrowUpRight, Sparkles } from 'lucide-react';
import { categoryMeta, type Resource } from '../constants';

type AppRoute = '/' | '/library' | '/tracks' | '/playbook';

export function HomePage({
  bookmarks,
  bookmarkedResources,
  featuredResources,
  onNavigate,
  resourceCounts,
}: {
  bookmarks: string[];
  bookmarkedResources: Resource[];
  featuredResources: Resource[];
  onNavigate: (path: AppRoute) => void;
  resourceCounts: Array<{ category: keyof typeof categoryMeta; count: number }>;
}) {
  return (
    <>
      <header className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Engineer&apos;s resource operating system</p>
          <h1 className="hero-title">
            Move through a real set of pages instead of one long scrolling surface.
          </h1>
          <p className="hero-description">
            The portal is now separated into a homepage, resource library, learning
            tracks, and execution playbook. It behaves more like a product and less
            like a stitched landing page.
          </p>

          <div className="hero-actions">
            <button type="button" onClick={() => onNavigate('/library')} className="primary-button">
              Open resource library
            </button>
            <button type="button" onClick={() => onNavigate('/tracks')} className="secondary-button">
              Browse learning tracks
            </button>
          </div>

          <div className="hero-metrics">
            <div className="metric-card">
              <span className="metric-value">{featuredResources.length}</span>
              <span className="metric-label">featured references</span>
            </div>
            <div className="metric-card">
              <span className="metric-value">{bookmarks.length}</span>
              <span className="metric-label">resources saved</span>
            </div>
            <div className="metric-card">
              <span className="metric-value">{resourceCounts.length}</span>
              <span className="metric-label">knowledge domains</span>
            </div>
          </div>
        </div>

        <div className="hero-aside">
          <div className="signal-card">
            <div className="signal-card-header">
              <Sparkles size={18} />
              <span>What changed</span>
            </div>
            <ul className="space-y-3 text-sm leading-7 text-[var(--muted)]">
              <li>Each major workflow now has its own page and entry point.</li>
              <li>Navigation supports direct page switching and browser history.</li>
              <li>The home page stays focused on orientation instead of carrying every feature.</li>
            </ul>
          </div>

          <div className="signal-grid">
            {resourceCounts.map(({ category, count }) => {
              const meta = categoryMeta[category];
              const Icon = meta.icon;

              return (
                <div key={category} className="signal-tile">
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ background: meta.tone }}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-lg font-semibold">{count}</div>
                    <div className="text-sm text-[var(--muted)]">{category}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      <section className="featured-strip" aria-labelledby="featured-heading">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Overview</p>
            <h2 id="featured-heading" className="section-title">
              The best first-stop resources
            </h2>
          </div>
          <div className="section-note">
            These are the highest-signal starting points across frontend, backend,
            systems, infrastructure, and applied AI.
          </div>
        </div>

        <div className="featured-grid">
          {featuredResources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              className="featured-card"
            >
              <span className="featured-provider">{resource.provider}</span>
              <h3>{resource.title}</h3>
              <p>{resource.summary}</p>
              <span className="featured-open">
                Open
                <ArrowUpRight size={15} />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="content-panel">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Saved</p>
            <h2 className="section-title">Your quick-return stack</h2>
          </div>
          <div className="section-note">
            Bookmarks now live as a lightweight working queue. The full saved list
            is still available in the library page.
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {bookmarkedResources.slice(0, 3).map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              className="featured-card min-h-[190px]"
            >
              <span className="featured-provider">{resource.category}</span>
              <h3>{resource.title}</h3>
              <p>{resource.whyItMatters}</p>
              <span className="featured-open">
                Reopen
                <ArrowUpRight size={15} />
              </span>
            </a>
          ))}

          {bookmarkedResources.length === 0 && (
            <div className="mini-panel lg:col-span-3">
              <div className="mini-panel-title">No saved resources yet</div>
              <div className="mini-panel-body text-sm leading-7 text-[var(--muted)]">
                Save resources from the library page to create a personal working
                set for the week.
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
