<script setup>
import { INITIAL_PAGE, TOAST_TYPE } from "@/constants";

const store = useHomeStore();
const { isLoading } = storeToRefs(store);
const { getImages } = store;

const { addToast } = useToast();

const listEl = ref(null);

const page = ref(INITIAL_PAGE);
const images = ref([]);
const hasMore = ref(true);

const handleInfiniteScroll = async () => {
  if (isLoading.value || !hasMore.value) return;

  const element = listEl.value;
  if (!element) return;

  const { bottom, height } = element.getBoundingClientRect();

  if (bottom <= height / page.value) {
    await loadMoreImages();
  }
};

const loadMoreImages = async () => {
  page.value++;
  const newImages = await getImages(page.value);

  if (!newImages.length) {
    hasMore.value = false;
    return;
  }

  images.value.push(...newImages);
};

const deleteImage = (id) => {
  images.value = images.value.filter((image) => image.id !== id);
  addToast({
    type: TOAST_TYPE,
    message: "Image removed successfully.",
  });
};

onMounted(async () => {
  images.value = await getImages(page.value);
  window.addEventListener("scroll", handleInfiniteScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleInfiniteScroll);
});
</script>

<template>
  <div
    ref="listEl"
    class="m-4 grid grid-cols-2 md:grid-cols-3 place-content-center gap-4 max-w-[1280px]"
  >
    <transition-group
      v-if="images.length"
      name="fade"
      tag="div"
      class="contents"
    >
      <LazyImageComponent
        v-for="image in images"
        :key="image.id"
        hydrate-on-visible
        :image="image"
        class="image fade-in"
        @delete="deleteImage"
      />
    </transition-group>
    <div v-else class="absolute inset-0 flex items-center justify-center">
      <SpinnerComponent />
    </div>
  </div>
</template>

<style scoped>
@keyframes appear {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.image {
  animation: appear;
  animation-timeline: view();
  animation-range: entry 0 cover 40%;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
  transform: scale(1);
}
</style>
