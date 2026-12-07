import { MongoClient, type Collection } from "mongodb";

type ClickDoc = { _id: string; count: number };

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 핫 리로드에서도 연결을 재사용하기 위해 global에 보관
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 없으면 null을 반환 (클릭 집계 비활성화) */
export async function getClicksCollection(): Promise<Collection<ClickDoc> | null> {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // 연결에 실패하면 다음 요청에서 다시 시도하도록 캐시를 비움
        globalForMongo._mongoClientPromise = undefined;
        throw error;
      });
  }
  const client = await globalForMongo._mongoClientPromise;
  return client.db(dbName).collection<ClickDoc>("clicks");
}
