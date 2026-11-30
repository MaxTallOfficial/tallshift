import { useEffect, useId, useRef, useState } from 'react';
import { SystemButton } from '../foundations/SystemButton';
import { SystemIcon } from '../foundations/SystemIcon';
import type { Locale } from './catalog-data';
import { PAID_DEMO_NARROW_QUERY, paidDemoVideoSize } from './paid-demo-videos';

export interface PaidDemoVideoCopy { badge: string; caption: string; play: string; pause: string }

/**
 * Silent looping recording of a paid example. Only video and a poster reach the browser:
 * the paid component itself is never shipped to visitors before the subscription opens.
 * With reduced motion the recording stays paused on its poster (the final state) until played.
 */
export function PaidDemoVideo({ itemId, locale, label, description, copy }: { itemId: string; locale: Locale; label: string; description: string; copy: PaidDemoVideoCopy }) {
  const video = useRef<HTMLVideoElement>(null);
  // Starts as playing: autoplay is the usual case, so the button label does not flicker on load.
  const [playing, setPlaying] = useState(true);
  // Once the visitor pauses, a later change of the motion setting must not start the video again.
  const userPaused = useRef(false);
  const descriptionId = useId();
  // Phones get their own recording of the phone layout: a scaled-down desktop clip is unreadable at 375 px.
  const [narrow, setNarrow] = useState(false);
  const variant = narrow ? 'mobile' : 'desktop';
  const base = `/demo-videos/${itemId.toLowerCase()}-${locale}${narrow ? '-m' : ''}`;
  const size = paidDemoVideoSize(itemId, locale, variant);

  useEffect(() => {
    const query = window.matchMedia(PAID_DEMO_NARROW_QUERY);
    const apply = () => setNarrow(query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      if (reduce.matches || userPaused.current) { element.pause(); setPlaying(false); }
      else void element.play().catch(() => setPlaying(false));
    };
    apply();
    reduce.addEventListener('change', apply);
    return () => reduce.removeEventListener('change', apply);
  }, [base]);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    userPaused.current = !element.paused;
    if (element.paused) void element.play().catch(() => setPlaying(false));
    else element.pause();
  };

  return <figure className="tp-paid-demo">
    <div className="tp-paid-demo-frame">
    <p className="tp-paid-demo-badge" aria-hidden="true"><SystemIcon name="play" size={16} />{copy.badge}</p>
    <video
      key={base}
      ref={video}
      className="tp-paid-demo-video"
      poster={`${base}.jpg`}
      width={size.width}
      height={size.height}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      aria-describedby={descriptionId}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    >
      <source src={`${base}.webm`} type="video/webm" />
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
    </div>
    <figcaption className="tp-paid-demo-caption">
      <span>{copy.caption} <span id={descriptionId} className="tp-visually-hidden">{description}</span></span>
      <SystemButton size="small" variant="quiet" leadingIcon={<SystemIcon name={playing ? 'pause' : 'play'} />} onClick={toggle}>{playing ? copy.pause : copy.play}</SystemButton>
    </figcaption>
  </figure>;
}
