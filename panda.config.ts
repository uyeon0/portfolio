import { defineConfig } from '@pandacss/dev';

// strictTokens라서 theme에 정의한 토큰 밖의 값은 타입 오류가 난다.
export default defineConfig({
  // preset-panda(기본 색·크기 묶음)는 쓰지 않는다.
  presets: ['@pandacss/preset-base'],
  preflight: true,
  include: ['./src/**/*.{ts,tsx}'],
  exclude: [],
  outdir: 'styled-system',
  strictTokens: true,

  globalCss: {
    html: { scrollBehavior: 'smooth' },
    'html:has(dialog[open])': { overflow: 'hidden' },
    body: {
      fontFamily: 'body',
      color: 'white',
      minHeight: '100vh',
      WebkitFontSmoothing: 'antialiased',
      background: 'ground',
    },
    // 바탕에 까는 종이 입자. 글과 그림 뒤에 깔린다.
    'body::before': {
      content: '""',
      position: 'fixed',
      inset: '0',
      zIndex: '-1',
      pointerEvents: 'none',
      backgroundImage: '[url(/grain.svg)]',
      mixBlendMode: 'soft-light',
    },
    '::selection': { background: 'lemon/70' },
    a: {
      color: 'inherit',
      textDecorationLine: 'underline',
      textUnderlineOffset: '4px',
      textDecorationThickness: '1px',
      textDecorationColor: 'underline',
      transition: 'text-decoration-color token(durations.fast)',
    },
    'a:hover': { textDecorationColor: 'lemon', textDecorationThickness: '3px' },
    // 키보드 포커스: 모든 요소에 레몬 2px 선 하나
    ':focus-visible': { outline: '2px solid token(colors.lemon)', outlineOffset: '4px' },
  },

  theme: {
    semanticTokens: {
      colors: {
        // 흐린 글자. 바탕 위(흰 글자)와 창 안(진한 글자) 모두에서 글자색을 따라 흐려진다.
        muted: { value: 'color-mix(in srgb, currentColor 85%, transparent)' },
        // 링크 밑줄
        underline: { value: 'color-mix(in srgb, currentColor 35%, transparent)' },
        // 스크롤바 막대
        scrollbar: { value: 'color-mix(in srgb, {colors.ink} 20%, transparent)' },
      },
    },
    breakpoints: { md: '720px' },
    tokens: {
      colors: {
        ink: { value: '#222222' }, // 글자
        white: { value: '#ffffff' }, // 면
        lemon: { value: '#ffd84d' }, // 강조
        ground: { value: '#4d7090' }, // 바탕
        paper: { value: '#f3f3f1' }, // 창 틀
        // 브라우저 창 신호등
        light: {
          close: { value: '#ff5f57' },
          zoom: { value: '#28c840' },
        },
        transparent: { value: 'transparent' },
        current: { value: 'currentColor' },
      },
      fonts: {
        body: { value: '"SUIT Variable", -apple-system, sans-serif' },
      },
      fontSizes: {
        sm: { value: '13px' },
        md: { value: '15px' },
        lg: { value: '17px' },
        xl: { value: '22px' },
      },
      fontWeights: {
        regular: { value: '400' },
        medium: { value: '500' },
        semibold: { value: '600' },
        bold: { value: '700' },
      },
      spacing: {
        0: { value: '0' },
        4: { value: '4px' },
        8: { value: '8px' },
        16: { value: '16px' },
        24: { value: '24px' },
        40: { value: '40px' },
        64: { value: '64px' },
        80: { value: '80px' },
        120: { value: '120px' },
        // 브라우저 창 모양: 탭 사이 틈
        browser: { gap: { value: '2px' } },
      },
      aspectRatios: {
        cover: { value: '16 / 10' },
      },
      radii: {
        0: { value: '0' },
        sm: { value: '8px' }, // 작은 모서리
        md: { value: '16px' }, // 큰 모서리
        full: { value: '9999px' }, // 알약, 원형
      },
      lineHeights: {
        tight: { value: '1.45' }, // 제목, 짧은 글
        relaxed: { value: '1.65' }, // 긴 글
      },
      letterSpacings: {
        tight: { value: '-0.025em' }, // 큰 글자
        normal: { value: '0' }, // 작은 글자
        wide: { value: '0.02em' }, // 섹션 제목
      },
      shadows: {
        line: { value: '0 0 0 0.5px rgba(29, 51, 70, 0.15)' }, // 테두리 대신 얇은 선
        chalk: { value: 'inset 0 0 0 1px rgba(255, 255, 255, 0.72)' }, // 바탕 위 흰 테두리
        float: { value: '0 20px 40px -30px rgba(29, 51, 70, 0.4)' }, // 카드·창 아래 옅은 그림자
        window: { value: '0 40px 90px -30px rgba(34, 34, 34, 0.5), 0 0 0 0.5px rgba(34, 34, 34, 0.25)' },
      },
      sizes: {
        text: { value: '560px' }, // 본문 폭
        grid: { value: '820px' }, // 작업 그리드
        window: { value: '1040px' }, // 작업 창
        shot: { value: '320px' }, // 창 안 Screens 이미지 높이
        scrollbar: { value: '6px' }, // 가로 스크롤바 굵기
        full: { value: '100%' },
        screen: { value: '100svh' }, // 휴대폰 주소창까지 고려한 화면 높이
        0: { value: '0' },
        // 브라우저 창 모양 치수(실제 브라우저 비율을 따름)
        browser: {
          bar: { value: '40px' }, // 탭 줄, 주소 줄 높이
          tab: { value: '32px' },
          button: { value: '28px' }, // 새 탭·뒤로·앞으로 버튼, 주소 칸 높이
          close: { value: '16px' },
          icon: { value: '14px' },
          light: { value: '12px' },
          tabMax: { value: '200px' },
          tabMaxSm: { value: '150px' }, // 휴대폰
          tile: { value: '150px' }, // 새 탭 바로가기 칸
        },
      },
      opacity: {
        0: { value: '0' },
        1: { value: '1' },
      },
      durations: {
        fast: { value: '0.15s' }, // 마우스를 올리는 것처럼 작은 반응
        normal: { value: '0.3s' }, // 화면 일부가 바뀌는 것
        slow: { value: '0.42s' },
      },
      easings: {
        out: { value: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      },
      blurs: {
        sm: { value: '2px' },
        md: { value: '10px' }, // 스크롤했을 때 메뉴 배경
      },
    },
  },
});
