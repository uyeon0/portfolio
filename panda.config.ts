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
});
