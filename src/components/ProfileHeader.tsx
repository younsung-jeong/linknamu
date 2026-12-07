import Image from "next/image";

type Props = { name: string; bio: string; image: string };

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        priority
        className="h-28 w-28 rounded-full border-2 border-zinc-200 object-cover dark:border-zinc-700"
      />
      <h1 className="mt-4 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{bio}</p>
    </header>
  );
}
