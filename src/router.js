import { createRouter, createWebHashHistory } from "vue-router";
import HomePage from "./pages/HomePage.vue";
import FilePortalPage from "./pages/FilePortalPage.vue";
import WebsiteDesignPage from "./pages/WebsiteDesignPage.vue";
import VehicleWidgetPage from "./pages/VehicleWidgetPage.vue";
import WinolsBotPage from "./pages/WinolsBotPage.vue";
import PricingPage from "./pages/PricingPage.vue";
import SignupPage from "./pages/SignupPage.vue";
import ThankYouPage from "./pages/ThankYouPage.vue";

const routes = [
  { path: "/", component: HomePage, meta: { title: "TunersCloud · One platform for your remapping business" } },
  { path: "/file-portal", component: FilePortalPage, meta: { title: "ECU File Portal Software · TunersCloud" } },
  { path: "/website-design", component: WebsiteDesignPage, meta: { title: "Remapping Website Design & Ads · TunersCloud" } },
  { path: "/vehicle-widget", component: VehicleWidgetPage, meta: { title: "Vehicle Search Widget · TunersCloud" } },
  { path: "/winols-bot", component: WinolsBotPage, meta: { title: "WinOLS File Matching Bot · TunersCloud" } },
  { path: "/pricing", component: PricingPage, meta: { title: "Plans & pricing · TunersCloud" } },
  { path: "/signup", component: SignupPage, meta: { title: "Start your 14 day free trial · TunersCloud" } },
  { path: "/thank-you", component: ThankYouPage, meta: { title: "Trial started · TunersCloud" } },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title;
});

export default router;
