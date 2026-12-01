<script setup>
import { ref } from "vue";

const open = ref(false);
const links = [
  { to: "/file-portal", label: "File Portal" },
  { to: "/website-design", label: "Website Design" },
  { to: "/vehicle-widget", label: "Vehicle Widget" },
  { to: "/winols-bot", label: "WinOLS Bot" },
  { to: "/pricing", label: "Pricing" },
];
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line/80 bg-ink/85 backdrop-blur-xl">
    <div class="wrap flex h-16 items-center justify-between gap-4">
      <RouterLink to="/" class="flex items-center gap-2">
        <img src="/brand/logo-on-dark-white.png" alt="TunersCloud" class="h-7 w-auto">
      </RouterLink>

      <nav class="hidden items-center gap-1 lg:flex">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="navlink whitespace-nowrap">
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="hidden items-center gap-2 lg:flex">
        <a href="https://tunerscloud.com/tunerscloud/console/login" class="btn btn-ghost">Sign in</a>
        <RouterLink to="/signup" class="btn btn-brand">Start free trial</RouterLink>
      </div>

      <button class="btn btn-ghost lg:hidden" type="button" aria-label="Menu" @click="open = !open">
        {{ open ? "Close" : "Menu" }}
      </button>
    </div>

    <div v-if="open" class="border-t border-line bg-ink2 lg:hidden">
      <div class="wrap flex flex-col gap-1 py-3">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="navlink" @click="open = false">
          {{ link.label }}
        </RouterLink>
        <RouterLink to="/signup" class="btn btn-brand mt-2" @click="open = false">Start free trial</RouterLink>
      </div>
    </div>
  </header>
</template>
