import request from "supertest";
import app from "../app.js";


test("my first test", async () => {
  const response = await request(app).get("/unexpected-route");

  expect(response.statusCode).toBe(404);
})