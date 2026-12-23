import HeksaLogo from "../assets/hekxa-logo.webp";

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Kumbh+Sans:wght@400;600;700&display=swap");
html,body{margin:0;background:#fff}
.login{width:100%;max-width:430px;min-height:100vh;min-height:100dvh;margin:0 auto;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;font-family:"Kumbh Sans",sans-serif;background:radial-gradient(ellipse 55% 16% at 28% 17%,#86b0cf 0%,rgba(134,176,207,0) 100%),radial-gradient(ellipse 60% 14% at 75% 40%,#6d9fca 0%,rgba(109,159,202,0) 100%),radial-gradient(ellipse 65% 22% at 100% 24%,#1745e6 0%,rgba(23,69,230,0) 100%),radial-gradient(ellipse 80% 22% at 0% 36%,#0d7fb8 0%,rgba(13,127,184,0) 100%),linear-gradient(180deg,#1178d6 0%,#2a86c4 30%,#1d5c92 48%,#171436 68%,#171436 100%);background-size:140% 140%;animation:login-drift 9s ease-in-out infinite alternate}
.login-spacer{flex:1;display:flex;justify-content:center;align-items:center}
.login-panel{display:flex;flex-direction:column;align-items:center;gap:14px;padding:12px 24px max(28px,env(safe-area-inset-bottom));border-radius:36px 36px 0 0;background:#fff;color:#111;text-align:center;animation:login-rise .7s cubic-bezier(.2,.8,.2,1) backwards}
.login-handle{width:44px;height:4px;border-radius:2px;background:#d4d4d4}
.login-panel h1{margin:20px 0 0;font-size:22px;font-weight:700}
.login-logo-filter{position:absolute;width:0;height:0;overflow:hidden}
.login-brand{height:1.15em;vertical-align:-.22em;filter:url(#login-logo-colors)}
.login-panel p{margin:0 0 18px;color:#5c5c5c;font-size:14px;line-height:1.45}
.login-panel button{width:92%;height:48px;border:0;border-radius:24px;font:600 16px "Kumbh Sans",sans-serif;cursor:pointer;transition:transform .15s}
.login-panel button:focus-visible{outline:3px solid #14eb14;outline-offset:2px}
.login-create{background:#000;color:#fff}
.login-existing{border:1px solid #c9c9c9!important;background:transparent;color:#111}
.login-panel button:active{transform:scale(.97)}
@keyframes login-drift{from{background-position:0% 0%}to{background-position:100% 60%}}
@keyframes login-rise{from{transform:translateY(100%)}}
@media(prefers-reduced-motion:reduce){.login,.login-panel{animation:none}.login-panel button{transition:none}}
`;

export default function HeksaLogin() {
  return (
    <main className="login">
      <style>{CSS}</style>
      <svg className="login-logo-filter" aria-hidden="true" focusable="false">
        <defs>
          <filter id="login-logo-colors" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 -1 0 0 0 -1 2 -1 0 0 0 -1 1 0 0 0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
      <div className="login-spacer" />
      <section className="login-panel">
        <div className="login-handle" aria-hidden="true" />
        <h1>Welcome to <img className="login-brand" src={HeksaLogo} alt="hekxa" /></h1>
        <p>Find skilled workers or get hired,<br />all in one place.</p>
        <button type="button" className="login-create">Create an account</button>
        <button type="button" className="login-existing">I already have an account</button>
      </section>
    </main>
  );
}
