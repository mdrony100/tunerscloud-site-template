<script setup>
import CtaBand from "../components/CtaBand.vue";
import MockPanel from "../components/MockPanel.vue";

const blocks = [
  { title: "Client uploads", text: "Branded portal on your own domain. Clients drag in the original, pick the stage and vehicle, and see the price before they pay." },
  { title: "Automated invoicing", text: "Every job raises a quote and invoice with your GST settings, sent by email and paid by card through Stripe or PayPal." },
  { title: "Support that stays organised", text: "Each job carries its own thread: files, notes, revision requests. Nothing lives in WhatsApp anymore." },
  { title: "Credits and wallets", text: "Sell file bundles up front, apply volume tiers, and let regulars draw down a balance instead of paying each time." },
  { title: "Delivery with a receipt", text: "Tuned file, checksum report and invoice go out together, with an audit trail of who downloaded what and when." },
  { title: "Your data, your exports", text: "Every job, customer and invoice is exportable. No hostage data, no per-seat surprises." },
];
const steps = [
  "Client opens your portal and uploads the original file.",
  "The bot matches it and the price is quoted automatically.",
  "You tune in WinOLS, upload the result, get paid.",
];
</script>

<template>
  <div>
    <section class="hero-glow relative">
      <div class="grid-lines" />
      <div class="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <RouterLink to="/" class="text-xs text-slate-500 hover:text-slate-300">← All products</RouterLink>
          <p class="kicker mt-4">ECU File Portal Software</p>
          <h1 class="display mt-3 text-4xl sm:text-5xl">Receive files, invoice and deliver without leaving the dashboard.</h1>
          <p class="lede mt-4 max-w-xl">
            The portal your customers actually use. Uploads, quotes, payments and support in one branded
            place, so you stop running a file service out of an inbox.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <RouterLink to="/signup" class="btn btn-brand btn-lg">Start free trial</RouterLink>
            <RouterLink to="/pricing" class="btn btn-ghost btn-lg">What it costs</RouterLink>
          </div>
        </div>
        <MockPanel variant="portal" />
      </div>
    </section>

    <section class="section border-y border-line bg-ink2">
      <div class="wrap">
        <p class="kicker">What is inside</p>
        <h2 class="display mt-3 text-3xl">Everything a file service needs, nothing it does not.</h2>
        <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div v-for="block in blocks" :key="block.title" class="card p-5">
            <p class="font-semibold text-white">{{ block.title }}</p>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ block.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="kicker">How it works</p>
          <h2 class="display mt-3 text-3xl">Three steps, no phone calls.</h2>
          <ol class="mt-6 space-y-4">
            <li v-for="(step, i) in steps" :key="step" class="flex gap-3 text-sm text-slate-300">
              <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-xs font-semibold text-slate-400">{{ i + 1 }}</span>
              {{ step }}
            </li>
          </ol>
          <p class="mt-6 text-sm text-slate-400">
            Works with Stripe and PayPal in test or live mode, with webhook health shown in the console so a
            failed payment never goes unnoticed.
          </p>
        </div>
        <div class="card p-6">
          <p class="kicker">Included</p>
          <ul class="mt-3 space-y-2 text-sm text-slate-300">
            <li>· Branded subdomain and logo</li>
            <li>· Card payments and file credits</li>
            <li>· GST and tax settings per supplier</li>
            <li>· Revision requests and job notes</li>
            <li>· Delivery emails with download links</li>
            <li>· CSV export of jobs and invoices</li>
          </ul>
        </div>
      </div>
    </section>

    <CtaBand title="See your own portal in a day." text="We set up your subdomain, branding and payment gateway as part of onboarding." />
  </div>
</template>
