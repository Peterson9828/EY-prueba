export const useToastStore = defineStore("toast", () => {
  const toasts = ref([]);

  return { toasts };
});
