<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { useAccountsStore } from "../stores/accounts";
import type { Account } from "../types/account";
import type { AccountType } from "../types/account";

const props = defineProps<{ account: Account }>();
const store = useAccountsStore();

const id = ref(props.account.id ?? String(Date.now()));
const labelsText = ref(props.account.labels ?? "");
const typeRef = ref<AccountType | "">(props.account.type ?? "");
const loginRef = ref<string>(props.account.login ?? "");
const passwordRef = ref<string>(props.account.password ?? "");

type FieldError = string | null;
const errors = ref<{
  labels: FieldError;
  type: FieldError;
  login: FieldError;
  password: FieldError;
}>({
  labels: null,
  type: null,
  login: null,
  password: null,
});

function validateLabels(text: string, maxLen = 50): FieldError {
  if (!text) return null;
  const parts = text.split(/\s*;\s*/).filter(Boolean);
  for (const p of parts) {
    if (p.length > maxLen) return `Метка превышает ${maxLen} символов`;
  }
  return null;
}

function validateAll(): boolean {
  errors.value.labels = validateLabels(labelsText.value, 50);
  errors.value.type =
    typeRef.value === "LDAP" || typeRef.value === "Local"
      ? null
      : "Выберите тип записи";

  const loginTrim = loginRef.value.trim();
  if (loginTrim.length === 0) {
    errors.value.login = "Логин обязателен";
  } else if (loginTrim.length > 100) {
    errors.value.login = "Логин не должен превышать 100 символов";
  } else {
    errors.value.login = null;
  }

  if (typeRef.value === "Local") {
    const pwdTrim = passwordRef.value.trim();
    if (pwdTrim.length === 0) {
      errors.value.password = "Пароль обязателен для локальной записи";
    } else if (pwdTrim.length > 100) {
      errors.value.password = "Пароль не должен превышать 100 символов";
    } else {
      errors.value.password = null;
    }
  } else {
    errors.value.password = null;
  }

  return (
    errors.value.labels === null &&
    errors.value.type === null &&
    errors.value.login === null &&
    errors.value.password === null
  );
}

function saveToStore() {
  validateAll();
  const acc: Account = {
    id: id.value,
    labels: labelsText.value,
    type: typeRef.value,
    login: loginRef.value,
    password: typeRef.value === "LDAP" ? null : passwordRef.value,
  };
  store.updateAccount(acc);
}

watch([labelsText, typeRef, loginRef, passwordRef], () => {
  if (typeRef.value === "LDAP") passwordRef.value = "";
  saveToStore();
});

const isLdapOrNew = computed(() => typeRef.value === "LDAP" || typeRef.value === "");

function remove() {
  store.removeAccount(id.value);
}
</script>

<template>
  <el-card shadow="hover" class="card-root">
    <div class="account-row">
      <div class="field labels-field">
        <el-input
          v-model="labelsText"
          placeholder="Метки"
          clearable
          type="text"
          :class="{ 'has-error': errors.labels }"
        />
        <div v-if="errors.labels" class="error-text">{{ errors.labels }}</div>
      </div>

      <div class="field type-field">
        <el-select
          v-model="typeRef"
          placeholder="Тип записи"
          :class="{ 'has-error': errors.type }"
        >
          <el-option label="LDAP" value="LDAP" />
          <el-option label="Локальная" value="Local" />
        </el-select>
        <div v-if="errors.type" class="error-text">{{ errors.type }}</div>
      </div>

      <div :class="['field login-field', isLdapOrNew ? 'login-ldap' : 'login-local']">
        <el-input
          v-model="loginRef"
          placeholder="Логин"
          clearable
          :class="{ 'has-error': errors.login }"
        />
        <div v-if="errors.login" class="error-text">{{ errors.login }}</div>
      </div>

      <div v-if="typeRef === 'Local'" class="field password-field password-local">
        <el-input
          v-model="passwordRef"
          placeholder="Пароль"
          show-password
          clearable
          :class="{ 'has-error': errors.password }"
        />
        <div v-if="errors.password" class="error-text">{{ errors.password }}</div>
      </div>

      <div class="field actions-field">
        <el-button type="danger" circle @click="remove" title="Удалить">
          <el-icon><Delete /></el-icon>
        </el-button>
      </div>
    </div>
  </el-card>
</template>

<style scoped>
.card-root {
  block-size: 80px;
  margin-top: 20px;
}

.account-row {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  flex-wrap: wrap;
}

.field {
  display: flex;
  flex-direction: column;
}

.labels-field {
  min-width: 220px;
  flex: 0 1 220px;
}

.type-field {
  width: 180px;
  flex: 0 0 180px;
}

.login-field {
  display: flex;
  flex-direction: column;
}
.login-ldap {
  width: 572px;
}
.login-local {
  width: 280px;
}

.password-field {
  display: flex;
  flex-direction: column;
  width: 280px;
}

.actions-field {
  margin-left: 8px;
}

.error-text {
  color: #f56c6c;
  font-size: 12px;
  margin-top: 6px;
}
.has-error .el-input__inner,
.has-error .el-select .el-input__inner {
  border-color: #f56c6c !important;
}
</style>
