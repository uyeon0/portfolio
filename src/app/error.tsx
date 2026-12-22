'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import Notice from '@/components/Notice';
import { css } from 'styled-system/css';

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <Notice title="페이지를 보여 주지 못했습니다.">
      <button type="button" className={again} onClick={() => retry()}>
        다시 시도
      </button>
      <Link href="/">홈으로</Link>
    </Notice>
  );
}

// 옆의 링크와 같은 모양으로 보이게 한다.
const again = css({
  color: 'inherit',
  textDecorationLine: 'underline',
  textUnderlineOffset: '4px',
  textDecorationThickness: '1px',
  textDecorationColor: 'underline',
  cursor: 'pointer',
  _hover: { textDecorationColor: 'lemon', textDecorationThickness: '3px' },
});
