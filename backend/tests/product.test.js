
const request = require("supertest");
const app = require("../app");

describe("Vyankatesh Smart Irrigation API", () => {
  test("TC01 - Backend should be running", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe(
      "Vyankatesh Smart Irrigation Backend is Running!"
    );
  });
});
