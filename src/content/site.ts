export const profile = {
  name: '홍길동',
  role: '프론트엔드 개발자',
  motto: '걸리는 것을 지우고, 복잡한 것은 단순하게.',
  strengths: ['예시 강점 하나', '예시 강점 둘', '예시 강점 셋'],
  links: [
    { label: 'GitHub', href: 'https://github.com/example' },
    { label: 'Blog', href: 'https://example.dev' },
  ],
  about:
    '예시 소개 글이에요. 무엇을 고민하는 사람인지 한 문장, 실제로 걸리는 것을 지우고 단순하게 만든 경험 한 문장으로 채워요.',
};

export const documents: { label: string; href?: string }[] = [{ label: 'Resume' }, { label: 'Portfolio (PDF)' }];

export const meta = {
  title: '홍길동',
  description: '걸리는 것을 지우고, 복잡한 것은 단순하게.',
  host: 'example.dev',
};
