import { track } from '../lib/analytics';

const page = location.pathname;

// ── Links not already tagged with data-umami-event ──────────────────────────
document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!link || link.hasAttribute('data-umami-event')) return;
    const url = new URL(link.href, location.href);

    if (url.protocol === 'mailto:') {
        track('contact-click', { method: 'email', page });
    } else if (/\.(pdf|zip)$/i.test(url.pathname)) {
        track('file-download', { file: url.pathname, page });
    } else if (url.origin !== location.origin && url.protocol.startsWith('http')) {
        track('outbound-click', { host: url.hostname, url: url.href, page });
    }
});

// ── Scroll depth ────────────────────────────────────────────────────────────
const depthsSeen = new Set<number>();
addEventListener(
    'scroll',
    () => {
        const scrollable = document.documentElement.scrollHeight - innerHeight;
        if (scrollable <= 0) return;
        const percent = (scrollY / scrollable) * 100;
        for (const mark of [25, 50, 75, 100]) {
            if (percent >= Math.min(mark, 97) && !depthsSeen.has(mark)) {
                depthsSeen.add(mark);
                track('scroll-depth', { depth: mark, page });
            }
        }
    },
    { passive: true },
);

// ── Engaged time (only counts while the tab is visible) ─────────────────────
let seconds = 0;
const timeMarks = new Set([30, 60, 120, 300]);
const timer = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    seconds++;
    if (timeMarks.has(seconds)) track('time-on-page', { seconds, page });
    if (seconds >= 300) clearInterval(timer);
}, 1000);

// ── Which write-up sections people actually reach ───────────────────────────
const headings = document.querySelectorAll<HTMLElement>('.prose h2[id], .prose h3[id]');
if (headings.length) {
    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                observer.unobserve(entry.target);
                track('section-reached', { section: entry.target.id, page });
            }
        },
        { rootMargin: '0px 0px -60% 0px' },
    );
    headings.forEach((heading) => observer.observe(heading));
}

// ── Self-hosted <video>: 'play' doesn't bubble, so listen in the capture phase
const playedVideos = new WeakSet<HTMLVideoElement>();
document.addEventListener(
    'play',
    (event) => {
        const video = event.target;
        if (!(video instanceof HTMLVideoElement)) return;
        if (video.hasAttribute('data-loop') || playedVideos.has(video)) return; // skip ambient loops
        playedVideos.add(video);
        track('video-play', { video: video.getAttribute('aria-label') ?? video.currentSrc, provider: 'native', page });
    },
    true,
);

// ── YouTube embeds ──────────────────────────────────────────────────────────
// Cross-origin iframes can't be inspected, but clicking into one moves focus to it
// and blurs the window. That's a good proxy for "started interacting" (play button).
const playedEmbeds = new WeakSet<HTMLIFrameElement>();
addEventListener('blur', () => {
    setTimeout(() => {
        const active = document.activeElement;
        if (!(active instanceof HTMLIFrameElement) || !active.src.includes('youtube-nocookie.com')) return;
        if (playedEmbeds.has(active)) return;
        playedEmbeds.add(active);
        track('video-play', { video: active.title, provider: 'youtube', page });
    }, 0);
});