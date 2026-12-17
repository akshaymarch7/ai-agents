import { tool } from "langchain";
import * as z from "zod";
import { getMenu } from "../src/menu.js";
import { getStock } from "../src/stock.js";

export const menuTool = tool(() => getMenu(), {
  name: "menuTool",
  description:
    "This is a tool to get information about the full menu Namaste Eats Restaurant",
  schema: z.object({}),
});

export const stockTool = tool(({ itemId }) => getStock(itemId), {
  name: "stockTool",
  description:
    "This is a tool to fetch the stock availablity of the item with itemID",
  schema: z.object({
    itemId: z.string(),
  }),
});
