import { defineStore } from "pinia";
import type { Account } from "../types/account";

export const useAccountsStore = defineStore("accounts", {
  state: () => ({
    accounts: [] as Account[],
  }),
  actions: {
    addAccount() {
      const newAccount: Account = {
        id: Date.now().toString(),
        labels: "",
        type: "",
        login: "",
        password: null,
      };
      this.accounts.push(newAccount);
      this.saveToLocalStorage();
      return newAccount;
    },
    updateAccount(updated: Account) {
      const sanitized: Account = {
        id: updated.id,
        labels: updated.labels ?? "",
        type: updated.type ?? "",
        login: updated.login ?? "",
        password: updated.type === "LDAP" ? null : updated.password ?? null,
      };

      const idx = this.accounts.findIndex(a => a.id === sanitized.id);
      if (idx !== -1) {
        this.accounts[idx] = { ...sanitized };
      } else {
        this.accounts.push({ ...sanitized });
      }
      this.saveToLocalStorage();
    },
    removeAccount(id: string) {
      this.accounts = this.accounts.filter(a => a.id !== id);
      this.saveToLocalStorage();
    },
    saveToLocalStorage() {
      localStorage.setItem("accounts", JSON.stringify(this.accounts));
    },
    loadFromLocalStorage() {
      const data = localStorage.getItem("accounts");
      if (data) {
        try {
          this.accounts = JSON.parse(data);
        } catch (e) {
          console.error("Invalid accounts in localStorage", e);
          this.accounts = [];
        }
      }
    },
  },
});
