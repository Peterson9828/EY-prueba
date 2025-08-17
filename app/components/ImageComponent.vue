<script setup>
import { ref } from "vue";
import { useIntersectionObserver } from "@vueuse/core";

const URL = "https://picsum.photos/id";
const IMG_TYPE = "webp";
const WIDTH = 367;
const HEIGHT = 267;

defineEmits(["delete"]);
const props = defineProps({
  image: {
    type: Object,
    required: true,
  },
});

const imgEl = ref(null);
const imageSrc = ref("");
const isVisible = ref(false);

const url = `${URL}/${props.image.id}/${WIDTH}/${HEIGHT}.${IMG_TYPE}`;

useIntersectionObserver(imgEl, ([{ isIntersecting }]) => {
  if (isIntersecting && !imageSrc.value) {
    imageSrc.value = url;
  }
});
</script>

<template>
  <div
    class="grid place-items-center min-w-[160px] min-h-[120px] xl:w-[367px] xl:h-[267px] relative"
  >
    <span
      v-if="!isVisible"
      class="absolute inset-0 flex items-center justify-center"
    >
      <SpinnerComponent />
    </span>

    <img
      ref="imgEl"
      :src="imageSrc"
      :max-width="WIDTH"
      :max-height="HEIGHT"
      :class="[
        'rounded cursor-pointer transition-opacity duration-700 ease-in-out',
        isVisible ? 'opacity-100 hover:opacity-60' : 'opacity-0',
      ]"
      @click="$emit('delete', image.id)"
      @load="isVisible = true"
    />
  </div>
</template>
