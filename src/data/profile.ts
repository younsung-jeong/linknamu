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
  bio: "초보 바이브코더",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/younsung-jeong" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com/jmedia03" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com/j_medis03" },
  ],
};
