<script setup>
defineProps({ variant: { type: String, default: "portal" } });

const jobs = [
  { ref: "TC-2481", vehicle: "VW Golf GTI Mk7 2.0 TSI", stage: "Stage 1", state: "Ready", tone: "pill-ok" },
  { ref: "TC-2480", vehicle: "BMW 320d F30 2.0d", stage: "Stage 2", state: "In review", tone: "pill-warn" },
  { ref: "TC-2479", vehicle: "Ford Ranger PX3 2.0 BiT", stage: "Stage 1", state: "Delivered", tone: "pill-mute" },
];
const vehicles = [
  { make: "Audi", model: "S3 8V", engine: "2.0 TFSI", power: "306 hp", gain: "+62 hp" },
  { make: "Toyota", model: "Hilux GUN126", engine: "2.8 D-4D", power: "204 hp", gain: "+48 hp" },
  { make: "Mercedes", model: "C250 W205", engine: "2.0 Turbo", power: "211 hp", gain: "+54 hp" },
];
</script>

<template>
  <div class="mock shadow-2xl shadow-black/60">
    <div class="mock-bar">
      <span class="dot" /><span class="dot" /><span class="dot" />
      <span class="ml-2 text-[11px] text-slate-500">
        {{ variant === "widget" ? "your-site.com.au/vehicle-lookup" : variant === "website" ? "yourbrand.com.au" : variant === "winols" ? "WinOLS matching · queue" : "portal.yourbrand.com.au" }}
      </span>
    </div>

    <div v-if="variant === 'portal'" class="p-4">
      <div class="flex items-center justify-between">
        <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Incoming files</p>
        <span class="pill pill-warn">3 waiting</span>
      </div>
      <div class="mt-3 overflow-hidden rounded-lg border border-line">
        <div v-for="job in jobs" :key="job.ref" class="mock-row">
          <div class="min-w-0">
            <p class="truncate font-medium text-slate-200">{{ job.vehicle }}</p>
            <p class="text-[11px] text-slate-500">{{ job.ref }} · {{ job.stage }}</p>
          </div>
          <span class="pill" :class="job.tone">{{ job.state }}</span>
        </div>
      </div>
      <div class="mt-3 grid grid-cols-3 gap-2 text-center">
        <div class="rounded-lg border border-line p-2">
          <p class="text-sm font-semibold text-white">A$1,240</p>
          <p class="text-[10px] uppercase tracking-wider text-slate-500">Paid today</p>
        </div>
        <div class="rounded-lg border border-line p-2">
          <p class="text-sm font-semibold text-white">18</p>
          <p class="text-[10px] uppercase tracking-wider text-slate-500">Files</p>
        </div>
        <div class="rounded-lg border border-line p-2">
          <p class="text-sm font-semibold text-white">4m 12s</p>
          <p class="text-[10px] uppercase tracking-wider text-slate-500">Avg reply</p>
        </div>
      </div>
    </div>

    <div v-else-if="variant === 'widget'" class="p-4">
      <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Find your gains</p>
      <div class="mt-3 grid grid-cols-2 gap-2">
        <div class="rounded-lg border border-line bg-ink2 px-2 py-1.5 text-xs text-slate-400">Audi</div>
        <div class="rounded-lg border border-line bg-ink2 px-2 py-1.5 text-xs text-slate-400">S3 8V</div>
        <div class="col-span-2 rounded-lg border border-line bg-ink2 px-2 py-1.5 text-xs text-slate-400">2.0 TFSI 2015</div>
      </div>
      <div class="mt-3 overflow-hidden rounded-lg border border-line">
        <div v-for="v in vehicles" :key="v.model" class="mock-row">
          <span class="text-slate-300">{{ v.make }} {{ v.model }}</span>
          <span class="text-slate-500">{{ v.power }}</span>
          <span class="pill pill-ok">+{{ v.gain.replace('+', '') }}</span>
        </div>
      </div>
      <div class="mt-3 rounded-lg border border-brand/40 bg-brand/10 px-3 py-2 text-xs text-orange-200">
        Get a quote for this vehicle → sent to your inbox
      </div>
    </div>

    <div v-else-if="variant === 'website'" class="p-4">
      <div class="rounded-lg border border-line bg-ink2 p-3">
        <div class="flex items-center justify-between">
          <span class="text-sm font-semibold text-white">Your Brand Tuning</span>
          <span class="pill pill-warn">Book now</span>
        </div>
        <p class="mt-2 text-lg font-semibold leading-tight text-white">More power. Better economy.<br>Booked online.</p>
        <div class="mt-3 flex gap-2">
          <span class="chip">Stage 1 from A$699</span>
          <span class="chip">Mobile service</span>
        </div>
      </div>
      <div class="mt-3 grid grid-cols-3 gap-2">
        <div class="rounded-lg border border-line p-2 text-center text-[11px] text-slate-400">Local SEO</div>
        <div class="rounded-lg border border-line p-2 text-center text-[11px] text-slate-400">Google Ads</div>
        <div class="rounded-lg border border-line p-2 text-center text-[11px] text-slate-400">Call tracking</div>
      </div>
    </div>

    <div v-else class="p-4">
      <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">WinOLS matching</p>
      <div class="mt-3 space-y-2">
        <div class="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-xs">
          <span class="text-slate-300">Golf_GTI_2.0TSI_ori.bin</span>
          <span class="pill pill-ok">Match found · 98.4%</span>
        </div>
        <div class="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-xs">
          <span class="text-slate-300">Ranger_2.0BiT_stage1.bin</span>
          <span class="pill pill-warn">Checksum fixing</span>
        </div>
        <div class="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-xs">
          <span class="text-slate-300">Hilux_2.8D_ori.bin</span>
          <span class="pill pill-mute">Queued</span>
        </div>
      </div>
      <div class="mt-3 rounded-lg border border-line bg-ink2 px-3 py-2 text-[11px] text-slate-400">
        Auto-quote sent · A$149 · invoice #TC-2481 paid
      </div>
    </div>
  </div>
</template>
