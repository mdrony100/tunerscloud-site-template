<script setup>
import CtaBand from "../components/CtaBand.vue";
import MockPanel from "../components/MockPanel.vue";

const blocks = [
  { title: "Automatic file matching", text: "Every upload is compared against your WinOLS master library and the closest original is found in seconds." },
  { title: "Checksum verification", text: "Corrections are validated before delivery, so a bad file never reaches a customer." },
  { title: "Duplicate detection", text: "See instantly when a client sends a file you have already tuned, with the job reference attached." },
  { title: "Auto-quote on match", text: "The matched stage, vehicle and price become a quote and invoice without you touching it." },
  { title: "Queue and worker health", text: "Live status of workers, queue depth and failed jobs, with a retry button in the console." },
  { title: "Read-only by design", text: "The bot reads and reports. It never modifies your master files, so your library stays intact." },
];
</script>

<template>
  <div>
    <section class="hero-glow relative">
      <div class="grid-lines" />
      <div class="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <RouterLink to="/" class="text-xs text-slate-500 hover:text-slate-300">← All products</RouterLink>
          <p class="kicker mt-4">WinOLS File Matching Bot</p>
          <h1 class="display mt-3 text-4xl sm:text-5xl">The 11pm folder search, automated.</h1>
          <p class="lede mt-4 max-w-xl">
            Files arrive, get matched against your WinOLS library, verified and quoted before you open the
            laptop. It is the difference between a file service and a queue you cannot see the end of.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <RouterLink to="/signup" class="btn btn-brand btn-lg">Start free trial</RouterLink>
            <RouterLink to="/file-portal" class="btn btn-ghost btn-lg">See the portal</RouterLink>
          </div>
        </div>
        <MockPanel variant="winols" />
      </div>
    </section>

    <section class="section border-y border-line bg-ink2">
      <div class="wrap">
        <p class="kicker">What is inside</p>
        <h2 class="display mt-3 text-3xl">Matching, checking, quoting. Every time.</h2>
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
          <p class="kicker">Under the bonnet</p>
          <h2 class="display mt-3 text-3xl">How a match happens.</h2>
          <ol class="mt-5 space-y-3 text-sm text-slate-300">
            <li>1. File arrives through the portal and is hashed on upload.</li>
            <li>2. The bot searches your library for an exact or near match by size, hash and structure.</li>
            <li>3. Best candidate is scored, checksums are verified, duplicates are flagged.</li>
            <li>4. Quote and invoice are raised with the matched stage and price.</li>
            <li>5. You get a notification with the file, the match and the money already collected.</li>
          </ol>
        </div>
        <div class="card p-6">
          <p class="kicker">Good to know</p>
          <ul class="mt-3 space-y-2 text-sm text-slate-400">
            <li>· Requires your own WinOLS licence and master file library.</li>
            <li>· Works with Stage 1 and Stage 2 files out of the box.</li>
            <li>· Every match is logged for audit and disputes.</li>
            <li>· Included in every package, no per-file fee from us.</li>
          </ul>
        </div>
      </div>
    </section>

    <CtaBand title="Stop searching folders. Start matching." text="The bot is included with every package, including the free trial." />
  </div>
</template>
