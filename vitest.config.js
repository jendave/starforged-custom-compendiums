import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        // The pack checks run in node; tests of the module's own code opt into jsdom for DOMParser.
        environment: "node",
        include: ["test/**/*.test.js"],
        restoreMocks: true,
        unstubGlobals: true
    }
});
