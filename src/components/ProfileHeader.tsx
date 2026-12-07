import Image from "next/image";

type Props = { name: string; bio: string; image: string };

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1 shadow-[0_18px_40px_-12px_rgba(166,94,56,0.45),0_2px_6px_rgba(166,94,56,0.12)] dark:from-stone-600 dark:to-stone-800 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={120}
          height={120}
          priority
          className="h-[120px] w-[120px] rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] text-stone-500 dark:text-stone-400">{bio}</p>
    </header>
  );
}
