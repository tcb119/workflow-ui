import Vue from "vue";
import VueRouter from "vue-router";

import LoginView from "../views/LoginView.vue";
import DashboardView from "../views/DashboardView.vue";
import CreateWorkflowView from "../views/CreateWorkflowView.vue";
import InboxView from "../views/InboxView.vue";
import MyRequestsView from "../views/MyRequestsView.vue";
import HistoryView from "../views/HistoryView.vue";
import WorkflowDetailView from "../views/WorkflowDetailView.vue";
import AdminWorkflowConfigView from "../views/AdminWorkflowConfigView.vue";

Vue.use(VueRouter);

const routes = [
  { path: "/login", component: LoginView },
  { path: "/dashboard", component: DashboardView },
  { path: "/create", component: CreateWorkflowView },
  { path: "/inbox", component: InboxView },
  { path: "/my-requests", component: MyRequestsView },
  { path: "/workflow/:instanceId", component: WorkflowDetailView, props: true },
  { path: "/workflow/:instanceId/history", component: HistoryView, props: true },
  { path: "/admin/workflow", component: AdminWorkflowConfigView },
  { path: "/", redirect: "/dashboard" },
];

export default new VueRouter({
  mode: "history",
  routes,
});
