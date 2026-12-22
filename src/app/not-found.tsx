import Link from 'next/link';
import Notice from '@/components/Notice';

export default function NotFound() {
  return (
    <Notice title="찾는 페이지가 없습니다.">
      <Link href="/">홈으로</Link>
    </Notice>
  );
}
