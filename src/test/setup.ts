import "@testing-library/jest-dom/vitest";
import { MotionGlobalConfig } from "framer-motion";
import { server } from "../mocks/server.ts";
import { resetDb } from "../mocks/handlers.ts";

MotionGlobalConfig.skipAnimations = true; 

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetDb();
});
afterAll(() => server.close());