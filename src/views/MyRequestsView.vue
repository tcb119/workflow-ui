<template>
  <div class="page">
    <h1>My Requests</h1>

    <div class="toolbar">
      <button @click="loadMyRequests">重新整理 / Refresh</button>
    </div>

    <p v-if="loading">載入中... / Loading...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <table
      v-if="!loading && items.length > 0"
      border="1"
      cellspacing="0"
      cellpadding="8"
    >
      <thead>
      <tr>
        <th>Instance ID</th>
        <th>State</th>
        <th>Owner</th>
        <th>Assignee User</th>
        <th>Assignee Role</th>
        <th>Updated At</th>
        <th>Actions</th>
      </tr>
      </thead>

      <tbody>
      <tr v-for="item in items" :key="item.instanceId">
        <td>
          <button @click="goDetail(item.instanceId)">
            {{ item.instanceId }}
          </button>
        </td>
        <td :class="stateClass(item.state)">
          {{ item.state }}
        </td>
        <td>{{ item.ownerId }}</td>
        <td>{{ item.assigneeUserId || "-" }}</td>
        <td>{{ item.assigneeRoleCode || "-" }}</td>
        <td>{{ item.updatedAt || "-" }}</td>
        <td>
          <button @click="goDetail(item.instanceId)">
            Detail
          </button>

          <button @click="goHistory(item.instanceId)">
            History
          </button>
        </td>
      </tr>
      </tbody>
    </table>

    <p v-if="!loading && items.length === 0">
      目前沒有資料 / No requests
    </p>
  </div>
</template>

<script>
/* eslint-disable no-console */
import { fetchMyRequests } from "../api/workflow";

export default {
  name: "MyRequestsView",

  data() {
    return {
      loading: false,
      error: "",
      items: [],
    };
  },

  mounted() {
    this.loadMyRequests();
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

    stateClass(state) {
      if (state === "APPROVED") return "state-approved";
      if (state === "REJECTED") return "state-rejected";
      if (state === "PENDING") return "state-pending";
      if (state === "DRAFT") return "state-draft";
      return "state-default";
    },

    async loadMyRequests() {
      this.loading = true;
      this.error = "";

      try {
        const res = await fetchMyRequests({ page: 0, size: 20 });
        this.items = res.data || [];
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "載入 My Requests 失敗 / Failed to load my requests"
        );
      } finally {
        this.loading = false;
      }
    },

    goDetail(instanceId) {
      this.$router.push(`/workflow/${instanceId}`);
    },

    goHistory(instanceId) {
      this.$router.push(`/workflow/${instanceId}/history`);
    },
  },
};
</script>

<style scoped>
.page {
  padding: 24px;
}

.toolbar {
  margin-bottom: 16px;
}

.error {
  color: #c62828;
  margin-bottom: 12px;
}

table {
  width: 100%;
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

.state-draft {
  color: #1565c0;
  font-weight: bold;
}

.state-default {
  color: #333;
  font-weight: bold;
}
</style>
