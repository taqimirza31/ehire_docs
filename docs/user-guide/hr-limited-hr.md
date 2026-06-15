# HR & Limited HR User Guide

This guide covers **HR** and **Limited HR** roles. Limited HR has the same HR workflows but **scoped to assigned department/office** — sections marked **(Limited HR)** call out differences.

If you are also a **manager** (direct reports), manager capabilities (leave approvals for your team) apply in addition to this guide.

> **Multi-region:** HR users see employees, recruitment, onboarding, offboarding, benefits, and related lists **scoped to their branch region** unless they are a **Super Region admin** (Pakistan HQ). Limited HR scope stacks with region scope. See [Multi-region operations](./introduction.md#_15-multi-region-operations).

---

## Table of contents

1. [Role overview](#_1-role-overview)
2. [Dashboard](#_2-dashboard)
3. [Employees & profiles](#_3-employees--profiles)
4. [Change requests](#_4-change-requests)
5. [My Teams & Org Chart](#_5-my-teams--org-chart)
6. [Benefits](#_6-benefits)
7. [Recruitment](#_7-recruitment)
8. [Onboarding](#_8-onboarding)
9. [Offboarding](#_9-offboarding)
10. [Timesheets & attendance](#_10-timesheets--attendance)
11. [Leave administration](#_11-leave-administration)
12. [Loans & Advances](#_12-loans--advances)
13. [Company Feed & Tasks](#_13-company-feed--tasks)
14. [Settings (HR)](#_14-settings-hr)
15. [Limited HR restrictions summary](#_15-limited-hr-restrictions-summary)
16. [Quick reference](#_16-quick-reference)

---

## 1. Role overview

### HR (`hr`)

| Area | Access |
|------|--------|
| Employee records | All employees — create, edit, documents |
| Leave | Org-wide approve, balances, policies |
| Change requests | Approve/reject all |
| Recruitment | Full ATS, hire candidates |
| Onboarding / Offboarding | Initiate and complete |
| Benefits | Create cards, assign employees |
| Loans | Approve applications, manage records |
| Settings | All except Access Control (Admin only) |
| Delete employee | No — Admin only |
| Delete job | Yes (with Admin) |

### Limited HR (`limited_hr`)

| Area | Access |
|------|--------|
| Employee records | **Scoped** to assigned dept/office (API); UI may hide Add/Edit buttons |
| Leave | Approvals and requests **in scope** |
| Change requests | Approve/reject **in scope** |
| Recruitment | Read all jobs/apps (API); same nav as HR when granted |
| Onboarding | View/manage **in scope**; cannot initiate via UI in all cases |
| Offboarding | **View only** — cannot initiate/complete (Admin/HR only) |
| Benefits | **Employee view only** — cannot manage cards |
| Loans | Same as employee unless also HR grant |
| Settings | **Profile banner only** + timezone read-only |
| Org settings | **No** leave policies, templates, email config |

**Tip for Limited HR:** If UI buttons are missing but API allows action, contact Admin or use supported workflows via full HR colleagues.

---

## 2. Dashboard

**Route:** `/dashboard`

HR lands on the **HR Dashboard** layout.

### HR Dashboard widgets

| Widget | Action |
|--------|--------|
| **KPIs** | Total employees, in interviews, onboarding count, offboarding count |
| **Pending leave approvals** | Inline Approve / Reject / Details |
| **Attendance Today** | Full roster + date picker → View All → Timesheets report |
| **Probation alerts** | Employees ending probation within 7 days |
| **Onboarding in progress** | Active onboarding records |
| **Offboarding pending** | Active offboarding records |
| **Loans widget** | Active loans summary → Manage → `/loans` |
| **Quick actions** | Approvals, Timesheets, Recruitment, Onboarding |
| **Clock in/out** | Your personal attendance (HR has employee profile too) |

Limited HR sees the same layout when primary role is `hr`; if primary role is `limited_hr` with HR grants, behavior follows effective permissions.

---

## 3. Employees & profiles

**Routes:** `/employees`, `/employees/:id`

### Directory (HR)

| Action | HR | Limited HR |
|--------|:--:|:----------:|
| View directory | ✓ | ✓ (scoped list) |
| Include terminated/inactive filter | ✓ | ✓ |
| Export CSV | ✓ | ✓ |
| **Add New Employee** | ✓ | ✗ (UI) |
| **Delete employee** | ✗ | ✗ |
| Send Checklist (onboarding) | ✓ | ✗ (UI) |
| Migrate org from FreshTeam | ✓ | ✗ |

### Step-by-step: Create employee (HR)

1. **Employees** → **Add New Employee**.
2. Complete tabs: Basic, Work, Employment, Personal, Address.
3. Required: Employee ID, name, job title, department, join date, work email (or onboarding mode).
4. Set **location/branch** correctly — this determines the employee’s **region** in the directory.
5. Use **Generate** for suggested employee ID.
6. Save → redirected to new profile.

### Step-by-step: Edit employee (HR)

1. Open profile → **Edit Profile**.
2. Edit Overview, Work, Exit tabs; change status in sidebar.
3. **Save Record** — changes apply **immediately** (no change request).
4. Upload/delete documents on **Files** tab.
5. Manage dependents/emergency contacts directly on **Personal** tab.

### Profile tabs (HR viewing anyone)

All tabs visible: Overview, Personal, Work, Assets, Benefits, Loans (if any), Compensation, Timeoff, Timeline, Documents, Exit (if separated).

### Compensation tab

- View and **edit** salary (with **monthly breakdown**: base, allowances, additional allowance lines), **banking details**, bonuses, stock grants.
- Calendar-year compensation summary for payroll alignment.
- Limited HR: typically **no edit** unless full HR grant.

### Timeoff tab

- View balances and history.
- **Apply time off on behalf** of employee.
- Set **Leave approval tier** when editing profile (Work tab): **Standard** (Manager → HR) or **3-Step** (Manager → Skip-level → HR).

### Start onboarding from profile

- **Start Onboarding** when no active onboarding and status ≠ Active.
- **View Onboarding** when in progress.

---

## 4. Change requests

**Route:** `/change-requests`

HR uses this as the **review queue** for employee self-service edits.

### Step-by-step: Review and approve

1. Open **Change requests** — subtitle shows pending count.
2. See **All change requests** (Limited HR: scoped to their population via API).
3. Pending rows: inline **Approve** / **Reject**.
4. Click row → detail dialog: old vs new value, avatar preview, link to profile.
5. **Approve** → field written to employee record; employee notified.
6. **Reject** → enter **required reason**; employee emailed.

### Direct edit bypass

When HR edits personal/address/avatar on any profile via **Edit Profile**, changes apply immediately — **no change request** is created.

### Categories employees can request

| Category | Fields |
|----------|--------|
| Personal details | DOB, gender, marital status, blood group, avatar |
| Address | Street, city, state, country, zip |
| Contact | Personal email/phone, work phone |

**Not via change requests:** department, job title, manager, salary — use direct profile edit or formal processes.

---

## 5. My Teams & Org Chart

### My Teams (`/my-teams`)

**HR-only toggle:** **Show all departments (admin/HR)** — org-wide headcount table.

Footer link → **Settings → Organization structure** for team CRUD.

### Org Chart (`/org-chart`)

Browse reporting hierarchy. Ensure **`manager_id`** is set correctly on employee records for accurate trees.

---

## 6. Benefits

**Route:** `/benefits`

### HR view: Manage Benefits

| Action | Steps |
|--------|-------|
| **Create benefit card** | Title, category (Medical, Life Insurance, Gym, Transport, Meal, Other), provider, validity dates, custom limits — card is created in **your active region** |
| **Assign employees** | Manage Employees → multi-select → optional card/policy number |
| **Edit / delete card** | Row actions on benefit list |
| **View stats** | Active cards, enrollments, expiring within 30 days |

**Limited HR:** sees **My Benefits** only (same as employee) — cannot manage cards.

Employees see assignments on `/benefits` and profile **Benefits** tab.

---

## 7. Recruitment

**Route:** `/recruitment`

Full ATS access for HR. See also [Recruiter Guide](./recruiter-limited-recruiter.md) for pipeline detail.

### HR-specific capabilities

| Action | HR |
|--------|:--:|
| View all jobs, candidates, applications | ✓ |
| Create / edit / publish jobs | ✓ |
| Delete jobs | ✓ |
| Move pipeline stages, schedule interviews | ✓ |
| Create/send offers, approve offers | ✓ |
| **Hire** (create employee from candidate) | ✓ |
| FreshTeam migration | ✗ (Admin only) |

### Settings (HR)

| Route | Purpose |
|-------|---------|
| `/settings/application-form` | Default career application form |
| `/settings/offer-templates` | Offer letter templates |
| `/settings/recruitment` | Onsite interview location defaults |

### Hire flow (after offer accepted)

1. Pipeline → **Hire**.
2. Confirm employee ID → system creates employee record.
3. **Start Onboarding** from new employee profile.

---

## 8. Onboarding

**Route:** `/onboarding`, `/onboarding/initiate/:employeeId`  
**Templates:** `/settings/onboarding-templates`

### Step-by-step: Initiate onboarding (HR)

1. **Onboarding** → **Start Onboarding** (or profile → Start Onboarding).
2. Select employee and **template** (Basic, IT, HR, Finance, etc.).
3. Review sections — **default assignees** from the template are pre-filled; adjust per section as needed.
4. Adjust tasks if needed → Submit.
5. Emails: employee, HR, section assignees.

### Step-by-step: Complete onboarding

1. Monitor progress in onboarding list/detail — **template name** shown on the record.
2. When **100% tasks** complete → **Mark Complete**.
3. Employee status → **Active**.

### Reopen checklist (after completion)

If more tasks are needed after onboarding was marked complete:

1. Open the onboarding record → **Reopen checklist**.
2. Status returns to **In progress**; add tasks or assignees.
3. Complete again when finished.

### Templates (HR + Admin)

**Settings → Onboarding templates** — create/edit sections and tasks. Each section can have **default assignees** (employees copied to new onboarding records on initiate).

**Onboarding specialist** grant can run onboarding but not edit templates.

---

## 9. Offboarding

**Route:** `/offboarding`

**Initiate/complete:** Admin and **full HR only** — Limited HR cannot initiate.

### Step-by-step: Initiate offboarding (HR)

1. **Offboarding** → **Initiate Offboarding**.
2. Select employee, type (resignation / termination / contract end), reason.
3. Configure notice period → sets **in notice** status and exit date.
4. Set **resignation date** (when the employee submitted resignation) and optional **last working day** override.
5. Submit → default tasks + **asset return** tasks per assigned equipment.

Resignation date and last working day are tracked separately for compliance and payroll.

### Step-by-step: Complete offboarding

1. Track tasks (handover, exit interview, asset return, etc.).
2. When exit date passed **or** all tasks done/waived → **Complete Offboarding**.
3. Employee → offboarded/terminated; assets released.

### Cancel offboarding

HR can cancel active record with reason — employee exit fields reverted.

---

## 10. Timesheets & attendance

**Route:** `/timesheets`  
**Policy:** `/settings/timesheet-policy`  
**Shifts:** `/shifts`

### HR capabilities

| Tab / action | Description |
|--------------|-------------|
| **My Attendance** | Your own clock and log |
| **Attendance Report** | Org-wide report with date range, department filter, search |
| **Manual Entry** | Create/correct attendance for any employee |
| **Edit / Delete** | Fix records from report table |
| **Export CSV** | Full report export |

### Step-by-step: Manual attendance correction

1. **Timesheets** → **Attendance Report**.
2. Pick date range and filters.
3. Click **Edit** on a row → adjust check-in/out, remarks → Save.
4. Or **Manual Entry** for missing days.

### Timesheet policy (Settings)

Configure: policy timezone, working days, work-day start/end, grace minutes, half-day threshold, check-in window, **check-in reminders**.

**Note:** There is no employee timesheet submission/approval — HR maintains records via clock data and manual corrections. **Approved leave** auto-syncs to attendance.

---

## 11. Leave administration

**Routes:** `/leave` → `/leave/admin` for HR  
**Settings:** `/settings/leave`

### Leave Admin sections

| Section | HR | Limited HR |
|---------|:--:|:----------:|
| Overview | ✓ | ✓ |
| Approvals | ✓ | ✓ (scoped) |
| Requests | ✓ | ✓ (scoped) |
| **Balances** | ✓ | ✗ |
| **FreshTeam sync** | ✓ | ✗ |

### Step-by-step: Approve leave

1. **Leave** → **Approvals** (or Dashboard inline card).
2. Review employee, dates, type, reason.
3. Optional remarks.
4. Check **HR override** to skip pending manager step if needed.
5. **Approve** or **Reject**.

### Step-by-step: Apply on behalf

1. Leave Admin → **Apply on behalf**.
2. Select employee → same dialog as employee apply.
3. Employee receives **on behalf** email.

### Step-by-step: Manage balances (HR)

1. **Balances** section → all employees grid.
2. **Set balance**, **Add days**, **Initialize balances**.
3. **Grant Comp Off** — credit compensation leave with date worked.

### Leave settings (`/settings/leave`)

- Company **holidays**
- **Leave types** and policies (accrual, approval rules, attachments); mark types as **compensation leave (comp off)** where applicable
- **Year-end processing** — carry-forward
- **Manual accrual run**

### Approval chain rules

1. **Manager** first (reporting manager).
2. **Skip-level manager** second — only when employee has **3-step** leave approval tier.
3. **HR** final step when: leave type requires it, notice period, request > 5 days, no manager, or 3-step chain complete.
4. **Auto-approve** when leave type allows and rules match.

HR can use **HR override** to skip pending manager/skip-level steps when needed.

---

## 12. Loans & Advances

**Route:** `/loans`

### HR: Loan Management view

| Tab | Actions |
|-----|---------|
| **Applications** | Review pending → Approve (set amount, tenure, deduction, start date) or Reject |
| **Active Loans** | View records, log payments, pause/complete, edit terms |
| **Add Loan Manually** | Create loan without application |
| **Stats** | Active count, pending apps, outstanding, monthly deductions |

Employees apply via **My Loans** view; HR receives email on new applications.

---

## 13. Company Feed & Tasks

### Company Feed (`/news`)

HR can **create and pin posts**, @mention up to 20 employees, attach files, delete any post.

### Tasks (`/tasks`)

HR sees **all org tasks** on the board. Create, assign, edit, delete any task.

---

## 14. Settings (HR)

**Route:** `/settings`

| Section | HR | Limited HR |
|---------|:--:|:----------:|
| Timezone (read-only) | ✓ | ✓ |
| User access | ✗ | ✗ |
| Access Control / regions | ✗ | ✗ |
| Organization structure | ✓ | ✗ |
| Leave (holidays & types) | ✓ | ✗ |
| Offer letter templates | ✓ | ✗ |
| Application form builder | ✓ | ✗ |
| Onsite interview locations | ✓ | ✗ |
| Onboarding templates | ✓ | ✗ |
| Email notifications & branding | ✓ | ✗ |
| Timesheet policy & reminders | ✓ | ✗ |
| Employee profile banner | ✓ | ✓ |

### Organization structure (`/settings/org-structure`)

Manage: departments, business units, teams, levels, **branches** (timezone + date format), shifts catalog, roles, job categories.

### Email notifications (`/settings/email-notifications`)

Enable/disable events, edit templates, configure email branding (logo, colors).

---

## 15. Limited HR restrictions summary

| Feature | Limited HR |
|---------|------------|
| Add/edit employee (UI) | Hidden — may have scoped API |
| Upload documents (UI) | Hidden |
| Benefits management | No |
| Offboarding initiate/complete | No |
| Leave balances grid | No |
| FreshTeam tools | No |
| Most Settings sections | No |
| Org-wide attendance report | Yes (if HR dashboard) |
| Approve leave/change requests | Yes, in scope |
| Profile banner upload | Yes |
| Recruitment | Read broadly; actions per policy scope |

---

## 16. Quick reference

| I want to… | HR action |
|------------|-----------|
| Add employee | Employees → Add New Employee |
| Approve profile change | Change requests → Approve |
| Approve leave | Leave Admin → Approvals |
| Set leave balance | Leave Admin → Balances |
| Configure holidays | Settings → Leave |
| Correct attendance | Timesheets → Report → Edit |
| Assign benefit | Benefits → Create → Manage Employees |
| Hire candidate | Recruitment → Hire → Onboarding |
| Start offboarding | Offboarding → Initiate |
| Reopen onboarding checklist | Onboarding record → Reopen checklist |
| Edit compensation / banking | Employee profile → Compensation |
| Set 3-step leave approval | Employee profile → Edit → Leave approval tier |
| Approve loan | Loans → Applications → Approve |
| Post company announcement | Company Feed → compose + optional Pin |
| Edit email templates | Settings → Email notifications |

---

*eHire HR & Limited HR Guide — June 2026*
