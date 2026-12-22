import type { StaticImageData } from 'next/image';
import githruCover from './images/githru-cover.webp';
import githruScreen1 from './images/githru-screen-1.webp';
import githruScreen2 from './images/githru-screen-2.webp';
import githruScreen3 from './images/githru-screen-3.webp';
import lastOneCover from './images/last-one-cover.webp';
import lastOneScreen1 from './images/last-one-screen-1.webp';
import lastOneScreen2 from './images/last-one-screen-2.webp';
import lastOneScreen3 from './images/last-one-screen-3.webp';
import lastOneScreen4 from './images/last-one-screen-4.webp';
import moddoCover from './images/moddo-cover.webp';
import peerCover from './images/peer-cover.webp';
import peerScreen1 from './images/peer-screen-1.webp';
import peerScreen2 from './images/peer-screen-2.webp';
import peerScreen3 from './images/peer-screen-3.webp';
import peerScreen4 from './images/peer-screen-4.webp';
import taltalCover from './images/taltal-cover.webp';
import taltalScreen1 from './images/taltal-screen-1.webp';
import taltalScreen2 from './images/taltal-screen-2.webp';
import taltalScreen3 from './images/taltal-screen-3.webp';
import taltalScreen4 from './images/taltal-screen-4.webp';
import taltalScreen5 from './images/taltal-screen-5.webp';
import pluginsCover from './images/yoouyeon-plugins-cover.webp';
import pluginsScreen1 from './images/yoouyeon-plugins-screen-1.webp';
import pluginsScreen2 from './images/yoouyeon-plugins-screen-2.webp';
import pluginsScreen3 from './images/yoouyeon-plugins-screen-3.webp';
import moddoScreen1 from './images/moddo-screen-1.webp';
import moddoScreen2 from './images/moddo-screen-2.webp';
import moddoScreen3 from './images/moddo-screen-3.webp';
import moddoScreen4 from './images/moddo-screen-4.webp';

export type Project = {
  slug: string;
  name: string;
  year: number;
  color: string;
  // 1344×840 무손실 webp. Next가 다시 압축하면 색 글자 가장자리가 번져서, 커버를 그리는 곳에서는 unoptimized로 원본을 보낸다.
  cover: StaticImageData;
  featured: boolean;
  summary: string;
  meta: { label: string; value: string }[];
  screens: StaticImageData[];
  notes: { did: string; detail: string }[];
  links: { label: string; href: string }[];
};

