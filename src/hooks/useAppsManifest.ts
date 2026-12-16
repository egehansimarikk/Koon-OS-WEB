import { useCallback, useEffect, useState } from 'react';
import {
  APPS_MANIFEST_URL,
  type AppId,
  type PackageFormat,
  type PackagePlatform,
} from '../config/apps';

export interface AppReleaseAsset {
  name: string;
  format: PackageFormat;
  platform: PackagePlatform;
  size: number;
  size_human: string;
  download_url: string;
}

export interface AppReleaseEntry {
  repo: string;
  repo_url: string;
  release_url: string;
  tag_name: string;
  published_at: string;
  body: string;
  fetched_at: string;
  stale: boolean;
  assets: AppReleaseAsset[];
}

export interface AppsManifest {
  generated_at: string;
  owner: string;
  apps: Partial<Record<AppId, AppReleaseEntry>>;
}

export type AppsManifestStatus = 'loading' | 'ready' | 'error';

export interface AppsManifestState {
  status: AppsManifestStatus;
  manifest: AppsManifest | null;
  errorMessage: string | null;
  retry: () => void;
}

function isValidManifest(payload: unknown): payload is AppsManifest {
  if (!payload || typeof payload !== 'object') return false;
  const record = payload as Record<string, unknown>;
  return Boolean(record.apps && typeof record.apps === 'object');
}

export function useAppsManifest(): AppsManifestState {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<AppsManifestStatus>('loading');
  const [manifest, setManifest] = useState<AppsManifest | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const retry = useCallback(() => {
    setStatus('loading');
    setErrorMessage(null);
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function fetchManifest() {
      try {
        const res = await fetch(APPS_MANIFEST_URL, {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: unknown = await res.json();
        if (!isValidManifest(data)) {
          throw new Error('Invalid manifest format');
        }
        if (!isMounted) return;
        setManifest(data);
        setStatus('ready');
        setErrorMessage(null);
      } catch (err) {
        if (!isMounted || controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Network error';
        setErrorMessage(message);
        setStatus('error');
      }
    }

    void fetchManifest();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [attempt]);

  return { status, manifest, errorMessage, retry };
}
