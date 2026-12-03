# figma-make-app

React + Vite + Tailwind CSS project running inside Figma Make.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component and the usual starting point for UI work
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.

---

# EXTRIA working design: screens, flows and rules

EXTRIA is a freight platform for Spain and the EU. The internal team finds shippers and transport providers, and wins or onboards them in the Pipeline. Then they run deliveries between customers and carriers, with an AI helper. People always make the final decision.

All data is sample data and there is no backend. Developers connect APIs the same way `src/services/*Api.ts` does.

## Design rules
- One design system: Inter, brand blue `#315BEA`, dark `#0B1020`, page `#F0F2FA`, the tokens in `src/assets/style/index.css`. Do not drift.
- Detail views are full pages, not pop-ups. Pop-ups are only for confirmations and short forms.
- Wording is calm and plain. Many users are 60+.
- Every button, tab, Cancel and back arrow does something real in the demo.
- Every role sees only its sections (see Roles). Important actions show a record in History or the Audit Log.

## Lead-generation screens
Login · Forgot password · Dashboard · Find Leads · My Leads (+ full lead page) · Pipeline: Shipper and Transport Provider tabs, kanban, full opportunity page, Won, Lost, Onboarded providers list · Messages · Reports · Settings: Users & Roles, AI Settings, Automations, Email Inbox, Scoring Weights, Email Sequence, Exclusion Rules, Integrations & Data Sources, Suppression List, Audit Log, Workflow Monitoring.

## Roles (Settings › Users & Roles)
There are 9 presets in `src/mock/Settings.tsx` (`ROLE_PRESETS`). The profile menu has **View as role**, which shows the sidebar for each role.
| Role | Sections |
|---|---|
| Admin | Everything |
| Sales & Lead-Gen | Dashboard, Find Leads, My Leads, Pipeline, Messages |
| Dispatcher | Dashboard, Today, Deliveries, Alerts, Carriers, Calls, Messages |
| Operations Manager | Dashboard, Today, Deliveries, Alerts, Carriers, Customers, Calls, Support, Reports, Settings › Automations |
| Support | Dashboard, Deliveries, Calls, Support, Messages |
| Finance | Dashboard, Payments, Reports |
| AI Admin | Dashboard, Reports, Settings › AI Settings |
| Data Analyst | Dashboard, Reports (view and export only) |
| Security Admin | Dashboard, Settings › Users & Roles, Audit Log, Integrations |

## Main flows
1. **Shipper won → customer:** Pipeline Won card → **Invite to Customer Portal** → the customer signs up (password, company details, KYB papers, KYC ID and selfie) → verified → Customers list.
2. **Provider onboarded → carrier:** Onboarded provider → **Invite to Carrier Portal** → the carrier signs up (KYB, licence, insurance, owner KYC, vans) → active → Carriers list.
3. **Delivery:** the customer asks for a delivery → the AI finds the goods type and lists the required documents → the AI checks the uploads → price and pay → the AI ranks carriers and the dispatcher sends an offer → the carrier accepts and picks a free van → the carrier invites any free driver for this one trip by email or chat link (or the EXTRIA team does it) → the driver logs in with a one-time code, adds phone and licence, picks the app language → pickup, trip, photo and signature → the driver is logged out automatically and the van login closes → everyone chats in the Transport Room → the customer rates the carrier company (not the driver); the carrier and EXTRIA see which driver did the trip → Finance approves the payout.
4. **Problems:** an AI alert shows the evidence and a suggestion → a person approves, or dismisses it (the AI learns) → backup van if needed.
5. **Drivers are per trip:** each van has its own driver login. Carriers do not keep long-term driver accounts. A driver only has access for the trip they were invited to; for the next trip they need a new invite. Admin screens done; the Carrier portal and the phone apps follow next.


Delivery-network screens are in `src/phase2/`. The lead-generation screens are in `src/components/common/` and `src/pages/`. Run with `pnpm install` then `pnpm dev`.

## Admin sections (delivery network)
| Route | File | What it is |
|---|---|---|
| `/today` | `phase2/pages/Today.tsx` | AI morning summary + "needs attention" list |
| `/customers`, `/customers/:id` | `Customers.tsx`, `CustomerDetail.tsx` | Onboarded customers. Detail tabs: Overview, KYC / KYB, Deliveries, Documents, Invoices, Users, Notes, History |
| `/carriers`, `/carriers/:id` | `Carriers.tsx`, `CarrierDetail.tsx` | Carriers (All, Verification, Report Cards, Branding Partners). Detail tabs: Overview, KYC / KYB, Vans (with driver login), Users & Trip Drivers, Deliveries, Report Card (customer ratings for the company, with the driver per trip), Payouts, Documents, History |
| `/deliveries`, `/deliveries/:id` | `Deliveries.tsx`, `DeliveryDetail.tsx` | Deliveries with AI goods category + document check, AI carrier ranking, Transport Room, Invite Driver (one trip), proof of delivery, company rating |
| `/alerts` | `Alerts.tsx` | Delay / problem alerts with evidence and AI suggestion |
| `/calls` | `Calls.tsx` | AI phone calls, summary, transcript |
| `/support` | `Support.tsx` | Tickets handed over by the AI |
| `/payments` | `Payments.tsx` | Carrier payouts, invoices, partner bonuses, on hold, check & export |

## Shared changes
- **Sidebar** (`mock/navigation.ts`, `layouts/DashboardLayout.tsx`): grouped into Main, Sales, Network, Operations, Finance & Admin. The profile menu has **View as role**, which shows the sidebar for any of the 9 roles, and a link to the external apps.
- **Users & Roles** (`mock/Settings.tsx`, `types/Settings.ts`, `utils/Settings.ts`, `validations/settings.ts`): there are 9 roles with ready-made presets (`ROLE_PRESETS`). Access switches now cover every Phase 2 section, and each Settings part has its own switch.
- **Settings** (`components/common/Settings/SettingsView.tsx`): this adds the new parts **AI Settings** and **Automations** (with Emergency Stop), plus Phase 2 connections under Integrations. They are rendered from `phase2/pages/SettingsParts.tsx`.
- **Pipeline**: Won shipper deals get an **Invite to Customer Portal** button, and Onboarded providers get **Invite to Carrier Portal**. Both use `phase2/InvitePortal.tsx`.
- **Switch** (`components/ui/Switch.tsx`): the toggle now uses fixed sizes, because it was rendering as a large circle.
- **Router**: set `VITE_HASH_ROUTER=1` for hosting that has no server-side routing.

## External apps (own layouts, no admin sidebar)
| Route | File |
|---|---|
| `/portal` | `phase2/external/PortalHome.tsx`: chooser for all external apps |
| `/portal/customer/signup`, `/portal/customer/*` | `external/customer.tsx`: sign-up with KYC / KYB; Home; New Delivery (AI category + required documents); tracking with Transport Room and driver rating; Documents & Invoices; Help; Account |
| `/portal/carrier/signup`, `/portal/carrier/*` | `external/carrier.tsx`: sign-up (KYB, KYC, vans); Jobs; accept job (choose van & driver); active job; Vans & Drivers; Payments; Report Card; Account |
| `/portal/customer-app`, `/portal/carrier-app`, `/portal/driver-app` | `external/mobile.tsx`: interactive phone screens |

All data is sample data in `phase2/data.ts`. Replace it with API calls the same way the Phase 1 `services/*Api.ts` files do.
