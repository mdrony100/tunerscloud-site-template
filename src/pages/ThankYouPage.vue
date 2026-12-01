<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const plan = computed(() => (typeof route.query.plan === "string" ? route.query.plan : "workshop"));
const trialEnds = computed(() => {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return date.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
});
const steps = [
  { title: "Check your inbox", text: "Portal link, invoice and onboarding call invite are on the way." },
  { title: "Connect WinOLS", text: "Point the matching bot at your master file library during onboarding." },
  { title: "Send your first file", text: "Upload through the portal and watch it match, quote and invoice." },
];
</script>

<template>
  <div class="hero-glow relative">
    <div class="grid-lines" />
    <div class="wrap max-w-3xl py-20 text-center">
      <span class="chip">Trial started</span>
      <h1 class="display mt-5 text-4xl sm:text-5xl">You are in. Welcome to TunersCloud.</h1>
      <p class="lede mx-auto mt-4 max-w-xl">
        Your <span class="text-white">{{ plan }}</span> trial is active until {{ trialEnds }}. Nothing is charged before then.
      </p>
      <div class="mt-10 grid gap-4 text-left sm:grid-cols-3">
        <div v-for="(step, i) in steps" :key="step.title" class="card p-5">
          <span class="flex h-7 w-7 items-center justify-center rounded-full border border-brand/50 bg-brand/15 text-xs font-semibold text-orange-200">{{ i + 1 }}</span>
          <p class="mt-3 font-semibold text-white">{{ step.title }}</p>
          <p class="mt-1 text-sm text-slate-400">{{ step.text }}</p>
        </div>
      </div>
      <div class="mt-10 flex flex-wrap justify-center gap-3">
        <a href="https://tunerscloud.com/tunerscloud/console/login" class="btn btn-brand btn-lg">Open my console</a>
        <RouterLink to="/" class="btn btn-ghost btn-lg">Back to site</RouterLink>
      </div>
    </div>
  </div>
</template>
