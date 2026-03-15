<template>
  <div class="page">
    <h1>Workflow Approval History</h1>

    <div class="toolbar">
      <label>Instance ID</label>
      <input
        v-model.number="instanceId"
        type="number"
        placeholder="請輸入 instanceId"
      />
      <button @click="loadHistory">查詢 / Search</button>
    </div>

    <p v-if="loading">載入中... / Loading...</p>
    <p
      v-if="error"
      class="error"
    >
      {{ error }}
    </p>

    <p v-if="!loading && logs.length === 0">
      No history
    </p>

    <ApprovalTimeline
      v-if="!loading && logs.length > 0"
      :items="logs"
    />
  </div>
</template>

<script>
/* eslint-disable no-console */
import { fetchHistory } from "../api/workflow";
import ApprovalTimeline from "../components/ApprovalTimeline.vue";

export default {
  name: "HistoryView",
  components: {
    ApprovalTimeline,
  },

  data() {
    return {
      instanceId: null,
      logs: [],
      loading: false,
      error: "",
    };
  },

  mounted() {
    const routeId = this.$route.params.instanceId;
    if (routeId) {
      this.instanceId = Number(routeId);
      this.loadHistory();
    }
  },

  watch: {
    "$route.params.instanceId": {
      handler(newValue) {
        if (newValue) {
          this.instanceId = Number(newValue);
          this.loadHistory();
        }
      }
    }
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

    async loadHistory() {
      if (!this.instanceId) {
        this.error = "請先輸入 instanceId";
        return;
      }

      this.loading = true;
      this.error = "";

      try {
        const res = await fetchHistory(this.instanceId);
        this.logs = res.data || [];
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "載入 history 失敗 / Failed to load history"
        );
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.page {
  padding: 24px;
  max-width: 900px;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

input {
  width: 180px;
  padding: 8px;
  box-sizing: border-box;
}

button {
  padding: 8px 14px;
}

.error {
  color: #c62828;
  margin-bottom: 12px;
}
</style>