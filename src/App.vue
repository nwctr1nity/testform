<script setup lang="ts">
import { onMounted } from "vue";
import { useAccountsStore } from "./stores/accounts";
import AccountForm from "./components/AccountForm.vue";

const store = useAccountsStore();

onMounted(() => {
  store.loadFromLocalStorage();
});
</script>

<template>
  <el-container style="height: 100vh; padding: 20px;">
    <el-main>
      <AccountForm />
    </el-main>
  </el-container>
</template>
