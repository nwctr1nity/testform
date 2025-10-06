export type AccountType = "LDAP" | "Local";

export interface Account {
  id: string;
  labels: string;
  type: AccountType | "";
  login: string;
  password: string | null;
  errors?: {
    labels?: boolean;
    type?: boolean;
    login?: boolean;
    password?: boolean;
  };
}
