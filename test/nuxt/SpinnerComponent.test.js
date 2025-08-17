import { describe, it, expect } from "vitest";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import SpinnerComponent from "@/components/SpinnerComponent.vue"; // ajusta la ruta

describe("SpinnerComponent.vue", () => {
  it("se monta correctamente", async () => {
    // mountSuspended permite montar componentes async (con await en <script setup>)
    const wrapper = await mountSuspended(SpinnerComponent, {
      global: {
        stubs: ["ImageComponent"], // para no depender del subcomponente
      },
    });

    expect(wrapper.exists()).toBe(true);
  });
});
