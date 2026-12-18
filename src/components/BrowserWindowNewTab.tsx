import Image from 'next/image';
import { projects } from '@/content/projects';
import { css } from 'styled-system/css';

export default function BrowserWindowNewTab({ onPick }: { onPick: (slug: string) => void }) {
  return (
    <div className={newTab}>
      <ul className={tiles}>
        {projects.map((p) => (
          <li key={p.slug}>
            <button type="button" className={tile} onClick={() => onPick(p.slug)}>
              <span className={thumb} style={{ backgroundColor: p.color }}>
                <Image src={p.cover} alt="" placeholder="blur" sizes="150px" className={thumbImage} />
              </span>
              <span className={name}>{p.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const newTab = css({ display: 'grid', placeItems: 'center', minH: 'full', p: '40' });
const tiles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24' });
const tile = css({
  display: 'block',
  w: 'browser.tile',
  p: '8',
  rounded: 'md',
  textAlign: 'center',
  cursor: 'pointer',
  transitionProperty: 'background-color',
  transitionDuration: 'fast',
  _hover: { bg: 'paper' },
});
const thumb = css({ display: 'block', rounded: 'sm', overflow: 'hidden' });
const thumbImage = css({ display: 'block', w: 'full', h: 'auto', aspectRatio: 'cover', objectFit: 'cover' });
const name = css({
  display: 'block',
  mt: '8',
  fontSize: 'sm',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
