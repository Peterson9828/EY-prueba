import { describe, it, expect } from "vitest";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import SpinnerComponent from "@/components/SpinnerComponent.vue";

describe("SpinnerComponent.vue", () => {
  it("se monta correctamente", async () => {
    const wrapper = await mountSuspended(SpinnerComponent, {
      global: {
        stubs: ["ImageComponent"],
      },
    });

    expect(wrapper.exists()).toBe(true);
  });
});
