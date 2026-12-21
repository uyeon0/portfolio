import Section from '@/components/Section';
import { contact } from '@/content/contact';
import { css } from 'styled-system/css';

export default function Contact() {
  if (!contact.email) return null;

  return (
    <Section title="Contact">
      <a className={email} href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
    </Section>
  );
}

const email = css({ fontSize: 'xl', fontWeight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' });
