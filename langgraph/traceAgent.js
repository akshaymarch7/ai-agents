import { agentGraph } from "./agent.js";

const updates = await agentGraph.stream(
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
    streamMode: "updates",
    recursionLimit: 20,
  },
);

for await (const { model, tools } of updates) {
  if (model) {
    const reply = model.messages[0];
    const call = reply.tool_calls?.[0];
    if (call) console.log("Request", call.name, call.args);
    else console.log("Answer", reply.content);
  }

  if (tools) {
    const result = tools.messages[0];
    console.log("Result", result.name, result.content);
  }
}
