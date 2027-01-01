/**
 * Build-time fetch of the public app config — the same endpoints the apps
 * use for version control (`/app/config` for Android/web, `/app/config/tv`
 * for the TV app's separate release channel). Baked into the static pages so
 * download buttons always point at the latest release without client JS.
 */

export interface AppVersionInfo {
  latestVersionName: string
  apkUrl: string
  releaseNotes: string
}

const API_BASE = 'https://olsson-streams-api.onrender.com/api/v1'
const FALLBACK_RELEASES = 'https://github.com/EngFred/Olsson-Stream-Releases/releases/latest'

async function fetchVersion(path: string, fallbackUrl: string): Promise<AppVersionInfo> {
  const fallback: AppVersionInfo = { latestVersionName: '', apkUrl: fallbackUrl, releaseNotes: '' }
  try {
    const response = await fetch(`${API_BASE}${path}`, { signal: AbortSignal.timeout(8000) })
    if (!response.ok) return fallback
    const body = (await response.json()) as {
      data?: {
        app_version?: {
          latest_version_name?: string
          apk_url?: string
          release_notes?: string
        }
      }
    }
    const version = body.data?.app_version
    if (version?.apk_url === undefined || version.apk_url === '') return fallback
    return {
      latestVersionName: version.latest_version_name ?? '',
      apkUrl: version.apk_url,
      releaseNotes: version.release_notes ?? '',
    }
  } catch {
    return fallback
  }
}

export function fetchAppVersion(): Promise<AppVersionInfo> {
  return fetchVersion('/app/config', FALLBACK_RELEASES)
}

export function fetchTvAppVersion(): Promise<AppVersionInfo> {
  return fetchVersion('/app/config/tv', FALLBACK_RELEASES)
}

export const PWA_URL = 'https://olsson-streams.pages.dev'
export const RELEASES_URL = FALLBACK_RELEASES
