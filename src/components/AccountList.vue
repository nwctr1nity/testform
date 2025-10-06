<script setup lang="ts">
import { useAccountsStore } from "../stores/accounts";
import AccountItem from "./AccountItem.vue";

const store = useAccountsStore();
</script>

<template>
  <div>
    <AccountItem
      v-for="account in store.accounts"
      :key="account.id"
      :account="account"
      class="accItem"
    />
  </div>
</template>

<style scoped>

</style>