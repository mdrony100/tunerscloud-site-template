<script setup>
defineProps({
  title: { type: String, default: "Ready to run your tuning business on one platform?" },
  text: { type: String, default: "Start a 14 day free trial. Card on file, cancel any time before day 14 and you are not charged." },
});
</script>

<template>
  <section class="section-tight">
    <div class="wrap">
      <div class="card card-accent flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
        <div>
          <h2 class="display text-2xl md:text-3xl">{{ title }}</h2>
          <p class="lede mt-2 max-w-2xl">{{ text }}</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <RouterLink to="/signup" class="btn btn-brand btn-lg">Start free trial</RouterLink>
          <RouterLink to="/pricing" class="btn btn-ghost btn-lg">See pricing</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
