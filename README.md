# about.yoouyeon.dev

- 사이트: https://about.yoouyeon.dev
- 디자인 규칙: [DESIGN.md](DESIGN.md)
- 사이트가 말할 내용: [brand.md](brand.md)
- AI에게 맡긴 일과 검증: [docs/위임로그/윤정연.md](docs/위임로그/윤정연.md)

## 실행

```bash
npm install
npm run dev
```

## AI 사용 지도

사이트는 Claude Code와 함께 만들었다. 부분은 위임 로그의 항목과 같고 대화로 요청한 부분의 자세한 과정은 위임 로그에 있다.

| 부분               | 만든 도구                     | 쓴 프롬프트·스킬                  | 사람이 결정한 것                                     |
| ------------------ | ----------------------------- | --------------------------------- | ---------------------------------------------------- |
| 디자인 방향 시안   | Claude Code, Refero MCP       | 대화로 요청 (위임 로그 1)         | 색 공간 + 가운데 오브제 방향, 버릴 시안              |
| 디자인 규칙        | Claude Code                   | DESIGN.md                         | 색 3개, 글꼴, 글자 크기 네 단계, 포커스 표시 한 가지 |
| 화면 코드          | Claude Code                   | CLAUDE.md                         | 작업 순서, 커밋 단위                                 |
| 커버와 화면 이미지 | Claude Code, Claude in Chrome | 대화로 요청 (위임 로그 4)         | 커버 바탕(대표색 + 흰색 20%), 프로젝트마다 다른 구도 |
| 사이트 내용        | Claude Code                   | brand.md, 1차 프로젝트 기록       | 모토, 문장 길이, 넣지 않을 문장                      |
| 과제 문서          | Claude Code, Notion MCP       | 3차 프로젝트 가이드, devdocs 스킬 | DESIGN.md에 넣을 것, 한 줄 소개, 나를 설명하는 단어  |
