import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-16">
      <ThemeToggle />
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <LinkList links={profile.links} />
      <footer className="mt-auto pt-12 text-xs text-zinc-400">🌳 링크나무</footer>
    </main>
  );
}
