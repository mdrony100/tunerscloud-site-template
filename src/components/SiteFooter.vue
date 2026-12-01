<script setup>
const groups = [
  { title: "Platform", links: [
    { to: "/file-portal", label: "ECU File Portal" },
    { to: "/website-design", label: "Website Design & Ads" },
    { to: "/vehicle-widget", label: "Vehicle Search Widget" },
    { to: "/winols-bot", label: "WinOLS Matching Bot" },
  ] },
  { title: "Business", links: [
    { to: "/pricing", label: "Plans & pricing" },
    { to: "/signup", label: "Start a free trial" },
    { to: "/pricing", label: "Compare features" },
    { to: "/pricing", label: "Add-ons" },
  ] },
  { title: "Company", links: [
    { to: "/", label: "About TunersCloud" },
    { to: "/", label: "Contact" },
    { to: "/", label: "Status" },
    { to: "/", label: "Changelog" },
  ] },
];
</script>

<template>
  <footer class="border-t border-line bg-ink2">
    <div class="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
      <div>
        <img src="/brand/logo-on-dark-white.png" alt="TunersCloud" class="h-7 w-auto">
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
          The file portal, website and WinOLS matching platform for ECU remapping businesses.
          Built for tuners who want to look bigger, work faster and get paid on time.
        </p>
        <p class="mt-4 text-xs text-slate-500">Australian owned · Stripe payments · WinOLS native</p>
      </div>
      <div v-for="group in groups" :key="group.title">
        <p class="kicker">{{ group.title }}</p>
        <ul class="mt-3 space-y-2">
          <li v-for="link in group.links" :key="link.label">
            <RouterLink :to="link.to" class="text-sm text-slate-400 hover:text-white">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
    <div class="divider" />
    <div class="wrap flex flex-col items-start justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
      <p>© 2026 TunersCloud. All rights reserved.</p>
      <p class="flex items-center gap-4">
        <span>Terms</span><span>Privacy</span><span>Refunds</span><span>Cookies</span>
      </p>
    </div>
  </footer>
</template>
