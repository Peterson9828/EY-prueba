const URL = "https://picsum.photos/v2/list";

export const useHomeStore = defineStore("home", () => {
  const images = ref([]);
  const limit = 20;
  const isLoading = ref(false);

  async function getImages(page = 1) {
    try {
      isLoading.value = true;
      const data = await $fetch(`${URL}?page=${page}&limit=${limit}`);
      console.log("data", data);
      return data;
    } catch (error) {
      console.log("Error fetching images:", error);
    } finally {
      isLoading.value = false;
    }
  }

  return { images, isLoading, getImages };
});
