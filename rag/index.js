import { readFile } from "node:fs/promises";
import { collection, createEmbeddings, dimensions, qdrant } from "./store.js";

const files = [
  { id: 1, name: "delivery.md" },
  { id: 2, name: "payment.md" },
  { id: 3, name: "timings.md" },
];

const data = [];
for (const file of files) {
  const text = await readFile(`knowledge-base/${file.name}`, "utf8");
  data.push(text.trim());
}

// Create a collection if it does not exists
const { exists } = await qdrant.collectionExists(collection);
if (!exists) {
  await qdrant.createCollection(collection, {
    vectors: {
      size: dimensions,
      distance: "Cosine",
    },
  });
}

// Upsert points to vector DB
const vectors = await createEmbeddings(data);
const points = files.map((file, i) => ({
  id: file.id,
  vector: vectors[i],
  payload: {
    id: `${file.id} - ${file.name}`,
    text: data[i],
  },
}));

await qdrant.upsert(collection, {
  points,
  wait: true,
});

console.log("The points have been pushed to DB = ", points.length);
