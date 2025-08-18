import { describe, it, expect } from "vitest";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import Component from "@/pages/index.vue";

describe("index.vue", () => {
  it("se monta correctamente", async () => {
    const wrapper = await mountSuspended(Component, {
      global: {
        stubs: ["ImageComponent"],
      },
    });

    expect(wrapper.exists()).toBe(true);
  });
});
