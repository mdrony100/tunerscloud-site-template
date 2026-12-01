<script setup>
import { ref } from "vue";
import CtaBand from "../components/CtaBand.vue";

const annual = ref(false);
const rows = [
  { label: "ECU File Portal Software", trial: true, workshop: true, private: true },
  { label: "Vehicle Search Widget", trial: true, workshop: true, private: true },
  { label: "WinOLS File Matching Bot", trial: true, workshop: true, private: true },
  { label: "Remapping Website Design & Ads", trial: false, workshop: true, private: true },
  { label: "Google Ads management", trial: false, workshop: false, private: true },
  { label: "White label domain", trial: false, workshop: false, private: true },
  { label: "Volume file pricing", trial: false, workshop: false, private: true },
  { label: "AI file fee add-on", trial: true, workshop: true, private: true },
  { label: "Bosch and DTC lookups", trial: true, workshop: true, private: true },
];
</script>

<template>
  <div>
    <section class="hero-glow relative">
      <div class="grid-lines" />
      <div class="wrap py-16 text-center">
        <p class="kicker">Plans & pricing</p>
        <h1 class="display mx-auto mt-3 max-w-3xl text-4xl sm:text-5xl">One subscription, four products, no setup fee.</h1>
        <p class="lede mx-auto mt-4 max-w-2xl">Start with 14 days free. Keep the package that fits how many files you process a month.</p>
        <div class="mt-7 inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1">
          <button class="rounded-full px-4 py-1.5 text-sm font-semibold" :class="!annual ? 'bg-brand text-[#120a03]' : 'text-slate-300'" type="button" @click="annual = false">Monthly</button>
          <button class="rounded-full px-4 py-1.5 text-sm font-semibold" :class="annual ? 'bg-brand text-[#120a03]' : 'text-slate-300'" type="button" @click="annual = true">Annual · 2 months free</button>
        </div>
      </div>
    </section>

    <section class="pb-4">
      <div class="wrap grid gap-5 md:grid-cols-3">
        <div class="card flex flex-col p-6">
          <p class="kicker">Trial</p>
          <p class="mt-3 text-4xl font-bold text-white">A$0</p>
          <p class="mt-1 text-sm text-slate-500">14 days, card on file</p>
          <ul class="mt-5 space-y-2 text-sm text-slate-300">
            <li>· Full portal and widget</li>
            <li>· WinOLS matching bot</li>
            <li>· 10 file jobs to test</li>
          </ul>
          <RouterLink to="/signup?plan=trial" class="btn btn-ghost mt-6">Start free trial</RouterLink>
        </div>

        <div class="card card-accent flex flex-col p-6">
          <div class="flex items-center justify-between">
            <p class="kicker">Workshop</p>
            <span class="pill pill-warn">Most popular</span>
          </div>
          <p class="mt-3 text-4xl font-bold text-white">A${{ annual ? "490" : "49" }}<span class="text-sm font-normal text-slate-500">/{{ annual ? "yr" : "mo" }}</span></p>
          <p class="mt-1 text-sm text-slate-500">Single workshop, unlimited files</p>
          <ul class="mt-5 space-y-2 text-sm text-slate-300">
            <li>· Portal, widget and matching bot</li>
            <li>· Website design and hosting</li>
            <li>· Local SEO pages</li>
            <li>· Stripe and PayPal payments</li>
          </ul>
          <RouterLink to="/signup?plan=workshop" class="btn btn-brand mt-6">Start free trial</RouterLink>
        </div>

        <div class="card flex flex-col p-6">
          <div class="flex items-center justify-between">
            <p class="kicker">Private</p>
            <span class="pill pill-mute">Invite only</span>
          </div>
          <p class="mt-3 text-4xl font-bold text-white">Custom</p>
          <p class="mt-1 text-sm text-slate-500">Multi-branch and white label</p>
          <ul class="mt-5 space-y-2 text-sm text-slate-300">
            <li>· Everything in Workshop</li>
            <li>· Ads management</li>
            <li>· Volume file pricing</li>
            <li>· Priority support</li>
          </ul>
          <RouterLink to="/signup?plan=private" class="btn btn-ghost mt-6">Request access</RouterLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2 class="display text-2xl">What each package includes</h2>
        <div class="mt-6 overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr class="border-b border-line text-left text-xs uppercase tracking-wider text-slate-500">
                <th class="py-3">Feature</th>
                <th class="py-3 text-center">Trial</th>
                <th class="py-3 text-center">Workshop</th>
                <th class="py-3 text-center">Private</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in rows" :key="row.label" class="border-b border-line/70">
                <td class="py-3 text-slate-300">{{ row.label }}</td>
                <td class="py-3 text-center" :class="row.trial ? 'text-brand' : 'text-slate-600'">{{ row.trial ? "✓" : "—" }}</td>
                <td class="py-3 text-center" :class="row.workshop ? 'text-brand' : 'text-slate-600'">{{ row.workshop ? "✓" : "—" }}</td>
                <td class="py-3 text-center" :class="row.private ? 'text-brand' : 'text-slate-600'">{{ row.private ? "✓" : "—" }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-xs text-slate-500">Prices in AUD, exclude GST. File jobs beyond your allowance use your package rate.</p>
      </div>
    </section>

    <CtaBand title="Not sure which package?" text="Start the trial on Workshop. You can move down to Trial limits or up to Private before day 14." />
  </div>
</template>
