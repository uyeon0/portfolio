export const profile = {
  name: '윤정연',
  role: '프론트엔드 개발자',
  motto: '복잡한 것을 단순하게 바꾸는 일을 좋아합니다.',
  strengths: ['먼저 제안하기', '반복 작업 줄이기', '원인부터 파악'],
  links: [
    { label: 'GitHub', href: 'https://github.com/yoouyeon' },
    { label: 'Blog', href: 'https://yoouyeon.dev' },
  ],
  about:
    '팀이 일하는 방식을 더 효율적으로 만드는 데 관심이 많습니다. 아이디어를 구체화해 문제를 풀고, 함께 결과를 만들어 가는 과정에서 즐거움을 느낍니다. 배운 것은 블로그에 기록하며 꾸준히 공부합니다.',
  ai: '코드와 시안은 Claude Code에 맡기고, 방향과 기준은 제가 정합니다. 맡기기 전에 지켜야 할 규칙을 문서로 남기고, 나온 결과는 화면을 직접 열어 확인한 뒤 고칠 곳을 다시 요청합니다. 커밋은 내용을 보고 승인한 단위로만 남깁니다.',
  tools: ['TypeScript', 'React', 'Next.js'],
};

export const documents: { label: string; href?: string }[] = [{ label: 'Resume' }, { label: 'Portfolio (PDF)' }];

export const meta = {
  title: '윤정연',
  description: '복잡함을 단순하게 바꾸는 프론트엔드 개발자',
  host: 'about.yoouyeon.dev',
};
