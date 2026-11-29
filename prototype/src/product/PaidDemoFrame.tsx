import {usePlatform} from '../platform/platform-context';
import type {Locale} from './catalog-data';

/** Valid https origin without a path, or '' when paid demos are not connected. */
export function paidDemoOrigin(value: string | undefined): string {
  try {const url = new URL(value ?? ''); const local = url.protocol === 'http:' && (url.hostname === '127.0.0.1' || url.hostname === 'localhost'); return (url.protocol === 'https:' || local) && url.href === url.origin + '/' ? url.origin : '';} catch {return '';}
}

/**
 * Demo of a paid example, served from a separate origin built in the private repository.
 * Only the compiled demo reaches the browser; this public site holds no paid source.
 * allow-same-origin is safe here: the demo origin differs from the site origin, so the frame
 * cannot reach the parent; it is needed for the module script to load from its own origin.
 */
export function PaidDemoFrame({itemId, locale, label, offline}: {itemId: string; locale: Locale; label: string; offline: string}) {
  const configured = paidDemoOrigin(usePlatform().paidPreviewOrigin);
  // The sandbox only isolates the demo while it runs on another origin than the site itself.
  const origin = configured && (typeof location === 'undefined' || configured !== location.origin) ? configured : '';
  if (!origin) return <p className="tp-paid-demo-offline" role="status">{offline}</p>;
  const src = `${origin}/?${new URLSearchParams({id: itemId, locale})}`;
  return <iframe className="tp-paid-demo" src={src} title={label} loading="lazy" sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" />;
}
