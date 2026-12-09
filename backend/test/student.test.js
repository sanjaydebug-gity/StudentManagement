import request from "supertest";
import app from "../app.js";
import dotenv from "dotenv";
dotenv.config();

import { connectTestDB, closeTestDB } from "./setup.js";

beforeAll(async () => {
  await connectTestDB();
}, 30000);

const agent = request.agent(app);

beforeAll(async () => {
  const testStudent = {
    name: "Test Student",
    email: process.env.TEST_EMAIL,
    department: "Computer Science",
    age: 22,
    password: process.env.TEST_PASSWORD,
  };

  const registration = await agent
    .post("/api/students/register")
    .set("Content-Type", "application/json; charset=utf-8")
    .send(testStudent);

  expect(registration.status).toBe(201);

  const login = await agent
    .post("/api/students/login")
    .set("Content-Type", "application/json; charset=utf-8")
    .send({
      email: process.env.TEST_EMAIL,
      password: process.env.TEST_PASSWORD,
    });

  expect(login.status).toBe(200);
}, 30000);

describe("Student CRUD Testing", () => {
  test("GET - List students", async () => {
    const response = await agent.get("/api/students");
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toHaveLength(1);
  });
});

afterAll(async () => {
  await closeTestDB();
}, 10000);