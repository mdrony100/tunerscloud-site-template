<script setup>
import CtaBand from "../components/CtaBand.vue";
import MockPanel from "../components/MockPanel.vue";

const blocks = [
  { title: "One line to embed", text: "Drop a script tag into any site, WordPress or otherwise. It inherits your colours and font." },
  { title: "13,000+ vehicles", text: "Cars, 4x4s, tractors, trucks and machinery, with original and tuned figures for Stage 1 and Stage 2." },
  { title: "Gains people understand", text: "Power, torque, percentage gain and the price for that vehicle, shown the moment they pick their engine." },
  { title: "Quote form to your inbox", text: "Every lookup can end in an enquiry with the vehicle attached, so the first reply is already specific." },
  { title: "Multi-language and currency", text: "Serve overseas visitors in their language and currency without maintaining a second site." },
  { title: "Lookup analytics", text: "See the makes and models people search that you cannot tune yet, then add them first." },
];
</script>

<template>
  <div>
    <section class="hero-glow relative">
      <div class="grid-lines" />
      <div class="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <RouterLink to="/" class="text-xs text-slate-500 hover:text-slate-300">← All products</RouterLink>
          <p class="kicker mt-4">Vehicle Search Widget</p>
          <h1 class="display mt-3 text-4xl sm:text-5xl">Let visitors find their own gains, then ask you for a quote.</h1>
          <p class="lede mt-4 max-w-xl">
            The lookup that turns a curious visitor into an enquiry with a vehicle attached. It runs on your
            site, in your brand, and every search lands in your inbox.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <RouterLink to="/signup" class="btn btn-brand btn-lg">Start free trial</RouterLink>
            <RouterLink to="/website-design" class="btn btn-ghost btn-lg">Get the whole website</RouterLink>
          </div>
        </div>
        <MockPanel variant="widget" />
      </div>
    </section>

    <section class="section border-y border-line bg-ink2">
      <div class="wrap">
        <p class="kicker">What is inside</p>
        <h2 class="display mt-3 text-3xl">Small embed, serious conversion tool.</h2>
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
        <div class="card p-5">
          <p class="kicker">Embed snippet</p>
          <pre class="mt-3 overflow-x-auto rounded-lg border border-line bg-ink px-4 py-3 text-xs text-slate-300">&lt;script src="https://cdn.tunerscloud.com/widget.js"
        data-tenant="your-brand"&gt;&lt;/script&gt;</pre>
          <p class="mt-3 text-xs text-slate-500">Works with the portal, so a lookup can become a booked job in two clicks.</p>
        </div>
        <div>
          <p class="kicker">Why it works</p>
          <h2 class="display mt-3 text-3xl">People search for their car, not your service page.</h2>
          <p class="lede mt-3">
            The widget answers the question they came with, then offers the next step. Enquiries arrive with
            make, model, engine and expected gains already filled in.
          </p>
        </div>
      </div>
    </section>

    <CtaBand title="Put the lookup on your site this week." text="Included in every package, on your existing website or ours." />
  </div>
</template>
