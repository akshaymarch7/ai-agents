import { checkoutGraph } from "./checkoutGraph.js";

const result = await checkoutGraph.invoke({ itemId: "V02", quantity: 0 });

console.log(result);
