# 코드 규칙

## 도구

- 패키지 매니저는 npm을 쓴다.
- 의존성 버전은 `^`로 적는다. 실제 버전 고정은 `package-lock.json`이 맡는다.
- Next.js는 16을 쓴다. Next 코드를 쓰기 전에 `node_modules/next/dist/docs/`의 해당 문서를 읽는다.

## lint와 포매팅

- `npm run lint`(ESLint), `npm run format`(Prettier), `npm run format:check`
- `console.log`는 lint 오류다. `console.warn`, `console.error`만 쓴다.
- 경고로 남기지 않는다. 고칠 규칙이면 오류로 둔다.

## 폴더 구조

평평하게 둔다. 계층(FSD 등)을 더하지 않는다.

```
src/
  app/          라우트, 전역 CSS
  components/   컴포넌트
  content/      사이트 내용
```

## 컴포넌트와 스타일

- 홈의 섹션은 `src/components/`에 섹션 제목과 같은 이름으로 둔다(`Intro`, `About`, `Projects` 등).
- 사이트 내용은 `src/content/`에 주제별 파일로 나눈다.
- 스타일은 Panda `css()`로 쓰고, 모두 파일 아래에 요소 이름의 상수로 둔다.
- import 순서는 외부 패키지, `@/`, `styled-system/` 순이다. lint가 강제한다.

## 커밋

kocommit 규칙을 따른다. 다음 타입 하나만 더한다.

| type      | 용도                                              |
| --------- | ------------------------------------------------- |
| `content` | 사이트 내용(`src/content/`, 이미지)만 바꾸는 변경 |

화면 모양을 바꾸는 CSS 변경은 `style`이 아니라 `feat` 또는 `fix`로 쓴다.

## PR과 CI

- `main`에 바로 커밋하지 않는다. 브랜치에서 작업하고 PR로 합친다.
- PR 제목은 커밋 메시지 규칙(kocommit 형식)을 따른다. 머지 커밋 제목으로 그대로 쓰인다.
- PR 본문은 `.github/pull_request_template.md`를 따른다.
- 머지는 Merge commit으로 한다. 커밋을 뭉치지 않고 PR 단위를 기록에 남긴다.
- CI(lint, 포맷, 타입, 빌드)가 통과해야 합친다. 로컬에서도 `npm run lint`, `npm run format:check`, `npm run typecheck`를 확인한다.
- 배포는 Cloudflare Workers GitHub 연동이 맡는다. 브랜치마다 미리보기, `main`에 합치면 실제 배포. 빌드는 OpenNext(`npx opennextjs-cloudflare build`)로 한다.
