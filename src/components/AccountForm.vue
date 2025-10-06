<script setup lang="ts">
import { useAccountsStore } from "../stores/accounts";
import AccountList from "./AccountList.vue";
import Info from "./Info.vue";

const store = useAccountsStore();

function add() {
  store.addAccount();
}
</script>

<template>
  <div class="container">
    <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
      <h2>Учетные записи</h2>
      <el-button class="add-btn" type="primary" @click="add" icon="Plus">Добавить</el-button>
    </div>
    <Info>
        <el-icon class="question-icon"><QuestionFilled/></el-icon>Для указания нескольких меток для одной пары логин/пароль используйте разделитель " ; "
    </Info>
    <AccountList />
  </div>
</template>

<style scoped>
.container {
   inline-size: 1093px;
}

.add-btn {
    border-radius: 4px;
    margin-top: 4px;
}

.question-icon {
    margin-right: 1em;
    transform: scale(1.7, 1.7)
}
</style>