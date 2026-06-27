import { weeklyPlaybook } from '../constants';

export function PlaybookPage() {
  return (
    <>
      <section className="page-header">
        <div>
          <p className="section-kicker">Execution</p>
          <h1 className="section-title">Weekly operating system</h1>
        </div>
        <p className="section-note">
          This page turns the resource portal into a cadence you can actually run
          every week.
        </p>
      </section>

      <section className="content-panel" aria-labelledby="operating-heading">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Playbook</p>
            <h2 id="operating-heading" className="section-title">
              A lighter but more actionable workflow
            </h2>
          </div>
          <div className="section-note">
            Resource sites become useful when they shape action. This page exists
            so the execution layer is not buried below discovery content.
          </div>
        </div>

        <div className="playbook-grid">
          {weeklyPlaybook.map((item) => (
            <div key={item.title} className="playbook-card">
              <div className="playbook-icon">
                <item.icon size={18} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer-panel">
        <div>
          <p className="section-kicker">Source policy</p>
          <h2 className="text-2xl font-semibold">Built for usefulness, not decoration.</h2>
        </div>
        <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">
          Official documentation and reputable public references are prioritized.
          Community material is still included, but labeled clearly so you can
          choose when you want canonical guidance versus practical field notes.
        </p>
      </footer>
    </>
  );
}
