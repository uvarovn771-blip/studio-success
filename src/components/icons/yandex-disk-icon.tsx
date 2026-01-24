import type { SVGProps } from "react";

const YandexDiskIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <title>Yandex Disk</title>
    <path d="M7.5 9.5c5-4 11-2.5 13.5 3.5s-1.5 12-8.5 11c-5-1-8-6.5-6-11.5" />
    <circle cx="10" cy="12" r="1.5" fill="currentColor" />
  </svg>
);

export default YandexDiskIcon;
