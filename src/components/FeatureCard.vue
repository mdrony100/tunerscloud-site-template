<script setup>
defineProps({
  title: { type: String, required: true },
  blurb: { type: String, required: true },
  points: { type: Array, default: () => [] },
  to: { type: String, required: true },
  badge: { type: String, default: "" },
  accent: { type: Boolean, default: false },
});
</script>

<template>
  <article class="card card-hover flex h-full flex-col p-6" :class="accent ? 'card-accent' : ''">
    <div class="flex items-start justify-between gap-3">
      <h3 class="text-base font-semibold uppercase tracking-wide text-white">{{ title }}</h3>
      <span v-if="badge" class="pill pill-warn whitespace-nowrap">{{ badge }}</span>
    </div>
    <p class="mt-3 text-sm leading-relaxed text-slate-400">{{ blurb }}</p>
    <ul class="mt-4 space-y-2.5">
      <li v-for="point in points" :key="point" class="flex gap-2.5 text-sm text-slate-300">
        <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
        <span>{{ point }}</span>
      </li>
    </ul>
    <RouterLink :to="to" class="btn btn-ghost mt-6 self-start">
      Learn more
      <span aria-hidden="true">→</span>
    </RouterLink>
  </article>
</template>
