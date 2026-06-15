# eHire — User Documentation

End-user guides for **eHire**, the LDP Logistics HR platform, organized by role. These documents describe **production-ready modules** only. Prototype modules (Payroll, Performance, Surveys, Rooms, etc.) are hidden in production unless you have a break-glass developer account.

## Start here

| Document | Purpose |
|----------|---------|
| **[System Introduction](./introduction.md)** | What eHire is, features, lifecycle, integrations, and platform overview |
| **This page** | Index of role guides and module map |

## Documentation by role

| Guide | Audience | File |
|-------|----------|------|
| **Employee Guide** | All staff with a login — self-service, directory, leave, attendance | [employee.md](./employee.md) |
| **HR & Limited HR Guide** | HR partners and department-scoped limited HR | [hr-limited-hr.md](./hr-limited-hr.md) |
| **Recruiter Guide** | Recruiters, limited recruiters, and hiring managers | [recruiter-limited-recruiter.md](./recruiter-limited-recruiter.md) |
| **Admin Guide** | System administrators — full access and configuration | [admin.md](./admin.md) |

## Quick role overview

| Role | Primary purpose |
|------|-----------------|
| **Employee** | Self-service: profile, leave, attendance, tasks, IT support |
| **Manager** | Org-derived from direct reports — leave approvals, team dashboard (not a stored role) |
| **HR** | Full employee lifecycle, leave admin, recruitment, onboarding, offboarding |
| **Limited HR** | HR capabilities scoped to assigned department/office |
| **Recruiter** | Full ATS on all jobs |
| **Limited Recruiter** | ATS on assigned jobs only; offers need approval |
| **Hiring Manager** | View assigned jobs; approve offers; interview feedback |
| **Onboarding Specialist** | Run onboarding checklists (not covered in a separate guide — see HR guide) |
| **IT** | Asset management and support ticket queue (see Admin guide for assets; employees use IT Support) |
| **Admin** | User accounts, all settings, delete operations, system configuration |

## Module map (production)

### Overview
- [Dashboard](/dashboard) — Role-aware home screen
- [Company Feed](/news) — Internal announcements
- [Tasks](/tasks) — HR projects and to-dos

### People
- [Employees](/employees) — Directory and profiles
- [My Teams](/my-teams) — Department colleagues
- [Change Requests](/change-requests) — Profile change approval
- [Benefits](/benefits) — Benefit cards
- [Org Chart](/org-chart) — Reporting hierarchy
- [Recruitment](/recruitment) — ATS (role-restricted)
- [Onboarding](/onboarding) — New hire checklists
- [Offboarding](/offboarding) — Exit workflows

### Operations
- [Shifts](/shifts) — Shift templates (Admin/HR/Manager/IT)
- [Timesheets](/timesheets) — Time & attendance
- [Leave Calendar](/leave) — Leave requests and calendar
- [IT Support](/it-support) — Support tickets
- [Asset Management](/assets) — IT inventory (Admin/IT)
- [Schedule Meeting](/timezones) — Cross-timezone Teams meetings

### Finance & Legal
- [Loans & Advances](/loans) — Loan applications
- [Benefits](/benefits) — Benefit enrollments

### System
- [Settings](/settings) — Personal and org configuration

## Access notes

1. **Module permissions** — Admins can restrict which modules each user sees via **Settings → Access Control → allowed modules**.
2. **Multi-region scope** — Most HR data (employees, jobs, recruitment, onboarding, offboarding, benefits, IT stock) is scoped to your **branch region** (`PK`, `US`, `IN-N`, `IN-S`). Pakistan Super Region admins can view all regions and switch the header **Region** picker. See [System Introduction — Multi-region operations](./introduction.md#_15-multi-region-operations).
3. **Manager scope** — Anyone with direct reports gets manager dashboard and leave approval powers automatically.
4. **Employee profile link** — Many features (clock in/out, leave, loans, reactions on Company Feed) require your user account to be linked to an employee record.
5. **Deep links** — Notifications and emails link directly to records (e.g. `/leave/employee?requestId=…`, `/tasks?task=…`, `/it-support?ticket=…`).

## Recently added (2026)

| Feature | Summary |
|---------|---------|
| **Multi-region access** | Branch-based regions; scoped lists and records; Super Region admin for Pakistan HQ |
| **Access Control hub** | Unified Settings page for users, roles, regions, and branch assignment (`/settings/access-control`) |
| **Microsoft Calendar (interviews)** | Recruiters connect Outlook once; Teams/onsite invites created on their calendar |
| **Onboarding templates** | Default section assignees; template name on records; reopen checklist after completion |
| **Leave 3-step approval** | Optional Manager → Skip-level Manager → HR chain per employee |
| **Compensation & banking** | Salary breakdown, allowances, banking details, bonuses, stock grants on employee profile |
| **Offboarding resignation date** | Separate field for when resignation was submitted vs last working day |
| **Loans (full module)** | Multi-currency applications, HR approval, repayment ledger |
| **Regional IT stock & benefits** | Asset inventory and benefit cards scoped by region |

## Related technical docs

For developers and implementers, see also:

- [MODULES_UPDATE.md](../../MODULES_UPDATE.md) — Module inventory
- [docs/RBAC_ANALYSIS.md](../RBAC_ANALYSIS.md) — Role-based access control
- [docs/LEAVE_MANAGEMENT_GUIDE.md](../LEAVE_MANAGEMENT_GUIDE.md) — Leave policy details
- [shared/roleCatalog.ts](../../shared/roleCatalog.ts) — Canonical role definitions

---

*Last updated: June 2026*
