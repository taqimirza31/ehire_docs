# Employee User Guide

This guide is for **employees** — anyone with a standard login who uses **eHire** for self-service. If you also have **manager** scope (direct reports), see the [Manager sections](#manager-additions-org-derived) at the end. If you have extra grants (HR, Recruiter, etc.), use the guide for that role instead.

---

## Table of contents

1. [Getting started](#_1-getting-started)
2. [Dashboard](#_2-dashboard)
3. [Company Feed](#_3-company-feed)
4. [Tasks](#_4-tasks)
5. [Employees & your profile](#_5-employees--your-profile)
6. [Change requests](#_6-change-requests)
7. [My Teams](#_7-my-teams)
8. [Org Chart](#_8-org-chart)
9. [Benefits](#_9-benefits)
10. [Timesheets (Time & Attendance)](#_10-timesheets-time-attendance)
11. [Leave Calendar](#_11-leave-calendar)
12. [IT Support](#_12-it-support)
13. [Loans & Advances](#_13-loans--advances)
14. [Schedule Meeting](#_14-schedule-meeting)
15. [Onboarding (assignee)](#_15-onboarding-assignee)
16. [Settings](#_16-settings)
17. [Manager additions (org-derived)](#_17-manager-additions-org-derived)
18. [Quick reference](#_18-quick-reference)

---

## 1. Getting started

### Sign in

1. Open the **eHire** URL provided by your company.
2. Sign in with your **email and password** or **Microsoft SSO** (if enabled).
3. After login you land on **Dashboard** (`/dashboard`).

### Navigation

- Use the **sidebar** on the left — grouped as Overview, People, Operations, Finance, and System.
- Use **⌘K / Ctrl+K** (command palette) to jump to modules quickly.
- Click your **avatar** (top right) for **My Profile** and **Sign out**.
- The **bell icon** shows notifications; click an item to open the related record.
- If your company uses **multi-region**, you may see a **region badge** in the header (your branch region). Super Region admins see a region picker instead.

### What you need linked

Your user account must be linked to an **employee record** for:

- Clock in / clock out
- Apply for leave
- Submit profile change requests
- React on Company Feed
- Apply for loans
- See “My” sections on Dashboard

If you see *“No employee profile linked. Contact HR.”*, ask HR to link your account.

### Module visibility

Your admin may restrict which sidebar items you see. **Dashboard** and **Settings** are always available. If a module is missing, ask HR or IT.

---

## 2. Dashboard

**Route:** `/dashboard`

Your personalized home screen after login.

### What you see (Employee layout)

| Section | What it shows |
|---------|---------------|
| **Header** | Greeting, today’s date, **Apply Leave**, **My Profile** |
| **Today’s Status** | Clock in / clock out with live timer |
| **Profile strip** | Name, job title, department, status badge |
| **Leave balances** | Up to 4 leave types with progress bars |
| **Upcoming time off** | Next 3 approved leaves |
| **My Tasks** | Shortcut to Tasks module |
| **Pending leave requests** | Your requests awaiting approval |
| **Onboarding progress** | If you are in onboarding |
| **My Assets** | IT equipment assigned to you |
| **Activity feed** | Your recent leave activity |
| **People sidebar** | Holidays, birthdays, anniversaries, new hires |

### Step-by-step: Clock in

1. Open Dashboard or **Timesheets**.
2. Find **Today’s Status**.
3. Click **Clock In** when you start work.
4. Click **Clock Out** when you finish — you cannot punch again that day after checkout.

### Step-by-step: Apply leave from Dashboard

1. Click **Apply Leave** in the header.
2. Complete the leave dialog (see [Leave Calendar](#_11-leave-calendar)).
3. Or click **View all** under Upcoming Time Off → Leave module.

---

## 3. Company Feed

**Route:** `/news`

Internal bulletin board for company news, kudos, and announcements.

### What you can do

| Action | Allowed? |
|--------|----------|
| View posts | Yes |
| React with emoji (👍 ❤️ 😂 etc.) | Yes (requires employee profile) |
| Create posts | No — Admin/HR only |
| Comment on posts | No (not implemented) |

### Step-by-step: View and react

1. Sidebar → **Company Feed**.
2. Scroll posts — **pinned** posts appear at the top.
3. Click **😊** to add a reaction, or click an existing reaction chip to toggle yours.
4. Click **@mentions** or tagged names to open employee profiles.

### Notifications

You may receive in-app notifications for new posts. Email is sent for **pinned** announcements and when you are **@tagged**.

---

## 4. Tasks

**Route:** `/tasks`  
**Deep link:** `/tasks?task={id}`

Track HR assignments and personal to-dos.

### Views

- **Kanban** (default) — To Do, In Progress, Review, Done
- **List** — Table with filters

### Step-by-step: Create a task

1. Click **Create Task**.
2. Enter title (required), description, category, priority, due date.
3. Optionally assign to a colleague.
4. Click **Create Task** — detail dialog opens.

### Step-by-step: Complete a task

1. Click a task card → change **Status** to **Done**, or use the card menu **Move to Done**.
2. Add comments in the detail dialog (Enter or send button).

### What you see

You see tasks where you are the **creator**, **assignee**, **watcher**, or (if manager) tasks assigned to **direct reports**. You cannot see all company tasks.

---

## 5. Employees & your profile

**Routes:** `/employees` (directory), `/employees/{your-id}` (profile)

### Employee directory

1. Sidebar → **Employees**.
2. Search by name, email, employee ID, or job title.
3. Filter by department or status (Active, Onboarding, On Leave).
4. Click a card to open a profile.

**Colleague profiles:** You see **Overview only** — name, title, department, manager/HR contact. Sensitive tabs are hidden.

### My profile

1. Avatar menu → **My Profile**, or go to `/employees/{your-id}`.
2. Available tabs: Overview, Personal, Work, Assets, Benefits, Loans (if any), Compensation (view), Timeoff, Timeline, Documents, Exit (if applicable).

**Compensation tab:** View salary history and banking on file — contact HR for changes (HR edits directly, not via change requests).

### Step-by-step: Update personal information

Personal changes require **HR approval** (not immediate save):

1. Open **My Profile** → **Personal** tab.
2. Click **Edit** on Personal Details or Address.
3. Change fields → **Save Changes**.
4. Toast: *“Sent to HR for approval.”*
5. Track at **Change Requests** (`/change-requests`).

Also:

- **Profile photo** — upload triggers a change request.
- **Work phone** — Work tab → **Request work phone change**.

**Dependents and emergency contacts:** View only — contact HR to update.

---

## 6. Change requests

**Route:** `/change-requests`  
**Deep link:** `/change-requests?request={id}`

Track profile updates you submitted for HR approval.

### Step-by-step

1. After editing your profile, open **Change requests** from the sidebar.
2. See **My change requests** with status: Pending, Approved, Rejected.
3. Click a row for old vs new values.
4. If rejected, check your email for the reason.

You **cannot** approve or reject requests — that is HR/Admin only.

---

## 7. My Teams

**Route:** `/my-teams`

See colleagues in your **department** (same Department field on employee profiles).

### Step-by-step

1. Sidebar → **My teams**.
2. View **Your department**, **Department lead** (your reporting manager), and **People in your department**.
3. Click a colleague → their employee profile.

**Note:** This groups by department text, not by org-chart reporting line. For hierarchy, use **Org Chart**.

If you are an **org team manager**, you may also see **Organization teams you manage** with **Edit name** for teams you lead.

---

## 8. Org Chart

**Route:** `/org-chart`

Browse who reports to whom.

### Step-by-step

1. Sidebar → **Org Chart**.
2. Page opens focused on **you** (if linked) or the top of the org.
3. **Expanded card** (center) shows your details and contact info.
4. **Direct reports** appear below — click to drill down.
5. **Ancestor cards** above — click to jump to a manager.
6. Click **Refresh** to reload data.

There is **no search** on this page — use **Employees** directory to find someone by name.

---

## 9. Benefits

**Route:** `/benefits`  
**Profile tab:** `/employees/{id}?tab=benefits`

View benefit cards HR assigned to you (medical, life insurance, gym, transport, meal, etc.).

### Step-by-step

1. Sidebar → **Benefits** → **My Benefits**.
2. Click **View card** on any card.
3. See coverage, limits, policy number, validity dates, who assigned it.

You **cannot** enroll yourself — contact HR if something is missing.

---

## 10. Timesheets (Time & Attendance)

**Route:** `/timesheets`

Clock in/out and view your attendance history. There is **no** submit/approve timesheet workflow — HR corrects records if needed.

### My Attendance tab

| Element | Description |
|---------|-------------|
| **Today’s clock card** | Clock In / Clock Out, live duration |
| **My Attendance Log** | Last 30 days — date, check-in/out, hours, status |
| **Stats cards** | Org-wide today counts (same for all users) |
| **Export CSV** | Download your log |

### Statuses you may see

| Status | Meaning |
|--------|---------|
| Present | Normal attendance |
| Late | Checked in after grace period |
| Half day | Worked less than threshold |
| Absent | Full-day approved leave or no check-in |
| Holiday | Company holiday |

### Rules

- Cannot check in on a full-day approved leave day.
- Check-in must be within the configured **check-in window**.
- One check-in and one check-out per day.

---

## 11. Leave Calendar

**Routes:** `/leave` → redirects to `/leave/employee` for employees

### Sections (Employee view)

| Section | Purpose |
|---------|---------|
| **Overview** | Balances, stats, recent requests |
| **My Requests** | All your leave requests with filters |
| **Team Calendar** | Month view of **approved** leave org-wide |

### Step-by-step: Apply for leave

1. Click **Apply Leave** (Leave page or Dashboard).
2. Select **leave type**, **start/end dates**, **day type** (Full day / 1st half / 2nd half).
3. Add reason; attach document if required.
4. Optionally **notify colleagues** (they get email).
5. Submit.

**Outcomes:**

- **Auto-approved** — balance deducted immediately (some leave types).
- **Needs approval** — manager then HR (if required) approve in sequence.

### Step-by-step: Cancel leave

1. **My Requests** → open request detail.
2. **Cancel** is available for **pending** requests in the UI.
3. Approved leave cancellation may require HR — contact them if needed.

### Step-by-step: View team calendar

1. **Team Calendar** tab.
2. Navigate months with prev/next.
3. Click an event to see request details.

### Approval chain (what happens after you apply)

1. **Manager** (your reporting manager) approves first — if in chain.
2. **Skip-level manager** approves second — only if your profile uses **3-step leave approval**.
3. **HR** approves last — when required (long leave, notice period, leave type rules, no manager, or after manager steps).
4. You receive email and in-app notification on approve/reject.

---

## 12. IT Support

**Route:** `/it-support`  
**Deep link:** `/it-support?ticket={id}`

Report IT issues and track responses.

### Tabs

| Tab | Purpose |
|-----|---------|
| **My Devices** | Equipment assigned to you |
| **My Tickets** | Your support tickets |

### Step-by-step: Create a ticket

1. Click **Create Support Ticket** (or **Report Issue** on a device).
2. Fill: title, priority, description.
3. Optionally link a **Related System** and attach a screenshot/file (max 5 MB).
4. Submit — IT team receives email.

### Step-by-step: Follow up

1. **My Tickets** → **View**.
2. Read activity log and IT responses.
3. **Add your reply** at the bottom (works even after ticket is resolved).

### Priorities

Low → Medium (default) → High → Critical

### Statuses

Open → In Progress → Resolved → Closed

---

## 13. Loans & Advances

**Route:** `/loans`

Apply for salary advance or personal loan; track repayment.

### Step-by-step: Apply

1. Sidebar → **Loans & Advances**.
2. **Apply for Loan**.
3. Select type: **Salary advance** or **Personal loan**.
4. Enter amount, currency, tenure, reason.
5. Submit — HR reviews.

### After submission

- **Pending** — awaiting HR decision.
- **Approved** — active loan with monthly deduction shown.
- **Rejected** — reason in email.

View active loans, outstanding balance, and payment history on the same page. Also on your profile **Loans** tab if you have records.

---

## 14. Schedule Meeting

**Route:** `/timezones`

Schedule Microsoft Teams meetings across time zones.

### Step-by-step

1. Sidebar → **Schedule Meeting**.
2. See live clocks for colleagues (timezone from their branch).
3. Select **attendees**.
4. Set title, date, time, duration, agenda.
5. **Schedule** — creates Teams meeting when integration is configured.
6. View upcoming meetings on the same page.

---

## 15. Onboarding (assignee)

**Route:** `/onboarding`

If you are assigned to an onboarding **section** (e.g. IT setup, HR paperwork), Onboarding appears in your sidebar.

### Step-by-step

1. Open **Onboarding** — see records where you are a section assignee.
2. Open the record → your section’s tasks only.
3. Complete tasks — some require entering details (work email, laptop ID, nickname) before marking done.
4. You cannot **complete onboarding** for the employee — HR does that when all tasks are done.

---

## 16. Settings

**Route:** `/settings`

### What employees see

| Section | What you can do |
|---------|-----------------|
| **Timezone** | **View only** — shows timezone and date format from your **branch**. To change, ask HR to update your branch in org structure. |

No other settings sections appear for standard employees.

---

## 17. Manager additions (org-derived)

If you have **direct reports**, you automatically get **manager** capabilities. You do not need a separate role assigned.

### Extra Dashboard widgets

- Team size, on leave today, pending approvals, absent today
- Inline **leave approval** queue
- Team on leave / absent / in notice lists

### Leave approvals

1. Dashboard or **Leave** (`/leave` redirects managers to `/leave/admin`).
2. **Approvals** tab → Approve or Reject with optional remarks. Requests may show step labels: **Manager**, **Skip-level**, or **HR**.
3. Or use Dashboard pending approvals card.

You **cannot** use HR override — only HR/Admin can skip the manager step. Skip-level managers approve only when the employee has **3-step** leave approval tier.

### Manager default modules

Managers with no custom module list typically see: Dashboard, Company Feed, Tasks, Employees, My Teams, Change Requests, Benefits, Loans, Org Chart, Shifts, Timesheets, Leave, IT Support, Schedule Meeting, Settings.

Recruitment/Onboarding/Offboarding appear only if you are assigned to those workflows.

---

## 18. Quick reference

| I want to… | Go to… |
|------------|--------|
| Clock in/out | Dashboard or Timesheets |
| Apply for leave | Dashboard → Apply Leave, or Leave Calendar |
| Update my phone/address | My Profile → Personal → Edit (creates change request) |
| See my leave balance | Leave → Overview, or Profile → Timeoff |
| Report IT issue | IT Support → Create Support Ticket |
| Apply for a loan | Loans & Advances |
| Find a colleague | Employees (search) or My Teams |
| See reporting line | Org Chart |
| View company news | Company Feed |
| Track my tasks | Tasks |
| See my benefits | Benefits → My Benefits |

### Email notifications you may receive

| Event | Example |
|-------|---------|
| Leave approved/rejected | After manager/HR decision |
| Profile change approved/rejected | Change requests |
| Loan approved/rejected | Loans module |
| IT ticket updates | Limited (status emails depend on IT workflow) |
| Onboarding task assigned | When assigned to onboarding section |
| Company Feed mention | When tagged in a post |
| Task assigned / commented | Tasks module |

### Getting help

- **HR** — profile, leave, benefits, onboarding, change requests
- **IT** — IT Support tickets, device issues
- **Admin** — login access, module visibility

---

*eHire Employee Guide — June 2026*
