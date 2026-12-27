import { CopyButton } from './CopyButton';

interface CommandLineProps {
  command: string;
  copyLabel: string;
  copiedLabel: string;
}

export function CommandLine({ command, copyLabel, copiedLabel }: CommandLineProps) {
  return (
    <div className="flex items-center gap-2 rounded-inner bg-surface-container-low py-2 pr-2 pl-4">
      <code className="min-w-0 flex-1 font-mono text-[13px] leading-relaxed break-all whitespace-pre-wrap text-on-surface">
        {command}
      </code>
      <CopyButton text={command} label={copyLabel} copiedLabel={copiedLabel} iconOnly />
    </div>
  );
}
