import { useEffect, useState } from 'react';
import {
  EDITION_DOWNLOADS,
  RELEASE_CONFIG,
  type EditionId,
} from '../config/releases';

export type IsoStatus = 'checking' | 'available' | 'unavailable';

export interface IsoEditionMeta {
  id: EditionId;
  status: IsoStatus;
  downloadUrl: string;
  filename: string;
  sizeLabel: string | null;
  sha256: string | null;
  lastModified: string | null;
}

export interface IsoMetadataState {
  editions: Record<EditionId, IsoEditionMeta>;
  manifestVersion: string | null;
  manifestReleaseUrl: string | null;
}

interface ManifestEditionEntry {
  id?: string;
  filename?: string;
  url?: string;
  downloadUrl?: string;
  size?: string;
  sha256?: string;
}

interface RemoteManifest {
  version?: string;
  releaseUrl?: string;
  editions?: Partial<Record<EditionId, ManifestEditionEntry>> | ManifestEditionEntry[];
}

const SHA256_REGEX = /^[a-f0-9]{64}$/i;

function normalizeSha256(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return SHA256_REGEX.test(trimmed) ? trimmed.toLowerCase() : null;
}

export function formatBytes(bytes: number): string {
  const gb = 1024 * 1024 * 1024;
  const mb = 1024 * 1024;
  if (bytes >= gb) {
    return `${(bytes / gb).toFixed(2)} GB`;
  }
  if (bytes >= mb) {
    return `${(bytes / mb).toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function buildInitialEditions(): Record<EditionId, IsoEditionMeta> {
  const initial = {} as Record<EditionId, IsoEditionMeta>;
  for (const edition of EDITION_DOWNLOADS) {
    initial[edition.id] = {
      id: edition.id,
      status: 'checking',
      downloadUrl: edition.downloadUrl,
      filename: edition.filename,
      sizeLabel: edition.size,
      sha256: normalizeSha256(edition.sha256),
      lastModified: null,
    };
  }
  return initial;
}

function extractManifestEntries(
  raw: RemoteManifest | null,
): Partial<Record<EditionId, ManifestEditionEntry>> {
  if (!raw?.editions) return {};
  if (!Array.isArray(raw.editions)) {
    return raw.editions;
  }

  const mapped: Partial<Record<EditionId, ManifestEditionEntry>> = {};
  for (const item of raw.editions) {
    if (
      item.id === 'kde' ||
      item.id === 'koon-shell' ||
      item.id === 'gnome' ||
      item.id === 'cosmic'
    ) {
      mapped[item.id] = item;
    }
  }
  return mapped;
}

export function useIsoMetadata(): IsoMetadataState {
  const [state, setState] = useState<IsoMetadataState>(() => ({
    editions: buildInitialEditions(),
    manifestVersion: null,
    manifestReleaseUrl: null,
  }));

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function loadManifest(): Promise<RemoteManifest | null> {
      try {
        const res = await fetch(RELEASE_CONFIG.manifestUrl, {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!res.ok) return null;
        return (await res.json()) as RemoteManifest;
      } catch {
        return null;
      }
    }

    async function probeEdition(
      editionId: EditionId,
      fallbackFilename: string,
      fallbackUrl: string,
      fallbackSize: string | null,
      fallbackSha: string | null,
      manifestEntry?: ManifestEditionEntry,
    ): Promise<IsoEditionMeta> {
      const targetUrl = manifestEntry?.downloadUrl || manifestEntry?.url || fallbackUrl;
      const targetFilename = manifestEntry?.filename || fallbackFilename;
      const resolvedSha = normalizeSha256(manifestEntry?.sha256) ?? normalizeSha256(fallbackSha);

      try {
        const response = await fetch(targetUrl, {
          method: 'HEAD',
          cache: 'no-store',
          signal: controller.signal,
        });

        if (!response.ok) {
          return {
            id: editionId,
            status: 'unavailable',
            downloadUrl: targetUrl,
            filename: targetFilename,
            sizeLabel: null,
            sha256: resolvedSha,
            lastModified: null,
          };
        }

        const contentLengthHeader = response.headers.get('content-length');
        const parsedBytes = contentLengthHeader ? Number(contentLengthHeader) : NaN;
        const sizeLabel =
          Number.isFinite(parsedBytes) && parsedBytes > 0
            ? formatBytes(parsedBytes)
            : manifestEntry?.size || fallbackSize;

        return {
          id: editionId,
          status: 'available',
          downloadUrl: targetUrl,
          filename: targetFilename,
          sizeLabel,
          sha256: resolvedSha,
          lastModified: response.headers.get('last-modified'),
        };
      } catch {
        return {
          id: editionId,
          status: 'unavailable',
          downloadUrl: targetUrl,
          filename: targetFilename,
          sizeLabel: null,
          sha256: resolvedSha,
          lastModified: null,
        };
      }
    }

    async function syncAll() {
      const manifest = await loadManifest();
      if (!isMounted) return;

      const manifestEntries = extractManifestEntries(manifest);
      const manifestVersion =
        typeof manifest?.version === 'string' && manifest.version.trim()
          ? manifest.version.trim()
          : null;
      const manifestReleaseUrl =
        typeof manifest?.releaseUrl === 'string' && manifest.releaseUrl.trim()
          ? manifest.releaseUrl.trim()
          : null;

      const results = await Promise.all(
        EDITION_DOWNLOADS.map((edition) =>
          probeEdition(
            edition.id,
            edition.filename,
            edition.downloadUrl,
            edition.size,
            edition.sha256,
            manifestEntries[edition.id],
          ),
        ),
      );

      if (!isMounted) return;

      const nextEditions = {} as Record<EditionId, IsoEditionMeta>;
      for (const item of results) {
        nextEditions[item.id] = item;
      }

      setState({
        editions: nextEditions,
        manifestVersion,
        manifestReleaseUrl,
      });
    }

    void syncAll();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  return state;
}
