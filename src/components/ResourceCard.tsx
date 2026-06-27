import { ArrowUpRight, Bookmark, CheckCircle2, Layers3, Star } from 'lucide-react';
import type { Resource } from '../constants';

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function ResourceCard({
  resource,
  bookmarked,
  onToggleBookmark,
}: {
  resource: Resource;
  bookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}) {
  return (
    <article className="resource-card">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--muted-strong)]">
            <span className="rounded-full border border-[var(--border-strong)] bg-white/70 px-3 py-1">
              {resource.provider}
            </span>
            <span>{resource.format}</span>
            <span>{resource.duration}</span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[var(--ink)]">{resource.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">
              {resource.summary}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleBookmark(resource.id)}
          className={cn('icon-button shrink-0', bookmarked && 'icon-button-active')}
          aria-label={bookmarked ? 'Remove bookmark' : 'Save bookmark'}
        >
          <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--panel-alt)] px-3 py-1.5">
          <Layers3 size={14} />
          {resource.category}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--panel-alt)] px-3 py-1.5">
          <Star size={14} />
          {resource.level}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--panel-alt)] px-3 py-1.5">
          <CheckCircle2 size={14} />
          {resource.source}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {resource.tags.map((tag) => (
          <span key={tag} className="tag-chip">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <div className="text-sm text-[var(--muted)]">{resource.whyItMatters}</div>
        <a
          href={resource.url}
          target="_blank"
          rel="noreferrer"
          className="action-link"
        >
          Open resource
          <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}
