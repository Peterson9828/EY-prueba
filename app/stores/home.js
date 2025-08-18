export const useHomeStore = defineStore("home", () => {
  const images = ref([]);
  const limit = 20;
  const isLoading = ref(false);
  const config = useRuntimeConfig();
  const URL = config.public.apiBase;

  async function getImages(page = 1) {
    try {
      isLoading.value = true;
      const data = await $fetch(`${URL}?page=${page}&limit=${limit}`);
      return data;
    } catch (error) {
      console.log("Error fetching images:", error);
    } finally {
      isLoading.value = false;
    }
  }

  return { images, isLoading, getImages };
});
