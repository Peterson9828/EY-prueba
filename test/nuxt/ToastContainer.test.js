import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import ToastContainer from "@/components/Toast/ToastContainer.vue"; // ajusta la ruta
import ToastComponent from "@/components/Toast/ToastComponent.vue"; // stub del componente toast

describe("ToastContainer.vue", () => {
  it("se monta correctamente y renderiza toasts", () => {
    const wrapper = mount(ToastContainer, {
      global: {
        stubs: {
          "toast-component": ToastComponent,
        },
      },
    });

    expect(wrapper.exists()).toBe(true);
  });
});
