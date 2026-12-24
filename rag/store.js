import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

export const collection = process.env.QDRANT_COLLECTION || "namaste-eats";
export const dimensions = 1536;

export const qdrant = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

const openai = new OpenAI();

export async function createEmbeddings(chunks) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: chunks,
    dimensions,
    encoding_format: "float",
  });

  return response.data.map((item) => item.embedding);
}
