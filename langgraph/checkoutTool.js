import { tool } from "langchain";
import { z } from "zod";
import { checkoutGraph } from "./checkoutGraph.js";

export const checkoutTool = tool(
  async ({ itemId, quantity }) => {
    return await checkoutGraph.invoke({ itemId, quantity });
  },
  {
    name: "checkoutTool",
    description:
      "This tool does a final check of the menu and stock availability and return the final bill including delivery charges and totoal amount. If unsuccesful it will reaturn a reason.",
    schema: z.object({
      itemId: z.string(),
      quantity: z.number(),
    }),
  },
);
