const request = require("supertest");
const { createApp } = require("../backend/dist/app.js");

let app;
beforeAll(async () => {
  app = await createApp();
  await app.listen(0, "127.0.0.1");
});
afterAll(async () => {
  await app?.close();
});

test("health returns only a process liveness signal", async () => {
  await request(app.getHttpServer())
    .get("/api/v1/health")
    .expect("Content-Type", /json/)
    .expect(200, { status: "ok" });
});
test("health rejects writes", async () => {
  await request(app.getHttpServer()).post("/api/v1/health").expect(404);
});
test("unversioned health is not exposed", async () => {
  await request(app.getHttpServer()).get("/health").expect(404);
});
