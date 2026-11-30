export type Page = "login" | "forgot-password" | "dashboard" | "find-leads" | "my-leads" | "pipeline" | "messages" | "reports" | "settings" | "automation" | "today" | "customers" | "carriers" | "deliveries" | "alerts" | "calls" | "support" | "payments"

export type SettingsSection = "users" | "email" | "scoring" | "exclusions" | "integrations" | "suppression" | "audit" | "workflows" | "sequence" | "ai" | "automations"

export interface SettingsSectionItem {
  id: SettingsSection
  label: string
}
