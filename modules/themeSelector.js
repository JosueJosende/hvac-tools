import { $ } from './utils.js'

const $toogleTheme = $('.toogle-teheme')

const APPLY_ICON = (theme) => {
  $toogleTheme.innerHTML =
    theme === 'light'
      ? '<svg width="19" height="19" viewBox="0 0 16 16"><path fill="currentColor" d="M8.796 9.048c-1.552-2.238-1.199-5.323.61-8.1c-3.47-.12-6.6 2.232-7.269 5.672c-.742 3.82 1.83 7.533 5.749 8.294a7.23 7.23 0 0 0 7.526-3.218c-2.794.177-5.27-.711-6.616-2.648"></path></svg>'
      : '<svg width="20" height="19" viewBox="0 0 20 20"><path fill="currentColor" d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2m0 13a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15m0-8a3 3 0 1 0 0 6a3 3 0 0 0 0-6m5.657-1.596a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.06zm-9.193 9.192a.75.75 0 1 0-1.06-1.06l-1.06 1.06a.75.75 0 0 0 1.06 1.06zM18 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 18 10M5 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5 10m9.596 5.657a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06zM5.404 6.464a.75.75 0 0 0 1.06-1.06l-1.06-1.06a.75.75 0 1 0-1.061 1.06z"></path></svg>'
}

export let currentTheme = localStorage.getItem('theme') ?? 'dark'
APPLY_ICON(currentTheme)

$toogleTheme.addEventListener('click', (e) => {
  TOGGLE_THEME(e.target)
})

const SWITCH = (button) => {
  const newTheme = currentTheme === 'light' ? 'dark' : 'light'
  APPLY_ICON(newTheme)
  document.documentElement.className = newTheme
  currentTheme = newTheme
  localStorage.setItem('theme', newTheme)
}

const TOGGLE_THEME = (button) => {
  if (!document.startViewTransition) {
    SWITCH(button)
  } else {
    document.startViewTransition(() => {
      SWITCH(button)
    })
  }
}
