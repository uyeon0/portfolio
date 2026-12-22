import type { ReactNode } from 'react';
import Orbit from '@/components/Orbit';
import { css } from 'styled-system/css';

// 404와 에러 화면. 첫 화면의 궤도 아래에 안내 한 줄과 이동할 곳을 둔다.
export default function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className={page}>
      <div className={stage}>
        <Orbit />
      </div>
      <h1 className={heading}>{title}</h1>
      <div className={actions}>{children}</div>
    </main>
  );
}

const page = css({
  // 메뉴와 footer 사이에서 내용이 화면 가운데에 오게 한다.
  minH: 'screen',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  px: '24',
  py: '120',
  textAlign: 'center',
});
// 궤도 그림의 비율(560:420)대로 자리를 잡는다. 그림 크기라 토큰 밖 값을 쓴다.
const stage = css({ position: 'relative', w: 'full', h: '[min(420px, calc((100vw - 16px) * 0.75))]', mb: '40' });
const heading = css({ fontSize: 'xl', fontWeight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' });
const actions = css({ display: 'flex', gap: '16', mt: '16', fontSize: 'md' });
