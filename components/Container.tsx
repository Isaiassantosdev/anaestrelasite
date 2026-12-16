const widths = {
  page: "max-w-page",
  narrow: "max-w-3xl",
  small: "max-w-xl",
} as const;

export function Container({
  children,
  className = "",
  size = "page",
}: {
  children: React.ReactNode;
  className?: string;
  size?: keyof typeof widths;
}) {
  return <div className={`mx-auto w-full ${widths[size]} px-5 md:px-8 ${className}`}>{children}</div>;
}
