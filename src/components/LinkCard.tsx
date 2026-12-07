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
      className="group relative flex min-h-[60px] w-full items-center justify-center rounded-[22px] border border-white/70 bg-white/45 px-14 py-4 text-[15px] font-semibold shadow-[0_6px_24px_-10px_rgba(150,85,50,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_10px_28px_-10px_rgba(150,85,50,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_6px_24px_-10px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      <span className="truncate">{title}</span>
      {count !== undefined && (
        <span className="absolute right-5 text-xs font-medium tabular-nums text-stone-400 dark:text-stone-500">
          {count.toLocaleString()}
        </span>
      )}
    </a>
  );
}
