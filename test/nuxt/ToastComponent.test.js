import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import Toast from "~/components/Toast/ToastComponent.vue"; // ajusta la ruta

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

    // Comprueba que el componente se ha renderizado
    expect(wrapper.exists()).toBe(true);

    // Comprueba que se muestra el mensaje
    expect(wrapper.text()).toContain(toastMessage);

    // Comprueba que tiene el id correcto
    expect(wrapper.attributes("id")).toBe("toast-success");
  });
});
