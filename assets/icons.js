(() => {
  if (document.getElementById("icon-chat")) return;

  const sprite = `
<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">
  <symbol id="icon-helmet" viewBox="0 0 32 32">
    <path d="M5 20a11 11 0 0 1 22 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M3.5 22.5h25" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M12 10v8M20 10v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M9 22.5v2.5h14v-2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
  </symbol>
  <symbol id="icon-training" viewBox="0 0 32 32">
    <path d="M6 7h20v18H6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M10 13h7M10 18h12M10 23h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="m21 12 2 2 4-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="icon-salary" viewBox="0 0 32 32">
    <path d="M5 9h22v14H5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M9 13h3M20 19h3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/>
  </symbol>
  <symbol id="icon-calendar" viewBox="0 0 32 32">
    <path d="M7 7h18v19H7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M11 5v5M21 5v5M7 13h18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M11 18h2M16 18h2M21 18h2M11 22h2M16 22h2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </symbol>
  <symbol id="icon-shield" viewBox="0 0 32 32">
    <path d="M16 4 7 8v7c0 6 3.7 10.7 9 13 5.3-2.3 9-7 9-13V8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="m12 16 3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="icon-team" viewBox="0 0 32 32">
    <circle cx="16" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <path d="M9 27a7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M7 14a3 3 0 1 0 0-6M25 14a3 3 0 1 1 0-6M3 25a5 5 0 0 1 6-5M29 25a5 5 0 0 0-6-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </symbol>
  <symbol id="icon-chat" viewBox="0 0 32 32">
    <path d="M6 7h20v14H12l-6 5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M11 13h10M11 17h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </symbol>
  <symbol id="icon-arrow" viewBox="0 0 32 32">
    <path d="M6 16h19M18 9l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
</svg>`;

  const mount = () => document.body.insertAdjacentHTML("afterbegin", sprite);
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();
