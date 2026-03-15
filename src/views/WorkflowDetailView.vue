<template>
  <div class="page">
    <h1>Workflow Detail</h1>

    <div class="top-bar">
      <button @click="$router.push('/inbox')">← Back to Inbox</button>
    </div>

    <p v-if="loading">載入中... / Loading...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <div v-if="!loading && workflow" class="detail-card">
      <div class="detail-row">
        <span class="label">Instance ID</span>
        <span>{{ workflow.instanceId }}</span>
      </div>

      <div class="detail-row">
        <span class="label">State</span>
        <span :class="stateClass(workflow.state)">
          {{ workflow.state }}
        </span>
      </div>

      <div class="detail-row">
        <span class="label">Owner</span>
        <span>{{ workflow.ownerId }}</span>
      </div>

      <div class="detail-row">
        <span class="label">Assignee User</span>
        <span>{{ workflow.assigneeUserId || "-" }}</span>
      </div>

      <div class="detail-row">
        <span class="label">Assignee Role</span>
        <span>{{ workflow.assigneeRoleCode || "-" }}</span>
      </div>

      <div class="detail-row">
        <span class="label">Updated At</span>
        <span>{{ workflow.updatedAt || "-" }}</span>
      </div>

      <div class="actions">
        <button
          v-if="workflow.state === 'DRAFT'"
          @click="submitWorkflow(workflow.instanceId)"
          :disabled="actionLoading"
        >
          Submit
        </button>

        <button
          v-if="workflow.state === 'PENDING'"
          @click="approve(workflow.instanceId)"
          :disabled="actionLoading"
        >
          Approve
        </button>

        <button
          v-if="workflow.state === 'PENDING'"
          @click="reject(workflow.instanceId)"
          :disabled="actionLoading"
        >
          Reject
        </button>

        <button
          @click="reloadPageData"
          :disabled="actionLoading"
        >
          Refresh
        </button>
      </div>
    </div>

    <div class="history-section">
      <h2>Approval Timeline</h2>

      <ApprovalTimeline
        v-if="!loading && logs.length > 0"
        :items="logs"
      />

      <p v-if="!loading && logs.length === 0">
        No history
      </p>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-console */
/* eslint-disable no-alert */
import {
  fetchDetail, fetchHistory, transitionWorkflow, } from "../api/workflow";
import ApprovalTimeline from "../components/ApprovalTimeline.vue";

export default {
  name: "WorkflowDetailView",

  components: {
    ApprovalTimeline,
  },

  data() {
    return {
      instanceId: null,
      workflow: null,
      logs: [],
      loading: false,
      actionLoading: false,
      error: "",
    };
  },

  mounted() {
    const routeId = this.$route.params.instanceId;
    if (routeId) {
      this.instanceId = Number(routeId);
      this.reloadPageData();
    } else {
      this.error = "缺少 instanceId";
    }
  },

  watch: {
    "$route.params.instanceId": {
      immediate: false,
      handler(newValue) {
        if (newValue) {
          this.instanceId = Number(newValue);
          this.reloadPageData();
        }
      },
    },
  },

  methods: {
    getErrorMessage(err, fallbackMessage) {
      if (err && err.response && err.response.data) {
        return (
          err.response.data.message ||
          err.response.data.error ||
          fallbackMessage
        );
      }
      return fallbackMessage;
    },

    makeRequestId(action) {
      return `${action}-${Date.now()}`;
    },

    stateClass(state) {
      if (state === "APPROVED") return "state-approved";
      if (state === "REJECTED") return "state-rejected";
      if (state === "PENDING") return "state-pending";
      return "state-default";
    },

    async reloadPageData() {
      if (!this.instanceId) {
        this.error = "缺少 instanceId";
        return;
      }

      this.loading = true;
      this.error = "";

      try {
        const [detailRes, historyRes] = await Promise.all([
          fetchDetail(this.instanceId),
          fetchHistory(this.instanceId),
        ]);

        this.workflow = detailRes.data || null;
        this.logs = historyRes.data || [];
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "載入 workflow detail 失敗 / Failed to load workflow detail"
        );
      } finally {
        this.loading = false;
      }
    },

    async approve(instanceId) {
      this.actionLoading = true;

      try {
        await transitionWorkflow({
          instanceId,
          action: "APPROVE",
          comment: "approved by detail view",
          requestId: this.makeRequestId("APPROVE"),
        });

        alert("Approve 成功 / Approved");
        await this.reloadPageData();
      } catch (err) {
        console.error(err);
        alert(this.getErrorMessage(err, "Approve 失敗 / Approve failed"));
      } finally {
        this.actionLoading = false;
      }
    },

    async reject(instanceId) {
      this.actionLoading = true;

      try {
        await transitionWorkflow({
          instanceId,
          action: "REJECT",
          comment: "rejected by detail view",
          requestId: this.makeRequestId("REJECT"),
        });

        alert("Reject 成功 / Rejected");
        await this.reloadPageData();
      } catch (err) {
        console.error(err);
        alert(this.getErrorMessage(err, "Reject 失敗 / Reject failed"));
      } finally {
        this.actionLoading = false;
      }
    },

    async submitWorkflow(instanceId) {
      this.actionLoading = true;

      try {
        await transitionWorkflow({
          instanceId,
          action: "SUBMIT",
          comment: "submitted by detail view",
          requestId: this.makeRequestId("SUBMIT"),
        });

        alert("Submit 成功 / Submitted");
        await this.reloadPageData();
      } catch (err) {
        console.error(err);
        alert(this.getErrorMessage(err, "Submit 失敗 / Submit failed"));
      } finally {
        this.actionLoading = false;
      }
    },
  },
};
</script>

<style scoped>
.page {
  padding: 24px;
  max-width: 1000px;
}

.top-bar {
  margin-bottom: 16px;
}

.error {
  color: #c62828;
  margin-bottom: 12px;
}

.detail-card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 18px;
  margin-bottom: 24px;
  background: #fff;
}

.detail-row {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.label {
  width: 140px;
  font-weight: bold;
}

.actions {
  margin-top: 18px;
}

.actions button {
  margin-right: 8px;
}

.history-section {
  margin-top: 24px;
}

.state-approved {
  color: #2e7d32;
  font-weight: bold;
}

.state-rejected {
  color: #c62828;
  font-weight: bold;
}

.state-pending {
  color: #f9a825;
  font-weight: bold;
}

.state-default {
  color: #333;
  font-weight: bold;
}
</style>