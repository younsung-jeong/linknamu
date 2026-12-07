import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

const validIds = new Set(profile.links.map((link) => link.id));

// 모든 링크의 클릭 수를 한 번에 조회: { counts: { github: 42, ... } }
export async function GET() {
  try {
    const collection = await getClicksCollection();
    if (!collection) return Response.json({ counts: {} });

    const docs = await collection.find({ _id: { $in: [...validIds] } }).toArray();
    const counts = Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
    return Response.json({ counts });
  } catch (error) {
    console.error("[clicks] 조회 실패", error);
    return Response.json({ error: "클릭 수를 불러오지 못했어요" }, { status: 503 });
  }
}

// 링크 클릭 1회 기록: body { id: "github" }
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청" }, { status: 400 });
  }
  if (typeof id !== "string" || !validIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  try {
    const collection = await getClicksCollection();
    if (!collection) {
      return Response.json({ error: "MONGODB_URI 미설정" }, { status: 503 });
    }
    await collection.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[clicks] 기록 실패", error);
    return Response.json({ error: "클릭 수를 저장하지 못했어요" }, { status: 503 });
  }
}
