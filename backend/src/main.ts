import { createApp } from "./app.js";

async function start() {
  const app = await createApp();
  await app.listen(3000, "127.0.0.1");
  console.log("Health probe listening on 127.0.0.1:3000");
}

start().catch(() => {
  console.error(
    "Health probe failed to start. Check the local runtime and port 3000.",
  );
  process.exitCode = 1;
});
