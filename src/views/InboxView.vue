<template>
  <div class="page">
    <h1>Workflow Inbox</h1>

    <div class="toolbar">
      <button @click="loadInbox">重新整理 / Refresh</button>
    </div>

    <p v-if="loading">載入中... / Loading...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <table v-if="!loading && items.length > 0" border="1" cellspacing="0" cellpadding="8">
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
        <td>{{ item.state }}</td>
        <td>{{ item.ownerId }}</td>
        <td>{{ item.assigneeUserId }}</td>
        <td>{{ item.assigneeRoleCode }}</td>
        <td>{{ item.updatedAt }}</td>
        <td>
          <button
            v-if="item.state === 'PENDING'"
            @click="approve(item.instanceId)"
            :disabled="actionLoading"
          >
            Approve
          </button>

          <button
            v-if="item.state === 'PENDING'"
            @click="reject(item.instanceId)"
            :disabled="actionLoading"
          >
            Reject
          </button>

          <button
            @click="goHistory(item.instanceId)"
            :disabled="actionLoading"
          >
            History
          </button>
        </td>
      </tr>
      </tbody>
    </table>

    <p v-if="!loading && items.length === 0">目前沒有資料 / No inbox items</p>
  </div>
</template>

<script>
/* eslint-disable no-console */
/* eslint-disable no-alert */
import { fetchInbox, transitionWorkflow } from "../api/workflow";

export default {
  name: "InboxView",
  data() {
    return {
      loading: false,
      error: "",
      items: [],
      actionLoading: false,
    };
  },
  mounted() {
    this.loadInbox();
  },
  methods: {
    goDetail(instanceId) {
      this.$router.push(`/workflow/${instanceId}`);
    },

    getErrorMessage(err, fallbackMessage) {
      if (err && err.response && err.response.data) {
        return err.response.data.message || err.response.data.error || fallbackMessage;
      }
      return fallbackMessage;
    },

    goHistory(instanceId) {
      this.$router.push(`/workflow/${instanceId}/history`);
    },

    async loadInbox() {
      this.loading = true;
      this.error = "";

      try {
        const res = await fetchInbox({ page: 0, size: 20 });
        this.items = res.data || [];
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "載入 Inbox 失敗 / Failed to load inbox"
        );
      } finally {
        this.loading = false;
      }
    },

    makeRequestId(action) {
      return `${action}-${Date.now()}`;
    },

    async approve(instanceId) {
      this.actionLoading = true;
      try {
        await transitionWorkflow({
          instanceId,
          action: "APPROVE",
          comment: "approved by vue ui",
          requestId: this.makeRequestId("APPROVE"),
        });
        alert("Approve 成功 / Approved");
        await this.loadInbox();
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
          comment: "rejected by vue ui",
          requestId: this.makeRequestId("REJECT"),
        });
        alert("Reject 成功 / Rejected");
        await this.loadInbox();
      } catch (err) {
        console.error(err);
        alert(this.getErrorMessage(err, "Reject 失敗 / Reject failed"));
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
</style>
