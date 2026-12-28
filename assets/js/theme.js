// Light/dark button. Without a click, the site follows the visitor's device.
// A choice that differs from the device is remembered in this browser only.
(function () {
  var root = document.documentElement
  var device = window.matchMedia('(prefers-color-scheme: dark)')
  var button

  function saved() {
    try {
      var t = localStorage.getItem('theme')
      return t === 'light' || t === 'dark' ? t : null
    } catch (e) { return null }
  }
  function current() {
    return root.getAttribute('data-theme') || (device.matches ? 'dark' : 'light')
  }
  function label() {
    if (!button) return
    var dark = current() === 'dark'
    button.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>'
    var text = dark ? 'Switch to light mode' : 'Switch to dark mode'
    button.setAttribute('aria-label', text)
    button.title = text
  }
  function apply() {
    var t = saved()
    if (t) root.setAttribute('data-theme', t)
    else root.removeAttribute('data-theme')
    label()
  }
  function toggle() {
    var next = current() === 'dark' ? 'light' : 'dark'
    var same = next === (device.matches ? 'dark' : 'light')
    try {
      if (same) localStorage.removeItem('theme')
      else localStorage.setItem('theme', next)
    } catch (e) { /* private browsing: the choice lasts until the page closes */ }
    if (same) root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', next)
    label()
  }

  apply() // runs in <head>, so the page never flashes the wrong colors

  document.addEventListener('DOMContentLoaded', function () {
    var style = document.createElement('style')
    style.textContent = '.theme-button{position:absolute;top:16px;right:16px;width:40px;height:40px;padding:9px;border:0;border-radius:50%;background:none;color:#043361;cursor:pointer;z-index:5}.theme-button svg{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.theme-button:hover{background:rgba(128,128,128,.18)}.theme-button:focus-visible{outline:2px solid currentColor}.theme-button[aria-label*="light"]{color:#3eb7f0}@media print{.theme-button{display:none}}'
    document.head.appendChild(style)
    button = document.createElement('button')
    button.type = 'button'
    button.className = 'theme-button'
    button.onclick = toggle
    document.body.insertBefore(button, document.body.firstChild)
    label()
  })
  if (device.addEventListener) device.addEventListener('change', label)
  window.addEventListener('storage', apply)
  window.addEventListener('pageshow', function (e) { if (e.persisted) apply() })
})()