const list: Project[] = [
  {
    slug: 'last-one',
    name: 'LAST ONE',
    year: 2026,
    color: '#cc5951',
    cover: lastOneCover,
    featured: true,
    summary:
      '친구 4~6명이 한자리에 모여 각자 휴대폰으로 하는 추리 게임 웹앱입니다. 게임 단계 진행과 실시간 동기화, 투표, 해설, 라운드 화면을 만들었습니다.',
    meta: [
      { label: '기간', value: '2026.11' },
      { label: '인원', value: '5명 (PO 1, 개발 2, 디자인 2)' },
      { label: '역할', value: '기획, 개발' },
      { label: '형태', value: '모바일 웹' },
    ],
    screens: [lastOneScreen1, lastOneScreen2, lastOneScreen3, lastOneScreen4],
    notes: [
      {
        did: '서버가 단계를 정하고, 모든 폰이 실시간 신호를 받아 같은 화면으로 넘어가게 했습니다.',
        detail:
          '서버리스라 서버에 계속 도는 시계가 없어서, 타이머가 0이 된 폰이 넘겨 달라고 요청하고 넘길지는 서버가 DB 시각으로 정합니다. 신호에는 비밀을 싣지 않고, 신호를 받은 폰이 서버에서 자기 몫만 다시 읽습니다.',
      },
      {
        did: '마지막 사람이 준비를 누른 뒤 다음 화면이 늦게 뜨던 문제를 재 보고 고쳤습니다.',
        detail:
          '실제 배포 환경에서 창 4개로 장면마다 시간을 재 보니, 준비 처리 하나가 DB와 서버를 약 12~13번 차례로 오갔고 신호 두 개를 받아 화면을 두 번 다시 읽고 있었습니다. 겹친 읽기를 합치고 준비 인원은 신호에 실린 숫자만 반영해, 누른 사람의 화면 전환을 1.9~2.4초에서 1.3초로 줄였습니다. 2초를 넘긴 판은 3번 남았습니다.',
      },
      {
        did: '게임 중에 누가 나가도 판이 이어지도록 이탈 규칙을 제안하고 만들었습니다.',
        detail:
          '범인이 나가면 추리 전에는 대기실로, 추리 중에는 해설로 보냅니다. 투표 중에 나갔다 돌아온 사람은 투표 시간 안이면 표를 바꿀 수 있게 했습니다.',
      },
      {
        did: '범인처럼 플레이어가 보면 안 되는 정보를 서버만 읽는 표로 나눴습니다.',
        detail:
          '방, 참가자, 배정, 투표를 Supabase 표에 두고 표마다 RLS로 읽을 수 있는 사람을 정했습니다. 범인 같은 비밀은 따로 둔 표에 넣어, 브라우저에서 직접 조회해도 보이지 않게 했습니다.',
      },
    ],
    links: [
      { label: '서비스 보기', href: 'https://ikujo.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/IKUZO-org/ikujo' },
    ],
  },
  {
    slug: 'taltal',
    name: '탈탈',
    year: 2026,
    color: '#f59a4f',
    cover: taltalCover,
    featured: true,
    summary:
      '요리하고 남은 재료를 버리는 일을 줄이려고 만든 모바일 웹 서비스입니다. 가진 재료와 양을 넣으면 재료를 나눠 쓰는 요리 묶음을 추천합니다.',
    meta: [
      { label: '기간', value: '2026.10 ~ 2026.11' },
      { label: '인원', value: '1명' },
      { label: '역할', value: '기획, 디자인, 개발' },
      { label: '형태', value: '모바일 웹' },
    ],
    screens: [taltalScreen1, taltalScreen2, taltalScreen3, taltalScreen4, taltalScreen5],
    notes: [
      {
        did: '레시피 하나가 아니라 요리 묶음을 추천하기로 했습니다.',
        detail:
          '설문에서 요리하는 31명 중 23명이 한 달 안에 재료를 버렸습니다. 기존 냉장고 앱은 레시피를 하나씩만 골라 줘서, 요리한 뒤 무엇이 남는지 알 수 없었습니다.',
      },
      {
        did: '후보 고르기는 서버에, 묶음 찾기는 브라우저에 맡겼습니다.',
        detail:
          '서버가 가진 양으로 만들 수 있는 레시피 30개를 고르면, 브라우저가 화면을 멈추지 않고 그 안에서 묶음을 찾습니다.',
      },
      {
        did: '빨리 상하는 재료부터 쓰도록 추천 기준을 바꿨습니다.',
        detail:
          '남는 무게만 줄이니 상추, 숙주 같은 가벼운 채소를 아예 쓰지 않았습니다. 빨리 상하는 재료를 무겁게 세도록 바꿔, 하나도 쓰지 않은 재료를 12개에서 8개로 줄였습니다. 빨리 상하는 재료가 남는 비율은 레시피를 하나씩 고르는 방식(47.8%)보다 낮은 33.2%였습니다.',
      },
      {
        did: 'AI가 정리한 재료 이름을 정답셋으로 검증했습니다.',
        detail: '생강즙을 강즙으로, 물엿을 물로 바꾼 AI의 실수를 채점으로 찾아냈고, 맞는 것만 골라 규칙에 넣었습니다.',
      },
    ],
    links: [
      { label: '서비스 보기', href: 'https://taltal.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/uyeon0/taltal' },
    ],
  },
  {
    slug: 'moddo',
    name: 'MODDO',
    year: 2026,
    color: '#ffb27f',
    cover: moddoCover,
    featured: false,
    summary:
      '모임이 끝난 뒤 정산하는 총무의 부담을 줄이는 서비스입니다. 지출을 참여자 수대로 나누고, 링크 하나로 정산을 공유합니다.',
    meta: [
      { label: '기간', value: '2025.01 — 2026.06' },
      { label: '인원', value: '6명 (프론트엔드 2, 백엔드 2, 디자인 2)' },
      { label: '역할', value: '프론트엔드' },
      { label: '형태', value: '모바일 웹' },
    ],
    screens: [moddoScreen1, moddoScreen2, moddoScreen3, moddoScreen4],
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
    links: [
      { label: '서비스 보기', href: 'https://moddo.kr' },
      { label: 'GitHub', href: 'https://github.com/moddo-kr/moddo-frontend' },
    ],
  },
  {
    slug: 'yoouyeon-plugins',
    name: 'yoouyeon-plugins',
    year: 2026,
    color: '#72be95',
    cover: pluginsCover,
    featured: false,
    summary:
      '기술 아티클 학습과 알고리즘 풀이 기록처럼 반복되는 학습 과정을 자동화하는 Claude Code 플러그인 5개 모음입니다. 아티클 수집과 회상 인터뷰, LeetCode 풀이 기록, 한국어 문서와 커밋 메시지 작성을 맡습니다.',
    meta: [
      { label: '기간', value: '2026.07 — 진행 중' },
      { label: '인원', value: '1명 (개인 프로젝트)' },
      { label: '역할', value: '기획 · 설계 · 개발' },
      { label: '형태', value: 'Claude Code 플러그인' },
    ],
    screens: [pluginsScreen1, pluginsScreen2, pluginsScreen3],
    notes: [
      {
        did: '인터뷰 에이전트의 이해도 판정을 별도 채점 에이전트와 점수 스크립트로 나눴습니다.',
        detail:
          '회상 인터뷰를 진행하는 에이전트가 스스로 "충분히 이해했다"고 판정하다 보니 기준이 점점 느슨해졌습니다. 대화 맥락이 없는 채점 에이전트가 루브릭으로 점수를 매기고, 통과 여부는 스크립트가 점수로 정합니다.',
      },
      {
        did: 'AI 판단이 필요 없는 RSS 수집을 에이전트 대신 스크립트로 옮겼습니다.',
        detail:
          '소스마다 에이전트를 띄우고 결과를 다시 합치느라 아티클 데이터가 모델 컨텍스트를 오갔고, 수집부터 알림까지 5분 가까이 걸렸습니다. 병렬로 수집하는 스크립트를 파이프로 묶어 데이터가 모델을 거치지 않게 했고, 이제 1분 안에 끝납니다.',
      },
      {
        did: '매 세션 불러오는 플러그인 설명의 토큰을 측정해 꼭 필요한 설명만 남겼습니다.',
        detail:
          '세션이 시작될 때마다 모든 스킬과 에이전트의 설명이 컨텍스트에 올라가는데, 직접 부르지 않는 서브에이전트에도 호출 예시가 들어 있었습니다. 예시는 지우고 호출 정확도에 필요한 설명은 오히려 보강했습니다. 에이전트 2개를 없앤 것과 함께, 상시 토큰을 약 1,808에서 1,411로 22% 줄였습니다.',
      },
      {
        did: '셀 수 있는 규칙은 스크립트가, 맥락이 필요한 규칙은 모델이 검사하도록 나눴습니다.',
        detail:
          '문서 규칙 검사를 모두 스크립트에 맡기자 실제 문서에서 127건을 잘못 걸러냈습니다. 볼드 개수처럼 셀 수 있는 규칙만 스크립트에 남기고, 문맥을 읽어야 하는 규칙은 모델이 판단합니다.',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/yoouyeon/claude-plugin' }],
  },
  {
    slug: 'githru',
    name: 'Githru',
    year: 2024,
    color: '#e680a6',
    cover: githruCover,
    featured: false,
    summary:
      'Git 로그를 시각화해 개발 히스토리를 쉽게 이해하도록 돕는 오픈소스 VS Code 확장 프로그램입니다. 오픈소스 컨트리뷰션 아카데미에서 로그 파싱 성능과 테스트를 맡았습니다.',
    meta: [
      { label: '기간', value: '2024.07 — 2024.11' },
      { label: '참여', value: '오픈소스 컨트리뷰션 아카데미' },
      { label: '역할', value: '컨트리뷰터' },
      { label: '형태', value: 'VS Code 확장 프로그램' },
    ],
    screens: [githruScreen1, githruScreen2, githruScreen3],
    notes: [
      {
        did: 'Git 로그 파싱을 구분자 기반 커스텀 포맷으로 바꿨습니다.',
        detail:
          '기존 파서는 로그를 줄 단위로 분류했다가 다시 합치는 방식이라 느리고 읽기 어려웠습니다. 필드마다 구분자를 넣은 포맷을 설계해 split만으로 파싱하게 했고, 커밋 1,000개 기준 파싱 시간이 44.78% 줄었습니다.',
      },
      {
        did: '커밋 형태별 테스트 케이스를 설계해 리팩터링 중 빠진 본문 파싱을 찾아 고쳤습니다.',
        detail:
          '기존 테스트는 단순한 사례만 다뤘습니다. 실제 커밋 로그와 git log 매뉴얼을 보고 첫 커밋, 머지 커밋, 본문 없는 커밋 같은 경우를 더했고, 그 과정에서 메시지 본문을 파싱하지 않던 누락을 찾았습니다. parser.ts의 Branch coverage는 76.19%에서 80%로 올랐습니다.',
      },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/githru/githru-vscode-ext' },
      {
        label: 'PR 목록',
        href: 'https://github.com/githru/githru-vscode-ext/pulls?q=is%3Apr+author%3Ayoouyeon',
      },
    ],
  },
  {
    slug: 'peer',
    name: 'peer',
    year: 2024,
    color: '#8d80ff',
    cover: peerCover,
    featured: false,
    summary:
      '42 Seoul 커뮤니티원이 프로젝트와 스터디 팀을 찾고 함께하기까지의 과정을 단순하게 잇는 팀 빌딩 플랫폼입니다. 쪽지와 팀 게시판 기능을 만들었습니다.',
    meta: [
      { label: '기간', value: '2023.11 — 2024.03' },
      { label: '인원', value: '15명 (프론트엔드 7, 백엔드 6, 디자인 2)' },
      { label: '역할', value: '프론트엔드' },
      { label: '형태', value: '웹 서비스' },
    ],
    screens: [peerScreen1, peerScreen2, peerScreen3, peerScreen4],
    notes: [
      {
        did: '이전 메시지를 불러와도 보던 위치가 유지되는 무한 스크롤 훅을 만들었습니다.',
        detail:
          '쪽지 대화에서 이전 메시지를 위로 불러오면 보던 위치가 튀었습니다. 불러오기 전후의 scrollHeight 차이만큼 스크롤을 되돌려 위치를 지키고, 이를 useSWRInfinite로 감싼 훅으로 만들어 팀 공지사항과 게시판에서도 씁니다.',
      },
      {
        did: 'store를 팩토리 함수로 만들어 초기 상태를 테스트할 수 있게 했습니다.',
        detail:
          '팀 활동이 끝난 뒤 2025년에 혼자 리팩터링하며 한 일입니다. store가 import 시점에 localStorage를 읽어 테스트에서 모킹이 적용되지 않았습니다. 팩토리 함수로 생성 시점을 늦추고 의존성을 주입해, 저장된 값에 따라 초기 상태가 맞게 잡히는지 테스트합니다.',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/yoouyeon/Peer-Frontend' }],
  },
];

// 같은 해 안에서는 위에 적은 순서를 따른다.
export const projects = list.toSorted((a, b) => b.year - a.year);
