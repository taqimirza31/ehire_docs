# Admin User Guide

This guide is for **Administrators** — full system configuration, user lifecycle, and privileged operations. Admins typically have all **HR** capabilities plus exclusive areas documented below. For HR workflows (leave, onboarding, employees), also see [HR Guide](./hr-limited-hr.md).

---

## Table of contents

1. [Admin role overview](#_1-admin-role-overview)
2. [Dashboard](#_2-dashboard)
3. [User access & roles](#_3-user-access--roles)
4. [Employees](#_4-employees)
5. [All HR modules](#_5-all-hr-modules)
6. [Recruitment](#_6-recruitment)
7. [Timesheets & Shifts](#_7-timesheets--shifts)
8. [Leave](#_8-leave)
9. [Benefits & Loans](#_9-benefits--loans)
10. [IT Support & Asset Management](#_10-it-support--asset-management)
11. [Company Feed & Tasks](#_11-company-feed--tasks)
12. [Settings (complete)](#_12-settings-complete)
13. [Operations tools](#_13-operations-tools)
14. [Prototype modules](#_14-prototype-modules)
15. [Admin-exclusive actions](#_15-admin-exclusive-actions)
16. [Quick reference](#_16-quick-reference)

---

## 1. Admin role overview

### What Admin can do that HR cannot

| Capability | Admin | HR |
|------------|:-----:|:--:|
| **User access** — create/edit/delete users | ✓ | ✗ |
| **Delete employees** | ✓ | ✗ |
| **Delete shift templates** | ✓ | ✗ |
| **FreshTeam recruitment migration** | ✓ | ✗ |
| **Audit Logs** (when enabled) | ✓ | ✗ |
| **System Health** (when enabled) | ✓ | ✗ |
| **Break-glass authenticator** | Break-glass account only | ✗ |
| **Probation reminder cron** | ✓ | ✗ |

### Admin + HR shared

Org structure, leave policies, email templates, timesheet policy, recruitment settings, onboarding templates, benefits, loans, offboarding, attendance overrides, change request approval, full employee CRUD (except delete for HR).

### Manager scope

If you have direct reports, you also get manager dashboard and leave approvals — same as any employee with reports.

---

## 2. Dashboard

**Route:** `/dashboard`

Admin lands on the **Admin Dashboard** — executive KPIs plus HR operations widgets.

### Admin-specific KPIs

| KPI | Links to |
|-----|----------|
| Headcount | `/employees` |
| Joiners (month) | — |
| Leavers (month) | — |
| Attrition (month) | — |
| Attendance today (%) | `/timesheets` |

### Shared HR widgets

Pending leave approvals, Attendance Today table, probation alerts, onboarding/offboarding queues, loans widget, activity feed, people sidebar, personal clock in/out.

**Note:** API also returns department breakdown and open risks — not all are rendered in UI today.

---

## 3. User access, roles & multi-region

**Route:** `/settings/access-control` (replaces legacy `/settings/user-access`)  
**API:** `/api/auth/users`, `/api/auth/register`

**Admin only** — HR cannot access this page.

The **Access Control** hub combines user management, role catalog, and multi-region configuration in one interface.

### Tabs / areas

| Area | Purpose |
|------|---------|
| **Users** | Create, edit, deactivate users; assign roles, employee link, allowed modules |
| **Regions** | Overview of PK, US, IN-N, IN-S; assign **region code** to each branch |
| **Super Region admins** | Grant/revoke `regional_super_admin` for cross-region visibility |

### Step-by-step: Create user

1. **Settings** → **Access Control**.
2. **Add user** — email, password (or Microsoft SSO), primary role.
3. Optional: **additional roles** (grants array).
4. Link to **employee record** (recommended for self-service).
5. Assign **branch** — determines the user’s **region** for data access.
6. Optional: **allowed modules** — restrict sidebar to specific modules.
7. Save.

Regional admins (non–Super Region) can only assign branches in **their own region** when creating users.

### Assignable roles

`admin`, `hr`, `limited_hr`, `it`, `recruiter`, `hiring_manager`, `onboarding_specialist`, `limited_recruiter`, `employee`

**Manager** is **not assignable** — derived from direct reports in org chart.

### Per-user module access

When `allowedModules` is set:

- User only sees listed modules (+ always `dashboard`, `settings`).
- Overrides default role-based sidebar.
- Use for contractors, specialists, or least-privilege access.

### Module groups (Settings UI)

Overview · People · Operations · Finance & Legal · Growth & Culture · System

See [README](./README.md) for full module key list.

### Deactivate user

Edit user → set inactive — prevents login while preserving audit history.

### Multi-region administration

| Task | Where |
|------|-------|
| Assign region to branch | Access Control → **Regions** → branch dropdown |
| View users by region | Access Control → Users → region filter |
| Grant Super Region access | Access Control → user edit → **Super Region admin** toggle (PK admins only) |
| Switch active region view | Top nav **Region** dropdown (Super Region admins only) |

**Region codes:** `PK` (Super Region), `US`, `IN-N`, `IN-S`. India North and South are isolated — never merged.

Ensure every branch has a region before go-live. Employees and users without a resolved region may be invisible to regional admins (fail-closed).

See [System Introduction — Multi-region operations](./introduction.md#_15-multi-region-operations).

---

## 4. Employees

**Routes:** `/employees`, `/employees/:id`

Admin has full HR employee capabilities plus:

### Delete employee

1. **Employees** directory → hover card → **trash icon**.
2. Confirm — permanent deletion (Admin only).

### Migrate org from FreshTeam

Directory header → **Migrate org from FreshTeam** — syncs departments and employee links.

### All profile capabilities

Create, edit, documents upload/delete, compensation, apply leave on behalf, start onboarding, set exit details, direct change-request bypass.

---

## 5. All HR modules

Admin can perform every action in:

| Module | Route | Key admin notes |
|--------|-------|-----------------|
| Change Requests | `/change-requests` | Approve/reject/delete any request |
| My Teams | `/my-teams` | Toggle all-departments view |
| Org Chart | `/org-chart` | Verify manager_id data quality |
| Benefits | `/benefits` | Full manage + my benefits if linked |
| Onboarding | `/onboarding` | Initiate, complete, delete records |
| Offboarding | `/offboarding` | Initiate, complete, cancel, delete |
| Company Feed | `/news` | Post, pin, delete any post |

See [HR Guide](./hr-limited-hr.md) for step-by-step HR workflows.

---

## 6. Recruitment

**Route:** `/recruitment`

Admin = full HR + Recruiter access plus:

| Admin-only | Description |
|------------|-------------|
| **Delete jobs** | With HR |
| **FreshTeam migration** | POST `/api/recruitment/migrate-from-freshteam` |
| All settings | Application form, offer templates, interview locations |

See [Recruiter Guide](./recruiter-limited-recruiter.md) for pipeline flows.

---

## 7. Timesheets & Shifts

### Timesheets (`/timesheets`)

- Full **Attendance Report**, manual entry, edit/delete records
- Configure policy at **Settings → Timesheet policy**

### Timesheet policy (`/settings/timesheet-policy`)

| Setting | Purpose |
|---------|---------|
| Policy timezone | Defines “today” for all employees |
| Working days | Sun–Sat |
| Work day start / end | Expected hours, late detection |
| Grace minutes | Late threshold |
| Half-day threshold % | Half-day vs present |
| Check-in window | Earliest/latest punch |
| Check-in reminders | Scheduled emails to HR/employees |

### Shifts (`/shifts`)

| Action | Admin | HR |
|--------|:-----:|:--:|
| View shifts & assignments | ✓ | ✓ |
| Create/edit shifts | ✓ | ✓ |
| Assign employee shifts | ✓ | ✓ |
| **Delete shift definition** | ✓ | ✗ (API) |

**Note:** Org-structure “Shifts” tab under `/settings/org-structure` is a separate catalog from attendance `/shifts`.

---

## 8. Leave

Admin has full HR leave admin:

- `/leave/admin` — approvals, requests, balances, FreshTeam sync
- `/settings/leave` — holidays, types, policies, year-end, accrual

### HR override on approvals

Admin can approve leave with **HR override** to skip pending manager step.

---

## 9. Benefits & Loans

### Benefits (`/benefits`)

Create/edit/delete benefit cards, bulk assign employees, custom limit fields per category.

### Loans (`/loans`)

Approve/reject applications, create manual loans, log payments, view org stats on Dashboard widget.

---

## 10. IT Support & Asset Management

### IT Support — employee portal (`/it-support`)

All users create tickets. Admin uses same as employee for own tickets.

### Asset Management (`/assets`)

**Route guard:** Admin + IT roles.

| Tab / area | Purpose |
|------------|---------|
| **Overview** | Stock stats, open tickets |
| **Stock** | Inventory CRUD, CSV import — **scoped to your region** (Super Region admins can pick region) |
| **Assigned Systems** | Employee equipment |
| **Tickets** | **Full org ticket queue** — triage, status, reply, delete |
| **Procurement / Invoices** | Asset financials |
| **Audit** | Asset change log |

**Deep link:** `/assets?tab=tickets&ticket={id}`

### Step-by-step: Resolve IT ticket (Admin/IT)

1. **Asset Management** → **Tickets**.
2. Open ticket → **Update Status** (Open → In Progress → Resolved → Closed).
3. **Add Response** for employee-visible reply.
4. Critical open tickets highlighted in red.

### Asset profile (`/assets/:id`)

Per-asset detail, support tickets linked to asset, create ticket from asset context.

### Public asset view

`/assets/view/:assetId` — QR code public page (no auth).

---

## 11. Company Feed & Tasks

### Company Feed

Create posts, pin announcements (emails all employees), @mention, attach files, delete any post.

### Tasks

See and manage **all org tasks**; delete any task.

---

## 12. Settings (complete)

**Route:** `/settings`

Admin sees **all** hub sections:

| Section | Route | Purpose |
|---------|-------|---------|
| Timezone | `/settings/timezone` | Read effective TZ (from branch) |
| **Access Control** | `/settings/access-control` | **Admin only** — users, roles, regions, module access |
| Break-glass security | `/settings/break-glass-authenticator` | Break-glass account only |
| Organization structure | `/settings/org-structure` | Depts, branches (**region code** + timezone), teams |
| Leave | `/settings/leave` | Holidays, types, year-end |
| Offer templates | `/settings/offer-templates` | Recruitment offer letters |
| Application form | `/settings/application-form` | Career site form builder |
| Recruitment settings | `/settings/recruitment` | Interview locations |
| Onboarding templates | `/settings/onboarding-templates` | Checklist templates |
| Email notifications | `/settings/email-notifications` | All event templates + branding |
| Timesheet policy | `/settings/timesheet-policy` | Attendance rules + reminders |
| Profile banner | `/settings/employee-profile-banner` | Company profile banner image |

### Email notifications admin

- Toggle each event (leave, recruitment, onboarding, IT, tasks, company feed, etc.)
- Edit subject/body with placeholders
- Reset to defaults
- Configure global email branding

### Organization structure detail

**Branches tab** is the source of truth for employee **timezone**, **date format**, and **region code** display. Region codes can also be managed in **Access Control → Regions**.

---

## 13. Operations tools

### Schedule Meeting (`/timezones`)

All users can schedule Teams meetings cross-timezone. Admin configures branch timezones in org structure.

### Dashboard integrations

- Attendance daily summary
- Probation alerts (`GET /api/dashboard/probation-alerts`)
- Cron: `POST /api/dashboard/run-probation-reminders` (admin utility)

### Career site (public)

`/careers` — published jobs; no admin UI on page but jobs managed in Recruitment.

### Offer signing (public)

`/offer-sign/:token`, `/offer-response/:token` — candidate-facing.

---

## 14. Prototype modules

These modules exist in code but are **hidden in production** for normal users (`shared/navModuleCatalog.ts`):

| Module | Route |
|--------|-------|
| Rooms | `/rooms` |
| Visitors | `/visitors` |
| Payroll | `/payroll` |
| Payslips | `/payslips` |
| Expenses | `/expenses` |
| Salary Benchmark | `/salary` |
| Compliance | `/compliance` |
| Whistleblower | `/whistleblower` |
| Performance | `/performance` |
| Goals & OKRs | `/goals` |
| Surveys | `/surveys` |
| Kudos | `/kudos` |
| Training LMS | `/training` |
| Diversity | `/diversity` |
| Succession | `/succession` |
| System Health | `/health` |
| Project Tracking | `/project-tracking` |
| Help Center | `/help-center` |
| Emergency | `/emergency` |

**Break-glass developer account** (`isBreakGlassAccount`) bypasses prototype hiding for development/testing.

**Do not document these as production features** unless your deployment enables them.

---

## 15. Admin-exclusive actions

| Action | Location |
|--------|----------|
| Create/deactivate users | Settings → Access Control |
| Assign branch / region to user | Settings → Access Control |
| Set branch region code | Settings → Access Control → Regions |
| Grant Super Region admin | Settings → Access Control (PK admins) |
| Delete employee | Employees directory card |
| Delete shift template | Shifts (API enforced) |
| Delete job | Recruitment (with HR) |
| FreshTeam migrations | Employees, Leave, Recruitment |
| Run probation reminders | API/cron |
| Configure all email events | Settings → Email notifications |
| Assign allowedModules per user | Settings → Access Control |
| View audit logs | `/audit` (prototype in production) |

---

## 16. Quick reference

### Daily admin checklist

| Task | Module |
|------|--------|
| Review pending leave | Dashboard or Leave Admin |
| Review profile change requests | Change Requests |
| Review IT tickets | Asset Management → Tickets |
| Review loan applications | Loans |
| Check attendance exceptions | Timesheets → Report |
| Probation ending soon | Dashboard alerts |

### New hire setup (full path)

```text
Recruitment → Hire → Employee profile created
→ Onboarding initiate → Section assignees complete tasks
→ Mark onboarding complete (status Active)
→ Assign benefits, leave balances initialized
→ User account linked with employee role
```

### Separation path

```text
Offboarding initiate → Notice period / tasks
→ Asset return tasks → Complete offboarding
→ Profile Exit tab updated → User deactivated (optional)
```

### Configuration checklist (new tenant)

1. **Org structure** — branches (**region code** + timezone!), departments, teams
2. **Access Control** — assign regions to branches; create HR/IT/recruiter accounts with correct branch
3. **Leave settings** — policies, types, holidays
4. **Timesheet policy** — work hours, check-in window
5. **Email notifications** — branding + enable events
6. **Onboarding templates** — checklist sections + **default assignees**
7. **Application form + offer templates** — recruitment
8. **Microsoft Calendar app** — env config for interview scheduling (delegated OAuth)
9. **Employee profile banner** — optional branding

### Support escalation

| Issue type | Owner |
|------------|-------|
| Login / access | Admin (Access Control) |
| HR policy | HR + Settings |
| IT hardware | IT + Asset Management |
| Recruitment | Recruiter / HR |
| Integration (Microsoft, SharePoint) | Admin + `.env` / server config |

---

## Production module index (Admin has access)

### Overview
Dashboard · Company Feed · Tasks

### People
Employees · My Teams · Change Requests · Benefits · Org Chart · Recruitment · Onboarding · Offboarding

### Operations
Shifts · Timesheets · Leave · IT Support · Asset Management · Schedule Meeting

### Finance
Loans & Advances · Benefits

### System
Settings (all sections)

---

*eHire Admin Guide — June 2026*
