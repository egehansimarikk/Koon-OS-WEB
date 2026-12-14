import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  iconOnly?: boolean;
  touchFriendly?: boolean;
  showCopiedText?: boolean;
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className = '',
  iconOnly = false,
  touchFriendly = false,
  showCopiedText = true,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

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
    window.setTimeout(() => setCopied(false), 1800);
  }

  const showText = !iconOnly || (copied && showCopiedText);

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={copied ? copiedLabel : label}
      title={copied ? copiedLabel : label}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
        touchFriendly ? 'min-h-[40px] min-w-[40px] px-2.5 py-1.5 sm:min-h-[42px] sm:min-w-[42px] sm:px-3' : 'px-2.5 py-1.5'
      } ${
        copied
          ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200 shadow-[0_0_16px_-4px_rgba(16,185,129,0.45)]'
          : 'border-white/10 bg-white/[0.04] text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/25 hover:bg-white/[0.09] hover:text-white'
      } ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0" />
      )}
      {showText && <span>{copied ? copiedLabel : label}</span>}
    </button>
  );
}
