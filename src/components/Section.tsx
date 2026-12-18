import type { ReactNode } from 'react';
import { css } from 'styled-system/css';

type Props = {
  title: string;
  children: ReactNode;
};

export default function Section({ title, children }: Props) {
  return (
    <section className={section}>
      <h2 className={heading}>{title}</h2>
      {children}
    </section>
  );
}

const section = css({ w: 'full', maxW: 'text', mx: 'auto', px: '24', textAlign: 'center' });
const heading = css({ fontSize: 'sm', fontWeight: 'semibold', letterSpacing: 'wide', color: 'muted', mb: '40' });
