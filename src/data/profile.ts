export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 프로필과 링크는 여기서 수정하세요.
export const profile: Profile = {
  name: "정윤성",
  bio: "세계 최강 바이브 코더",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/younsung-jeong" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com/jmedia03" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com/j_medis03" },
  ],
};
