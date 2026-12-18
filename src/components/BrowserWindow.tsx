'use client';

import { ChevronLeft, ChevronRight, Circle, Maximize2, Minimize2, Minus, Plus, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type MouseEvent, type ReactNode, type SyntheticEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import BrowserWindowNewTab from '@/components/BrowserWindowNewTab';
import { projects } from '@/content/projects';
import { meta } from '@/content/site';
import { css, cx } from 'styled-system/css';
import { token } from 'styled-system/tokens';

type Props = { slug: string; mode: 'modal' | 'page'; details: Record<string, ReactNode> };

// 탭 id는 프로젝트 slug이거나, 새 탭이면 'new-1' 같은 값이다.
const NEW = 'new-';
const findProject = (id: string) => projects.find((p) => p.slug === id);
const pathOf = (id: string) => (findProject(id) ? `/projects/${id}` : '/projects');

const coverOf = (slug: string) => document.querySelector<HTMLElement>(`[data-cover="${slug}"]`);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ms = (value: string) => parseFloat(value) * 1000;
const motion = {
  open: { duration: ms(token('durations.slow')), easing: token('easings.out') },
  close: { duration: ms(token('durations.normal')), easing: token('easings.out') },
};

function morph(win: HTMLDialogElement, cover: HTMLElement, direction: 'open' | 'close') {
  const from = cover.getBoundingClientRect();
  const to = win.getBoundingClientRect();
  const frames: Keyframe[] = [
    {
      transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
      opacity: 0,
    },
    // 카드 근처에서만 투명해서 카드 커버와 창이 서로 겹치며 바뀐다.
    { opacity: 1, offset: 0.3 },
    { transform: 'none' },
  ];
  const backdrop: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
  const options: KeyframeAnimationOptions =
    direction === 'open' ? motion.open : { ...motion.close, direction: 'reverse', fill: 'forwards' };
  win.animate(backdrop, { ...options, pseudoElement: '::backdrop' });
  return win.animate(frames, options);
}

export default function BrowserWindow({ slug, mode, details }: Props) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const newTabCount = useRef(0);
  const closing = useRef(false);
  const [maximized, setMaximized] = useState(false);
  const [tabs, setTabs] = useState([slug]);
  const [current, setCurrent] = useState(slug);
  const currentProject = findProject(current);

  useEffect(() => {
    const win = dialog.current;
    if (!win) return;
    win.showModal();
    win.focus();
    // 뒤 바탕 흐림은 창이 자리를 잡은 뒤에 켠다.
    const settle = () => (win.dataset.settled = '');
    const cover = coverOf(slug);
    if (mode === 'modal' && cover && !reducedMotion()) morph(win, cover, 'open').onfinish = settle;
    else settle();
    return () => win.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  }, [mode, slug]);

  useEffect(() => {
    document.title = currentProject ? `${currentProject.name} · ${meta.title}` : `Projects · ${meta.title}`;
  }, [currentProject]);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const leave = () => (mode === 'modal' ? router.back() : router.push('/projects'));
    const win = dialog.current;
    const cover = coverOf(current);
    if (!win || !cover || reducedMotion()) return leave();
    delete win.dataset.settled;
    flushSync(() => setMaximized(false));
    morph(win, cover, 'close').finished.then(leave);
  };

  const handleCancel = (e: SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    close();
  };

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close();
  };

  const toggleMaximized = () => setMaximized((m) => !m);

  // 탭을 바꿔도 뒤로 가기 기록은 쌓지 않고 주소만 바꾼다.
  const show = (id: string) => {
    setCurrent(id);
    window.history.replaceState(null, '', pathOf(id));
  };

  const openNewTab = () => {
    const id = `${NEW}${++newTabCount.current}`;
    setTabs((t) => [...t, id]);
    show(id);
  };

  const closeTab = (id: string) => {
    const rest = tabs.filter((t) => t !== id);
    if (rest.length === 0) return close();
    setTabs(rest);
    if (id === current) show(rest[Math.max(0, tabs.indexOf(id) - 1)]);
  };

  // 새 탭에서 고른 프로젝트가 이미 열려 있으면 그 탭으로 가고, 아니면 새 탭이 그 프로젝트가 된다.
  const pick = (picked: string) => {
    setTabs((t) => (t.includes(picked) ? t.filter((x) => x !== current) : t.map((x) => (x === current ? picked : x))));
    show(picked);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={currentProject?.name ?? '새 탭'}
      tabIndex={-1}
      data-maximized={maximized || undefined}
      className={windowBox}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className={tabBar}>
        <div className={cx(lights, 'group')}>
          <button type="button" aria-label="창 닫기" className={cx(light, closeLight)} onClick={close}>
            <X size={8} strokeWidth={3} className={lightIcon} aria-hidden />
          </button>
          <button type="button" aria-label="최소화" className={light} disabled>
            <Minus size={8} strokeWidth={3} className={lightIcon} aria-hidden />
          </button>
          <button
            type="button"
            aria-label={maximized ? '원래 크기로' : '화면 가득'}
            className={cx(light, zoomLight)}
            onClick={toggleMaximized}
          >
            {maximized ? (
              <Minimize2 size={8} strokeWidth={3} className={lightIcon} aria-hidden />
            ) : (
              <Maximize2 size={8} strokeWidth={3} className={lightIcon} aria-hidden />
            )}
          </button>
        </div>
        <div className={tabArea}>
          <div role="tablist" className={tabList}>
            {tabs.map((id) => {
              const p = findProject(id);
              return (
                <div key={id} data-current={id === current || undefined} className={tab}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={id === current}
                    className={tabButton}
                    onClick={() => show(id)}
                  >
                    {p && (
                      <Circle
                        className={tabIcon}
                        style={{ color: p.color }}
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden
                      />
                    )}
                    <span className={tabName}>{p?.name ?? '새 탭'}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`${p?.name ?? '새 탭'} 탭 닫기`}
                    className={tabClose}
                    onClick={() => closeTab(id)}
                  >
                    <X size={12} strokeWidth={1.5} aria-hidden />
                  </button>
                </div>
              );
            })}
          </div>
          <button type="button" aria-label="새 탭" className={newTabButton} onClick={openNewTab}>
            <Plus size={16} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>
      <div className={addressBar}>
        <button type="button" aria-label="뒤로" className={navButton} disabled>
          <ChevronLeft size={16} strokeWidth={1.5} aria-hidden />
        </button>
        <button type="button" aria-label="앞으로" className={navButton} disabled>
          <ChevronRight size={16} strokeWidth={1.5} aria-hidden />
        </button>
        <p className={address}>
          {meta.host}
          {pathOf(current)}
        </p>
      </div>
      {tabs.map((id) => (
        <div key={id} role="tabpanel" hidden={id !== current} className={page}>
          {findProject(id) ? details[id] : <BrowserWindowNewTab onPick={pick} />}
        </div>
      ))}
    </dialog>
  );
}

