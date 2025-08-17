import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import ImageComponent from "~/components/ImageComponent.vue";

// Mock the useImage composable
vi.mock("@vueuse/core", () => ({
  useImage: vi.fn(() => ({ isLoading: ref(false) })),
}));

// Mock the SpinnerComponent
const SpinnerComponent = { template: "<div>Loading...</div>" };

describe("ImageComponent", () => {
  it("loads the component correctly", () => {
    const props = {
      image: {
        id: 123,
      },
    };

    const wrapper = mount(ImageComponent, {
      props,
      global: {
        components: {
          SpinnerComponent,
        },
      },
    });

    expect(wrapper.exists()).toBe(true);
    expect(wrapper.find("div").classes()).toContain("grid");
    expect(wrapper.find("div").classes()).toContain("place-items-center");
    expect(wrapper.find("div").classes()).toContain("w-[367px]");
    expect(wrapper.find("div").classes()).toContain("h-[267px]");
  });
});
