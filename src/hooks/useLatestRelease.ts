import { useEffect, useState } from 'react';
import { RELEASE_CONFIG } from '../config/releases';

export interface ReleaseInfo {
  version: string;
  releaseUrl: string;
  isLive: boolean;
}

const SESSION_CACHE_KEY = 'koon_os_latest_release_v2';
const CACHE_TTL_MS = 5 * 60 * 1000;

interface CachedRelease {
  version: string;
  releaseUrl: string;
  fetchedAt: number;
}

function readCachedRelease(): CachedRelease | null {
  try {
    const cachedRaw = sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!cachedRaw) return null;
    const parsed = JSON.parse(cachedRaw) as Partial<CachedRelease>;
    if (
      typeof parsed.version === 'string' &&
      parsed.version.trim() &&
      typeof parsed.releaseUrl === 'string' &&
      parsed.releaseUrl.trim() &&
      typeof parsed.fetchedAt === 'number'
    ) {
      return {
        version: parsed.version,
        releaseUrl: parsed.releaseUrl,
        fetchedAt: parsed.fetchedAt,
      };
    }
  } catch {
    // Ignore storage access errors in private browsing or restricted contexts
  }
  return null;
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(() => {
    const cached = readCachedRelease();
    if (cached) {
      return {
        version: cached.version,
        releaseUrl: cached.releaseUrl,
        isLive: true,
      };
    }

    return {
      version: RELEASE_CONFIG.version,
      releaseUrl: RELEASE_CONFIG.releasesUrl,
      isLive: false,
    };
  });

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    async function fetchLatestRelease() {
      const cached = readCachedRelease();
      if (cached && Date.now() - cached.fetchedAt <= CACHE_TTL_MS) {
        return;
      }

      try {
        const response = await fetch(RELEASE_CONFIG.latestReleaseApiUrl, {
          cache: 'no-store',
          signal: controller.signal,
          headers: {
            Accept: 'application/vnd.github+json',
          },
        });

        if (!response.ok) return;

        const data = (await response.json()) as {
          tag_name?: string;
          html_url?: string;
        };

        if (!isMounted || !data.tag_name) return;

        const nextRelease: CachedRelease = {
          version: data.tag_name.trim(),
          releaseUrl: data.html_url || RELEASE_CONFIG.releasesUrl,
          fetchedAt: Date.now(),
        };

        try {
          sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(nextRelease));
        } catch {
          // Ignore storage quota errors
        }

        setRelease({
          version: nextRelease.version,
          releaseUrl: nextRelease.releaseUrl,
          isLive: true,
        });
      } catch {
        // Silently keep cached or configured fallback version on network/rate-limit failure
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    void fetchLatestRelease();

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return release;
}
