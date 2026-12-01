<script setup>
import { computed, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const plans = [
  { code: "trial", name: "Trial", price: "A$0", note: "14 days free", blurb: "Full platform, 10 file jobs" },
  { code: "workshop", name: "Workshop", price: "A$49/mo", note: "Most popular", blurb: "Unlimited files, website included" },
  { code: "private", name: "Private", price: "Custom", note: "Invite only", blurb: "White label and volume pricing" },
];

const step = ref(1);
const error = ref("");
const busy = ref(false);
const form = reactive({
  company: "",
  name: "",
  email: "",
  dial: "+61",
  phone: "",
  plan: typeof route.query.plan === "string" && plans.some((p) => p.code === route.query.plan) ? route.query.plan : "workshop",
  card: "",
  expiry: "",
  cvc: "",
  terms: false,
});

const selected = computed(() => plans.find((p) => p.code === form.plan) ?? plans[1]);
const trialEnds = computed(() => {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return date.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
});
const orderAmount = computed(() => (form.plan === "private" ? "Quoted" : form.plan === "trial" ? "A$0 today" : "A$49.00 / month"));

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function next() {
  error.value = "";
  if (form.company.trim().length < 2) return (error.value = "Enter your company name.");
  if (form.name.trim().length < 2) return (error.value = "Enter your full name.");
  if (!validEmail(form.email)) return (error.value = "Enter a valid email address.");
  if (form.phone.replace(/\D/g, "").length < 8) return (error.value = "Enter a contact phone number.");
  step.value = 2;
}

function submit() {
  error.value = "";
  if (form.card.replace(/\D/g, "").length < 15) return (error.value = "Enter a valid card number.");
  if (!/^\d{2}\s?\/\s?\d{2}$/.test(form.expiry)) return (error.value = "Enter the expiry as MM/YY.");
  if (form.cvc.replace(/\D/g, "").length < 3) return (error.value = "Enter the 3 or 4 digit CVC.");
  if (!form.terms) return (error.value = "Please accept the terms to continue.");
  busy.value = true;
  window.setTimeout(() => {
    busy.value = false;
    router.push({ path: "/thank-you", query: { plan: form.plan } });
  }, 600);
}
</script>

<template>
  <div class="hero-glow relative">
    <div class="grid-lines" />
    <div class="wrap grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <div class="card p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4">
          <p class="kicker">Start your 14 day free trial</p>
          <RouterLink to="/pricing" class="text-xs text-slate-500 hover:text-slate-300">Close</RouterLink>
        </div>

        <div class="mt-5 flex items-center gap-4 text-xs">
          <span :class="step === 1 ? 'text-white' : 'text-slate-500'">Step 1 · Tell us about your business</span>
          <span class="text-slate-700">/</span>
          <span :class="step === 2 ? 'text-white' : 'text-slate-500'">Step 2 · Trial details</span>
        </div>
        <div class="stepbar mt-2">
          <span class="step is-on" />
          <span class="step" :class="step === 2 ? 'is-on' : ''" />
        </div>

        <p v-if="error" class="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{{ error }}</p>

        <div v-if="step === 1" class="mt-6 space-y-4">
          <label class="block">
            <span class="label">Company name</span>
            <input v-model="form.company" class="field" placeholder="Torque Lab Performance">
          </label>
          <label class="block">
            <span class="label">Full name</span>
            <input v-model="form.name" class="field" placeholder="Rony Mia">
          </label>
          <label class="block">
            <span class="label">Email address</span>
            <input v-model="form.email" class="field" type="email" placeholder="you@yourbusiness.com.au">
          </label>
          <label class="block">
            <span class="label">Phone</span>
            <div class="flex gap-2">
              <select v-model="form.dial" class="field w-24" aria-label="Country code">
                <option value="+61">+61</option>
                <option value="+64">+64</option>
                <option value="+44">+44</option>
                <option value="+1">+1</option>
                <option value="+880">+880</option>
              </select>
              <input v-model="form.phone" class="field" placeholder="412 345 678">
            </div>
          </label>
          <p class="help">Receive updates, news and offers by email and text. You can opt out any time.</p>
          <button class="btn btn-brand btn-lg w-full" type="button" @click="next">Go to step 2</button>
          <p class="text-center text-xs text-slate-500">No charge today · cancel before {{ trialEnds }}</p>
        </div>

        <div v-else class="mt-6 space-y-5">
          <button class="text-xs text-slate-400 hover:text-white" type="button" @click="step = 1">← Go back to step 1</button>

          <div>
            <p class="label">Choose your package</p>
            <div class="space-y-2">
              <label v-for="plan in plans" :key="plan.code" class="flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3" :class="form.plan === plan.code ? 'border-brand bg-brand/10' : 'border-line'">
                <span class="flex items-center gap-3">
                  <input v-model="form.plan" class="check" type="radio" name="plan" :value="plan.code">
                  <span>
                    <span class="block text-sm font-semibold text-white">{{ plan.name }} · {{ plan.price }}</span>
                    <span class="block text-xs text-slate-400">{{ plan.blurb }}</span>
                  </span>
                </span>
                <span v-if="plan.code === 'workshop'" class="pill pill-warn">Popular</span>
              </label>
            </div>
          </div>

          <div>
            <p class="label">Payment information</p>
            <div class="space-y-2">
              <input v-model="form.card" class="field" inputmode="numeric" placeholder="Card number">
              <div class="grid grid-cols-2 gap-2">
                <input v-model="form.expiry" class="field" placeholder="MM/YY">
                <input v-model="form.cvc" class="field" inputmode="numeric" placeholder="CVC">
              </div>
            </div>
            <p class="help">Card is stored with Stripe. Charged on day 15 unless you cancel.</p>
          </div>

          <div class="rounded-lg border border-line bg-ink2 p-4">
            <p class="label">Order summary</p>
            <div class="flex items-center justify-between text-sm text-slate-300">
              <span>{{ selected.name }} plan</span>
              <span>{{ orderAmount }}</span>
            </div>
            <div class="mt-2 flex items-center justify-between text-xs text-slate-500">
              <span>Trial ends</span>
              <span>{{ trialEnds }}</span>
            </div>
          </div>

          <label class="flex items-start gap-2 text-xs text-slate-400">
            <input v-model="form.terms" class="check mt-0.5" type="checkbox">
            <span>I agree to the Terms of Service and Privacy Policy, and to the card on file being charged after the trial.</span>
          </label>

          <button class="btn btn-brand btn-lg w-full" type="button" :disabled="busy" @click="submit">
            {{ busy ? "Creating your account…" : "Start your 14 day free trial" }}
          </button>
          <p class="text-center text-xs text-slate-500">100% secure · Stripe · cancel any time</p>
        </div>
      </div>

      <aside class="card p-6">
        <p class="kicker">Your trial</p>
        <p class="mt-3 text-2xl font-bold text-white">{{ selected.name }}</p>
        <p class="text-sm text-slate-400">{{ selected.blurb }}</p>
        <div class="mt-5 space-y-2 text-sm text-slate-300">
          <p>· ECU File Portal Software</p>
          <p>· Vehicle Search Widget</p>
          <p>· WinOLS File Matching Bot</p>
          <p v-if="form.plan !== 'trial'">· Remapping Website Design & Ads</p>
          <p v-if="form.plan === 'private'">· White label and volume pricing</p>
        </div>
        <div class="mt-6 rounded-lg border border-line bg-ink2 p-4 text-xs text-slate-400">
          <p class="text-slate-300">Trial ends {{ trialEnds }}</p>
          <p class="mt-1">We email your portal link and onboarding call invite straight after signup.</p>
        </div>
        <p class="mt-5 text-xs text-slate-500">Questions? Reply to the welcome email and you reach a real person in Australia.</p>
      </aside>
    </div>
  </div>
</template>
