import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import Toast from "@/components/Toast/ToastComponent.vue";

describe("ToastComponent.vue", () => {
  it("se monta correctamente y muestra el mensaje", () => {
    const toastMessage = "Image removed successfully.";

    const wrapper = mount(Toast, {
      props: {
        toast: {
          message: toastMessage,
        },
      },
    });

    expect(wrapper.exists()).toBe(true);

    expect(wrapper.text()).toContain(toastMessage);

    expect(wrapper.attributes("id")).toBe("toast-success");
  });
});
