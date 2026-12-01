import Link from 'next/link';
import type { ComponentProps } from 'react';

/** next/link for internal paths and #anchors, a plain new-tab <a> for external URLs. */
export default function SmartLink({ href, ...rest }: ComponentProps<'a'> & { href: string }) {
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith('http');
    return <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest} />;
  }
  return <Link href={href} {...rest} />;
}
