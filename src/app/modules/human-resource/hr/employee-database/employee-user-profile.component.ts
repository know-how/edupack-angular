import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { ModuleNavigationService } from '../../../../core/services/module-navigation.service';
import { ProfileDownloadService } from '../../../../core/services/profile-download.service';

@Component({
  selector: 'app-employee-user-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="emp-profile">
      <header class="profile-head">
        <button type="button" class="back-btn" (click)="goBack()">
          <span class="material-icons">arrow_back</span> Back to Employee Database
        </button>
        @if (data) {
          <div class="profile-head-actions">
            <span class="profile-tag">Unified Employee &amp; User Profile</span>
            <button type="button" class="download-profile-btn" (click)="downloadProfile()">
              <span class="material-icons">download</span> Download Profile
            </button>
          </div>
        }
      </header>

      @if (loading) {
        <div class="state-card"><span class="spinner"></span> Loading employee profile...</div>
      } @else if (error) {
        <div class="state-card error">
          <span>{{ error }}</span>
          <button type="button" class="retry-btn" (click)="load()">Retry</button>
        </div>
      } @else if (data) {
        <div class="hero">
          <div class="avatar">{{ initials }}</div>
          <div class="hero-info">
            <span class="eyebrow">Employee record</span>
            <h2>{{ fullName }}</h2>
            <p>{{ emp.position || 'Employee' }}<span *ngIf="emp.department"> · {{ emp.department }}</span></p>
            <div class="chips">
              <span class="chip" [class.on]="emp.active !== false">{{ emp.active === false ? 'Inactive' : 'Active' }}</span>
              <span class="chip cyan" *ngIf="emp.employmentStatus">{{ emp.employmentStatus }}</span>
              <span class="chip violet" *ngIf="emp.ecnumber">{{ emp.ecnumber }}</span>
              <span class="chip green" *ngIf="account?.enabled">User account active</span>
              <span class="chip muted" *ngIf="!account">No linked user account</span>
            </div>
          </div>
          <span class="material-icons hero-icon">badge</span>
        </div>

        <div class="grid">
          <article class="card">
            <header>
              <span class="material-icons">person</span>
              <div><h3>Personal information</h3><p>Identity and contact details.</p></div>
            </header>
            <dl class="info-list">
              <div><dt>Full name</dt><dd>{{ fullName }}</dd></div>
              <div><dt>Employee number</dt><dd>{{ emp.ecnumber || '—' }}</dd></div>
              <div><dt>National ID</dt><dd>{{ emp.nationalId || '—' }}</dd></div>
              <div><dt>Gender</dt><dd>{{ emp.gender || '—' }}</dd></div>
              <div><dt>Date of birth</dt><dd>{{ emp.dateOfBirth ? (emp.dateOfBirth | date: 'dd MMM yyyy') : '—' }}</dd></div>
              <div><dt>Marital status</dt><dd>{{ emp.maritalStatus || '—' }}</dd></div>
              <div><dt>Nationality</dt><dd>{{ emp.nationality || '—' }}</dd></div>
              <div><dt>Phone</dt><dd>{{ emp.phoneNumber || '—' }}</dd></div>
              <div><dt>Email</dt><dd>{{ emp.email || '—' }}</dd></div>
              <div><dt>Address</dt><dd>{{ emp.address || '—' }}</dd></div>
            </dl>
          </article>

          <article class="card">
            <header>
              <span class="material-icons">work</span>
              <div><h3>Employment &amp; grade</h3><p>Placement and organizational assignment.</p></div>
            </header>
            <dl class="info-list">
              <div><dt>Joined company</dt><dd>{{ emp.joiningDate ? (emp.joiningDate | date: 'dd MMM yyyy') : '—' }}</dd></div>
              <div>
                <dt>Grade</dt>
                <dd>
                  {{ emp.grade || '—' }}
                  <button type="button" class="inline-link" (click)="go('/human-resource/hr/grade-management')">
                    <span class="material-icons">open_in_new</span> View grade
                  </button>
                </dd>
              </div>
              <div><dt>Department</dt><dd>{{ emp.department || '—' }}</dd></div>
              <div><dt>Sub-department</dt><dd>{{ emp.subDepartment || '—' }}</dd></div>
              <div><dt>Section</dt><dd>{{ emp.section || '—' }}</dd></div>
              <div><dt>Position</dt><dd>{{ emp.position || '—' }}</dd></div>
              <div><dt>Employment type</dt><dd>{{ emp.type || '—' }}</dd></div>
              <div><dt>Employment status</dt><dd>{{ emp.employmentStatus || '—' }}</dd></div>
              <div><dt>Record status</dt><dd>{{ emp.active === false ? 'Inactive' : 'Active' }}</dd></div>
            </dl>
          </article>

          <article class="card">
            <header>
              <span class="material-icons">person_search</span>
              <div><h3>Recruitment &amp; vacancy</h3><p>How this employee joined the organization.</p></div>
              <div class="card-links">
                <button type="button" class="link-btn" (click)="go('/human-resource/recruitment/all-applicants')">Applicants</button>
                <button type="button" class="link-btn" (click)="go('/human-resource/recruitment/job-vacancies')">Vacancies</button>
              </div>
            </header>
            @if (access.recruitment) {
              @if (recruitment?.linked) {
                <dl class="info-list">
                  <div><dt>Applicant record</dt><dd>{{ recruitment.applicantName }} (#{{ recruitment.applicantId }})</dd></div>
                  <div><dt>Application date</dt><dd>{{ recruitment.appliedDate ? (recruitment.appliedDate | date: 'dd MMM yyyy') : '—' }}</dd></div>
                  <div><dt>Recruitment status</dt><dd>{{ recruitment.employmentStatus || '—' }}</dd></div>
                  <div><dt>Interview status</dt><dd>{{ recruitment.interviewStatus || '—' }}</dd></div>
                </dl>
                <div class="sub-list" *ngIf="recruitment.vacancies?.length; else noVacancy">
                  <div class="vacancy-row" *ngFor="let v of recruitment.vacancies">
                    <div class="vacancy-main">
                      <strong>{{ v.title }}</strong>
                      <small>{{ v.category || 'General' }} · {{ v.department || '—' }}</small>
                    </div>
                    <span class="chip" [class.internal]="v.internal">{{ v.internal ? 'INTERNAL' : 'EXTERNAL' }}</span>
                    <span class="muted-text">{{ v.openingDate | date: 'dd MMM yyyy' }} → {{ v.closingDate | date: 'dd MMM yyyy' }}</span>
                  </div>
                </div>
                <ng-template #noVacancy><p class="muted-text">No vacancy linked to this applicant.</p></ng-template>
              } @else {
                <p class="muted-text">No recruitment application is linked to this employee.</p>
              }
            } @else {
              <p class="restricted"><span class="material-icons">lock</span> Recruitment data requires Recruitment permission.</p>
            }
          </article>

          <article class="card">
            <header>
              <span class="material-icons">payments</span>
              <div><h3>Payroll details</h3><p>Salary grade, pay rates and payslip history.</p></div>
              <div class="card-links">
                <button type="button" class="link-btn" (click)="go('/human-resource/payroll/payroll-pay-grades')">Pay Grades</button>
                <button type="button" class="link-btn" (click)="go('/human-resource/payroll/payroll-management')">Payroll</button>
              </div>
            </header>
            @if (access.payroll) {
              <dl class="info-list">
                <div><dt>Pay grade</dt><dd>{{ payroll?.payGrade?.name || '—' }}</dd></div>
                <div><dt>Minimum salary</dt><dd>{{ payroll?.payGrade?.minimumSalary | number: '1.2-2' }}</dd></div>
                <div><dt>Maximum salary</dt><dd>{{ payroll?.payGrade?.maximumSalary | number: '1.2-2' }}</dd></div>
                <div><dt>Pay rates</dt><dd>{{ payroll?.payRates?.length || 0 }} rate(s)</dd></div>
              </dl>
              <div class="sub-table" *ngIf="payroll?.payslips?.length">
                <div class="sub-title">Recent payslips</div>
                <div class="sub-row" *ngFor="let s of payroll.payslips">
                  <span>{{ s.payrollDate | date: 'MMM yyyy' }}</span>
                  <span>Gross {{ s.grossEarnings | number: '1.2-2' }}</span>
                  <span>Tax {{ s.taxAmount | number: '1.2-2' }}</span>
                  <strong>Net {{ s.netPay | number: '1.2-2' }}</strong>
                  <span class="chip">{{ s.status || '—' }}</span>
                </div>
              </div>
              <p class="muted-text" *ngIf="!payroll?.payslips?.length">No payslips processed yet for this employee.</p>
              <div class="chips" *ngIf="payroll?.payRates?.length">
                <span class="chip cyan" *ngFor="let r of payroll.payRates">{{ r.payType }}: {{ r.payRate | number: '1.2-2' }}</span>
              </div>
            } @else {
              <p class="restricted"><span class="material-icons">lock</span> Payroll details require Payroll permission.</p>
            }
          </article>

          <article class="card">
            <header>
              <span class="material-icons">school</span>
              <div><h3>Lecturer assignments</h3><p>Academic profile, assigned courses and classes.</p></div>
              <div class="card-links">
                <button type="button" class="link-btn" (click)="go('/lecturers/profiles')">Profiles</button>
                <button type="button" class="link-btn" (click)="go('/lecturers/assignments')">Assignments</button>
              </div>
            </header>
            @if (access.lecturer) {
              @if (lecturer?.isLecturer) {
                <dl class="info-list" *ngFor="let p of lecturer.profiles">
                  <div><dt>Staff number</dt><dd>{{ p.staffNumber || '—' }}</dd></div>
                  <div><dt>Qualification</dt><dd>{{ p.qualification || '—' }}</dd></div>
                  <div><dt>Specialization</dt><dd>{{ p.specialization || '—' }}</dd></div>
                  <div><dt>Office</dt><dd>{{ p.office || '—' }}</dd></div>
                  <div><dt>Max weekly hours</dt><dd>{{ p.maxWeeklyHours || '—' }}</dd></div>
                  <div><dt>Status</dt><dd>{{ p.status || '—' }}</dd></div>
                </dl>
                <div class="sub-list" *ngIf="lecturer.assignments?.length">
                  <div class="sub-title">Assigned courses</div>
                  <div class="course-row" *ngFor="let a of lecturer.assignments">
                    <strong>{{ a.courseCode || 'Course' }}</strong>
                    <span>{{ a.courseTitle || '—' }}</span>
                    <span class="muted-text">{{ a.role }} · {{ a.weeklyHours }} hrs/week</span>
                    <span class="chip">{{ a.status }}</span>
                  </div>
                </div>
                <div class="sub-list" *ngIf="lecturer.classes?.length">
                  <div class="sub-title">Classes</div>
                  <div class="course-row" *ngFor="let c of lecturer.classes">
                    <strong>{{ c.name }}</strong>
                    <span>{{ c.courseCode }} {{ c.courseTitle }}</span>
                    <span class="muted-text">Capacity {{ c.capacity }}</span>
                  </div>
                </div>
                <p class="muted-text" *ngIf="!lecturer.assignments?.length && !lecturer.classes?.length">No course assignments or classes linked.</p>
              } @else {
                <p class="muted-text">No lecturer profile is linked to this employee.</p>
              }
            } @else {
              <p class="restricted"><span class="material-icons">lock</span> Lecturer data requires Academic / Lecturer Portal permission.</p>
            }
          </article>

          <article class="card">
            <header>
              <span class="material-icons">admin_panel_settings</span>
              <div><h3>User account &amp; access</h3><p>Sign-in identity and assigned user groups.</p></div>
              <div class="card-links">
                <button type="button" class="link-btn" *ngIf="access.security" (click)="go('/security/users')">Security</button>
              </div>
            </header>
            @if (account) {
              <dl class="info-list">
                <div><dt>Username</dt><dd>{{ account.username }}</dd></div>
                <div><dt>Account email</dt><dd>{{ account.email || '—' }}</dd></div>
                <div><dt>Account status</dt><dd>{{ account.enabled ? 'Enabled' : 'Disabled' }}</dd></div>
                <div><dt>Source</dt><dd>{{ account.sourceType || '—' }}</dd></div>
              </dl>
              <div class="groups">
                <span class="groups-label">User groups</span>
                <div class="chips" *ngIf="account.userGroups?.length">
                  <span class="chip blue" *ngFor="let g of account.userGroups">{{ g.name }}</span>
                </div>
                <span class="muted-text" *ngIf="!account.userGroups?.length">No groups assigned.</span>
              </div>
            } @else {
              <p class="muted-text">This employee does not have a linked user login account yet.</p>
            }
          </article>

          <article class="card account-card">
            <header>
              <span class="material-icons">security</span>
              <div><h3>Security, sessions &amp; audit</h3><p>Login activity, active sessions, password changes and audit trail.</p></div>
              <div class="card-links">
                <button type="button" class="link-btn" (click)="go('/security/users')">Users</button>
                <button type="button" class="link-btn" (click)="go('/security/sessions')">Sessions</button>
                <button type="button" class="link-btn" (click)="go('/security/audit')">Audit</button>
              </div>
            </header>
            @if (access.security) {
              @if (security) {
                <div class="security-grid">
                  <div class="security-box">
                    <span class="groups-label">Account security</span>
                    <dl class="info-list">
                      <div><dt>Two-factor</dt><dd>{{ security.status?.twoFactorEnabled ? 'Enabled' : 'Off' }}</dd></div>
                      <div><dt>Failed attempts</dt><dd>{{ security.status?.failedLoginAttempts ?? 0 }}</dd></div>
                      <div><dt>Last login</dt><dd>{{ security.status?.lastLoginAt ? (security.status.lastLoginAt | date: 'dd MMM yyyy HH:mm') : '—' }}</dd></div>
                      <div><dt>Last login IP</dt><dd>{{ security.status?.lastLoginIp || '—' }}</dd></div>
                      <div><dt>Password last changed</dt><dd>{{ security.status?.passwordChangedAt ? (security.status.passwordChangedAt | date: 'dd MMM yyyy HH:mm') : '—' }}</dd></div>
                      <div><dt>Password changes</dt><dd>{{ security.password?.changeCount ?? 0 }} time(s)</dd></div>
                      <div><dt>Logins (30 days)</dt><dd>{{ security.loginEventsLast30Days ?? 0 }}</dd></div>
                    </dl>
                  </div>
                  <div class="security-box">
                    <span class="groups-label">Active sessions ({{ security.activeSessions?.length || 0 }})</span>
                    <div class="mini-list" *ngIf="security.activeSessions?.length; else noSessions">
                      <div class="mini-row" *ngFor="let s of security.activeSessions">
                        <span class="material-icons">devices</span>
                        <div>
                          <strong>{{ s.ipAddress || 'Unknown IP' }}</strong>
                          <small>Last seen {{ s.lastSeenAt ? (s.lastSeenAt | date: 'dd MMM HH:mm') : '—' }}</small>
                        </div>
                      </div>
                    </div>
                    <ng-template #noSessions><p class="muted-text">No active sessions.</p></ng-template>
                  </div>
                </div>
                <div class="sub-list" *ngIf="security.auditLogs?.length">
                  <div class="sub-title">Recent audit events</div>
                  <div class="audit-row" *ngFor="let log of security.auditLogs">
                    <span class="chip" [class.danger]="log.severity === 'WARN' || log.severity === 'ERROR'">{{ log.severity || 'INFO' }}</span>
                    <div>
                      <strong>{{ log.eventType }}</strong>
                      <small>{{ log.occurredAt | date: 'dd MMM yyyy HH:mm' }} · {{ log.ipAddress || '—' }} · {{ log.details || '' }}</small>
                    </div>
                  </div>
                </div>
              } @else {
                <p class="muted-text">No user account linked, so security data is unavailable.</p>
              }
            } @else {
              <p class="restricted"><span class="material-icons">lock</span> Audit, sessions and password data require IT / Audit security permission.</p>
            }
          </article>
        </div>
      }
    </section>
  `,
  styles: [`
    :host { display: block; color: var(--text-primary, #e6edf7); }
    .emp-profile { display: flex; flex-direction: column; gap: 14px; padding: 4px 4px 24px; }
    .profile-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .back-btn { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 11px; border-radius: 8px; border: 1px solid rgba(148,163,184,.28); background: rgba(148,163,184,.08); color: #dbeafe; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .back-btn:hover { background: rgba(59,130,246,.2); border-color: rgba(96,165,250,.5); }
    .back-btn .material-icons { font-size: 16px; }
    .profile-tag { font-size: 9.5px; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; color: #67e8f9; }
    .profile-head-actions { display: flex; align-items: center; gap: 10px; }
    .download-profile-btn { display: inline-flex; align-items: center; gap: 5px; height: 32px; padding: 0 11px; border-radius: 8px; border: 1px solid rgba(139,92,246,.4); background: rgba(139,92,246,.14); color: #c4b5fd; font-size: 11.5px; font-weight: 650; cursor: pointer; }
    .download-profile-btn .material-icons { font-size: 16px; }
    .download-profile-btn:hover { background: rgba(139,92,246,.25); color: #fff; }
    .state-card { display: flex; align-items: center; gap: 9px; padding: 18px; border-radius: 12px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.5); font-size: 12px; color: #cbd5e1; }
    .state-card.error { justify-content: space-between; border-color: rgba(239,68,68,.35); color: #fca5a5; }
    .retry-btn { height: 30px; padding: 0 12px; border-radius: 7px; border: 1px solid rgba(239,68,68,.4); background: rgba(239,68,68,.15); color: #fecaca; cursor: pointer; font-size: 11px; font-weight: 650; }
    .spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(148,163,184,.25); border-top-color: #22d3ee; animation: emp-spin .8s linear infinite; }
    @keyframes emp-spin { to { transform: rotate(360deg); } }
    .hero { display: flex; align-items: center; gap: 15px; padding: 16px; border-radius: 14px; border: 1px solid rgba(148,163,184,.22); background: linear-gradient(135deg, rgba(34,211,238,.12), rgba(99,102,241,.12) 55%, rgba(15,23,42,.65)); box-shadow: 0 14px 32px rgba(2,6,23,.35); }
    .avatar { width: 62px; height: 62px; border-radius: 50%; display: grid; place-items: center; font-size: 21px; font-weight: 800; color: #fff; background: linear-gradient(135deg,#0891b2,#6366f1); box-shadow: 0 8px 20px rgba(37,99,235,.4); flex: none; }
    .hero-info { flex: 1; min-width: 0; }
    .eyebrow { font-size: 9px; text-transform: uppercase; letter-spacing: .09em; color: #67e8f9; font-weight: 750; }
    .hero-info h2 { margin: 2px 0; font-size: 20px; color: #f8fafc; font-weight: 780; }
    .hero-info p { margin: 0 0 8px; font-size: 11.5px; color: #94a3b8; }
    .hero-icon { font-size: 40px; color: rgba(125,211,252,.65); }
    .chips { display: flex; flex-wrap: wrap; gap: 5px; }
    .chip { padding: 2px 9px; border-radius: 999px; font-size: 9.5px; font-weight: 700; letter-spacing: .03em; background: rgba(148,163,184,.16); border: 1px solid rgba(148,163,184,.3); color: #cbd5e1; white-space: nowrap; }
    .chip.on { background: rgba(34,197,94,.16); border-color: rgba(34,197,94,.4); color: #86efac; }
    .chip.cyan { background: rgba(34,211,238,.14); border-color: rgba(34,211,238,.38); color: #67e8f9; }
    .chip.violet { background: rgba(139,92,246,.16); border-color: rgba(139,92,246,.4); color: #c4b5fd; }
    .chip.green { background: rgba(34,197,94,.14); border-color: rgba(34,197,94,.35); color: #86efac; }
    .chip.blue { background: rgba(59,130,246,.16); border-color: rgba(59,130,246,.4); color: #93c5fd; }
    .chip.muted { color: #94a3b8; }
    .chip.internal { background: rgba(245,158,11,.16); border-color: rgba(245,158,11,.4); color: #fcd34d; }
    .chip.danger { background: rgba(239,68,68,.16); border-color: rgba(239,68,68,.4); color: #fca5a5; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 12px; }
    .card { padding: 15px; border-radius: 13px; border: 1px solid rgba(148,163,184,.2); background: rgba(15,23,42,.55); display: flex; flex-direction: column; gap: 11px; min-width: 0; }
    .card.account-card { grid-column: 1 / -1; }
    .card header { display: flex; gap: 9px; align-items: flex-start; flex-wrap: wrap; }
    .card header > .material-icons { font-size: 19px; color: #67e8f9; }
    .card header > div:not(.card-links) { flex: 1; min-width: 150px; }
    .card h3 { margin: 0; font-size: 13px; color: #f1f5f9; font-weight: 750; }
    .card header p { margin: 2px 0 0; font-size: 10.5px; color: #94a3b8; }
    .card-links { display: flex; gap: 5px; flex-wrap: wrap; margin-left: auto; }
    .link-btn, .inline-link { display: inline-flex; align-items: center; gap: 3px; padding: 3px 7px; border-radius: 6px; border: 1px solid rgba(56,189,248,.35); background: rgba(56,189,248,.1); color: #7dd3fc; font-size: 9.5px; font-weight: 650; cursor: pointer; }
    .link-btn:hover, .inline-link:hover { background: rgba(56,189,248,.22); }
    .inline-link { margin-left: 5px; padding: 1px 5px; vertical-align: middle; }
    .inline-link .material-icons { font-size: 12px; }
    .info-list { margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 9px 14px; }
    .info-list > div { display: flex; flex-direction: column; gap: 2px; padding-bottom: 6px; border-bottom: 1px solid rgba(148,163,184,.1); }
    .info-list dt { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .info-list dd { margin: 0; font-size: 11.5px; color: #e2e8f0; font-weight: 600; word-break: break-word; }
    .groups { display: flex; flex-direction: column; gap: 6px; }
    .groups-label { display: block; font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; margin-bottom: 4px; }
    .muted-text { margin: 0; font-size: 11px; color: #94a3b8; }
    .sub-list { display: flex; flex-direction: column; gap: 6px; }
    .sub-title { font-size: 9px; text-transform: uppercase; letter-spacing: .06em; color: #94a3b8; font-weight: 650; }
    .vacancy-row, .sub-row, .course-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 7px 9px; border-radius: 8px; border: 1px solid rgba(148,163,184,.14); background: rgba(148,163,184,.05); font-size: 10.5px; color: #cbd5e1; }
    .vacancy-main { flex: 1; min-width: 140px; display: flex; flex-direction: column; }
    .vacancy-main strong, .course-row strong { color: #f1f5f9; font-size: 11px; }
    .vacancy-main small, .mini-row small, .audit-row small { color: #94a3b8; font-size: 9.5px; }
    .sub-table { display: flex; flex-direction: column; gap: 5px; }
    .restricted { margin: 0; display: flex; align-items: center; gap: 6px; padding: 9px; border-radius: 8px; border: 1px dashed rgba(245,158,11,.3); background: rgba(245,158,11,.06); color: #fcd34d; font-size: 10.5px; }
    .restricted .material-icons { font-size: 15px; }
    .security-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
    .security-box { padding: 10px; border-radius: 9px; border: 1px solid rgba(148,163,184,.14); background: rgba(148,163,184,.04); }
    .mini-list { display: flex; flex-direction: column; gap: 5px; max-height: 160px; overflow: auto; }
    .mini-row, .audit-row { display: flex; align-items: flex-start; gap: 7px; padding: 5px 0; border-bottom: 1px solid rgba(148,163,184,.1); font-size: 10.5px; color: #cbd5e1; }
    .mini-row .material-icons { font-size: 15px; color: #67e8f9; }
    .mini-row div, .audit-row div { display: flex; flex-direction: column; min-width: 0; }
    .mini-row strong, .audit-row strong { color: #e2e8f0; font-size: 10.5px; }
    .audit-row { padding: 6px 0; }
    @media (max-width: 640px) { .hero { flex-wrap: wrap; } .hero-icon { display: none; } }
  `]
})
export class EmployeeUserProfileComponent implements OnChanges {
  private readonly http = inject(HttpClient);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly navigation = inject(ModuleNavigationService);
  private readonly profileDownloads = inject(ProfileDownloadService);

  @Input() employeeIdInput!: number;
  @Output() back = new EventEmitter<void>();

  loading = false;
  error = '';
  data: any = null;

  downloadProfile(): void {
    if (this.employeeIdInput) this.profileDownloads.downloadEmployeeProfile(Number(this.employeeIdInput));
  }

  get emp(): any { return this.data?.employee || {}; }
  get account(): any { return this.data?.account || null; }
  get access(): any { return this.data?.access || {}; }
  get recruitment(): any { return this.data?.recruitment || null; }
  get payroll(): any { return this.data?.payroll || null; }
  get lecturer(): any { return this.data?.lecturer || null; }
  get security(): any { return this.data?.security || null; }

  get fullName(): string {
    return this.emp.fullname || `${this.emp.firstname || ''} ${this.emp.lastname || ''}`.trim() || 'Employee';
  }

  get initials(): string {
    const first = (this.emp.firstname || '').trim().charAt(0);
    const last = (this.emp.lastname || '').trim().charAt(0);
    return ((first + last) || 'E').toUpperCase();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['employeeIdInput'] && this.employeeIdInput) {
      this.load();
    }
  }

  load(): void {
    if (!this.employeeIdInput) return;
    this.loading = true;
    this.error = '';
    this.data = null;
    this.http.get<any>(`${environment.apiUrl}/v1/hr/employee-profile/${this.employeeIdInput}`)
      .subscribe({
        next: res => {
          this.data = res;
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: err => {
          this.loading = false;
          this.error = err?.error?.message || 'Could not load employee profile.';
          this.cdr.markForCheck();
        }
      });
  }

  go(route: string): void {
    this.navigation.openRoute(route);
  }

  goBack(): void {
    this.back.emit();
  }
}
