<script setup>
import CtaBand from "../components/CtaBand.vue";
import FeatureCard from "../components/FeatureCard.vue";
import MockPanel from "../components/MockPanel.vue";

const stats = [
  { value: "13,000+", label: "Vehicles with gain data" },
  { value: "4", label: "Core products, one login" },
  { value: "A$0", label: "Until your trial ends" },
  { value: "AU", label: "Support in your timezone" },
];

const steps = [
  { title: "Connect WinOLS", text: "Point the matching bot at your master file library. It indexes originals, tuned files and checksums." },
  { title: "Share your portal", text: "Your clients upload through your branded portal. Quotes, invoices and support all live in one place." },
  { title: "Get paid and grow", text: "Stripe and PayPal settle to your account, while the website and widget keep sending new enquiries." },
];

const faqs = [
  { q: "What do I actually get on day one?", a: "A branded file portal, a website built on our template, the vehicle search widget and the WinOLS matching bot, all under your own domain and logo." },
  { q: "Do I need my own WinOLS licence?", a: "Yes. TunersCloud sits on top of WinOLS: it matches files, fixes checksums and keeps the audit trail, but tuning work stays in your WinOLS install." },
  { q: "How does the trial work?", a: "14 days free with a card on file. You pick a package at signup, and the card is only charged after day 14 unless you cancel." },
  { q: "Can I keep my current website?", a: "Yes. Use the widget on your existing site, or take our design service and we rebuild it around your brand." },
];
</script>

<template>
  <div>
    <section class="hero-glow relative">
      <div class="grid-lines" />
      <div class="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <span class="chip">Software for ECU remapping businesses</span>
          <h1 class="display mt-5 text-4xl sm:text-5xl lg:text-6xl">
            Your whole tuning business,<br>
            <span class="text-brand">in one platform.</span>
          </h1>
          <p class="lede mt-5 max-w-xl">
            File portal, website, vehicle lookup widget and WinOLS matching. Replace four subscriptions with
            the one system that takes a file from upload to invoice.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink to="/signup" class="btn btn-brand btn-lg">Start 14 day free trial</RouterLink>
            <RouterLink to="/pricing" class="btn btn-ghost btn-lg">Compare packages</RouterLink>
          </div>
          <p class="mt-4 text-xs text-slate-500">Card on file · cancel any time before day 14 · no lock-in contract</p>
        </div>
        <MockPanel variant="portal" />
      </div>
    </section>

    <section class="border-y border-line bg-ink2">
      <div class="wrap grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
        <div v-for="stat in stats" :key="stat.label">
          <p class="text-2xl font-bold text-white">{{ stat.value }}</p>
          <p class="text-xs uppercase tracking-wider text-slate-500">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="max-w-2xl">
          <p class="kicker">What you get</p>
          <h2 class="display mt-3 text-3xl md:text-4xl">Three products that win work, plus the bot that does the boring part.</h2>
          <p class="lede mt-3">Each one stands alone. Together they close the loop between a customer searching for gains and money in your account.</p>
        </div>

        <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Vehicle Search Widget"
            blurb="Put the lookup on any website and let visitors find their own gains."
            :points="['Embeds on your website.', 'Users can find their vehicle to see gains.', 'Get a quote form that comes to your email.']"
            to="/vehicle-widget"
          />
          <FeatureCard
            title="Remapping Website Design & Ads"
            blurb="A site built to convert, with the marketing plumbing already wired."
            :points="['Full website design using our template.', 'Appear at the top of Google.', 'Fully track performance & ROI.']"
            to="/website-design"
          />
          <FeatureCard
            title="ECU File Portal Software"
            blurb="Your clients upload, you deliver, payment happens without a phone call."
            :points="['Receive files from your clients.', 'Automate invoicing and payment.', 'Organise support requests.']"
            to="/file-portal"
          />
        </div>

        <div class="card card-accent mt-5 grid gap-6 p-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <h3 class="text-base font-semibold uppercase tracking-wide text-white">WinOLS File Matching Bot</h3>
              <span class="pill pill-warn">Included with every package</span>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-slate-300">
              Uploads are matched against your WinOLS library in seconds, checksums are verified, and the quote
              goes out before you have opened the file. No more digging through folders at 11pm.
            </p>
            <ul class="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
              <li>· Automatic original and tuned file matching</li>
              <li>· Checksum verification before delivery</li>
              <li>· Auto-quote and invoice on match</li>
              <li>· Full audit trail per job</li>
            </ul>
            <RouterLink to="/winols-bot" class="btn btn-brand mt-5">See how matching works</RouterLink>
          </div>
          <MockPanel variant="winols" />
        </div>
      </div>
    </section>

    <section class="section border-y border-line bg-ink2">
      <div class="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p class="kicker">How it works</p>
          <h2 class="display mt-3 text-3xl md:text-4xl">Live in a day, not a quarter.</h2>
          <p class="lede mt-3">No migration project. Keep WinOLS, keep your customers, add the layer that was missing.</p>
          <div class="mt-8 space-y-5">
            <div v-for="(step, index) in steps" :key="step.title" class="flex gap-4">
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand/50 bg-brand/15 text-sm font-semibold text-orange-200">{{ index + 1 }}</span>
              <div>
                <p class="font-semibold text-white">{{ step.title }}</p>
                <p class="text-sm text-slate-400">{{ step.text }}</p>
              </div>
            </div>
          </div>
        </div>
        <MockPanel variant="website" />
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="max-w-xl">
            <p class="kicker">Packages</p>
            <h2 class="display mt-3 text-3xl md:text-4xl">Pick a package, start the trial.</h2>
          </div>
          <RouterLink to="/pricing" class="btn btn-ghost">Full comparison →</RouterLink>
        </div>
        <div class="mt-8 grid gap-5 md:grid-cols-3">
          <div class="card p-6">
            <p class="kicker">Trial</p>
            <p class="mt-2 text-3xl font-bold text-white">A$0<span class="text-sm font-normal text-slate-500">/mo</span></p>
            <p class="mt-2 text-sm text-slate-400">Full platform for 14 days. Card on file, cancel before day 14.</p>
          </div>
          <div class="card card-accent p-6">
            <div class="flex items-center justify-between">
              <p class="kicker">Workshop</p>
              <span class="pill pill-warn">Most popular</span>
            </div>
            <p class="mt-2 text-3xl font-bold text-white">A$49<span class="text-sm font-normal text-slate-500">/mo</span></p>
            <p class="mt-2 text-sm text-slate-400">Portal, website, widget and matching bot for a single workshop.</p>
          </div>
          <div class="card p-6">
            <div class="flex items-center justify-between">
              <p class="kicker">Private</p>
              <span class="pill pill-mute">Invite only</span>
            </div>
            <p class="mt-2 text-3xl font-bold text-white">Custom</p>
            <p class="mt-2 text-sm text-slate-400">Multi-branch, white label and volume file pricing, set up with you.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section border-t border-line">
      <div class="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="kicker">FAQ</p>
          <h2 class="display mt-3 text-3xl">Straight answers.</h2>
        </div>
        <div class="space-y-3">
          <details v-for="faq in faqs" :key="faq.q" class="card p-4">
            <summary class="cursor-pointer list-none text-sm font-semibold text-white">{{ faq.q }}</summary>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
