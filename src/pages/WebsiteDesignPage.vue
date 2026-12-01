<script setup>
import CtaBand from "../components/CtaBand.vue";
import MockPanel from "../components/MockPanel.vue";

const blocks = [
  { title: "Design from our template", text: "A conversion-first layout for tuning businesses: services, gains table, pricing, reviews and booking. Rebranded with your logo and colours." },
  { title: "Local SEO built in", text: "Service pages per area, schema markup, fast mobile pages and a Google Business profile set up properly." },
  { title: "Google Ads that are measured", text: "Search campaigns for the services you actually want, with call tracking and conversion events on the quote form." },
  { title: "Performance reporting", text: "See enquiries, calls, booked jobs and revenue per channel, so budget follows what works." },
  { title: "Content and photography", text: "Copy written for tuners, image direction for your workshop, and a blog structure that ranks." },
  { title: "No plugin maintenance", text: "Static, fast, and hosted with us. No WordPress updates at midnight before a busy weekend." },
];
</script>

<template>
  <div>
    <section class="hero-glow relative">
      <div class="grid-lines" />
      <div class="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <RouterLink to="/" class="text-xs text-slate-500 hover:text-slate-300">← All products</RouterLink>
          <p class="kicker mt-4">Remapping Website Design & Ads</p>
          <h1 class="display mt-3 text-4xl sm:text-5xl">A website that turns searches into booked jobs.</h1>
          <p class="lede mt-4 max-w-xl">
            Designed for ECU remapping, not borrowed from a generic agency template. Launch in weeks, rank
            locally, and track every enquiry back to the keyword that paid for it.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <RouterLink to="/signup" class="btn btn-brand btn-lg">Start free trial</RouterLink>
            <RouterLink to="/vehicle-widget" class="btn btn-ghost btn-lg">Add the widget</RouterLink>
          </div>
        </div>
        <MockPanel variant="website" />
      </div>
    </section>

    <section class="section border-y border-line bg-ink2">
      <div class="wrap">
        <p class="kicker">What is inside</p>
        <h2 class="display mt-3 text-3xl">Design, SEO and ads as one job.</h2>
        <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div v-for="block in blocks" :key="block.title" class="card p-5">
            <p class="font-semibold text-white">{{ block.title }}</p>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ block.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p class="kicker">Built to convert</p>
          <h2 class="display mt-3 text-3xl">The pages that actually make money.</h2>
          <ul class="mt-5 space-y-3 text-sm text-slate-300">
            <li>· Home with a gains lookup above the fold</li>
            <li>· Service pages per engine family and per suburb</li>
            <li>· Before/after dyno proof and customer reviews</li>
            <li>· Booking form that writes straight into your portal</li>
            <li>· Speed and Core Web Vitals kept green</li>
          </ul>
        </div>
        <div class="card p-6">
          <p class="kicker">Timeline</p>
          <div class="mt-4 space-y-3 text-sm">
            <div class="flex justify-between border-b border-line pb-2"><span class="text-slate-400">Brand and content workshop</span><span class="text-slate-200">Week 1</span></div>
            <div class="flex justify-between border-b border-line pb-2"><span class="text-slate-400">Design and build</span><span class="text-slate-200">Week 2-3</span></div>
            <div class="flex justify-between border-b border-line pb-2"><span class="text-slate-400">SEO and tracking</span><span class="text-slate-200">Week 3</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Launch and ads live</span><span class="text-slate-200">Week 4</span></div>
          </div>
        </div>
      </div>
    </section>

    <CtaBand title="Want the site without the agency invoice?" text="Website design and ads are included in Workshop and Private packages." />
  </div>
</template>
