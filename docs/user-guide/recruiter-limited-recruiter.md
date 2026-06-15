# Recruiter, Limited Recruiter & Hiring Manager Guide

This guide covers recruitment roles:

| Role | Scope |
|------|-------|
| **Recruiter** | Full ATS on **all jobs** — create jobs, pipeline, offers, hire |
| **Limited Recruiter** | **Assigned jobs only** — offers need approval before send |
| **Hiring Manager** | **Assigned jobs only** — view pipeline, approve offers, interview feedback |
| **Manager** (org-derived) | Same recruitment scope as hiring manager when applicable |

HR and Admin have full recruitment access plus settings — see [HR Guide](./hr-limited-hr.md).

> **Multi-region:** Jobs, applications, and talent pool candidates are **region-scoped**. You only see recruitment data for your region unless you are a Super Region admin (with optional region filter in the header). New jobs inherit region from your branch.

---

## Table of contents

1. [Getting access](#_1-getting-access)
2. [Recruitment home](#_2-recruitment-home)
3. [Jobs](#_3-jobs)
4. [Candidates & talent pool](#_4-candidates--talent-pool)
5. [Applications & pipeline](#_5-applications--pipeline)
6. [Interviews](#_6-interviews)
7. [Offers](#_7-offers)
8. [Hire](#_8-hire)
9. [Role comparison matrix](#_9-role-comparison-matrix)
10. [Settings (HR/Admin only)](#_10-settings-hradmin-only)
11. [Public career site](#_11-public-career-site)
12. [Quick reference](#_12-quick-reference)

---

## 1. Getting access

### Sidebar

**Recruitment** appears when:

- Your role is admin, hr, manager, recruiter, hiring_manager, or limited_recruiter, **or**
- `GET /api/auth/assignment-visibility` returns `showRecruitmentNav: true` (job assignment or interview panelist duties).

### Routes

| Route | Purpose |
|-------|---------|
| `/recruitment` | Dashboard — stats, links to Jobs and Talent Pool |
| `/recruitment/jobs` | Job list and applicant pipeline |
| `/recruitment/jobs/new` | Create job |
| `/recruitment/jobs/:id` | Job detail |
| `/recruitment/jobs/:id/edit` | Edit job |
| `/recruitment/talent-pool` | All candidates |
| `/recruitment/candidates/:id` | Candidate profile |
| `/recruitment/applications/:appId/schedule-interview` | Interview wizard |

---

## 2. Recruitment home

**Route:** `/recruitment`

### Dashboard cards

- Open jobs, applications in pipeline, offers pending, recent activity
- Quick links: **Jobs**, **Talent Pool**

### Switch views

- **Employee View** link → `/leave/employee` (for your own leave — recruiters who are also employees)
- HR sees **Leave settings** and broader admin links

---

## 3. Jobs

### Who can create jobs

| Role | Create / edit / publish |
|------|:-----------------------:|
| Admin, HR, Recruiter | ✓ |
| Limited Recruiter | ✗ |
| Hiring Manager | ✗ |

### Step-by-step: Create and publish a job (Recruiter/HR)

1. **Recruitment** → **Jobs** → **New Job** (`/recruitment/jobs/new`).
2. Fill: title, department, description, location, salary range, headcount, skills.
3. Job is tagged with your **region** automatically (from your user branch).
4. **Assign team:**
   - **Limited Recruiter(s)** — scoped access to this job
   - **Hiring Manager(s)** — offer approval and pipeline view
4. Save as **Draft** or **Publish**.
5. **Published** jobs appear on public **`/careers`** page.

### Job statuses

| Status | Meaning |
|--------|---------|
| Draft | Internal only |
| Published | Live on career site |
| Paused | On hold |
| Closed | No new applications |
| Archived | Historical |

### Job detail tabs

- Job info, team assignments, **Application Form** (per-job fields), promote/share links

### Delete job

**Admin and HR only** — Recruiters cannot delete jobs.

---

## 4. Candidates & talent pool

**Route:** `/recruitment/talent-pool`

Candidates in the talent pool are filtered to **your region**. Manually added candidates get a region from phone/country heuristics or when linked to a job.

### Candidate sources

| Source | How created |
|--------|-------------|
| Career site | Candidate applies to published job |
| Manual add | Talent Pool → Add candidate |
| Add to job | From job applicants → creates candidate + application |
| Link existing | Add application for existing talent pool candidate |

### Step-by-step: Add candidate manually (Recruiter)

1. **Talent Pool** → **Add candidate**.
2. Enter profile fields, resume optional.
3. Optionally link to a job immediately.

### Edit / delete candidate

| Action | Recruiter | Limited Recruiter |
|--------|:---------:|:-----------------:|
| Edit (scoped) | ✓ | ✓ assigned jobs only |
| Delete | ✓ | ✗ |

---

## 5. Applications & pipeline

**Route:** `/recruitment/jobs?job={id}` (View Applicants)

### Pipeline stages (in order)

```
Applied → Longlisted → Screening → Shortlisted → Assessment → Interview
→ Verbally Accepted → Offer → Hired
(Rejected = terminal)
```

**UI milestones (5 steps):** Applied → Screening → Interview → Offer → Hired

### Step-by-step: Move candidate through pipeline

1. Open job → **View Applicants**.
2. Click applicant → sidebar or stage dialog.
3. Move stage forward or **Reject**.
4. Rate fitment (1–5 stars).
5. Add **comments** with @mentions and attachments.

**Rules:**

- Cannot move to **Hired** via stage — use **Hire** action after offer accepted.
- Cannot regress below active offer work without restore workflow.

### Application detail tabs

Summary · Profile · Timeline · Emails · Comments · Interviews · Offer · Tasks

### Who can move stages

Admin, HR, Recruiter, **Limited Recruiter (assigned jobs)**. Hiring managers **cannot**.

---

## 6. Interviews

**Route:** `/recruitment/applications/{appId}/schedule-interview`

### Microsoft Calendar (one-time connect)

Before your first Teams or onsite interview with calendar invites:

1. Open the schedule interview page — if calendar is not connected, click **Connect Microsoft Calendar**.
2. Sign in with Microsoft (delegated app — separate from SSO login).
3. Outlook/Teams events are created on **your** calendar as the organizer.
4. You can disconnect from the schedule page when needed.

If calendar is not configured in the environment, onsite interviews still work; Teams invites require the integration.

### Step-by-step: Schedule interview (Recruiter / Limited Recruiter)

1. From applicant → **Schedule interview** or open schedule URL.
2. Choose **screening** or **interview** stage, round (1–3).
3. Set date, time, timezone, end time.
4. Format: **Onsite** (location from settings defaults) or **Teams** (requires **Microsoft Calendar** connected).
5. Select **interview panel** (employees).
6. Preview/edit **candidate email** and **panel email**.
7. **Send** — application moves to stage, emails sent, feedback slots created.

### After scheduling

- Panelists submit **interview feedback** (any employee on panel).
- Recruiter can edit, cancel, mark no-show, send reminders.
- **Add interview round** without changing stage.

### Hiring manager on panel

Can submit feedback only — **cannot schedule** (API blocks non-recruiter roles).

### Employee panelist

Temporary recruitment nav access; **feedback only**.

---

## 7. Offers

### Prerequisites

Application at **Verbally Accepted** (or Offer stage without offer row).

### Step-by-step: Create and send offer (Recruiter)

1. Pipeline → **Create offer** → **Make Offer** wizard.
2. **Step 1:** Salary, start date, employment type, terms.
3. **Step 2:** Approvals — auto-approved for Admin/HR/Recruiter.
4. **Step 3:** Offer letter — upload, merge template, or manual doc.
5. **Step 4:** **Send to candidate** — email with sign link.

### Limited Recruiter offer path

1. Create offer → saves as draft.
2. Click **Ask for approval** → HR/Recruiter notified.
3. Wait for **approval** (`approval_status = approved`).
4. Then send to candidate.

**Cannot send** until approved.

### Step-by-step: Approve offer (Hiring Manager)

1. Open application → **Offer** tab.
2. Review terms.
3. **Approve** or **Reject** (API allows; UI may show for Admin/HR/Recruiter primarily).

Hiring managers approve offers for **their assigned jobs only**.

### Candidate response

- Public page: `/offer-sign/{token}` or `/offer-response/{token}`
- Accept / decline / e-sign
- Recruiter can **manually mark accepted** if needed

### Offer approval matrix

| Role | Create offer | Approve before send | Send to candidate |
|------|:------------:|:-------------------:|:-----------------:|
| Admin / HR / Recruiter | ✓ | Auto | ✓ |
| Limited Recruiter | ✓ scoped | Needs HR/Recruiter | After approval |
| Hiring Manager | ✗ | ✓ scoped | ✗ |

---

## 8. Hire

**Who:** Admin, HR, Recruiter only — **not** Limited Recruiter or Hiring Manager.

### Prerequisites

- Offer exists
- Offer **approved**
- Offer **accepted** (candidate or manual)
- Application not already hired

### Step-by-step

1. Pipeline → **Hire** (visible when offer accepted).
2. Confirm/suggest **Employee ID**, optional nickname.
3. System creates **employee record** from candidate + offer data.
4. Application stage → **Hired**.
5. Email: `recruit.hired` to HR.
6. Next: **Start Onboarding** from employee profile.

---

## 9. Role comparison matrix

| Action | Recruiter | Limited Recruiter | Hiring Manager |
|--------|:---------:|:-----------------:|:--------------:|
| View all jobs | ✓ | Assigned only | Assigned only |
| Create / edit jobs | ✓ | ✗ | ✗ |
| Delete jobs | ✗ | ✗ | ✗ |
| Move pipeline stages | ✓ | ✓ scoped | ✗ |
| Schedule interviews | ✓ | ✓ scoped | ✗ |
| Submit panel feedback | ✓ | ✓ | ✓ |
| Create / edit offers | ✓ | ✓ scoped | ✗ |
| Request offer approval | — | ✓ | ✗ |
| Approve offers | ✓ | ✗ | ✓ scoped |
| Send offer to candidate | ✓ | After approval | ✗ |
| Hire → employee | ✓ | ✗ | ✗ |
| Send application emails (compose) | ✓ | ✗ | ✗ |
| FreshTeam migration | ✗ | ✗ | ✗ |

---

## 10. Settings (HR/Admin only)

Recruiters use these but cannot access settings unless also HR/Admin:

| Route | Purpose |
|-------|---------|
| `/settings/application-form` | Default application form; sync to jobs |
| `/settings/offer-templates` | DOCX/PDF offer templates |
| `/settings/recruitment` | Default onsite interview locations |

---

## 11. Public career site

**Route:** `/careers` (no login)

- Lists **published** jobs for the career site (all regions visible to candidates)
- Candidates apply → creates candidate + application at **Applied** (application inherits job region)
- Deep link: `/careers?job={jobId}`

Recruiters share career links from job detail **Promote** actions.

---

## 12. Quick reference

### End-to-end hiring (happy path)

```text
Publish job → Candidate applies → Screen/shortlist → Schedule interview
→ Panel feedback → Verbally accepted → Create offer → (Approve if limited)
→ Send offer → Candidate signs → Hire → Onboarding
```

| I want to… | Go to… |
|------------|--------|
| Create a job | Recruitment → Jobs → New Job |
| See my assigned jobs only | Jobs list (auto-filtered for limited roles) |
| Schedule interview | Applicant → Schedule interview (connect Microsoft Calendar first) |
| Get offer approved | Offer tab → Ask for approval |
| Approve offer as HM | Applicant → Offer → Approve |
| Convert to employee | Applicant → Hire (Recruiter/HR) |
| Edit application form | Settings → Application form (HR) |

### Email events (recruitment)

| Event | When |
|-------|------|
| Application received | New application (internal) |
| Interview invites | After schedule send |
| Offer approval request | Limited recruiter asks approval |
| Offer sent | Candidate receives sign link |
| Hired | After hire action |

Customize in **Settings → Email notifications** (HR/Admin).

---

*eHire Recruiter Guide — June 2026*
