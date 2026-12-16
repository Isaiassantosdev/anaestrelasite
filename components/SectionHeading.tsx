export function SectionHeading({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const aligned = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`max-w-2xl ${aligned}`}>
      <h2 className="font-serif text-4xl font-medium leading-tight text-wine md:text-5xl">{title}</h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-[#5E5854] md:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}
