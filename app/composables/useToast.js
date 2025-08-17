import { EMPTY_STRING, TOAST_TYPE } from "~/constants";

export const useToast = () => {
  const store = useToastStore();
  const { toasts } = storeToRefs(store);

  function addToast({ type = TOAST_TYPE, message = EMPTY_STRING }) {
    const id = Date.now();
    toasts.value.push({ id, type, message });

    setTimeout(() => {
      toasts.value.shift();
    }, 3000);
  }

  return {
    addToast,
  };
};
