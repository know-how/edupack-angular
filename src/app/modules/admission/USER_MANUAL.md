# Admissions Module User Manual

## Overview
The **Admissions Module** is designed to manage the entire student intake process, from application submission to final enrollment. It allows the institution to configure intake sessions, manage programs and quotas, track applicants through various workflow stages, and conduct interviews and assessments.

---

## 1. Setup & Configuration
Before processing applications, the system must be configured properly.

### 1.1 Academic Years & Semesters
**Navigation**: `Admissions -> Setup -> Academic Years` / `Semesters`
- **Purpose**: Define the academic calendar.
- **Actions**:
    - **Create Year**: Click "Add Academic Year", select the start date.
    - **Create Semester**: Define semesters (e.g., Semester 1, Semester 2) linked to an Academic Year.

### 1.2 Intake Sessions
**Navigation**: `Admissions -> Setup -> Intake Sessions`
- **Purpose**: An Intake Session (e.g., "August 2024 Intake") defines the window during which students can apply.
- **Actions**:
    - **Open Session**: Set Start and End dates for applications.
    - **Status**: Mark as "Open" to allow applicants to apply.
    - **Application Fee**: Set the standard fee for applying.

### 1.3 Programs & Quotas
**Navigation**: `Admissions -> Setup -> Programs` / `Quotas`
- **Purpose**: Define which courses are offered in a session and how many students can be accepted.
- **Actions**:
    - **Map Programs**: Link Curriculum programs to the Admissions module.
    - **Set Quotas**: Limit the number of seats for "Computer Science" in "August 2024 Intake".

### 1.4 Workflow Stages
**Navigation**: `Admissions -> Setup -> Workflow Stages`
- **Purpose**: Define the pipeline applications go through (e.g., "Draft" -> "Review" -> "Interview" -> "Offer").
- **Actions**:
    - **Add Stage**: Create a named stage.
    - **Approvers**: Assign staff members who can approve/reject at this stage.

---

## 2. Processing Applications

### 2.1 Dashboard
**Navigation**: `Admissions -> Admissions Funnel`
- **Features**:
    - View charts showing number of applicants per stage.
    - Quick stats on total applications, accepted offers, and pending reviews.

### 2.2 Applicants List
**Navigation**: `Admissions -> Processing -> All Applications`
- **Features**:
    - Searchable table of all applicants.
    - Filter by Session, Program, or Status.
    - Click an applicant to view detailed profile.

### 2.3 Document Verification
**Navigation**: `Admissions -> Processing -> Document Verification`
- **Purpose**: Verify uploaded IDs, Transcripts, and Certificates.
- **Workflow**:
    - Review uploaded PDF/Image.
    - Mark as "Verified" or "Rejected" (with comments).

### 2.4 Interviews
**Navigation**: `Admissions -> Processing -> Interviews & Assessments`
- **Purpose**: Schedule and score interviews.
- **Actions**:
    - **Schedule**: Pick a date/time and interviewer.
    - **Score**: Input interview scores (0-100).

### 2.5 Kanban Pipeline
**Navigation**: `Admissions -> Kanban Board`
- **Features**: Drag-and-drop interface to move applications between stages manually.

---

## 3. Decisions & Offers

### 3.1 Selection Committee
**Navigation**: `Admissions -> Decisions -> Selection Committee`
- **Purpose**: Bulk approval of candidates.
- **Action**: Select multiple candidates who passed interviews and click "Approve for Offer".

### 3.2 Offer Management
**Navigation**: `Admissions -> Decisions -> Offer Management`
- **Purpose**: Manage generated offer letters.
- **Actions**:
    - **Send Offer**: Email the offer letter to the student.
    - **Track Acceptance**: configurations for deadlines and deposit payments.

---

## Troubleshooting
- **No Content?**: Ensure you have selected an active Session in the top filter.
- **Missing Data?**: Check if the Initial Setup (Years/Programs) is complete.
