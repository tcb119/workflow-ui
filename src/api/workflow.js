import http from "./http";

export function fetchInbox(params) {
  return http.get("/workflow/inbox", { params });
}

export function fetchMyRequests(params) {
  return http.get("/workflow/my-requests", { params });
}

export function transitionWorkflow(data) {
  return http.post("/workflow/transition", data);
}

export function fetchHistory(instanceId) {
  return http.get("/workflow/history", {
    params: { instanceId },
  });
}

export function fetchDetail(instanceId) {
  return http.get("/workflow/detail", {
    params: { instanceId },
  });
}

export function createWorkflow(data) {
  return http.post("/workflow/create", data);
}

/* ===== Admin Workflow Config ===== */

export function fetchAdminTransitionRules() {
  return http.get("/admin/workflow/transitions");
}

export function createAdminTransitionRule(data) {
  return http.post("/admin/workflow/transitions", data);
}

export function updateAdminTransitionRule(id, data) {
  return http.put(`/admin/workflow/transitions/${id}`, data);
}

export function updateAdminTransitionActive(id, isActive) {
  return http.patch(`/admin/workflow/transitions/${id}/active`, null, {
    params: { isActive },
  });
}
