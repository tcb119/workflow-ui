<template>
  <div class="navbar">
    <button @click="$router.push('/dashboard')">Dashboard</button>
    <button @click="$router.push('/create')">Create</button>
    <button @click="$router.push('/inbox')">Inbox</button>
    <button @click="$router.push('/my-requests')">My Requests</button>
    <button @click="logout">Logout</button>
    <button @click="$router.push('/admin/workflow')">Admin Workflow</button>
  </div>
</template>

<script>
/* eslint-disable no-console */
export default {
  name: "NavBar",

  methods: {
    async logout() {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      try {
        await this.$router.push("/login");
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>

<style scoped>
.navbar {
  padding: 12px;
  background: #333;
}

button {
  margin-right: 10px;
  color: white;
  background: #555;
  border: none;
  padding: 6px 10px;
}
</style>
