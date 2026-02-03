import { Hono } from "hono";
import { serveStatic } from "hono/bun";

const app = new Hono();

app.use("/images/*", serveStatic({ root: "./" }));

app.get("/", (c) => {
  return c.text("OK");
});

app.get("*", (c) => {
  return c.text("404 not found");
});

export default app;
