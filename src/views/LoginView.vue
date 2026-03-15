<template>
  <div class="login-page">
    <h2>Login</h2>

    <div class="form">
      <div>
        <label>Tenant ID</label>
        <input v-model.number="tenantId" type="number" />
      </div>

      <div>
        <label>Email</label>
        <input v-model="email" type="text" />
      </div>

      <div>
        <label>Password</label>
        <input v-model="password" type="password" />
      </div>

      <button @click="doLogin">Login</button>

      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-console */
import { login } from "../api/auth";

export default {
  name: "LoginView",

  data() {
    return {
      tenantId: 1,
      email: "test@example.com",
      password: "",
      error: "",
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

    async doLogin() {
      this.error = "";

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      try {
        const payload = {
          tenantId: this.tenantId,
          email: this.email,
          password: this.password,
        };

        console.log("login payload =", payload);

        const res = await login(payload);
        const data = res.data || {};

        const accessToken = data.accessToken;
        const refreshToken = data.refreshToken;

        if (!accessToken) {
          throw new Error("accessToken not found in login response");
        }

        localStorage.setItem("accessToken", accessToken);

        if (refreshToken) {
          localStorage.setItem("refreshToken", refreshToken);
        }

        await this.$router.push("/inbox");
      } catch (err) {
        console.error(err);
        this.error = this.getErrorMessage(err, "Login failed");
      }
    },
  },
};
</script>

<style scoped>
.login-page {
  padding: 40px;
}

.form {
  width: 320px;
}

.form > div {
  margin-bottom: 12px;
}

label {
  display: block;
  margin-bottom: 4px;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}

button {
  padding: 8px 14px;
}

.error {
  color: red;
  margin-top: 12px;
}
</style>