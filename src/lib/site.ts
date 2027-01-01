/**
 * Build-time fetch of the public app config — the same endpoint the apps
 * use for version control. Baked into the static pages so download buttons
 * always point at the latest release without client-side JS.
 */

export interface AppVersionInfo {
  latestVersionName: string
  apkUrl: string
  releaseNotes: string
}

const CONFIG_URL = 'https://olsson-streams-api.onrender.com/api/v1/app/config'
const FALLBACK: AppVersionInfo = {
  latestVersionName: '',
  apkUrl: 'https://github.com/EngFred/Olsson-Stream-Releases/releases/latest',
  releaseNotes: '',
}

export async function fetchAppVersion(): Promise<AppVersionInfo> {
  try {
    const response = await fetch(CONFIG_URL, { signal: AbortSignal.timeout(8000) })
    if (!response.ok) return FALLBACK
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
    if (version?.apk_url === undefined || version.apk_url === '') return FALLBACK
    return {
      latestVersionName: version.latest_version_name ?? '',
      apkUrl: version.apk_url,
      releaseNotes: version.release_notes ?? '',
    }
  } catch {
    return FALLBACK
  }
}

export const PWA_URL = 'https://olsson-streams.pages.dev'
export const RELEASES_URL = 'https://github.com/EngFred/Olsson-Stream-Releases/releases/latest'
