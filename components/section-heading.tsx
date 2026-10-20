type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function SectionHeading({
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-pretty text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-base font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
        {description}
      </p>
    </div>
  );
}
