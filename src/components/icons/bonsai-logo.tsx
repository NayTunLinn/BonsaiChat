import type { SVGProps } from 'react';

export function BonsaiLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22a2 2 0 0 1-2-2V16" />
      <path d="M14 16V10c0-2-1-4-3-4h-2c-1.1 0-2 .9-2 2v2" />
      <path d="M12 10h4c1.1 0 2 .9 2 2v2" />
      <path d="M8 6h3" />
      <path d="M5 20h14" />
      <path d="M7 16v-2" />
    </svg>
  );
}
