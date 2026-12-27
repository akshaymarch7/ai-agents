import { agentGraph } from "./agent.js";

const result = await agentGraph.invoke(
  {
    messages: [
      {
        role: "user",
        content:
          process.argv[2] ??
          "Can I get 2 Paneer Rolls right now, while paying using UPI!",
      },
    ],
  },
  {
    recursionLimit: 20,
  },
);

for (const message of result.messages) {
  const type = message.type;
  console.log("\n");

  if (message.tool_calls?.length) {
    for (const tool_call of message.tool_calls) {
      console.log(type, tool_call.name, tool_call.content || "");
    }
  } else if (type === "tool") {
    console.log(type, message.name, message.content);
  } else {
    console.log(type, message.content);
  }
}
