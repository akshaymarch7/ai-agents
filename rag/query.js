import { collection, createEmbeddings, qdrant } from "./store.js";

export async function searchPolicies(query) {
  const [vector] = await createEmbeddings([query]);

  const response = await qdrant.query(collection, {
    query: vector,
    limit: 2,
    with_payload: true,
  });

  return response.points.map((point) => point.payload);
}

//console.log(await searchPolicies("How much money to get food at my home?"));
