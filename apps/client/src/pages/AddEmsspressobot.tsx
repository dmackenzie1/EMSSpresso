const scriptTagSnippet = `<script
  src="https://raw.githubusercontent.com/<owner>/<repo>/<branch>/utils/emsspressobot.js"
></script>`;

const consoleSnippet = `(() => {
  const url = 'https://raw.githubusercontent.com/<owner>/<repo>/<branch>/utils/emsspressobot.js';
  fetch(url)
    .then((response) => response.text())
    .then((code) => (0, eval)(code));
})();`;

export function AddEmsspressobot() {
  return (
    <section className="space-y-5">
      <article className="panel-card p-5 md:p-6 space-y-4">
        <p className="panel-eyebrow">Integration</p>
        <h2 className="text-2xl md:text-3xl font-semibold text-cyan-100">Add EMSSpressoBot to your own page</h2>
        <p className="text-slate-200/90 leading-relaxed">
          Use either option below to launch the same portable EMSSpressoBot overlay on another site. Replace
          <code className="mx-1 rounded bg-slate-900/70 px-1.5 py-0.5 text-cyan-100">&lt;owner&gt;</code>,
          <code className="mx-1 rounded bg-slate-900/70 px-1.5 py-0.5 text-cyan-100">&lt;repo&gt;</code>, and
          <code className="mx-1 rounded bg-slate-900/70 px-1.5 py-0.5 text-cyan-100">&lt;branch&gt;</code> with your GitHub path.
        </p>
      </article>

      <article className="panel-card p-5 md:p-6 space-y-3">
        <h3 className="text-xl font-semibold text-cyan-100">Option 1: include a JavaScript file</h3>
        <p className="text-sm text-slate-300">Paste this script tag near the bottom of your page HTML.</p>
        <pre className="overflow-x-auto rounded-lg bg-slate-950/85 p-4 text-xs md:text-sm text-cyan-100 border border-cyan-400/25">
          <code>{scriptTagSnippet}</code>
        </pre>
      </article>

      <article className="panel-card p-5 md:p-6 space-y-3">
        <h3 className="text-xl font-semibold text-cyan-100">Option 2: cut and paste in browser console</h3>
        <p className="text-sm text-slate-300">Paste this into DevTools Console on any page you want to demo.</p>
        <pre className="overflow-x-auto rounded-lg bg-slate-950/85 p-4 text-xs md:text-sm text-cyan-100 border border-cyan-400/25">
          <code>{consoleSnippet}</code>
        </pre>
      </article>
    </section>
  );
}
