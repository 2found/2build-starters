// 2ui switches theme with a `dark` class. It is set before the first paint and
// follows the system setting. A product with its own switch changes this script.
const script = `(function () {
  var dark = matchMedia('(prefers-color-scheme: dark)')
  var apply = function () { document.documentElement.classList.toggle('dark', dark.matches) }
  apply()
  dark.addEventListener('change', apply)
})()`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
