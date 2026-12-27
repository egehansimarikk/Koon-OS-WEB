import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel: string;
  iconOnly?: boolean;
}

export function CopyButton({ text, label, copiedLabel, iconOnly = false }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }

  const Icon = copied ? Check : Copy;
  const currentLabel = copied ? copiedLabel : label;

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={currentLabel}
      title={currentLabel}
      className={`btn btn-tonal min-h-10 shrink-0 text-sm ${iconOnly ? 'w-10 p-0' : 'px-4 py-2'}`}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {!iconOnly && <span>{currentLabel}</span>}
    </button>
  );
}
