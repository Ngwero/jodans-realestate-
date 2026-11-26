/** Main platform and homes links can be configured separately when deployed. */
const devCompanySite = 'http://127.0.0.1:8080/home.html'

export const PLATFORM_URL =
  import.meta.env.VITE_PLATFORM_URL ||
  (import.meta.env.DEV ? devCompanySite : `${window.location.origin}/`)

export const HOMES_URL = import.meta.env.VITE_HOMES_URL || `${window.location.origin}/`
