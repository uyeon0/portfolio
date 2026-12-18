'use client';

import { useRouter } from 'next/navigation';
import { type MouseEvent, type ReactNode, type SyntheticEvent, useEffect, useRef, useState } from 'react';
import BrowserWindowNewTab from '@/components/BrowserWindowNewTab';
import { projects } from '@/content/projects';
import { meta } from '@/content/site';
import { css, cx } from 'styled-system/css';

type Props = { slug: string; mode: 'modal' | 'page'; details: Record<string, ReactNode> };

// 탭 id는 프로젝트 slug이거나, 새 탭이면 'new-1' 같은 값이다.
const NEW = 'new-';
const findProject = (id: string) => projects.find((p) => p.slug === id);
const pathOf = (id: string) => (findProject(id) ? `/projects/${id}` : '/projects');

export default function BrowserWindow({ slug, mode, details }: Props) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const newTabCount = useRef(0);
  const [maximized, setMaximized] = useState(false);
  const [tabs, setTabs] = useState([slug]);
  const [current, setCurrent] = useState(slug);
  const currentProject = findProject(current);

  useEffect(() => {
    dialog.current?.showModal();
    dialog.current?.focus();
  }, []);

  useEffect(() => {
    document.title = currentProject ? `${currentProject.name} · ${meta.title}` : `Projects · ${meta.title}`;
  }, [currentProject]);

  const close = () => (mode === 'modal' ? router.back() : router.push('/projects'));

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
        <div className={lights}>
          <button type="button" aria-label="창 닫기" className={cx(light, closeLight)} onClick={close} />
          <button type="button" aria-label="최소화" className={light} disabled />
          <button
            type="button"
            aria-label={maximized ? '원래 크기로' : '화면 가득'}
            className={cx(light, zoomLight)}
            onClick={toggleMaximized}
          />
        </div>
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
                  {p && <span className={tabIcon} style={{ backgroundColor: p.color }} />}
                  <span className={tabName}>{p?.name ?? '새 탭'}</span>
                </button>
                <button
                  type="button"
                  aria-label={`${p?.name ?? '새 탭'} 탭 닫기`}
                  className={tabClose}
                  onClick={() => closeTab(id)}
                >
                  <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true">
                    <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
        <button type="button" aria-label="새 탭" className={newTabButton} onClick={openNewTab}>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className={addressBar}>
        <button type="button" aria-label="뒤로" className={navButton} disabled>
          ‹
        </button>
        <button type="button" aria-label="앞으로" className={navButton} disabled>
          ›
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
  boxShadow: 'float',
  outline: 'none',
  _backdrop: { bg: 'ink/40' },
  '&[data-maximized]': { inset: '0', maxW: 'none', rounded: '0' },
});
const tabBar = css({ display: 'flex', alignItems: 'flex-end', gap: '16', h: 'browser.bar', px: '16', bg: 'paper' });
const lights = css({ display: 'flex', flexShrink: '0', alignItems: 'center', gap: '8', h: 'browser.tab' });
const light = css({
  w: 'browser.light',
  h: 'browser.light',
  rounded: 'full',
  bg: 'ink/15',
  cursor: 'pointer',
  _disabled: { cursor: 'default' },
});
const closeLight = css({ bg: 'light.close' });
const zoomLight = css({ bg: 'light.zoom' });
const tabList = css({ display: 'flex', gap: 'browser.gap', minW: '0' });
const tab = css({
  display: 'flex',
  alignItems: 'center',
  minW: '0',
  maxW: { base: 'browser.tabMaxSm', md: 'browser.tabMax' },
  h: 'browser.tab',
  pr: '8',
  roundedTop: 'sm',
  fontSize: 'sm',
  color: 'muted',
  _hover: { bg: 'white/50' },
  '&[data-current]': { bg: 'white', color: 'ink' },
});
const tabButton = css({
  display: 'flex',
  alignItems: 'center',
  gap: '8',
  minW: '0',
  h: 'full',
  pl: '16',
  pr: '4',
  cursor: 'pointer',
});
const tabIcon = css({ flexShrink: '0', w: 'browser.icon', h: 'browser.icon', rounded: 'full' });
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
const navButton = css({ w: 'browser.button', h: 'browser.button', fontSize: 'lg', color: 'ink/35' });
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
  scrollbarColor: '[token(colors.scrollbar) transparent]',
});
