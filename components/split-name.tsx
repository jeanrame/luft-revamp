export function SplitName({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const [first, ...rest] = name.split(" ");

  if (rest.length === 0) {
    return (
      <span className={className}>
        <span className="font-body font-light opacity-60">({first})</span>
      </span>
    );
  }

  return (
    <span className={className}>
      <span className="font-body font-light opacity-60">({first})</span>
      <span className="font-display ml-2 font-normal">{rest.join(" ")}</span>
    </span>
  );
}
