"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 클릭 수 (받기 전에는 비어 있어 0회로 표시)
  const [serverCounts, setServerCounts] = useState<Counts>({});
  // 이 화면에서 누른 횟수 (데이터를 받기 전에 눌러도 사라지지 않도록 따로 보관)
  const [localClicks, setLocalClicks] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져오기
  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Counts }) => setServerCounts(data.counts ?? {}))
      .catch(() => {}); // 실패하면 0회 그대로 유지
  }, []);

  const recordClick = (id: string) => {
    const body = JSON.stringify({ id });
    // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon 우선 사용
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-12 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={(serverCounts[link.id] ?? 0) + (localClicks[link.id] ?? 0)}
            onClick={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
