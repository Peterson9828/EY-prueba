<script setup>
const store = useToastStore();
const { toasts } = storeToRefs(store);
</script>
<template>
  <div class="fixed top-2 right-2 z-50">
    <toast-component v-for="toast in toasts" :key="toast.id" :toast="toast" />
  </div>
</template>

<style scoped>
.blur-load {
  background-size: cover;
  background-position: center;
}
</style>
