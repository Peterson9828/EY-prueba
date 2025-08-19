import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import SpinnerComponent from "@/components/SpinnerComponent.vue";

describe("SpinnerComponent.vue", () => {
  it("se monta correctamente", async () => {
    const wrapper = await mount(SpinnerComponent, {
      global: {
        stubs: ["ImageComponent"],
      },
    });

    expect(wrapper.exists()).toBe(true);
  });
});
