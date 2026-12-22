import Link from 'next/link';
import Orbit from '@/components/Orbit';
import { css } from 'styled-system/css';

export default function NotFound() {
  return (
    <main className={page}>
      <div className={stage}>
        <Orbit />
      </div>
      <h1 className={title}>찾는 페이지가 없습니다.</h1>
      <Link href="/" className={home}>
        홈으로
      </Link>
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
const title = css({ fontSize: 'xl', fontWeight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' });
const home = css({ mt: '16', fontSize: 'md' });
