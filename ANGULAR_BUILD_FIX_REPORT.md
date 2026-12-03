# Angular Build Fix Report

**Status: ✅ BUILD SUCCEEDS — zero compilation errors, zero deprecation warnings**

Verified with a fresh `npm run build` (Angular 20.3.2, esbuild pipeline). Output: `dist/mlp_front`.

---

## 1. Root Causes Found

The compile failures were **not** missing files — they were **wrong import paths**, **stale code shapes**, and **TypeScript 5 strict-mode violations**. Every referenced file existed somewhere in the repository; none had to be created from scratch.

| # | Root cause | Symptom |
|---|-----------|---------|
| 1 | Bogus import of Angular CLI internals | `TS2307: @angular-devkit/build-angular/src/builders/ssr-dev-server` |
| 2 | Case-sensitive path error (PascalCase filename) | `TS2307: ../interfaces/SemesterInterface` |
| 3 | Import paths pointing at non-existent module folders | `TS2307: technical-parameters/services/…`, `utilities/services/notification.service` |
| 4 | One-level-too-deep relative imports | `TS2307: base-crud.service`, `../interfaces`, `../services/exam-management-exam.service` |
| 5 | Child services not (apparently) extending `BaseCrudService` because the base import failed | `TS4112: override … does not extend another class` |
| 6 | `…this.actions` / `…super.actions` spreads in field initializers | `TS2729`, `TS2855` |
| 7 | Member redeclaration without `override` | `TS4114` (exam-list vs `PaginationSearchAndSort`) |
| 8 | Object shapes that don't match shared interfaces | `TS2353` (`action`/`actionToPerform`/`buttonText`) |
| 9 | Standalone components missing `RouterOutlet` for `<router-outlet>` | `NG8001` |
| 10 | NgModule missing `WindowModalComponent` import | `NG8001`/`NG8002` (`app-window-modal`) |
| 11 | `update()` called with 1 arg vs 2-arg signature (surfaced once service typing was restored) | `TS2554` |
| 12 | Nullable `id` from `BaseEntity` passed to `number` params | `TS2345`/`TS2322` (omni-channel inbox) |
| 13 | Deprecated Sass `@import` of Sass modules | Sass deprecation warnings (8 files) |

## 2. Files Modified

### Admission module
- `src/app/modules/admission/service/admission.service.ts`
  - Removed the bogus `import { log } from '@angular-devkit/build-angular/src/builders/ssr-dev-server'` (copy-paste artifact; `log` was never used — `console.log(data)` is used instead).
  - Fixed `SemesterInterface` import → `'../interfaces/semester-interface'` (filename is lowercase; export is `SemesterInterface`).

### Exam management module
- `services/exam-management-exam.service.ts` — import paths corrected:
  - `'../../../../utilities/services/base-crud.service'` → `'../../../utilities/services/base-crud.service'`
  - `'../../interfaces'` → `'../interfaces'`
  - `…this.actions` spread → full `CrudActions` literal (TS2729 fix)
- `services/ebm-module-mark-submission.service.ts` — same three fixes.
- `exam-management.component.ts` — `'../services/exam-management-exam.service'` → `'./services/exam-management-exam.service'` (component and services are siblings).
- `exam-list/exam-list.component.ts`:
  - `override` added to `modalOpen`, `modalMode`, `tableData` (declared in base `PaginationSearchAndSort`).
  - `tableActions` re-shaped to `TableActionInterface`: `action`/`actionToPerform` → `label`/`color`/`function`.
  - `createButton` re-shaped to `CreateButtonInterface[]` with `label`/`icon`/`function`.
  - `update(examData)` → `update(examData.id, examData)` (2-arg `BaseCrudService.update` signature).
- `exam-management.module.ts` — added `WindowModalComponent` import to the NgModule's `imports` (fixes `app-window-modal` unknown element / `icon` binding).

