<template>
  <div class="page">
    <h1>Admin Workflow Config</h1>

    <div class="form-card">
      <h2>{{ editingId === null ? "Create Transition Rule" : "Edit Transition Rule" }}</h2>

      <div class="form-grid">
        <input v-model="form.fromState" placeholder="fromState" />
        <input v-model="form.action" placeholder="action" />
        <input v-model="form.toState" placeholder="toState" />
        <input v-model="form.requiredRole" placeholder="requiredRole (optional)" />
        <input v-model="form.nextAssigneeRoleCode" placeholder="nextAssigneeRoleCode (optional)" />

        <select v-model="form.isActive">
          <option :value="true">true</option>
          <option :value="false">false</option>
        </select>
      </div>

      <div class="button-row">
        <button
          v-if="editingId === null"
          @click="submitRule"
          :disabled="loading"
        >
          {{ loading ? "Saving..." : "Create Rule" }}
        </button>

        <button
          v-else
          @click="updateRule"
          :disabled="loading"
        >
          {{ loading ? "Updating..." : "Update Rule" }}
        </button>

        <button
          v-if="editingId !== null"
          @click="cancelEdit"
          :disabled="loading"
        >
          Cancel Edit
        </button>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
    </div>

    <div class="table-card">
      <h2>Transition Rules</h2>

      <button @click="loadRules">Refresh</button>

      <table
        v-if="rules.length > 0"
        border="1"
        cellspacing="0"
        cellpadding="8"
      >
        <thead>
        <tr>
          <th>ID</th>
          <th>From</th>
          <th>Action</th>
          <th>To</th>
          <th>Role</th>
          <th>Next Role</th>
          <th>Active</th>
          <th>Edit</th>
          <th>Toggle</th>
        </tr>
        </thead>

        <tbody>
        <tr v-for="rule in rules" :key="rule.id">
          <td>{{ rule.id }}</td>
          <td>{{ rule.fromState }}</td>
          <td>{{ rule.action }}</td>
          <td>{{ rule.toState }}</td>
          <td>{{ rule.requiredRole || "-" }}</td>
          <td>{{ rule.nextAssigneeRoleCode || "-" }}</td>
          <td>{{ rule.isActive }}</td>

          <td>
            <button @click="startEdit(rule)">
              Edit
            </button>
          </td>

          <td>
            <button @click="toggleRule(rule)">
              {{ rule.isActive ? "Disable" : "Enable" }}
            </button>
          </td>
        </tr>
        </tbody>
      </table>

      <p v-if="rules.length === 0">No rules</p>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-console */
import {
  fetchAdminTransitionRules,
  createAdminTransitionRule,
  updateAdminTransitionRule,
  updateAdminTransitionActive,
} from "../api/workflow";

export default {
  name: "AdminWorkflowConfigView",

  data() {
    return {
      loading: false,
      error: "",
      editingId: null,
      rules: [],
      form: {
        fromState: "",
        action: "",
        toState: "",
        requiredRole: "",
        nextAssigneeRoleCode: "",
        isActive: true,
      },
    };
  },

  mounted() {
    this.loadRules();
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

    resetForm() {
      this.form = {
        fromState: "",
        action: "",
        toState: "",
        requiredRole: "",
        nextAssigneeRoleCode: "",
        isActive: true,
      };
    },

    async loadRules() {
      this.error = "";

      try {
        const res = await fetchAdminTransitionRules();
        this.rules = res.data || [];
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "載入 transition rules 失敗 / Failed to load rules"
        );
      }
    },

    async submitRule() {
      this.loading = true;
      this.error = "";

      try {
        await createAdminTransitionRule({
          fromState: this.form.fromState,
          action: this.form.action,
          toState: this.form.toState,
          requiredRole: this.form.requiredRole || null,
          nextAssigneeUserId: null,
          nextAssigneeRoleCode: this.form.nextAssigneeRoleCode || null,
          isActive: this.form.isActive,
        });

        this.resetForm();
        await this.loadRules();
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "建立 rule 失敗 / Failed to create rule"
        );
      } finally {
        this.loading = false;
      }
    },

    startEdit(rule) {
      this.editingId = rule.id;
      this.form.fromState = rule.fromState || "";
      this.form.action = rule.action || "";
      this.form.toState = rule.toState || "";
      this.form.requiredRole = rule.requiredRole || "";
      this.form.nextAssigneeRoleCode = rule.nextAssigneeRoleCode || "";
      this.form.isActive = !!rule.isActive;
      this.error = "";
    },

    cancelEdit() {
      this.editingId = null;
      this.resetForm();
      this.error = "";
    },

    async updateRule() {
      if (this.editingId === null) {
        return;
      }

      this.loading = true;
      this.error = "";

      try {
        await updateAdminTransitionRule(this.editingId, {
          fromState: this.form.fromState,
          action: this.form.action,
          toState: this.form.toState,
          requiredRole: this.form.requiredRole || null,
          nextAssigneeUserId: null,
          nextAssigneeRoleCode: this.form.nextAssigneeRoleCode || null,
          isActive: this.form.isActive,
        });

        this.cancelEdit();
        await this.loadRules();
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "更新 rule 失敗 / Failed to update rule"
        );
      } finally {
        this.loading = false;
      }
    },

    async toggleRule(rule) {
      try {
        await updateAdminTransitionActive(rule.id, !rule.isActive);
        await this.loadRules();
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(
          err,
          "更新 active 狀態失敗 / Failed to update active flag"
        );
      }
    },
  },
};
</script>

<style scoped>
.page {
  padding: 24px;
}

.form-card,
.table-card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 18px;
  margin-bottom: 24px;
  background: #fff;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.button-row {
  display: flex;
  gap: 10px;
}

input,
select {
  padding: 8px;
  box-sizing: border-box;
}

.error {
  color: #c62828;
  margin-top: 12px;
}

table {
  width: 100%;
  margin-top: 16px;
}
</style>
