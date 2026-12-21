import type { StaticImageData } from 'next/image';
import exampleAScreen1 from './images/example-a-screen-1.webp';
import exampleAScreen2 from './images/example-a-screen-2.webp';
import exampleAScreen3 from './images/example-a-screen-3.webp';
import exampleA from './images/example-a.webp';
import exampleBScreen1 from './images/example-b-screen-1.webp';
import exampleBScreen2 from './images/example-b-screen-2.webp';
import exampleBScreen3 from './images/example-b-screen-3.webp';
import exampleB from './images/example-b.webp';
import exampleCScreen1 from './images/example-c-screen-1.webp';
import exampleCScreen2 from './images/example-c-screen-2.webp';
import exampleCScreen3 from './images/example-c-screen-3.webp';
import exampleC from './images/example-c.webp';

export type Project = {
  slug: string;
  name: string;
  year: number;
  color: string;
  cover: StaticImageData;
  featured: boolean;
  summary: string;
  meta: { label: string; value: string }[];
  screens: StaticImageData[];
  notes: { did: string; detail: string }[];
  outro: string;
  links: { label: string; href: string }[];
};

const example = {
  summary: '무엇을 만들었는지 한두 문장으로 쓰는 자리예요. 누가 어떤 상황에서 쓰는 제품인지 적어요.',
  meta: [
    { label: '기간', value: '2026.10 — 12' },
    { label: '인원', value: '1명' },
    { label: '역할', value: '기획 · 개발' },
    { label: '형태', value: '웹 앱' },
  ],
  notes: [
    {
      did: '예시: 목록이 느려서, 화면에 보이는 것만 먼저 불러오게 바꿨어요.',
      detail: '처음 뜨는 데 2.1초 걸리던 게 0.6초가 됐어요.',
    },
    {
      did: '예시: 공유까지 거치는 화면이 많아서 세 화면을 하나로 합쳤어요.',
      detail: '공유하려면 다섯 번 누르던 걸 두 번으로 줄였어요.',
    },
    {
      did: '예시: 같은 입력 오류가 자꾸 나서 검사 규칙을 한 곳에 모았어요.',
      detail: '얼마나 줄었는지는 아직 재 보지 못했어요.',
    },
  ],
  outro:
    '예시: 화면 코드 초안과 테스트는 AI에게 맡기고, 구조와 뺄 기능은 제가 정했어요. 다음에는 처음부터 잴 숫자를 정해 두려고 해요.',
  links: [
    { label: '서비스 보기', href: 'https://example.dev' },
    { label: 'GitHub', href: 'https://github.com/example' },
  ],
};

const list: Project[] = [
  {
    slug: 'moddo',
    name: 'MODDO',
    year: 2026,
    color: '#dcefe4',
    cover: exampleA,
    featured: true,
    summary:
      '모임이 끝난 뒤 정산하는 총무의 부담을 줄이는 서비스입니다. 지출을 참여자 수대로 나누고, 링크 하나로 정산을 공유합니다.',
    meta: [
      { label: '기간', value: '2025.01 — 2026.06' },
      { label: '인원', value: '6명 (프론트엔드 2, 백엔드 2, 디자인 2)' },
      { label: '역할', value: '프론트엔드' },
      { label: '형태', value: '모바일 웹' },
    ],
    screens: [exampleAScreen1, exampleAScreen2, exampleAScreen3],
    notes: [
      {
        did: '지출 입력과 모임 생성 흐름의 단계를 URL에 담는 구조로 통일했습니다.',
        detail:
          '지출 입력은 모든 단계가 같은 URL이라 뒤로가기를 누르면 진행한 단계가 모두 사라졌고, 모임 생성은 단계마다 경로와 저장소가 달라 흐름을 따라가기 어려웠습니다. 단계는 URL에, 입력값은 history state에 두는 방식으로 두 흐름을 맞췄습니다.',
      },
      {
        did: '지출 폼 여러 개를 하나의 폼으로 다루고, 검증 규칙을 Zod 스키마 하나로 모았습니다.',
        detail:
          '한 화면에 지출 폼이 여러 개 있고 폼마다 상태와 검증 코드가 따로 있어, 규칙을 고칠 때마다 놓치는 곳이 생겼습니다. 폼 목록을 useFieldArray로 다뤄 규칙을 한곳에서 관리합니다.',
      },
      {
        did: '공유 링크로 들어온 참여자의 상태 분기를 페이지 진입 전 loader에서 처리했습니다.',
        detail:
          '참여자는 로그인과 프로필 여부에 따라 다른 화면으로 가야 합니다. useEffect로 처리하면 화면이 먼저 그려진 뒤에 이동해서, 인증과 진입 조건은 페이지에 들어가기 전에 확인하도록 했습니다.',
      },
      {
        did: '에러 처리를 앱, 라우트, loader 단위의 Error Boundary로 나눠 한곳에 모았습니다.',
        detail:
          '화면마다 에러를 직접 처리해서 한 곳만 빠뜨려도 빈 화면이 남았습니다. 라우터가 라우트와 loader의 에러를 먼저 잡아 바깥 경계까지 오지 않아 경계를 셋으로 나눴고, 400과 409처럼 화면 안에서 안내할 에러는 따로 처리합니다.',
      },
      {
        did: '디자인 토큰을 semantic 토큰만 꺼내는 타입 안전한 API로 분리하고, 공통 컴포넌트를 다시 설계했습니다.',
        detail:
          '토큰이 styled-components 테마에 묶여 재사용이 어려웠고, 없는 토큰을 써도 오류 없이 색만 깨졌습니다. 공통 컴포넌트 23개를 다시 설계하고, 단순 치환은 Claude Code 스킬로 바뀔 곳을 먼저 검토한 뒤 2주 만에 앱 전체에 반영했습니다.',
      },
      {
        did: '개발 환경에서만 동작하는 MSW를 제안하고, 요청 단위로 실서버와 오갈 수 있게 했습니다.',
        detail:
          '요청마다 모킹 여부를 헤더로 정하고, 헤더가 없는 요청은 실서버로 그대로 보냅니다. 그래서 API가 배포된 뒤 발표까지 남은 3일 동안 모킹 API 12개를 실제 API로 바로 옮길 수 있었습니다.',
      },
    ],
    outro: '',
    links: [
      { label: '서비스 보기', href: 'https://moddo.kr' },
      { label: 'GitHub', href: 'https://github.com/moddo-kr/moddo-frontend' },
    ],
  },
  {
    ...example,
    slug: 'example-b',
    name: '예시 프로젝트 B',
    year: 2025,
    color: '#f7e4da',
    cover: exampleB,
    featured: true,
    screens: [exampleBScreen1, exampleBScreen2, exampleBScreen3],
  },
  {
    ...example,
    slug: 'example-c',
    name: '예시 프로젝트 C',
    year: 2025,
    color: '#e6e2f4',
    cover: exampleC,
    featured: false,
    screens: [exampleCScreen1, exampleCScreen2, exampleCScreen3],
  },
];

// 같은 해 안에서는 위에 적은 순서를 따른다.
export const projects = list.toSorted((a, b) => b.year - a.year);
