const scriptTagSnippet = `<script
  src="http://emsspresso.emss-mess.org/emsspressobot.js"
></script>`;

const consoleSnippet = `(() => {
  const url = 'http://emsspresso.emss-mess.org/emsspressobot.js';
  fetch(url)
    .then((response) => response.text())
    .then((code) => (0, eval)(code));
})();`;

export function AddEmsspressobot() {
  return (
    <section className="space-y-5">
      <article className="panel-card p-5 md:p-6 space-y-4">
        <p className="panel-eyebrow">Integration</p>
        <h2 className="text-2xl md:text-3xl font-semibold text-cyan-100">Add EMSSpresso-Bot to your own page</h2>
        <p className="text-slate-200/90 leading-relaxed">
          Use either option below to launch the same portable EMSSpressoBot overlay on another site. This imports the bot directly from the hosted EMSSpresso site URL.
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
