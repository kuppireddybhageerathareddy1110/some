import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { learningTracks, resources } from '../constants';

export function TracksPage() {
  const [activeTrackId, setActiveTrackId] = useState(learningTracks[0]?.id ?? '');
  const activeTrack =
    learningTracks.find((track) => track.id === activeTrackId) ?? learningTracks[0];

  return (
    <>
      <section className="page-header">
        <div>
          <p className="section-kicker">Tracks</p>
          <h1 className="section-title">Structured learning paths</h1>
        </div>
        <p className="section-note">
          This page is for sequencing. Use it when you need a plan, not just a
          list of resources.
        </p>
      </section>

      <section className="content-panel" aria-labelledby="tracks-heading">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Roadmaps</p>
            <h2 id="tracks-heading" className="section-title">
              Choose a track and follow the steps
            </h2>
          </div>
          <div className="section-note">
            Each track sequences the catalog into a system instead of leaving you
            with disconnected reading.
          </div>
        </div>

        <div className="tracks-layout">
          <div className="track-list">
            {learningTracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrackId(track.id)}
                className={activeTrack.id === track.id ? 'track-button track-button-active' : 'track-button'}
              >
                <div className="track-button-top">
                  <span>{track.name}</span>
                  <span>{track.duration}</span>
                </div>
                <p>{track.summary}</p>
              </button>
            ))}
          </div>

          <div className="track-detail">
            <div className="track-header">
              <div>
                <p className="section-kicker">{activeTrack.audience}</p>
                <h3 className="text-2xl font-semibold">{activeTrack.name}</h3>
              </div>
              <div className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted)]">
                {activeTrack.duration}
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)]">
              {activeTrack.summary}
            </p>

            <div className="mt-8 space-y-4">
              {activeTrack.steps.map((step, index) => {
                const resource = resources.find((entry) => entry.id === step.resourceId);
                if (!resource) return null;

                return (
                  <div key={step.title} className="step-card">
                    <div className="step-index">{index + 1}</div>
                    <div className="step-content">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-lg font-semibold">{step.title}</h4>
                        <span className="rounded-full bg-[var(--panel-alt)] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--muted-strong)]">
                          {step.outcome}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                        {step.description}
                      </p>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]"
                      >
                        {resource.title}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
