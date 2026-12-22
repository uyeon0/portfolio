import Face from '@/components/Face';
import Orbit from '@/components/Orbit';
import { profile } from '@/content/site';
import { css } from 'styled-system/css';

export default function Intro() {
  return (
    <header className={intro}>
      <div className={stage}>
        <Orbit />
        <Face />
      </div>
      <p className={role}>{profile.role}</p>
      <h1 className={name}>{profile.name}</h1>
      <p className={motto}>{profile.motto}</p>
      <ul className={strengths}>
        {profile.strengths.map((s) => (
          <li key={s} className={strength}>
            {s}
          </li>
        ))}
      </ul>
    </header>
  );
}

const intro = css({
  // 화면 높이에서 64를 뺀 만큼. 남은 64가 첫 화면 아래 여백이 된다.
  h: '[calc(token(sizes.screen) - token(spacing.64))]',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  px: '24',
  textAlign: 'center',
});
const stage = css({ position: 'relative', flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' });
const role = css({ fontSize: 'sm', fontWeight: 'medium', color: 'muted', mb: '8' });
const name = css({ fontSize: 'xl', fontWeight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' });
const motto = css({
  fontSize: 'lg',
  lineHeight: 'tight',
  letterSpacing: 'tight',
  wordBreak: 'keep-all',
  textWrap: 'balance',
  maxW: 'text',
  mx: 'auto',
  mt: '4',
});
const strengths = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '8',
  maxW: 'text',
  mx: 'auto',
  mt: '24',
});
const strength = css({ fontSize: 'sm', px: '16', py: '8', rounded: 'full', boxShadow: 'chalk' });
