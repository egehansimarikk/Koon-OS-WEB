import { useState, type ReactNode } from 'react';
import { Download, TriangleAlert } from 'lucide-react';
import {
  EDITION_DOWNLOADS,
  RELEASE_CONFIG,
  getEditionDownload,
  type EditionId,
} from '../config/releases';
import type { IsoEditionMeta } from '../hooks/useIsoMetadata';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import type { EditionCopy, Translations } from '../i18n/translations';
import { CommandLine } from './CommandLine';
import { CopyButton } from './CopyButton';
import { SegmentedTabs } from './SegmentedTabs';

interface DownloadSectionProps {
  t: Translations['download'];
  editionCopy: Record<EditionId, EditionCopy>;
  selectedEdition: EditionId;
  onSelectEdition: (id: EditionId) => void;
  release: ReleaseInfo;
  isoMeta: Record<EditionId, IsoEditionMeta>;
}

type FlashMethod = 'fmw' | 'rufus' | 'dd';

const FLASH_METHODS: FlashMethod[] = ['fmw', 'rufus', 'dd'];
const FMW_FLATPAK_CMD = 'flatpak install flathub org.fedoraproject.MediaWriter';

function Warning({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-3 rounded-inner bg-secondary-container p-4 text-[15px] leading-relaxed text-on-secondary-container">
      <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function NumberedSteps({ steps }: { steps: string[] }) {
  return (
    <ol className="list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed marker:text-on-surface-variant">
      {steps.map((step) => (
        <li key={step} className="pl-1">
          {step}
        </li>
      ))}
    </ol>
  );
}

function GuideStep({
  number,
  title,
  desc,
  children,
}: {
  number: number;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-x-10 gap-y-4 border-t border-outline-variant py-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h4 className="text-lg font-bold">
          <span className="mr-2 text-primary tabular-nums">{number}.</span>
          {title}
        </h4>
        <p className="mt-1.5 max-w-[52ch] leading-relaxed text-on-surface-variant">{desc}</p>
      </div>
      <div className="min-w-0 space-y-4 lg:col-span-7">{children}</div>
    </li>
  );
}

export function DownloadSection({
  t,
  editionCopy,
  selectedEdition,
  onSelectEdition,
  release,
  isoMeta,
}: DownloadSectionProps) {
  const [flashMethod, setFlashMethod] = useState<FlashMethod>('fmw');

  const edition = getEditionDownload(selectedEdition);
  const copy = editionCopy[selectedEdition];
  const meta = isoMeta[selectedEdition];
  const isAvailable = meta.status === 'available';
  const isChecking = meta.status === 'checking';

  const bootcSwitchCmd = `sudo bootc switch ${edition.imageRef}`;
  const shaVerifyCmd = `echo "${meta.sha256 ?? '<SHA256_CHECKSUM>'}  ${meta.filename}" | sha256sum -c -`;
  const ddCmd = `sudo dd if=${meta.filename} of=/dev/sdX bs=4M status=progress oflag=sync`;

  const facts = [
    { label: t.releaseLabel, value: release.version },
    {
      label: t.sizeLabel,
      value: isAvailable ? (meta.sizeLabel ?? '–') : isChecking ? t.checkingStatus : t.unavailableStatus,
    },
    { label: t.fileLabel, value: meta.filename },
  ];

  return (
    <section id="download" className="container-page pb-20 sm:pb-28">
      <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-[2.75rem] sm:leading-tight">
        {t.title}
      </h2>
      <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-on-surface-variant">
        {t.subtitle}
      </p>

      <div className="mt-8 rounded-card bg-surface-container p-4 sm:p-8">
        <SegmentedTabs
          tabs={EDITION_DOWNLOADS.map(({ id }) => ({
            id,
            label: editionCopy[id].name,
            shortLabel: editionCopy[id].tabName,
          }))}
          value={selectedEdition}
          onChange={onSelectEdition}
          label={t.title}
          idPrefix="download"
          trackClassName="bg-surface-container-low"
        />

        <div
          id="download-panel"
          role="tabpanel"
          aria-labelledby={`download-tab-${selectedEdition}`}
          className="grid gap-x-12 gap-y-8 px-2 pt-8 pb-3 sm:px-0 sm:pb-0 lg:grid-cols-2"
        >
          <div key={selectedEdition} className="animate-swap flex min-w-0 flex-col items-start">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="text-2xl font-bold tracking-[-0.01em]">{copy.name}</h3>
              <span className="inline-flex min-h-7 items-center rounded-full bg-surface-container-highest px-3 text-[13px] font-medium text-on-surface-variant">
                {edition.recommended ? t.recommendedBadge : t.earlyBadge}
              </span>
            </div>

            <dl className="mt-5 mb-7 w-full space-y-2.5 text-[15px] tabular-nums">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[5rem_1fr] gap-4">
                  <dt className="text-on-surface-variant">{fact.label}</dt>
                  <dd className="font-medium break-all">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {isAvailable ? (
              <a
                href={meta.downloadUrl}
                download={meta.filename}
                className="btn btn-filled mt-auto min-h-14 w-full px-8 text-base sm:w-auto"
              >
                <Download className="size-5 shrink-0" aria-hidden="true" />
                {t.downloadBtn}
                {meta.sizeLabel && <span className="font-medium tabular-nums">{meta.sizeLabel}</span>}
              </a>
            ) : isChecking ? (
              <button
                type="button"
                disabled
                className="btn mt-auto min-h-14 w-full bg-surface-container-high px-8 text-base text-on-surface-variant sm:w-auto"
              >
                {t.checkingStatus}
              </button>
            ) : (
              <div className="mt-auto">
                <p className="mb-4 text-[15px] leading-relaxed text-on-surface-variant">
                  {t.unavailableNote}
                </p>
                <a
                  href={release.releaseUrl || RELEASE_CONFIG.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outlined"
                >
                  {t.githubFallbackBtn}
                </a>
              </div>
            )}
          </div>

          <div className="min-w-0 space-y-6">
            <div>
              <h4 className="text-[15px] font-semibold">{t.shaLabel}</h4>
              {meta.sha256 ? (
                <div className="mt-2 rounded-inner bg-surface-container-low p-4">
                  <code className="block font-mono text-[13px] leading-relaxed break-all">
                    {meta.sha256}
                  </code>
                  <div className="mt-3">
                    <CopyButton text={meta.sha256} label={t.copySha} copiedLabel={t.copied} />
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-[15px] text-on-surface-variant">
                  {isChecking ? t.checkingStatus : t.shaPending}
                </p>
              )}
            </div>

            <div>
              <h4 className="text-[15px] font-semibold">{t.switchLabel}</h4>
              <p className="mt-1 mb-2 text-[15px] text-on-surface-variant">{t.switchNote}</p>
              <CommandLine command={bootcSwitchCmd} copyLabel={t.copy} copiedLabel={t.copied} />
            </div>
          </div>
        </div>
      </div>

      <h3 className="mt-16 mb-6 text-2xl font-bold tracking-[-0.01em] sm:text-3xl">{t.guideTitle}</h3>
      <ol>
        <GuideStep number={1} title={t.steps.verify.title} desc={t.steps.verify.desc}>
          <CommandLine command={shaVerifyCmd} copyLabel={t.copy} copiedLabel={t.copied} />
        </GuideStep>

        <GuideStep number={2} title={t.steps.flash.title} desc={t.steps.flash.desc}>
          <SegmentedTabs
            tabs={FLASH_METHODS.map((id) => ({ id, label: t.steps.flash.tabs[id] }))}
            value={flashMethod}
            onChange={setFlashMethod}
            label={t.steps.flash.tabsLabel}
            idPrefix="flash"
          />
          <div
            key={flashMethod}
            id="flash-panel"
            role="tabpanel"
            aria-labelledby={`flash-tab-${flashMethod}`}
            className="animate-swap space-y-4"
          >
            {flashMethod === 'fmw' && (
              <>
                <NumberedSteps steps={t.steps.flash.fmwSteps} />
                <p className="text-[15px] text-on-surface-variant">{t.steps.flash.fmwFlatpakLabel}</p>
                <CommandLine command={FMW_FLATPAK_CMD} copyLabel={t.copy} copiedLabel={t.copied} />
              </>
            )}
            {flashMethod === 'rufus' && (
              <>
                <Warning>{t.steps.flash.rufusWarning}</Warning>
                <NumberedSteps steps={t.steps.flash.rufusSteps} />
              </>
            )}
            {flashMethod === 'dd' && (
              <>
                <Warning>{t.steps.flash.ddWarning}</Warning>
                <CommandLine command={ddCmd} copyLabel={t.copy} copiedLabel={t.copied} />
                <p className="text-[15px] leading-relaxed text-on-surface-variant">
                  {t.steps.flash.ddNote}
                </p>
              </>
            )}
          </div>
        </GuideStep>

        <GuideStep number={3} title={t.steps.boot.title} desc={t.steps.boot.desc}>
          <p className="text-[15px] leading-relaxed">{t.steps.boot.mokNote}</p>
          <p className="text-[15px] text-on-surface-variant">{t.steps.boot.commandsNote}</p>
          <ul className="space-y-3">
            {t.steps.boot.commands.map((item) => (
              <li key={item.cmd}>
                <CommandLine command={item.cmd} copyLabel={t.copy} copiedLabel={t.copied} />
                <p className="mt-1 pl-4 text-sm text-on-surface-variant">{item.label}</p>
              </li>
            ))}
          </ul>
        </GuideStep>
      </ol>
    </section>
  );
}
