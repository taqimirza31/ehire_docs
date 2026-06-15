# eHire — System Introduction

**eHire** is LDP Logistics’ web-based **Human Resource Information System**. It brings employee data, HR operations, recruitment, attendance, leave, IT support, and company communication into a single platform — accessible from any browser with role-based access for every stakeholder.

This document is the **starting point** for understanding what the system is, what it does, and how the pieces fit together. For hands-on instructions, continue to the [role-based user guides](./README.md).

---

## Table of contents

1. [What is eHire?](#_1-what-is-ehire)
2. [Who uses the system?](#_2-who-uses-the-system)
3. [Core design principles](#_3-core-design-principles)
4. [Platform capabilities at a glance](#_4-platform-capabilities-at-a-glance)
5. [Module overview](#_5-module-overview)
6. [Employee lifecycle](#_6-employee-lifecycle)
7. [Role-based access](#_7-role-based-access)
8. [Key features in detail](#_8-key-features-in-detail)
9. [Notifications & email](#_9-notifications--email)
10. [Integrations](#_10-integrations)
11. [Technology overview](#_11-technology-overview)
12. [Production vs upcoming modules](#_12-production-vs-upcoming-modules)
13. [Getting started](#_13-getting-started)
14. [Documentation map](#_14-documentation-map)
15. [Multi-region operations](#_15-multi-region-operations)

---

## 1. What is eHire?

eHire is an **integrated HR platform** that replaces scattered spreadsheets, email threads, and legacy tools with one source of truth for people data and HR workflows.

### Problems it solves

| Challenge | How eHire helps |
|-----------|-------------------|
| Employee data in multiple places | Single **employee profile** with timeline, documents, compensation, leave, benefits |
| Manual leave tracking | **Leave policies**, balances, approval chains, calendar, attendance sync |
| Disconnected hiring | **Recruitment ATS** → hire → **onboarding** → active employee in one flow |
| Attendance on paper or separate tools | **Time & Attendance** with clock in/out, org policy, HR reporting |
| IT requests via email | **IT Support** tickets linked to assigned devices |
| Company news on email only | **Company Feed** with pinned announcements, mentions, reactions |
| HR approval bottlenecks | **Change requests**, leave approvals, loan applications with queues and notifications |

### What it is not

- **Not a full payroll engine** — Payroll module exists as prototype; compensation and loans are supported separately.
- **Not a project management tool** — Tasks module covers HR assignments and to-dos, not full PM.
- **Not an accounting system** — Expenses and payroll integrations are planned/prototype.

---

## 2. Who uses the system?

| Persona | Typical use |
|---------|-------------|
| **Employees** | Profile, leave, attendance, benefits, IT tickets, company feed, tasks |
| **Managers** | Team leave approvals, manager dashboard, team visibility (org-derived role) |
| **HR partners** | Full employee lifecycle, leave admin, recruitment, onboarding, offboarding |
| **Limited HR** | Same HR workflows scoped to assigned department or office |
| **Recruiters** | Jobs, candidates, pipeline, interviews, offers, hire |
| **Hiring managers** | Assigned jobs, offer approval, interview feedback |
| **IT staff** | Asset inventory, support ticket queue |
| **Administrators** | User accounts, org settings, email templates, system configuration |

**External users (no login):**

- **Candidates** — apply via public **Career site** (`/careers`), sign offers via secure links
- **Tentative hires** — document upload portal (token-based)

---

## 3. Core design principles

### Single employee record

Every person in the workforce has an **employee profile** that accumulates history over time: join date, manager, leave, compensation changes, documents, assets, benefits, onboarding/offboarding events, and a full **timeline**.

### Role-aware experience

The **Dashboard** and navigation adapt to who you are. An employee sees leave balances and clock in/out; a manager sees team approvals; HR sees org-wide operations; Admin sees executive metrics.

### Approval workflows where it matters

Self-service edits (personal details, avatar) go through **Change Requests**. Leave follows manager → HR chains. Limited recruiters need offer approval before send. Loans require HR approval. This keeps HR in control without blocking day-to-day self-service.

### Real-time awareness

Server-sent events (SSE) and polling refresh leave, dashboard, and notification data so users see updates without manual page reloads.

### Configurable, not hard-coded

Leave types, holidays, timesheet policy, email templates, onboarding templates, application forms, and offer letter templates are **administered in Settings** — not baked into code.

### Audit and traceability

Profile changes, attendance corrections, offboarding steps, and asset movements leave audit trails for compliance and payroll alignment.

---

## 4. Platform capabilities at a glance

```mermaid
flowchart TB
    subgraph Core["Core HR"]
        EMP[Employee Directory & Profiles]
        CR[Change Requests]
        OC[Org Chart]
        MT[My Teams]
    end

    subgraph Lifecycle["Talent Lifecycle"]
        REC[Recruitment / ATS]
        ONB[Onboarding]
        OFF[Offboarding]
    end

    subgraph Time["Time & Leave"]
        TS[Timesheets / Attendance]
        LV[Leave Calendar]
        SH[Shifts]
    end

    subgraph Ops["Operations"]
        IT[IT Support]
        AST[Asset Management]
        TSK[Tasks]
    end

    subgraph Engage["Engagement"]
        CF[Company Feed]
        BEN[Benefits]
        LN[Loans & Advances]
    end

    subgraph Admin["Administration"]
        SET[Settings]
        EM[Email Notifications]
    end

    REC -->|Hire| EMP
    EMP --> ONB
    EMP --> OFF
    LV --> TS
    IT --> AST
    EMP --> CR
```

---

## 5. Module overview

Modules are grouped in the sidebar under six categories.

### Overview

| Module | Route | Summary |
|--------|-------|---------|
| **Dashboard** | `/dashboard` | Role-aware home: KPIs, clock in/out, approvals, activity feed, people insights |
| **Company Feed** | `/news` | Internal social bulletin board — posts, pins, mentions, reactions |
| **Tasks** | `/tasks` | Kanban/list task management for HR projects and assignments |

### People

| Module | Route | Summary |
|--------|-------|---------|
| **Employees** | `/employees` | Workforce directory; rich profiles with 11+ tabs |
| **My Teams** | `/my-teams` | Department colleagues and org team management |
| **Change Requests** | `/change-requests` | HR approval queue for employee profile self-edits |
| **Benefits** | `/benefits` | HR-defined benefit cards assigned to employees |
| **Org Chart** | `/org-chart` | Interactive reporting hierarchy |
| **Recruitment** | `/recruitment` | Full ATS: jobs, pipeline, interviews, offers, hire |
| **Onboarding** | `/onboarding` | Template-driven new-hire checklists |
| **Offboarding** | `/offboarding` | Exit workflows, notice period, asset return |

### Operations

| Module | Route | Summary |
|--------|-------|---------|
| **Shifts** | `/shifts` | Shift templates and employee shift assignments |
| **Timesheets** | `/timesheets` | Time & attendance — clock, logs, HR reports |
| **Leave Calendar** | `/leave` | Apply leave, approvals, balances, team calendar |
| **IT Support** | `/it-support` | Employee support tickets and device linking |
| **Asset Management** | `/assets` | IT inventory, assignments, ticket queue (IT/Admin) |
| **Schedule Meeting** | `/timezones` | Cross-timezone clocks and Teams meeting scheduler |

### Finance & Legal

| Module | Route | Summary |
|--------|-------|---------|
| **Loans & Advances** | `/loans` | Employee applications; HR approval and repayment tracking |
| **Benefits** | `/benefits` | (Also listed under People) |

### System

| Module | Route | Summary |
|--------|-------|---------|
| **Settings** | `/settings` | Org structure, leave, email, timesheet policy, user access, templates |

---

## 6. Employee lifecycle

eHire supports the full journey from candidate to alumni:

```text
Career site apply
    ↓
Recruitment pipeline (screen → interview → offer)
    ↓
Hire → Employee record created (status: onboarding)
    ↓
Onboarding checklist (IT, HR, Finance sections)
    ↓
Active employee (self-service, leave, attendance, benefits)
    ↓
[Optional] Offboarding (notice period, asset return, exit)
    ↓
Terminated / Resigned / Offboarded (exit details on profile)
```

| Stage | Primary module |
|-------|----------------|
| Attract & assess | Recruitment, Career site |
| Offer & accept | Recruitment, public offer sign |
| Day 0–90 | Onboarding |
| Employed | Employees, Leave, Timesheets, Benefits, Tasks |
| Separate | Offboarding |
| Record retention | Employee profile (Exit tab, Timeline, Documents) |

---

## 7. Role-based access

### Stored roles vs derived roles

| Type | Examples |
|------|----------|
| **Assignable roles** | admin, hr, limited_hr, it, recruiter, hiring_manager, onboarding_specialist, limited_recruiter, employee |
| **Org-derived** | **manager** — automatically granted when an employee has direct reports |

Most accounts use `employee` as baseline with **additional grants** in a roles array (e.g. employee + hr).

### Scoped roles

| Role | Scope |
|------|-------|
| **Limited HR** | Department/office assigned in user profile |
| **Limited Recruiter** | Jobs explicitly assigned in recruitment |
| **Hiring Manager** | Jobs where they are named hiring manager |

### Module-level permissions

Admins can restrict sidebar visibility per user via **allowed modules** in Settings → Access Control. Dashboard and Settings remain always accessible.

### Documentation by role

| Guide | Link |
|-------|------|
| Employee (incl. manager addendum) | [employee.md](./employee.md) |
| HR & Limited HR | [hr-limited-hr.md](./hr-limited-hr.md) |
| Recruiter, Limited Recruiter, Hiring Manager | [recruiter-limited-recruiter.md](./recruiter-limited-recruiter.md) |
| Administrator | [admin.md](./admin.md) |

---

## 8. Key features in detail

### Dashboard

- Time-of-day greeting and quick actions
- **Clock in / clock out** with live duration
- Role-specific KPIs (headcount, attrition, team size, pending approvals)
- Inline leave approval for managers and HR
- Activity feed (leave, hires, offboarding)
- People sidebar: holidays, birthdays, anniversaries, new hires
- HR: attendance roster, probation alerts, loans summary, onboarding/offboarding queues

### Employee profiles

Rich profiles with tabs: Overview, Personal, Work, Assets, Benefits, Loans, Compensation, Timeoff, Timeline, Documents, Exit.

- **HR/Admin:** direct edit, document upload, compensation management
- **Employees:** self-service via change requests for sensitive personal fields
- **Colleagues:** directory-style overview only

### Leave management

- Multiple leave types with accrual, carry-forward, and approval rules
- **Standard approval:** Manager → HR (configurable per leave type)
- **3-step approval (optional):** Manager → Skip-level manager → HR — set per employee on profile (**Leave approval tier**)
- Half-day and full-day requests; **compensation leave (comp off)** type for crediting days worked on holidays
- Team calendar of approved leave
- Auto-sync to **attendance** records
- Configurable holidays and workweek; manual accrual run and year-end processing
- Email and in-app notifications at every step

### Time & attendance

- Web clock in/out within configurable check-in windows
- Status derivation: present, late, half day, absent, holiday, weekend
- Org-wide **timesheet policy** (timezone, work hours, grace, half-day threshold)
- HR attendance report with manual entry and corrections
- Shift assignments (display; org policy drives status math)
- Check-in reminder emails

### Recruitment (ATS)

- Job posting with draft/publish lifecycle; jobs carry a **region** (from creator’s branch)
- Public career site
- Pipeline stages from Applied through Hired
- Interview scheduling with **Microsoft Calendar connect** (Outlook/Teams onsite), panelists, feedback
- Offer letters with templates and e-sign
- Hire converts candidate to employee record
- Talent pool candidates are **region-filtered**

### Onboarding & offboarding

- **Onboarding:** section-based checklists from templates; **default section assignees** on templates (copied when initiating); assignees per section on each record; smart tasks (work email, laptop, nickname); **template name** stored on the record; **reopen checklist** after completion to add more tasks
- **Offboarding:** notice period tracking, **resignation date** (when employee submitted resignation) separate from last working day, auto asset-return tasks, audit log, completion hooks; region-scoped like other HR records

### Company Feed

- HR/Admin posts with optional pin (company-wide email)
- @mentions with notifications
- Attachments (SharePoint-backed when configured)
- Emoji reactions

### IT Support & assets

- Employees report issues against assigned devices
- IT manages full queue in Asset Management
- Ticket priorities, statuses, activity thread
- Asset **stock inventory is region-scoped** (each region maintains its own stock)
- Asset stock, assignments, procurement, audit

### Benefits & loans

- **Benefits:** HR creates categorized cards (medical, insurance, gym, etc.) with custom limit fields; assigns to employees; cards are **region-scoped** (created in your active region)
- **Loans:** salary advance and personal loan applications with **multi-currency** support; HR approval; payment ledger and monthly deduction tracking

### Compensation (employee profile)

HR/Admin manage on the profile **Compensation** tab:

- Salary records with **monthly breakdown** (base, allowances, additional allowance lines)
- **Banking details** (primary account, IBAN, etc.)
- Bonuses and stock grants
- Calendar-year compensation summary

### Tasks

- Kanban and list views
- Categories, priorities, due dates, comments
- Assignments and notifications
- HR sees all tasks; employees see scoped tasks

### Settings & configuration

| Area | Configurable items |
|------|-------------------|
| **Access Control** | Users, roles, branch/region assignment, Super Region admin grant, module access |
| Organization | Departments, branches (**region code** + timezone!), teams, levels |
| Leave | Policies, types (incl. compensation leave), holidays, year-end |
| Timesheets | Org policy, check-in reminders |
| Recruitment | Application form, offer templates, interview locations |
| Onboarding | Checklist templates with **default section assignees** |
| Email | Branding, 50+ event templates |
| Users | Accounts, roles, module access |

---

## 9. Notifications & email

### In-app notification centre

- Bell icon in header with unread counts per module
- Deep links to exact records (leave request, task, ticket, change request, feed post)
- Real-time refresh via SSE on leave and related events

### Email notifications

Configurable under **Settings → Email notifications**:

| Category | Examples |
|----------|----------|
| Leave | Submitted, approved, rejected, cancelled, comp off granted |
| Recruitment | Application received, interview invites, offer approval, hired |
| Onboarding / Offboarding | Initiated, task assigned, completed |
| Profile | Change request submitted, approved, rejected |
| Tasks | Assigned, commented |
| IT | Ticket created |
| Company | Pinned feed post, @mention |
| Loans | Application submitted, approved, rejected |

Templates support placeholders (employee name, dates, links) and company branding.

---

## 10. Integrations

| Integration | Purpose |
|-------------|---------|
| **Microsoft SSO** | Sign in with Microsoft (Azure AD) |
| **Microsoft Calendar (delegated)** | Recruiters connect Outlook once; interview scheduling creates calendar invites on **their** mailbox (Teams online meetings or onsite with location) |
| **Microsoft Teams** | Meeting creation for interviews and Schedule Meeting |
| **SharePoint** | Document storage: avatars, profile banner, feed attachments, employee files |
| **Resend (email)** | Transactional and recruitment thread emails |
| **FreshTeam (migration)** | One-time import of jobs, leave, org data during cutover |

Integration availability depends on environment configuration (see `.env.example`).

---

## 11. Technology overview

For technical teams and documentation site implementers:

| Layer | Stack |
|-------|-------|
| **Frontend** | React, TypeScript, Vite, Wouter (routing), TanStack Query, shadcn/ui |
| **Backend** | Node.js, Express, TypeScript |
| **Database** | PostgreSQL (Neon), Drizzle ORM, SQL migrations |
| **Auth** | JWT in HTTP-only cookie; role + grants model |
| **API** | REST under `/api/*`; OpenAPI spec for mobile (`docs/MOBILE_API_OPENAPI.yaml`) |
| **Real-time** | SSE for notification refresh |

Monorepo layout: `client/` (SPA), `server/` (API modules), `shared/` (types, catalogs), `migrations/` (schema).

---

## 12. Production vs upcoming modules

**Production-ready modules** are visible to all users and documented in the user guides.

**Prototype modules** are implemented in UI but **hidden in production** unless using a break-glass developer account:

Payroll · Payslips · Expenses · Salary Benchmark · Compliance · Whistleblower · Performance · Goals · Surveys · Kudos · Training · Diversity · Succession · Rooms · Visitors · Emergency · System Health · Project Tracking · Help Center

These may appear in sidebar only for development/testing. Do not include them in end-user training until released.

---

## 13. Getting started

### For employees

1. Receive login credentials or use **Sign in with Microsoft**.
2. Land on **Dashboard** — clock in, explore leave balances.
3. Complete your profile; personal edits go to HR via **Change Requests**.
4. Read [Employee Guide](./employee.md).

### For HR

1. Configure **Settings** (org structure, leave, email, templates).
2. Ensure employees have profiles and manager links.
3. Use **Leave Admin**, **Change Requests**, and **Recruitment** daily.
4. Read [HR Guide](./hr-limited-hr.md).

### For administrators

1. **Settings → Access Control** — create users, assign **branch/region**, roles and modules; configure branch **region codes** on the Regions tab.
2. Configure integrations (SSO, SharePoint, Microsoft Calendar app, email).
3. Set timesheet policy and leave policies before go-live.
4. Read [Admin Guide](./admin.md).

---

## 15. Multi-region operations

eHire supports **multi-region access control** for LDP’s global footprint. Data is partitioned by region so regional HR and admins see only their population — while Pakistan HQ retains cross-region visibility.

### Region codes

| Code | Label | Notes |
|------|-------|-------|
| **PK** | Pakistan | **Super Region** — Pakistan-region Admins get global visibility |
| **US** | United States | Isolated US operations |
| **IN-N** | India — North | Isolated from IN-S |
| **IN-S** | India — South | Isolated from IN-N (includes India Remote) |

Remote branches follow business rules (e.g. UAE Remote → PK, India Remote → IN-S).

### How region is determined

1. Each **branch** has a `region_code` (Settings → Organization structure or Access Control → Regions).
2. Each **user** is linked to a branch (directly or via their employee record).
3. At login, the user’s effective region drives list filters and access checks.
4. **Employees** inherit region from their **branch** (location text can backfill branch if missing).

### What is region-scoped

| Area | Scoping |
|------|---------|
| Employee directory & profiles | Employee branch region |
| Recruitment jobs & applications | Explicit region on job/application |
| Talent pool candidates | Region on candidate (from job or inferred) |
| Onboarding & offboarding records | Region on record |
| Benefit cards | Region on card |
| IT stock inventory | Region on stock item |
| Dashboard KPIs (HR/Admin) | Filtered to active region view |

Users **cannot** open records belonging to another region (403). Records with **no region assigned** are visible only to Super Region admins (fail-closed).

### Super Region admin

| Who | Capability |
|-----|------------|
| **Pakistan-region Admin** | Automatic cross-region access |
| **`regional_super_admin` grant** | Same — granted in Access Control for admin users in PK |

Super Region admins see a **Region** dropdown in the top navigation:

- **All Regions** — org-wide lists
- **PK / US / IN-N / IN-S** — filter list views to one region (API `?region=`)

Regional admins (non-super) see a read-only **region badge** in the header — no picker.

### Setting up a new region user

1. Ensure the employee’s **branch** has the correct region code.
2. In **Access Control**, create or edit the user and assign the matching **branch**.
3. Grant appropriate role (HR, recruiter, etc.) — they will only see data in that region.

### India sub-regions

**IN-N** and **IN-S** are **never** treated as the same region. A user in India North cannot see India South employees, jobs, or candidates, and vice versa. Only Super Region admins span both.

### Public URLs (no login)

| URL | Purpose |
|-----|---------|
| `/careers` | Job board |
| `/offer-sign/:token` | Candidate offer signing |
| `/login` | Sign in |

---

## 14. Documentation map

```text
docs/user-guide/
├── introduction.md     ← You are here — system overview
├── README.md           ← Index & module map
├── employee.md         ← Employee + manager self-service
├── hr-limited-hr.md    ← HR operations
├── recruiter-limited-recruiter.md  ← ATS users
└── admin.md            ← System administration
```

### Related technical documentation

| Document | Topic |
|----------|-------|
| [MODULES_UPDATE.md](../../MODULES_UPDATE.md) | Module inventory |
| [docs/RBAC_ANALYSIS.md](../RBAC_ANALYSIS.md) | Authorization model |
| [docs/LEAVE_MANAGEMENT_GUIDE.md](../LEAVE_MANAGEMENT_GUIDE.md) | Leave policies |
| [docs/TIMESHEET_ORG_POLICY.md](../TIMESHEET_ORG_POLICY.md) | Attendance rules |
| [shared/roleCatalog.ts](../../shared/roleCatalog.ts) | Role definitions |

---

## Summary

**eHire** is a unified HR platform covering the employee lifecycle from hiring through separation, with strong self-service for staff, operational tools for HR and IT, and flexible configuration for administrators. It prioritizes **one employee record**, **role-aware UX**, **approval workflows**, and **integrated notifications** so people spend less time chasing information and more time on meaningful work.

Continue to the [User Documentation Index](./README.md) to choose your role-specific guide.

---

*eHire — System Introduction — June 2026 · LDP Logistics*