### Human-resource (create-employee flow)
- `hr/create-employee/create-employee.component.ts`:
  - `BankService`/`CurrencyService` imports → `'../../../parameters/services/…'` (module is `parameters`, not `technical-parameters`).
  - `NotificationService` → `'../../../../core/services/notification.service'` (lives in `core/services`, not `utilities/services`).
- `hr/create-employee/modals/add-next-of-kin-modal.component.ts`:
  - `NextOfKinService` → `'../../../services/next-of-kin/next-of-kin.service'`.
  - `NotificationService` → `'../../../../../core/services/notification.service'`.
- `hr/create-employee/modals/add-qualification-modal.component.ts` — same two path fixes for `QualificationService` + `NotificationService`.
- `services/next-of-kin/next-of-kin.service.ts`, `services/qualification/qualification.service.ts`, `services/employee-bank/employee-bank.service.ts`:
  - `…super.actions` spread → full action literal (TS2855 fix; instance fields are not reachable via `super`).

### Omni-channel & receipting (standalone fixes)
- `modules/omni-channel-management/omni-channel-management.component.ts` — `imports: [RouterOutlet]` (`@angular/router`) so `<router-outlet>` resolves.
- `modules/receipting/receipting.component.ts` — same.
- `modules/omni-channel-management/inbox/inbox.component.ts`:
  - `getMessages(thread.id)` and `sendMessage(threadId, content)` guarded with `if (thread.id == null) return;` (`BaseEntity.id` is `number | null | undefined`).

### Sass `@import` → `@use` migration (8 files)
Converted `@import '<depth>/assets/scss/variables'` → `@use '<depth>/assets/scss/variables' as *;` (line 1, preserves unnamespaced variable usage) in:
- admission: `admission-dashboard`, `applicant-list/detail`, `document-verification`
- curriculum: `curriculum-dashboard`, `curriculum-program`, `curriculum-program/detail`, `curriculum-course/detail`, `timetable-manager`

Plain-CSS `@import url(...)` / `@import '*.css'` statements were intentionally **left as-is** — they are CSS imports, not deprecated Sass module imports.

## 3. Services Restored

No service was missing. All resolved by path correction:

| Service | Actual location |
|---------|----------------|
| `NotificationService` | `src/app/core/services/notification.service.ts` |
| `BankService` | `src/app/modules/parameters/services/bank.service.ts` |
| `CurrencyService` | `src/app/modules/parameters/services/currency.service.ts` |
| `NextOfKinService` | `src/app/modules/human-resource/services/next-of-kin/next-of-kin.service.ts` |
| `QualificationService` | `src/app/modules/human-resource/services/qualification/qualification.service.ts` |
| `BaseCrudService` / `CrudActions` | `src/app/utilities/services/base-crud.service.ts` |
| `WindowModalComponent` | `src/app/utilities/components/window-modal/window-modal.component.ts` |

## 4. Inheritance / TypeScript-5 Compliance

- `ExamManagementExamService` and `EBMModuleMarkSubmissionService` now correctly extend `BaseCrudService<…>` (their base import was failing, which broke `override`).
- All five child services that overrode `actions` now use **full object literals** instead of `…this.actions` / `…super.actions` field-initializer spreads.
- `PaginationSearchAndSort` redeclarations in `ExamListComponent` carry `override`.

## 5. Remaining Warnings (non-blocking, by design)

1. **Initial bundle exceeds budget** — 2.18 MB vs 2.00 MB (+181 kB). Perf-budget warning only; no compile impact.
2. **`sweetalert2` is not ESM** — CommonJS dependency of `notification.service.ts`; esbuild optimization bailout notice only.

No `NG8113`, no Sass deprecations, no TS strict-mode warnings remain.

## 6. Verification

```
npm run build  →  exit 0
error codes    →  none
warnings       →  2 (budget + CommonJS notice, see above)
output         →  dist/mlp_front
```

`ng serve` uses the same Angular compiler pipeline — with `ng build` green, `ng serve` compiles the same sources with zero errors.
