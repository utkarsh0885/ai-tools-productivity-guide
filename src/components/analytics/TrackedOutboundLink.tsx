'use client';

import type { ReactNode, CSSProperties } from 'react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * External link that sends the GA4 custom event `tool_outbound_click`
 * (parameters: tool_name, link_url, link_location) when clicked.
 */
export default function TrackedOutboundLink({
  href,
  toolName,
  location,
  rel = 'noopener noreferrer',
  className,
  style,
  children,
}: {
  href: string;
  toolName: string;
  location: string;
  rel?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel={rel}
      className={className}
      style={style}
      onClick={() => {
        window.gtag?.('event', 'tool_outbound_click', {
          tool_name: toolName,
          link_url: href,
          link_location: location,
        });
      }}
    >
      {children}
    </a>
  );
}
