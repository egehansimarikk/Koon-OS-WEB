import type { AnchorHTMLAttributes, MouseEvent } from 'react';

export type AppRoute = '/' | '/apps' | '/404';
export type Navigate = (path: AppRoute, hash?: string) => void;

interface RouteLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: AppRoute;
  hash?: string;
  onNavigate: Navigate;
}

/** In-app link. Modified clicks keep the browser's own behaviour. */
export function RouteLink({ to, hash, onNavigate, onClick, ...rest }: RouteLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(to, hash);
  }

  return <a {...rest} href={hash ? `${to}#${hash}` : to} onClick={handleClick} />;
}
