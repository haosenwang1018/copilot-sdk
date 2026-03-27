/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it, vi } from "vitest";
import { CopilotSession } from "../src/session.js";

describe("CopilotSession", () => {
    it("formats timeout errors using timeout.ms when given a timeout config object", async () => {
        const connection = {
            sendRequest: vi.fn().mockResolvedValue({ messageId: "msg-1" }),
            onNotification: vi.fn(),
            onRequest: vi.fn(),
            onError: vi.fn(),
            onClose: vi.fn(),
            listen: vi.fn(),
            dispose: vi.fn(),
            sendNotification: vi.fn(),
            sendProgress: vi.fn(),
            sendResponse: vi.fn(),
        } as any;

        const session = new CopilotSession("session-1", connection);

        await expect(
            session.sendAndWait({ prompt: "hello" }, { ms: 25 })
        ).rejects.toThrow("Timeout after 25ms waiting for session.idle");
    });
});
