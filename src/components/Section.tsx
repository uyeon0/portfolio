import type { ReactNode } from 'react';
import { css, cva } from 'styled-system/css';

type Props = {
  title: string;
  width?: 'text' | 'grid';
  children: ReactNode;
};

export default function Section({ title, width = 'text', children }: Props) {
  return (
    <section className={section({ width })}>
      <h2 className={heading}>{title}</h2>
      {children}
    </section>
  );
}

const section = cva({
  base: { w: 'full', mx: 'auto', px: '24', textAlign: 'center' },
  variants: { width: { text: { maxW: 'text' }, grid: { maxW: 'grid' } } },
});
const heading = css({ fontSize: 'sm', fontWeight: 'semibold', letterSpacing: 'wide', color: 'muted', mb: '40' });
