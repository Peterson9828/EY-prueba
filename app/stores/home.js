import { INITIAL_PAGE } from "@/constants";

export const useHomeStore = defineStore("home", () => {
  const limit = 20;
  const isLoading = ref(false);
  const config = useRuntimeConfig();
  const URL = config.public.apiBase;

  async function getImages(page = INITIAL_PAGE) {
    try {
      isLoading.value = true;
      const data = await $fetch(`${URL}?page=${page}&limit=${limit}`);
      return data;
    } catch (error) {
      console.log("Error fetching images:", error);
      return [];
    } finally {
      isLoading.value = false;
    }
  }

  return { isLoading, getImages };
});
