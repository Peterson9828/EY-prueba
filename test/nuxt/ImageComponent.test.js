import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import ImageItem from "@/components/ImageComponent.vue";

vi.mock("@vueuse/core", () => ({
  useIntersectionObserver: (_el, cb) => {
    cb([{ isIntersecting: false }]);
    return { stop: vi.fn() };
  },
}));

describe("ImageItem.vue", () => {
  const image = { id: 123 };

  it("se monta y muestra el spinner inicialmente", () => {
    const wrapper = mount(ImageItem, {
      props: { image },
      global: { stubs: ["SpinnerComponent"] },
    });

    expect(wrapper.exists()).toBe(true);

    expect(wrapper.findComponent({ name: "SpinnerComponent" }).exists()).toBe(
      true
    );

    const img = wrapper.find("img");
    expect(img.attributes("src")).toBe("");
  });

  it("emite delete al hacer click en la imagen", async () => {
    const wrapper = mount(ImageItem, {
      props: { image },
      global: { stubs: ["SpinnerComponent"] },
    });

    const img = wrapper.find("img");
    await img.trigger("click");

    expect(wrapper.emitted("delete")).toBeTruthy();
    expect(wrapper.emitted("delete")?.[0]).toEqual([image.id]);
  });
});
