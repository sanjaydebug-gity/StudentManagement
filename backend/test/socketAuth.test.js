import jwt from "jsonwebtoken";
import { jest } from "@jest/globals";
import socketAuth from "../middleware/socketAuth.js";

describe("Socket.IO authentication", () => {
  const secret = "test-jwt-secret";

  beforeEach(() => {
    process.env.JWT_SECRET = secret;
  });

  test("rejects a connection without a token cookie", () => {
    const socket = { handshake: { headers: {} }, data: {} };
    const next = jest.fn();

    socketAuth(socket, next);

    expect(next).toHaveBeenCalledWith(expect.objectContaining({
      message: "Authentication required",
    }));
  });

  test("accepts a valid token cookie and stores its user payload", () => {
    const token = jwt.sign({ id: "student-1" }, secret);
    const socket = {
      handshake: { headers: { cookie: `other=value; token=${token}` } },
      data: {},
    };
    const next = jest.fn();

    socketAuth(socket, next);

    expect(socket.data.user).toMatchObject({ id: "student-1" });
    expect(next).toHaveBeenCalledWith();
  });

  test("rejects an invalid token", () => {
    const socket = {
      handshake: { headers: { cookie: "token=invalid" } },
      data: {},
    };
    const next = jest.fn();

    socketAuth(socket, next);

    expect(next).toHaveBeenCalledWith(expect.objectContaining({
      message: "Invalid or expired token",
    }));
  });
});
