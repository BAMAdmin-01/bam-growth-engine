'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const scrollPrefix = 'bam-scroll:';
let scrollLocked = false;
let scrollLockTimer = 0;

function lockScrollSave(ms = 450): void {
  scrollLocked = true;
  window.clearTimeout(scrollLockTimer);
  scrollLockTimer = window.setTimeout(() => {
    scrollLocked = false;
  }, ms);
}

interface BamHistoryState {
  bamScrollId?: string;
}

function historyState(): BamHistoryState {
  const current = window.history.state;
  return current && typeof current === 'object' ? (current as BamHistoryState) : {};
}

function scrollId(): string {
  const state = historyState();
  if (state.bamScrollId) return state.bamScrollId;
  const id = crypto.randomUUID();
  window.history.replaceState({ ...state, bamScrollId: id }, '');
  return id;
}

function pathKey(): string {
  return `${scrollPrefix}path:${window.location.pathname}${window.location.search}`;
}

function saveScroll(): void {
  if (scrollLocked) return;
  try {
    const y = String(window.scrollY);
    sessionStorage.setItem(`${scrollPrefix}${scrollId()}`, y);
    sessionStorage.setItem(pathKey(), y);
  } catch {
    /* Private mode can block sessionStorage. */
  }
}

function readSavedScroll(): number {
  try {
    const byHistory = sessionStorage.getItem(`${scrollPrefix}${scrollId()}`);
    if (byHistory != null) return Number(byHistory) || 0;
    const byPath = sessionStorage.getItem(pathKey());
    return byPath ? Number(byPath) || 0 : 0;
  } catch {
    return 0;
  }
}

function jumpTo(y: number): void {
  const apply = () => window.scrollTo({ top: y, left: 0, behavior: 'auto' });
  apply();
  requestAnimationFrame(apply);
  window.setTimeout(apply, 40);
  window.setTimeout(apply, 160);
  window.setTimeout(apply, 320);
}

function scrollToHash(hash: string): boolean {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return false;
  const node = document.getElementById(id);
  if (!node) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  return true;
}

function isInternalHref(anchor: HTMLAnchorElement): URL | null {
  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('sms:')) {
    return null;
  }
  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname.startsWith('/api/')) return null;
  return url;
}

export function NavigationClient() {
  const router = useRouter();
  const pathname = usePathname();
  const popping = useRef(false);
  const ready = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const updateOffset = () => {
      const header = document.querySelector('header');
      const desktop = window.matchMedia('(min-width: 768px)').matches;
      const height = desktop && header ? Math.round(header.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--bam-header-offset', `${height}px`);
    };
    updateOffset();
    window.addEventListener('resize', updateOffset);

    const onScroll = () => saveScroll();
    const onPop = () => {
      popping.current = true;
      lockScrollSave();
      window.setTimeout(() => {
        const hash = window.location.hash;
        if (hash && scrollToHash(hash)) return;
        jumpTo(readSavedScroll());
      }, 0);
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      popping.current = true;
      const hash = window.location.hash;
      if (hash && scrollToHash(hash)) return;
      jumpTo(readSavedScroll());
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('a')) saveScroll();
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      const url = isInternalHref(anchor);
      if (!url) return;
      const samePage =
        url.pathname === window.location.pathname && url.search === window.location.search;
      if (samePage && url.hash) {
        event.preventDefault();
        window.history.pushState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
        scrollToHash(url.hash);
        return;
      }
      saveScroll();
      lockScrollSave();
      if (anchor.dataset.bamClientNav === '1') return;
      event.preventDefault();
      router.push(`${url.pathname}${url.search}${url.hash}`);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', onPop);
    window.addEventListener('pageshow', onPageShow);
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('resize', updateOffset);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('pageshow', onPageShow);
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('click', onClick);
    };
  }, [router]);

  useEffect(() => {
    const header = document.querySelector('header');
    const desktop = window.matchMedia('(min-width: 768px)').matches;
    const height = desktop && header ? Math.round(header.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--bam-header-offset', `${height}px`);

    const hash = window.location.hash;
    if (!ready.current) {
      ready.current = true;
      if (hash) {
        requestAnimationFrame(() => scrollToHash(hash));
        window.setTimeout(() => scrollToHash(hash), 80);
      }
      return;
    }

    if (popping.current) {
      popping.current = false;
      lockScrollSave();
      if (hash) {
        requestAnimationFrame(() => scrollToHash(hash));
        window.setTimeout(() => scrollToHash(hash), 80);
        return;
      }
      jumpTo(readSavedScroll());
      return;
    }

    if (hash) {
      requestAnimationFrame(() => {
        if (!scrollToHash(hash)) jumpTo(0);
      });
      window.setTimeout(() => scrollToHash(hash), 80);
      return;
    }

    lockScrollSave();
    jumpTo(0);
  }, [pathname]);

  return null;
}
