'use client';

import { useRouter } from 'next/navigation';
import { type MouseEvent, type ReactNode, type SyntheticEvent, useEffect, useRef, useState } from 'react';
import type { Project } from '@/content/projects';
import { meta } from '@/content/site';
import { css, cx } from 'styled-system/css';

type Props = { project: Project; mode: 'modal' | 'page'; children: ReactNode };

export default function BrowserWindow({ project, mode, children }: Props) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
    dialog.current?.focus();
  }, []);

  const close = () => (mode === 'modal' ? router.back() : router.push('/projects'));

  const handleCancel = (e: SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    close();
  };

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close();
  };

  const toggleMaximized = () => setMaximized((m) => !m);

  return (
    <dialog
      ref={dialog}
      aria-label={project.name}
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
        <div className={tab}>
          <span className={tabIcon} style={{ backgroundColor: project.color }} />
          <span className={tabName}>{project.name}</span>
        </div>
      </div>
      <div className={addressBar}>
        <button type="button" aria-label="뒤로" className={navButton} disabled>
          ‹
        </button>
        <button type="button" aria-label="앞으로" className={navButton} disabled>
          ›
        </button>
        <p className={address}>
          {meta.host}/projects/{project.slug}
        </p>
      </div>
      <div className={page}>{children}</div>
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
const lights = css({ display: 'flex', gap: '8', alignSelf: 'center' });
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
const tab = css({
  display: 'flex',
  alignItems: 'center',
  gap: '8',
  minW: '0',
  maxW: { base: 'browser.tabMaxSm', md: 'browser.tabMax' },
  h: 'browser.tab',
  px: '16',
  roundedTop: 'sm',
  bg: 'white',
  fontSize: 'sm',
});
const tabIcon = css({ flexShrink: '0', w: 'browser.icon', h: 'browser.icon', rounded: 'full' });
const tabName = css({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' });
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
