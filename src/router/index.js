// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

// Layouts
import LandingLayout from "../layouts/LandingLayout.vue";
import AuthLayout from "../layouts/AuthLayout.vue";
import DashboardLayout from "../layouts/DashboardLayout.vue";

// Pages
import LandingPage from "../pages/LandingPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import SignupPage from "../pages/SignupPage.vue";
import Dashboard from "../pages/Dashboard.vue";
import TicketsPage from "../pages/TicketsPage.vue";
import TicketDetails from "../pages/TicketDetails.vue";
import NotFound from "../pages/NotFound.vue";

const routes = [
  {
    path: "/",
    component: LandingLayout,
    children: [{ path: "", name: "Landing", component: LandingPage }],
  },
  {
    path: "/login",
    component: AuthLayout,
    children: [{ path: "", name: "Login", component: LoginPage }],
    meta: { requiresGuest: true },
  },
  {
    path: "/signup",
    component: AuthLayout,
    children: [{ path: "", name: "Signup", component: SignupPage }],
    meta: { requiresGuest: true },
  },
  {
    path: "/dashboard",
    component: DashboardLayout,
    children: [{ path: "", name: "Dashboard", component: Dashboard }],
    meta: { requiresAuth: true },
  },
  {
    path: "/tickets",
    component: DashboardLayout,
    children: [{ path: "", name: "Tickets", component: TicketsPage }],
    meta: { requiresAuth: true },
  },
  {
    path: "/tickets/:id",
    component: DashboardLayout,
    children: [{ path: "", name: "TicketDetails", component: TicketDetails }],
    meta: { requiresAuth: true },
  },
  {
    path: "/:pathMatch(.*)*",
    component: LandingLayout,
    children: [{ path: "", name: "NotFound", component: NotFound }],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Route Guards
router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  const isAuthenticated = auth.isAuthenticated;

  if (to.meta.requiresAuth && !isAuthenticated) {
    next("/login");
  } else if (to.meta.requiresGuest && isAuthenticated) {
    next("/dashboard");
  } else {
    next();
  }
});

export default router;
