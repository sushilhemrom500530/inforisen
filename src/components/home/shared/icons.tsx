const strokeProps = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 2,
  viewBox: "0 0 24 24",
};

export function ArrowRightIcon() {
  return (
    <svg {...strokeProps}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon() {
  return (
    <svg {...strokeProps}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg {...strokeProps}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
