<template>
  <div class="page">
    <h1>Create Workflow</h1>

    <div class="form-card">
      <div class="form-row">
        <label>Title</label>
        <input v-model="title" type="text" placeholder="請輸入 workflow title" />
      </div>

      <button @click="submitCreate" :disabled="loading">
        {{ loading ? "建立中..." : "Create" }}
      </button>

      <p v-if="error" class="error">{{ error }}</p>

      <div v-if="created" class="success-box">
        <p>建立成功 / Created successfully</p>
        <p>Instance ID: {{ created.instanceId }}</p>
        <p>State: {{ created.state }}</p>
        <p>Title: {{ created.title }}</p>

        <button @click="goDetail(created.instanceId)">
          Go Detail
        </button>

        <button @click="goInbox">
          Go Inbox
        </button>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-console */
import { createWorkflow } from "../api/workflow";

export default {
  name: "CreateWorkflowView",

  data() {
    return {
      title: "",
      loading: false,
      error: "",
      created: null,
    };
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

    async submitCreate() {
      if (!this.title) {
        this.error = "請輸入 title";
        return;
      }

      this.loading = true;
      this.error = "";
      this.created = null;

      try {
        const res = await createWorkflow({
          title: this.title,
        });

        this.created = res.data || null;
        this.title = "";
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "建立 workflow 失敗 / Failed to create workflow"
        );
      } finally {
        this.loading = false;
      }
    },

    goDetail(instanceId) {
      this.$router.push(`/workflow/${instanceId}`);
    },

    goInbox() {
      this.$router.push("/inbox");
    },
  },
};
</script>

<style scoped>
.page {
  padding: 24px;
  max-width: 800px;
}

.form-card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 18px;
  background: #fff;
}

.form-row {
  margin-bottom: 16px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}

button {
  margin-right: 8px;
  padding: 8px 14px;
}

.error {
  color: #c62828;
  margin-top: 12px;
}

.success-box {
  margin-top: 18px;
  padding: 14px;
  border-radius: 8px;
  background: #f5f5f5;
}
</style>