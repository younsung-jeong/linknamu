import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col items-center px-6 pt-20 pb-10 sm:pt-24">
      <ThemeToggle />
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <LinkList links={profile.links} />
      <footer className="mt-auto pt-16 text-xs font-medium tracking-wide text-stone-400 dark:text-stone-500">
        🌳 링크나무
      </footer>
    </main>
  );
}
