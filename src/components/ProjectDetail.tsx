import Image from 'next/image';
import type { Project } from '@/content/projects';
import { css } from 'styled-system/css';

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className={container}>
      <article className={detail}>
        <div className={cover} style={{ backgroundColor: project.color }}>
          <Image
            src={project.cover}
            alt={`${project.name} 대표 화면`}
            placeholder="blur"
            sizes="(min-width: 720px) 560px, 100vw"
            className={coverImage}
          />
        </div>
        <h1 className={name}>{project.name}</h1>
        <p className={summary}>{project.summary}</p>
        <dl className={meta}>
          {project.meta.map((m) => (
            <div key={m.label} className={metaRow}>
              <dt className={metaLabel}>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
        <ul className={links}>
          {project.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <h2 className={heading}>Screens</h2>
        <ul className={screens}>
          {project.screens.map((s, i) => (
            <li key={s.src} className={screen} style={{ backgroundColor: project.color }}>
              <Image
                src={s}
                alt={`${project.name} 화면 ${i + 1}`}
                placeholder="blur"
                sizes="(min-width: 720px) 560px, 100vw"
                className={screenImage}
              />
            </li>
          ))}
        </ul>
        <h2 className={heading}>What I did</h2>
        <ul className={notes}>
          {project.notes.map((n) => (
            <li key={n.did}>
              <p className={did}>{n.did}</p>
              <p className={noteDetail}>{n.detail}</p>
            </li>
          ))}
        </ul>
        {project.outro && <p className={outro}>{project.outro}</p>}
      </article>
    </div>
  );
}

// 창 끝에서 본문까지의 거리. Screens 줄을 창 양쪽 끝까지 넓힐 때 쓴다.
const container = css({ containerType: 'inline-size' });
const edge = 'calc((100cqw - min(token(sizes.text), 100cqw)) / 2 + token(spacing.24))';
const detail = css({ w: 'full', maxW: 'text', mx: 'auto', px: '24', pb: '80', wordBreak: 'keep-all' });
const cover = css({ mt: '24', rounded: 'md', overflow: 'hidden' });
const coverImage = css({ display: 'block', w: 'full', h: 'auto', aspectRatio: 'cover', objectFit: 'cover' });
const name = css({ mt: '40', fontSize: 'xl', fontWeight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' });
const summary = css({ mt: '8', fontSize: 'lg', lineHeight: 'relaxed', color: 'muted' });
const meta = css({
  display: 'grid',
  gap: '8',
  mt: '24',
  py: '16',
  borderYWidth: '1px',
  borderColor: 'ink/10',
  fontSize: 'sm',
});
// 이름 칸은 64로 고정하고 값 칸이 나머지를 채운다. 칸 나누기는 토큰으로 쓸 수 없다.
const metaRow = css({ display: 'grid', gridTemplateColumns: '[token(spacing.64) 1fr]', alignItems: 'baseline' });
const metaLabel = css({ color: 'muted' });
const heading = css({
  mt: '64',
  mb: '16',
  fontSize: 'sm',
  fontWeight: 'semibold',
  letterSpacing: 'wide',
  color: 'muted',
});
const screens = css({
  display: 'flex',
  gap: '16',
  mx: `[calc(${edge} * -1)]`,
  px: `[${edge}]`,
  pb: '16',
  overflowX: 'auto',
  scrollSnapType: 'x',
  // 막대가 다니는 홈을 본문 폭으로 줄인다. Firefox는 홈을 줄일 수 없어 얇게만 한다.
  // 창에서 물려받은 scrollbar-color가 있으면 Chrome이 아래 webkit 규칙을 무시해서 되돌린다.
  scrollbarColor: 'auto',
  '&::-webkit-scrollbar': { h: 'scrollbar' },
  '&::-webkit-scrollbar-track': { mx: `[${edge}]`, bg: 'transparent' },
  '&::-webkit-scrollbar-thumb': { rounded: 'full', bg: 'scrollbar' },
  '@supports not selector(::-webkit-scrollbar)': {
    scrollbarWidth: 'thin',
    // 막대 색과 홈 색을 한 값에 같이 적는 속성이라 토큰 하나로 쓸 수 없다.
    scrollbarColor: '[token(colors.scrollbar) transparent]',
  },
  scrollPaddingInlineStart: `[${edge}]`,
});
const screen = css({ flexShrink: '0', rounded: 'md', overflow: 'hidden', scrollSnapAlign: 'start' });
const screenImage = css({ display: 'block', w: 'auto', h: 'shot' });
const notes = css({ display: 'grid', gap: '24' });
const did = css({ fontSize: 'lg', fontWeight: 'semibold', lineHeight: 'tight' });
const noteDetail = css({ mt: '4', fontSize: 'md', lineHeight: 'relaxed', color: 'muted' });
const outro = css({ mt: '40', fontSize: 'md', lineHeight: 'relaxed', color: 'muted' });
const links = css({ display: 'flex', gap: '16', mt: '24', fontSize: 'md' });