const windowBox = css({
  _open: { display: 'flex' },
  flexDirection: 'column',
  inset: { base: '8', md: '40' },
  w: 'auto',
  h: 'auto',
  maxW: 'window',
  maxH: 'none',
  m: 'auto',
  p: '0',
  borderWidth: '0',
  rounded: 'md',
  overflow: 'hidden',
  bg: 'white',
  color: 'ink',
  boxShadow: 'window',
  transformOrigin: 'top left',
  outline: 'none',
  _backdrop: { bg: 'ink/18' },
  '&[data-settled]': { _backdrop: { backdropFilter: 'auto', backdropBlur: 'sm' } },
  '&[data-maximized]': { inset: '0', maxW: 'none', rounded: '0' },
});
const tabBar = css({ display: 'flex', alignItems: 'flex-end', gap: '16', h: 'browser.bar', px: '16', bg: 'paper' });
const lights = css({ display: 'flex', flexShrink: '0', alignItems: 'center', gap: '8', h: 'browser.tab' });
const light = css({
  display: 'grid',
  placeItems: 'center',
  w: 'browser.light',
  h: 'browser.light',
  rounded: 'full',
  bg: 'ink/15',
  cursor: 'pointer',
  _disabled: { cursor: 'default' },
});
const lightIcon = css({ color: 'ink/60', opacity: '0', _groupHover: { opacity: '1' } });
const closeLight = css({ 'dialog:hover &': { bg: 'light.close' }, _focusVisible: { bg: 'light.close' } });
const zoomLight = css({ 'dialog:hover &': { bg: 'light.zoom' }, _focusVisible: { bg: 'light.zoom' } });
const tabArea = css({ display: 'flex', alignItems: 'flex-end', gap: '4', minW: '0' });
const tabList = css({ display: 'flex', gap: 'browser.gap', minW: '0' });
const tab = css({
  display: 'flex',
  flexShrink: '1',
  alignItems: 'center',
  minW: '0',
  w: { base: 'browser.tabMaxSm', md: 'browser.tabMax' },
  h: 'browser.tab',
  pr: '8',
  roundedTop: 'sm',
  fontSize: 'sm',
  color: 'muted',
  _hover: { bg: 'white/50' },
  '&[data-current]': { bg: 'white', color: 'ink' },
});
const tabButton = css({
  flex: '1',
  display: 'flex',
  alignItems: 'center',
  gap: '8',
  minW: '0',
  h: 'full',
  pl: '8',
  pr: '4',
  cursor: 'pointer',
});
const tabIcon = css({ flexShrink: '0', w: 'browser.icon', h: 'browser.icon' });
const tabName = css({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' });
const tabClose = css({
  flexShrink: '0',
  display: 'grid',
  placeItems: 'center',
  w: 'browser.close',
  h: 'browser.close',
  rounded: 'full',
  color: 'muted',
  cursor: 'pointer',
  _hover: { bg: 'ink/10' },
});
const newTabButton = css({
  flexShrink: '0',
  display: 'grid',
  placeItems: 'center',
  w: 'browser.tab',
  h: 'browser.tab',
  rounded: 'full',
  color: 'muted',
  cursor: 'pointer',
  _hover: { bg: 'white/50' },
});
const addressBar = css({ display: 'flex', alignItems: 'center', gap: '4', h: 'browser.bar', px: '8' });
const navButton = css({
  display: 'grid',
  placeItems: 'center',
  w: 'browser.button',
  h: 'browser.button',
  color: 'ink/35',
});
const address = css({
  flex: '1',
  display: 'flex',
  alignItems: 'center',
  h: 'browser.button',
  px: '16',
  rounded: 'full',
  bg: 'paper',
  fontSize: 'sm',
  color: 'muted',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
});
const page = css({
  flex: '1',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  scrollbarWidth: 'thin',
  // 막대 색과 홈 색을 한 값에 같이 적는 속성이라 토큰 하나로 쓸 수 없다.
  scrollbarColor: '[token(colors.scrollbar) transparent]',
});
