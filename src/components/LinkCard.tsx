type Props = {
  title: string;
  url: string;
  count?: number;
  onClick: () => void;
};

export default function LinkCard({ title, url, count, onClick }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-2xl border border-zinc-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-zinc-700 dark:bg-zinc-900"
    >
      <span>{title}</span>
      {count !== undefined && (
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{count.toLocaleString()}회</span>
      )}
    </a>
  );
}
