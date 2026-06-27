import { startTransition, useEffect, useMemo, useState } from 'react';
import { BookMarked, Compass, Route, Sparkles } from 'lucide-react';
import { categories, learningTracks, resources } from './constants';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { PlaybookPage } from './pages/PlaybookPage';
import { TracksPage } from './pages/TracksPage';

const BOOKMARKS_KEY = 'commons-portal-bookmarks-v1';
const routes = ['/', '/library', '/tracks', '/playbook'] as const;

type AppRoute = (typeof routes)[number];

const navigation = [
  { path: '/', label: 'Home' },
  { path: '/library', label: 'Library' },
  { path: '/tracks', label: 'Tracks' },
  { path: '/playbook', label: 'Execution' },
] as const satisfies ReadonlyArray<{ path: AppRoute; label: string }>;

function normalizePath(pathname: string): AppRoute {
  if (pathname !== '/' && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  return routes.includes(pathname as AppRoute) ? (pathname as AppRoute) : '/';
}

function navigateTo(path: AppRoute) {
  const nextPath = normalizePath(path);
  if (window.location.pathname === nextPath) return;
  window.history.pushState({}, '', nextPath);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname),
  );
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    const saved = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved) as string[];
      if (Array.isArray(parsed)) {
        setBookmarks(parsed);
      }
    } catch {
      window.localStorage.removeItem(BOOKMARKS_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    const syncRoute = () => setCurrentRoute(normalizePath(window.location.pathname));
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const featuredResources = useMemo(
    () => resources.filter((resource) => resource.featured),
    [],
  );

  const bookmarkedResources = useMemo(
    () => resources.filter((resource) => bookmarks.includes(resource.id)),
    [bookmarks],
  );

  const resourceCounts = useMemo(() => {
    return categories.map((category) => ({
      category,
      count: resources.filter((resource) => resource.category === category).length,
    }));
  }, []);

  const toggleBookmark = (id: string) => {
    startTransition(() => {
      setBookmarks((current) =>
        current.includes(id)
          ? current.filter((bookmarkId) => bookmarkId !== id)
          : [...current, id],
      );
    });
  };

  const sharedProps = {
    bookmarks,
    bookmarkedResources,
    featuredResources,
    onNavigate: navigateTo,
    onToggleBookmark: toggleBookmark,
    resourceCounts,
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="page-shell">
        <header className="topbar">
          <button type="button" onClick={() => navigateTo('/')} className="brand-block">
            <div className="brand-mark">
              <Sparkles size={18} />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted-strong)]">
                Commons OS
              </div>
              <div className="text-base font-semibold text-[var(--ink)]">
                Engineering learning portal
              </div>
            </div>
          </button>

          <nav className="nav-pills" aria-label="Primary">
            {navigation.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigateTo(item.path)}
                className={currentRoute === item.path ? 'nav-pill nav-pill-active' : 'nav-pill'}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="topbar-metrics">
            <div className="topbar-metric">
              <BookMarked size={15} />
              {bookmarks.length} saved
            </div>
            <div className="topbar-metric">
              <Route size={15} />
              {learningTracks.length} tracks
            </div>
            <div className="topbar-metric">
              <Compass size={15} />
              {resources.length} links
            </div>
          </div>
        </header>

        <main className="page-main">
          {currentRoute === '/' && <HomePage {...sharedProps} />}
          {currentRoute === '/library' && (
            <LibraryPage
              bookmarks={bookmarks}
              bookmarkedResources={bookmarkedResources}
              onToggleBookmark={toggleBookmark}
            />
          )}
          {currentRoute === '/tracks' && <TracksPage />}
          {currentRoute === '/playbook' && <PlaybookPage />}
        </main>
      </div>
    </div>
  );
}
