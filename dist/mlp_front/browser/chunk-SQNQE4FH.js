import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  RequiredValidator,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-YC6KSLAI.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/homefiles/admission-info/admission-info.component.ts
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.title;
var _forTrack2 = ($index, $item) => $item.date;
function AdmissionInfoComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 61);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const stat_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(stat_r1.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(stat_r1.label);
  }
}
function AdmissionInfoComponent_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 62)(2, "span", 10);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 63);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "h3", 64);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 65);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 66);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r2 = ctx.$implicit;
    const \u0275$index_48_r3 = ctx.$index;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(step_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_48_r3 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r2.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r2.time);
  }
}
function AdmissionInfoComponent_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "span", 67);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 68)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const req_r4 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(req_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(req_r4.description);
  }
}
function AdmissionInfoComponent_For_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 69);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 70);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 71);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 72);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const date_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(date_r5.date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(date_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(date_r5.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(date_r5.subtitle);
  }
}
var _AdmissionInfoComponent = class _AdmissionInfoComponent {
  constructor(fb) {
    this.fb = fb;
    this.stats = [
      { label: "Acceptance Rate", value: "89%" },
      { label: "Average Financial Aid", value: "$28K" },
      { label: "Student-Faculty Ratio", value: "15:1" }
    ];
    this.processSteps = [
      { title: "Submit Application", icon: "assignment", time: "2-3 days", description: "Begin your journey by submitting your online application and required documentation." },
      { title: "Document Review", icon: "description", time: "3-7 days", description: "Our admissions committee carefully reviews your academic transcripts and personal statements." },
      { title: "Assessment Interview", icon: "forum", time: "1-2 weeks", description: "Participate in a meaningful conversation to share your aspirations and potential." },
      { title: "Final Decision", icon: "check_circle", time: "2-3 weeks", description: "Receive your formal admission decision and start preparing for your first semester." }
    ];
    this.requirements = [
      { title: "Academic Transcripts", description: "Official high school or college records." },
      { title: "Standardized Tests", description: "SAT, ACT, or equivalent scores." },
      { title: "Personal Statement", description: "500-800 word essay on your goals." },
      { title: "Recommendation Letters", description: "Two letters from academic references." },
      { title: "Portfolio (if applicable)", description: "For art, design, and creative programs." },
      { title: "Application Fee", description: "$75 processing fee (waived for qualified students)." }
    ];
    this.deadlines = [
      { date: "Oct 15", title: "Early Action", subtitle: "Priority Deadline", description: "Non-binding early application." },
      { date: "Jan 1", title: "Regular Decision", subtitle: "Final Deadline", description: "Standard application for Fall." },
      { date: "Feb 15", title: "Scholarship Apps", subtitle: "Financial Aid", description: "Deadline for merit scholarships." },
      { date: "May 1", title: "Decision Day", subtitle: "Enrollment", description: "Confirm enrollment and deposit." }
    ];
  }
  ngOnInit() {
    this.contactForm = this.fb.group({
      fullName: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      phone: ["", Validators.required],
      program: ["", Validators.required],
      message: [""]
    });
  }
  onSubmit() {
    if (this.contactForm.valid) {
      console.log("Form submitted:", this.contactForm.value);
      alert("Inquiry sent successfully!");
      this.contactForm.reset();
    }
  }
};
_AdmissionInfoComponent.\u0275fac = function AdmissionInfoComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AdmissionInfoComponent)(\u0275\u0275directiveInject(FormBuilder));
};
_AdmissionInfoComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdmissionInfoComponent, selectors: [["app-admission-info"]], decls: 172, vars: 2, consts: [[1, "admission-container"], [1, "hero-section"], [1, "hero-content"], [1, "fade-in"], [1, "fade-in-delay"], [1, "stats-grid"], [1, "stat-card"], [1, "hero-image-container"], ["src", "C:/Users/ze9167523/.gemini/antigravity/brain/a700782d-a274-4107-8520-5aeb432b6986/admission_hero_classroom_1766461058276.png", "alt", "Students in Classroom", 1, "hero-img"], [1, "floating-badge"], [1, "material-icons"], [1, "process-section"], [1, "section-title"], [1, "section-subtitle"], [1, "process-timeline"], [1, "timeline-line"], [1, "process-step"], [1, "details-section"], [1, "details-grid"], [1, "requirements-column"], [1, "column-title"], [1, "requirement-list"], [1, "requirement-item"], [1, "international-note"], [1, "note-text"], [1, "investment-column"], [1, "tuition-table-card"], [1, "table-subtitle"], [1, "table-row"], [1, "price"], [1, "financial-aid-card"], [1, "aid-content"], ["href", "#", 1, "aid-link"], [1, "dates-section"], [1, "deadlines-grid"], [1, "deadline-card"], [1, "connect-section"], [1, "connect-grid"], [1, "form-container"], [1, "contact-form", 3, "ngSubmit", "formGroup"], [1, "form-row"], [1, "form-group"], ["type", "text", "formControlName", "fullName", "placeholder", "Full Name*", "required", ""], ["type", "email", "formControlName", "email", "placeholder", "Email Address*", "required", ""], ["type", "tel", "formControlName", "phone", "placeholder", "Phone Number*", "required", ""], ["formControlName", "program", "required", ""], ["value", "", "disabled", "", "selected", ""], ["value", "undergrad"], ["value", "grad"], ["value", "phd"], ["formControlName", "message", "placeholder", "Tell us about your interests and goals...", "rows", "4"], ["type", "submit", 1, "submit-btn", 3, "disabled"], [1, "campus-info"], [1, "tour-video-card"], ["src", "C:/Users/ze9167523/.gemini/antigravity/brain/a700782d-a274-4107-8520-5aeb432b6986/campus_architecture_tour_1766461104324.png", "alt", "Campus Preview"], [1, "play-overlay"], [1, "campus-services"], [1, "service-item"], [1, "service-text"], [1, "schedule-btn"], [1, "stat-value"], [1, "stat-label"], [1, "step-icon-wrapper"], [1, "step-number"], [1, "step-title"], [1, "step-desc"], [1, "step-time"], [1, "material-icons", "check-icon"], [1, "req-content"], [1, "date-badge"], [1, "deadline-title"], [1, "deadline-desc"], [1, "deadline-status"]], template: function AdmissionInfoComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "section", 1)(2, "div", 2)(3, "h1", 3);
    \u0275\u0275text(4, "Begin Your Academic Journey");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6, "Discover a transformative educational experience where innovation meets tradition. Our admissions process is designed to identify passionate learners ready to make their mark on the world.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 5);
    \u0275\u0275repeaterCreate(8, AdmissionInfoComponent_For_9_Template, 5, 2, "div", 6, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 7);
    \u0275\u0275element(11, "img", 8);
    \u0275\u0275elementStart(12, "div", 9)(13, "span", 10);
    \u0275\u0275text(14, "groups");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Join 12,000+ Alumni");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "section", 11)(18, "h2", 12);
    \u0275\u0275text(19, "Application Process");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 13);
    \u0275\u0275text(21, "Four simple steps to start your journey with us");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 14);
    \u0275\u0275element(23, "div", 15);
    \u0275\u0275repeaterCreate(24, AdmissionInfoComponent_For_25_Template, 12, 5, "div", 16, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "section", 17)(27, "div", 18)(28, "div", 19)(29, "h2", 20);
    \u0275\u0275text(30, "Admission Requirements");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 21);
    \u0275\u0275repeaterCreate(32, AdmissionInfoComponent_For_33_Template, 8, 2, "div", 22, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 23)(35, "span", 10);
    \u0275\u0275text(36, "public");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 24)(38, "strong");
    \u0275\u0275text(39, "International Students");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "p");
    \u0275\u0275text(41, "Additional requirements include English proficiency scores (TOEFL/IELTS) and visa documentation.");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(42, "div", 25)(43, "h2", 20);
    \u0275\u0275text(44, "Investment in Your Future");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 26)(46, "h3");
    \u0275\u0275text(47, "Domestic Students");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 27);
    \u0275\u0275text(49, "Per Academic Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "div", 28)(51, "span");
    \u0275\u0275text(52, "Undergraduate Tuition");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 29);
    \u0275\u0275text(54, "$34,200");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 28)(56, "span");
    \u0275\u0275text(57, "Graduate Programs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 29);
    \u0275\u0275text(59, "$41,800");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 28)(61, "span");
    \u0275\u0275text(62, "Room & Board");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "span", 29);
    \u0275\u0275text(64, "$14,500");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(65, "div", 26)(66, "h3");
    \u0275\u0275text(67, "International Students");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "span", 27);
    \u0275\u0275text(69, "Per Academic Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "div", 28)(71, "span");
    \u0275\u0275text(72, "Undergraduate Tuition");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "span", 29);
    \u0275\u0275text(74, "$44,700");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div", 28)(76, "span");
    \u0275\u0275text(77, "Graduate Programs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "span", 29);
    \u0275\u0275text(79, "$52,300");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 28)(81, "span");
    \u0275\u0275text(82, "Room & Board");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "span", 29);
    \u0275\u0275text(84, "$14,500");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(85, "div", 30)(86, "span", 10);
    \u0275\u0275text(87, "payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "div", 31)(89, "h3");
    \u0275\u0275text(90, "Financial Support Available");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "p");
    \u0275\u0275text(92, "Over 92% of students receive financial assistance through scholarships, grants, and work-study programs. Merit scholarships range from $3,000 to full tuition coverage.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "a", 32);
    \u0275\u0275text(94, "Explore Financial Aid Options ");
    \u0275\u0275elementStart(95, "span", 10);
    \u0275\u0275text(96, "arrow_forward");
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementStart(97, "section", 33)(98, "h2", 12);
    \u0275\u0275text(99, "Key Dates & Deadlines");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "p", 13);
    \u0275\u0275text(101, "Stay on track with these important milestones for the upcoming academic year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "div", 34);
    \u0275\u0275repeaterCreate(103, AdmissionInfoComponent_For_104_Template, 9, 4, "div", 35, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(105, "section", 36)(106, "div", 37)(107, "div", 38)(108, "h2");
    \u0275\u0275text(109, "Connect with Our Admissions Team");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "p");
    \u0275\u0275text(111, "Have questions about your application or need personalized guidance? Our dedicated admissions counselors are here to help you navigate the process.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(112, "form", 39);
    \u0275\u0275listener("ngSubmit", function AdmissionInfoComponent_Template_form_ngSubmit_112_listener() {
      return ctx.onSubmit();
    });
    \u0275\u0275elementStart(113, "div", 40)(114, "div", 41);
    \u0275\u0275element(115, "input", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "div", 41);
    \u0275\u0275element(117, "input", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(118, "div", 40)(119, "div", 41);
    \u0275\u0275element(120, "input", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(121, "div", 41)(122, "select", 45)(123, "option", 46);
    \u0275\u0275text(124, "Program Interest*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(125, "option", 47);
    \u0275\u0275text(126, "Undergraduate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(127, "option", 48);
    \u0275\u0275text(128, "Graduate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(129, "option", 49);
    \u0275\u0275text(130, "PhD");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(131, "div", 41);
    \u0275\u0275element(132, "textarea", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(133, "button", 51);
    \u0275\u0275text(134, "Send Inquiry");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(135, "div", 52)(136, "div", 53);
    \u0275\u0275element(137, "img", 54);
    \u0275\u0275elementStart(138, "div", 55)(139, "span", 10);
    \u0275\u0275text(140, "play_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(141, "span");
    \u0275\u0275text(142, "Virtual Campus Tour");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(143, "div", 56)(144, "h3");
    \u0275\u0275text(145, "Experience Our Campus");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(146, "div", 57)(147, "span", 10);
    \u0275\u0275text(148, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(149, "div", 58)(150, "strong");
    \u0275\u0275text(151, "In-Person Tours");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(152, "span");
    \u0275\u0275text(153, "Monday - Friday: 10 AM & 2 PM");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(154, "div", 57)(155, "span", 10);
    \u0275\u0275text(156, "vrpano");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(157, "div", 58)(158, "strong");
    \u0275\u0275text(159, "Virtual Experience");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(160, "span");
    \u0275\u0275text(161, "Interactive online campus tours available 24/7");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(162, "div", 57)(163, "span", 10);
    \u0275\u0275text(164, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(165, "div", 58)(166, "strong");
    \u0275\u0275text(167, "Information Sessions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(168, "span");
    \u0275\u0275text(169, "Meet with admissions counselors and current students");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(170, "button", 59);
    \u0275\u0275text(171, "Schedule Your Visit");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx.stats);
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx.processSteps);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx.requirements);
    \u0275\u0275advance(71);
    \u0275\u0275repeater(ctx.deadlines);
    \u0275\u0275advance(9);
    \u0275\u0275property("formGroup", ctx.contactForm);
    \u0275\u0275advance(21);
    \u0275\u0275property("disabled", ctx.contactForm.invalid);
  }
}, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, FormGroupDirective, FormControlName], styles: ['@import "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap";\n\n\n\n[_nghost-%COMP%] {\n  --primary-color: #6d213c;\n  --accent-color: #0078d4;\n  --text-main: #2d3436;\n  --text-muted: #636e72;\n  --bg-light: #fdfdfd;\n  --bg-card: #ffffff;\n  --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.05);\n  --shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.08);\n  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  display: block;\n  font-family: "Outfit", sans-serif;\n  background: var(--bg-light);\n  color: var(--text-main);\n  overflow-x: hidden;\n}\n.admission-container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 40px 20px;\n}\nh1[_ngcontent-%COMP%], \nh2[_ngcontent-%COMP%], \nh3[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--primary-color);\n  font-weight: 600;\n}\np[_ngcontent-%COMP%] {\n  line-height: 1.6;\n  color: var(--text-muted);\n}\n.hero-section[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 60px;\n  align-items: center;\n  margin-bottom: 100px;\n}\n@media (max-width: 968px) {\n  .hero-section[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    text-align: center;\n    gap: 40px;\n  }\n}\n.hero-section[_ngcontent-%COMP%]   .hero-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  line-height: 1.1;\n  margin-bottom: 24px;\n}\n@media (max-width: 640px) {\n  .hero-section[_ngcontent-%COMP%]   .hero-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 2.5rem;\n  }\n}\n.hero-section[_ngcontent-%COMP%]   .hero-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  max-width: 600px;\n  margin-bottom: 40px;\n}\n@media (max-width: 968px) {\n  .hero-section[_ngcontent-%COMP%]   .hero-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    margin: 0 auto 40px;\n  }\n}\n.hero-section[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 40px;\n}\n@media (max-width: 968px) {\n  .hero-section[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n}\n@media (max-width: 480px) {\n  .hero-section[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 20px;\n  }\n}\n.hero-section[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.hero-section[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 700;\n  color: var(--primary-color);\n}\n.hero-section[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.hero-section[_ngcontent-%COMP%]   .hero-image-container[_ngcontent-%COMP%] {\n  position: relative;\n}\n.hero-section[_ngcontent-%COMP%]   .hero-image-container[_ngcontent-%COMP%]   .hero-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: auto;\n  border-radius: 24px;\n  box-shadow: var(--shadow-lg);\n  transition: var(--transition);\n}\n.hero-section[_ngcontent-%COMP%]   .hero-image-container[_ngcontent-%COMP%]   .hero-img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.02);\n}\n.hero-section[_ngcontent-%COMP%]   .hero-image-container[_ngcontent-%COMP%]   .floating-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -20px;\n  right: -20px;\n  background: var(--primary-color);\n  color: white;\n  padding: 12px 24px;\n  border-radius: 50px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  box-shadow: 0 10px 20px rgba(109, 33, 60, 0.3);\n  font-weight: 500;\n}\n.hero-section[_ngcontent-%COMP%]   .hero-image-container[_ngcontent-%COMP%]   .floating-badge[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.process-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 120px;\n}\n.process-section[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  margin-bottom: 12px;\n}\n.process-section[_ngcontent-%COMP%]   .section-subtitle[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  margin-bottom: 60px;\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  justify-content: space-between;\n  gap: 30px;\n}\n@media (max-width: 850px) {\n  .process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: center;\n  }\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .timeline-line[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 30px;\n  left: 10%;\n  right: 10%;\n  height: 2px;\n  background: #eee;\n  z-index: 1;\n}\n@media (max-width: 850px) {\n  .process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .timeline-line[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%] {\n  flex: 1;\n  position: relative;\n  z-index: 2;\n  max-width: 280px;\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%]   .step-icon-wrapper[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  background: white;\n  border: 2px solid #eee;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 24px;\n  color: var(--primary-color);\n  position: relative;\n  transition: var(--transition);\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%]   .step-icon-wrapper[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%]   .step-icon-wrapper[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -5px;\n  right: -5px;\n  width: 22px;\n  height: 22px;\n  background: var(--primary-color);\n  color: white;\n  font-size: 11px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%]:hover   .step-icon-wrapper[_ngcontent-%COMP%] {\n  border-color: var(--primary-color);\n  transform: translateY(-5px);\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%]   .step-title[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  margin-bottom: 12px;\n  color: var(--text-main);\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%]   .step-desc[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  margin-bottom: 16px;\n}\n.process-section[_ngcontent-%COMP%]   .process-timeline[_ngcontent-%COMP%]   .process-step[_ngcontent-%COMP%]   .step-time[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--primary-color);\n  background: rgba(109, 33, 60, 0.05);\n  padding: 4px 12px;\n  border-radius: 20px;\n}\n.details-section[_ngcontent-%COMP%] {\n  margin-bottom: 120px;\n}\n.details-section[_ngcontent-%COMP%]   .details-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.2fr;\n  gap: 80px;\n}\n@media (max-width: 1024px) {\n  .details-section[_ngcontent-%COMP%]   .details-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 60px;\n  }\n}\n.details-section[_ngcontent-%COMP%]   .column-title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  margin-bottom: 40px;\n}\n.details-section[_ngcontent-%COMP%]   .requirement-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  margin-bottom: 40px;\n}\n.details-section[_ngcontent-%COMP%]   .requirement-list[_ngcontent-%COMP%]   .requirement-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n}\n.details-section[_ngcontent-%COMP%]   .requirement-list[_ngcontent-%COMP%]   .requirement-item[_ngcontent-%COMP%]   .check-icon[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n  font-size: 24px;\n}\n.details-section[_ngcontent-%COMP%]   .requirement-list[_ngcontent-%COMP%]   .requirement-item[_ngcontent-%COMP%]   .req-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.details-section[_ngcontent-%COMP%]   .requirement-list[_ngcontent-%COMP%]   .requirement-item[_ngcontent-%COMP%]   .req-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  margin-bottom: 4px;\n}\n.details-section[_ngcontent-%COMP%]   .requirement-list[_ngcontent-%COMP%]   .requirement-item[_ngcontent-%COMP%]   .req-content[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: var(--text-muted);\n}\n.details-section[_ngcontent-%COMP%]   .international-note[_ngcontent-%COMP%] {\n  background: #f8f9fa;\n  padding: 24px;\n  border-radius: 16px;\n  display: flex;\n  gap: 16px;\n  border-left: 4px solid var(--primary-color);\n}\n.details-section[_ngcontent-%COMP%]   .international-note[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n}\n.details-section[_ngcontent-%COMP%]   .international-note[_ngcontent-%COMP%]   .note-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 4px;\n}\n.details-section[_ngcontent-%COMP%]   .international-note[_ngcontent-%COMP%]   .note-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9rem;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 30px;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .tuition-table-card[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid #eee;\n  border-radius: 16px;\n  padding: 30px;\n  box-shadow: var(--shadow-sm);\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .tuition-table-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  margin-bottom: 4px;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .tuition-table-card[_ngcontent-%COMP%]   .table-subtitle[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.85rem;\n  color: var(--text-muted);\n  margin-bottom: 24px;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .tuition-table-card[_ngcontent-%COMP%]   .table-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 0;\n  border-bottom: 1px solid #f1f1f1;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .tuition-table-card[_ngcontent-%COMP%]   .table-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .tuition-table-card[_ngcontent-%COMP%]   .table-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  font-weight: 500;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .tuition-table-card[_ngcontent-%COMP%]   .table-row[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--text-main);\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .financial-aid-card[_ngcontent-%COMP%] {\n  background: rgba(109, 33, 60, 0.03);\n  padding: 30px;\n  border-radius: 16px;\n  display: flex;\n  gap: 20px;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .financial-aid-card[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 32px;\n  color: var(--primary-color);\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .financial-aid-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  margin-bottom: 12px;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .financial-aid-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  margin-bottom: 20px;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .financial-aid-card[_ngcontent-%COMP%]   .aid-link[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n  font-weight: 600;\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.95rem;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .financial-aid-card[_ngcontent-%COMP%]   .aid-link[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.details-section[_ngcontent-%COMP%]   .investment-column[_ngcontent-%COMP%]   .financial-aid-card[_ngcontent-%COMP%]   .aid-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.dates-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 120px;\n}\n.dates-section[_ngcontent-%COMP%]   .deadlines-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 30px;\n  margin-top: 60px;\n}\n.dates-section[_ngcontent-%COMP%]   .deadline-card[_ngcontent-%COMP%] {\n  background: white;\n  padding: 40px 30px;\n  border-radius: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--transition);\n  border-bottom: 4px solid #eee;\n}\n.dates-section[_ngcontent-%COMP%]   .deadline-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px);\n  box-shadow: var(--shadow-lg);\n  border-bottom-color: var(--primary-color);\n}\n.dates-section[_ngcontent-%COMP%]   .deadline-card[_ngcontent-%COMP%]   .date-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: var(--primary-color);\n  color: white;\n  padding: 6px 16px;\n  border-radius: 50px;\n  font-weight: 700;\n  margin-bottom: 24px;\n}\n.dates-section[_ngcontent-%COMP%]   .deadline-card[_ngcontent-%COMP%]   .deadline-title[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  margin-bottom: 12px;\n  color: var(--text-main);\n}\n.dates-section[_ngcontent-%COMP%]   .deadline-card[_ngcontent-%COMP%]   .deadline-desc[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  margin-bottom: 20px;\n}\n.dates-section[_ngcontent-%COMP%]   .deadline-card[_ngcontent-%COMP%]   .deadline-status[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n  color: #999;\n}\n.connect-section[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 32px;\n  padding: 80px 60px;\n  box-shadow: var(--shadow-lg);\n  margin-bottom: 100px;\n}\n@media (max-width: 1024px) {\n  .connect-section[_ngcontent-%COMP%] {\n    padding: 40px;\n  }\n}\n@media (max-width: 640px) {\n  .connect-section[_ngcontent-%COMP%] {\n    padding: 30px 20px;\n  }\n}\n.connect-section[_ngcontent-%COMP%]   .connect-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.3fr 0.8fr;\n  gap: 80px;\n}\n@media (max-width: 1024px) {\n  .connect-section[_ngcontent-%COMP%]   .connect-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 60px;\n  }\n}\n.connect-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n  margin-bottom: 24px;\n}\n.connect-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-bottom: 40px;\n  font-size: 1.1rem;\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n@media (max-width: 640px) {\n  .connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 16px 20px;\n  border: 1px solid #eee;\n  border-radius: 12px;\n  font-family: inherit;\n  font-size: 1rem;\n  background: #fdfdfd;\n  transition: var(--transition);\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--primary-color);\n  box-shadow: 0 0 0 4px rgba(109, 33, 60, 0.1);\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%] {\n  background: var(--primary-color);\n  color: white;\n  padding: 18px 40px;\n  border: none;\n  border-radius: 12px;\n  font-size: 1.1rem;\n  font-weight: 600;\n  cursor: pointer;\n  align-self: flex-start;\n  transition: var(--transition);\n  box-shadow: 0 10px 20px rgba(109, 33, 60, 0.2);\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #8e2b4e;\n  transform: translateY(-2px);\n}\n.connect-section[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .tour-video-card[_ngcontent-%COMP%] {\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  margin-bottom: 40px;\n  cursor: pointer;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .tour-video-card[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: auto;\n  display: block;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .tour-video-card[_ngcontent-%COMP%]   .play-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(109, 33, 60, 0.3);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  transition: var(--transition);\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .tour-video-card[_ngcontent-%COMP%]   .play-overlay[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  font-size: 64px;\n  margin-bottom: 12px;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .tour-video-card[_ngcontent-%COMP%]   .play-overlay[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .tour-video-card[_ngcontent-%COMP%]   .play-overlay[_ngcontent-%COMP%]:hover {\n  background: rgba(109, 33, 60, 0.5);\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  margin-bottom: 10px;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%]   .service-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%]   .service-item[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%]   .service-item[_ngcontent-%COMP%]   .service-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1rem;\n  margin-bottom: 4px;\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%]   .service-item[_ngcontent-%COMP%]   .service-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%]   .schedule-btn[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  background: transparent;\n  color: var(--primary-color);\n  border: 2px solid var(--primary-color);\n  padding: 14px 24px;\n  border-radius: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.connect-section[_ngcontent-%COMP%]   .campus-info[_ngcontent-%COMP%]   .campus-services[_ngcontent-%COMP%]   .schedule-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-color);\n  color: white;\n}\n.fade-in[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.8s ease-out forwards;\n}\n.fade-in-delay[_ngcontent-%COMP%] {\n  opacity: 0;\n  animation: _ngcontent-%COMP%_fadeIn 0.8s ease-out 0.3s forwards;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=admission-info.component.css.map */'] });
var AdmissionInfoComponent = _AdmissionInfoComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdmissionInfoComponent, [{
    type: Component,
    args: [{ selector: "app-admission-info", standalone: true, imports: [CommonModule, ReactiveFormsModule], template: '<div class="admission-container">\r\n    <!-- Hero Section -->\r\n    <section class="hero-section">\r\n        <div class="hero-content">\r\n            <h1 class="fade-in">Begin Your Academic Journey</h1>\r\n            <p class="fade-in-delay">Discover a transformative educational experience where innovation meets tradition.\r\n                Our admissions process is designed to identify passionate learners ready to make their mark on the\r\n                world.</p>\r\n\r\n            <div class="stats-grid">\r\n                @for (stat of stats; track stat.label) {\r\n                <div class="stat-card">\r\n                    <span class="stat-value">{{ stat.value }}</span>\r\n                    <span class="stat-label">{{ stat.label }}</span>\r\n                </div>\r\n                }\r\n            </div>\r\n        </div>\r\n        <div class="hero-image-container">\r\n            <img src="C:/Users/ze9167523/.gemini/antigravity/brain/a700782d-a274-4107-8520-5aeb432b6986/admission_hero_classroom_1766461058276.png"\r\n                alt="Students in Classroom" class="hero-img">\r\n            <div class="floating-badge">\r\n                <span class="material-icons">groups</span>\r\n                <span>Join 12,000+ Alumni</span>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Application Process -->\r\n    <section class="process-section">\r\n        <h2 class="section-title">Application Process</h2>\r\n        <p class="section-subtitle">Four simple steps to start your journey with us</p>\r\n\r\n        <div class="process-timeline">\r\n            <div class="timeline-line"></div>\r\n            @for (step of processSteps; track step.title; let i = $index) {\r\n            <div class="process-step">\r\n                <div class="step-icon-wrapper">\r\n                    <span class="material-icons">{{ step.icon }}</span>\r\n                    <div class="step-number">{{ i + 1 }}</div>\r\n                </div>\r\n                <h3 class="step-title">{{ step.title }}</h3>\r\n                <p class="step-desc">{{ step.description }}</p>\r\n                <span class="step-time">{{ step.time }}</span>\r\n            </div>\r\n            }\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Requirements & Investment -->\r\n    <section class="details-section">\r\n        <div class="details-grid">\r\n            <!-- Requirements -->\r\n            <div class="requirements-column">\r\n                <h2 class="column-title">Admission Requirements</h2>\r\n                <div class="requirement-list">\r\n                    @for (req of requirements; track req.title) {\r\n                    <div class="requirement-item">\r\n                        <span class="material-icons check-icon">check_circle</span>\r\n                        <div class="req-content">\r\n                            <strong>{{ req.title }}</strong>\r\n                            <span>{{ req.description }}</span>\r\n                        </div>\r\n                    </div>\r\n                    }\r\n                </div>\r\n                <div class="international-note">\r\n                    <span class="material-icons">public</span>\r\n                    <div class="note-text">\r\n                        <strong>International Students</strong>\r\n                        <p>Additional requirements include English proficiency scores (TOEFL/IELTS) and visa\r\n                            documentation.</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n\r\n            <!-- Tuition/Investment -->\r\n            <div class="investment-column">\r\n                <h2 class="column-title">Investment in Your Future</h2>\r\n\r\n                <div class="tuition-table-card">\r\n                    <h3>Domestic Students</h3>\r\n                    <span class="table-subtitle">Per Academic Year</span>\r\n                    <div class="table-row">\r\n                        <span>Undergraduate Tuition</span>\r\n                        <span class="price">$34,200</span>\r\n                    </div>\r\n                    <div class="table-row">\r\n                        <span>Graduate Programs</span>\r\n                        <span class="price">$41,800</span>\r\n                    </div>\r\n                    <div class="table-row">\r\n                        <span>Room & Board</span>\r\n                        <span class="price">$14,500</span>\r\n                    </div>\r\n                </div>\r\n\r\n                <div class="tuition-table-card">\r\n                    <h3>International Students</h3>\r\n                    <span class="table-subtitle">Per Academic Year</span>\r\n                    <div class="table-row">\r\n                        <span>Undergraduate Tuition</span>\r\n                        <span class="price">$44,700</span>\r\n                    </div>\r\n                    <div class="table-row">\r\n                        <span>Graduate Programs</span>\r\n                        <span class="price">$52,300</span>\r\n                    </div>\r\n                    <div class="table-row">\r\n                        <span>Room & Board</span>\r\n                        <span class="price">$14,500</span>\r\n                    </div>\r\n                </div>\r\n\r\n                <div class="financial-aid-card">\r\n                    <span class="material-icons">payments</span>\r\n                    <div class="aid-content">\r\n                        <h3>Financial Support Available</h3>\r\n                        <p>Over 92% of students receive financial assistance through scholarships, grants, and\r\n                            work-study programs. Merit scholarships range from $3,000 to full tuition coverage.</p>\r\n                        <a href="#" class="aid-link">Explore Financial Aid Options <span\r\n                                class="material-icons">arrow_forward</span></a>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Key Dates -->\r\n    <section class="dates-section">\r\n        <h2 class="section-title">Key Dates & Deadlines</h2>\r\n        <p class="section-subtitle">Stay on track with these important milestones for the upcoming academic year</p>\r\n\r\n        <div class="deadlines-grid">\r\n            @for (date of deadlines; track date.date) {\r\n            <div class="deadline-card">\r\n                <div class="date-badge">{{ date.date }}</div>\r\n                <h3 class="deadline-title">{{ date.title }}</h3>\r\n                <p class="deadline-desc">{{ date.description }}</p>\r\n                <span class="deadline-status">{{ date.subtitle }}</span>\r\n            </div>\r\n            }\r\n        </div>\r\n    </section>\r\n\r\n    <!-- Connect Section -->\r\n    <section class="connect-section">\r\n        <div class="connect-grid">\r\n            <!-- Contact Form -->\r\n            <div class="form-container">\r\n                <h2>Connect with Our Admissions Team</h2>\r\n                <p>Have questions about your application or need personalized guidance? Our dedicated admissions\r\n                    counselors are here to help you navigate the process.</p>\r\n\r\n                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">\r\n                    <div class="form-row">\r\n                        <div class="form-group">\r\n                            <input type="text" formControlName="fullName" placeholder="Full Name*" required>\r\n                        </div>\r\n                        <div class="form-group">\r\n                            <input type="email" formControlName="email" placeholder="Email Address*" required>\r\n                        </div>\r\n                    </div>\r\n                    <div class="form-row">\r\n                        <div class="form-group">\r\n                            <input type="tel" formControlName="phone" placeholder="Phone Number*" required>\r\n                        </div>\r\n                        <div class="form-group">\r\n                            <select formControlName="program" required>\r\n                                <option value="" disabled selected>Program Interest*</option>\r\n                                <option value="undergrad">Undergraduate</option>\r\n                                <option value="grad">Graduate</option>\r\n                                <option value="phd">PhD</option>\r\n                            </select>\r\n                        </div>\r\n                    </div>\r\n                    <div class="form-group">\r\n                        <textarea formControlName="message" placeholder="Tell us about your interests and goals..."\r\n                            rows="4"></textarea>\r\n                    </div>\r\n                    <button type="submit" [disabled]="contactForm.invalid" class="submit-btn">Send Inquiry</button>\r\n                </form>\r\n            </div>\r\n\r\n            <!-- Campus Info -->\r\n            <div class="campus-info">\r\n                <div class="tour-video-card">\r\n                    <img src="C:/Users/ze9167523/.gemini/antigravity/brain/a700782d-a274-4107-8520-5aeb432b6986/campus_architecture_tour_1766461104324.png"\r\n                        alt="Campus Preview">\r\n                    <div class="play-overlay">\r\n                        <span class="material-icons">play_circle</span>\r\n                        <span>Virtual Campus Tour</span>\r\n                    </div>\r\n                </div>\r\n\r\n                <div class="campus-services">\r\n                    <h3>Experience Our Campus</h3>\r\n                    <div class="service-item">\r\n                        <span class="material-icons">event</span>\r\n                        <div class="service-text">\r\n                            <strong>In-Person Tours</strong>\r\n                            <span>Monday - Friday: 10 AM & 2 PM</span>\r\n                        </div>\r\n                    </div>\r\n                    <div class="service-item">\r\n                        <span class="material-icons">vrpano</span>\r\n                        <div class="service-text">\r\n                            <strong>Virtual Experience</strong>\r\n                            <span>Interactive online campus tours available 24/7</span>\r\n                        </div>\r\n                    </div>\r\n                    <div class="service-item">\r\n                        <span class="material-icons">info</span>\r\n                        <div class="service-text">\r\n                            <strong>Information Sessions</strong>\r\n                            <span>Meet with admissions counselors and current students</span>\r\n                        </div>\r\n                    </div>\r\n                    <button class="schedule-btn">Schedule Your Visit</button>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </section>\r\n</div>', styles: ['@import "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap";\n\n/* src/app/core/homefiles/admission-info/admission-info.component.scss */\n:host {\n  --primary-color: #6d213c;\n  --accent-color: #0078d4;\n  --text-main: #2d3436;\n  --text-muted: #636e72;\n  --bg-light: #fdfdfd;\n  --bg-card: #ffffff;\n  --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.05);\n  --shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.08);\n  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  display: block;\n  font-family: "Outfit", sans-serif;\n  background: var(--bg-light);\n  color: var(--text-main);\n  overflow-x: hidden;\n}\n.admission-container {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 40px 20px;\n}\nh1,\nh2,\nh3 {\n  margin: 0;\n  color: var(--primary-color);\n  font-weight: 600;\n}\np {\n  line-height: 1.6;\n  color: var(--text-muted);\n}\n.hero-section {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 60px;\n  align-items: center;\n  margin-bottom: 100px;\n}\n@media (max-width: 968px) {\n  .hero-section {\n    grid-template-columns: 1fr;\n    text-align: center;\n    gap: 40px;\n  }\n}\n.hero-section .hero-content h1 {\n  font-size: 3.5rem;\n  line-height: 1.1;\n  margin-bottom: 24px;\n}\n@media (max-width: 640px) {\n  .hero-section .hero-content h1 {\n    font-size: 2.5rem;\n  }\n}\n.hero-section .hero-content p {\n  font-size: 1.2rem;\n  max-width: 600px;\n  margin-bottom: 40px;\n}\n@media (max-width: 968px) {\n  .hero-section .hero-content p {\n    margin: 0 auto 40px;\n  }\n}\n.hero-section .stats-grid {\n  display: flex;\n  gap: 40px;\n}\n@media (max-width: 968px) {\n  .hero-section .stats-grid {\n    justify-content: center;\n  }\n}\n@media (max-width: 480px) {\n  .hero-section .stats-grid {\n    flex-direction: column;\n    gap: 20px;\n  }\n}\n.hero-section .stats-grid .stat-card {\n  display: flex;\n  flex-direction: column;\n}\n.hero-section .stats-grid .stat-card .stat-value {\n  font-size: 2rem;\n  font-weight: 700;\n  color: var(--primary-color);\n}\n.hero-section .stats-grid .stat-card .stat-label {\n  font-size: 0.9rem;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.hero-section .hero-image-container {\n  position: relative;\n}\n.hero-section .hero-image-container .hero-img {\n  width: 100%;\n  height: auto;\n  border-radius: 24px;\n  box-shadow: var(--shadow-lg);\n  transition: var(--transition);\n}\n.hero-section .hero-image-container .hero-img:hover {\n  transform: scale(1.02);\n}\n.hero-section .hero-image-container .floating-badge {\n  position: absolute;\n  top: -20px;\n  right: -20px;\n  background: var(--primary-color);\n  color: white;\n  padding: 12px 24px;\n  border-radius: 50px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  box-shadow: 0 10px 20px rgba(109, 33, 60, 0.3);\n  font-weight: 500;\n}\n.hero-section .hero-image-container .floating-badge .material-icons {\n  font-size: 20px;\n}\n.process-section {\n  text-align: center;\n  margin-bottom: 120px;\n}\n.process-section .section-title {\n  font-size: 2.5rem;\n  margin-bottom: 12px;\n}\n.process-section .section-subtitle {\n  font-size: 1.1rem;\n  margin-bottom: 60px;\n}\n.process-section .process-timeline {\n  position: relative;\n  display: flex;\n  justify-content: space-between;\n  gap: 30px;\n}\n@media (max-width: 850px) {\n  .process-section .process-timeline {\n    flex-direction: column;\n    align-items: center;\n  }\n}\n.process-section .process-timeline .timeline-line {\n  position: absolute;\n  top: 30px;\n  left: 10%;\n  right: 10%;\n  height: 2px;\n  background: #eee;\n  z-index: 1;\n}\n@media (max-width: 850px) {\n  .process-section .process-timeline .timeline-line {\n    display: none;\n  }\n}\n.process-section .process-timeline .process-step {\n  flex: 1;\n  position: relative;\n  z-index: 2;\n  max-width: 280px;\n}\n.process-section .process-timeline .process-step .step-icon-wrapper {\n  width: 60px;\n  height: 60px;\n  background: white;\n  border: 2px solid #eee;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 24px;\n  color: var(--primary-color);\n  position: relative;\n  transition: var(--transition);\n}\n.process-section .process-timeline .process-step .step-icon-wrapper .material-icons {\n  font-size: 28px;\n}\n.process-section .process-timeline .process-step .step-icon-wrapper .step-number {\n  position: absolute;\n  top: -5px;\n  right: -5px;\n  width: 22px;\n  height: 22px;\n  background: var(--primary-color);\n  color: white;\n  font-size: 11px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.process-section .process-timeline .process-step:hover .step-icon-wrapper {\n  border-color: var(--primary-color);\n  transform: translateY(-5px);\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);\n}\n.process-section .process-timeline .process-step .step-title {\n  font-size: 1.1rem;\n  margin-bottom: 12px;\n  color: var(--text-main);\n}\n.process-section .process-timeline .process-step .step-desc {\n  font-size: 0.9rem;\n  margin-bottom: 16px;\n}\n.process-section .process-timeline .process-step .step-time {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--primary-color);\n  background: rgba(109, 33, 60, 0.05);\n  padding: 4px 12px;\n  border-radius: 20px;\n}\n.details-section {\n  margin-bottom: 120px;\n}\n.details-section .details-grid {\n  display: grid;\n  grid-template-columns: 1fr 1.2fr;\n  gap: 80px;\n}\n@media (max-width: 1024px) {\n  .details-section .details-grid {\n    grid-template-columns: 1fr;\n    gap: 60px;\n  }\n}\n.details-section .column-title {\n  font-size: 2rem;\n  margin-bottom: 40px;\n}\n.details-section .requirement-list {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  margin-bottom: 40px;\n}\n.details-section .requirement-list .requirement-item {\n  display: flex;\n  gap: 16px;\n}\n.details-section .requirement-list .requirement-item .check-icon {\n  color: var(--primary-color);\n  font-size: 24px;\n}\n.details-section .requirement-list .requirement-item .req-content {\n  display: flex;\n  flex-direction: column;\n}\n.details-section .requirement-list .requirement-item .req-content strong {\n  font-size: 1.05rem;\n  margin-bottom: 4px;\n}\n.details-section .requirement-list .requirement-item .req-content span {\n  font-size: 0.95rem;\n  color: var(--text-muted);\n}\n.details-section .international-note {\n  background: #f8f9fa;\n  padding: 24px;\n  border-radius: 16px;\n  display: flex;\n  gap: 16px;\n  border-left: 4px solid var(--primary-color);\n}\n.details-section .international-note .material-icons {\n  color: var(--primary-color);\n}\n.details-section .international-note .note-text strong {\n  display: block;\n  margin-bottom: 4px;\n}\n.details-section .international-note .note-text p {\n  margin: 0;\n  font-size: 0.9rem;\n}\n.details-section .investment-column {\n  display: flex;\n  flex-direction: column;\n  gap: 30px;\n}\n.details-section .investment-column .tuition-table-card {\n  background: white;\n  border: 1px solid #eee;\n  border-radius: 16px;\n  padding: 30px;\n  box-shadow: var(--shadow-sm);\n}\n.details-section .investment-column .tuition-table-card h3 {\n  font-size: 1.3rem;\n  margin-bottom: 4px;\n}\n.details-section .investment-column .tuition-table-card .table-subtitle {\n  display: block;\n  font-size: 0.85rem;\n  color: var(--text-muted);\n  margin-bottom: 24px;\n}\n.details-section .investment-column .tuition-table-card .table-row {\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 0;\n  border-bottom: 1px solid #f1f1f1;\n}\n.details-section .investment-column .tuition-table-card .table-row:last-child {\n  border-bottom: none;\n}\n.details-section .investment-column .tuition-table-card .table-row span:first-child {\n  font-weight: 500;\n}\n.details-section .investment-column .tuition-table-card .table-row .price {\n  font-weight: 700;\n  color: var(--text-main);\n}\n.details-section .investment-column .financial-aid-card {\n  background: rgba(109, 33, 60, 0.03);\n  padding: 30px;\n  border-radius: 16px;\n  display: flex;\n  gap: 20px;\n}\n.details-section .investment-column .financial-aid-card .material-icons {\n  font-size: 32px;\n  color: var(--primary-color);\n}\n.details-section .investment-column .financial-aid-card h3 {\n  font-size: 1.25rem;\n  margin-bottom: 12px;\n}\n.details-section .investment-column .financial-aid-card p {\n  font-size: 0.95rem;\n  margin-bottom: 20px;\n}\n.details-section .investment-column .financial-aid-card .aid-link {\n  color: var(--primary-color);\n  font-weight: 600;\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.95rem;\n}\n.details-section .investment-column .financial-aid-card .aid-link .material-icons {\n  font-size: 18px;\n}\n.details-section .investment-column .financial-aid-card .aid-link:hover {\n  text-decoration: underline;\n}\n.dates-section {\n  text-align: center;\n  margin-bottom: 120px;\n}\n.dates-section .deadlines-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 30px;\n  margin-top: 60px;\n}\n.dates-section .deadline-card {\n  background: white;\n  padding: 40px 30px;\n  border-radius: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--transition);\n  border-bottom: 4px solid #eee;\n}\n.dates-section .deadline-card:hover {\n  transform: translateY(-8px);\n  box-shadow: var(--shadow-lg);\n  border-bottom-color: var(--primary-color);\n}\n.dates-section .deadline-card .date-badge {\n  display: inline-block;\n  background: var(--primary-color);\n  color: white;\n  padding: 6px 16px;\n  border-radius: 50px;\n  font-weight: 700;\n  margin-bottom: 24px;\n}\n.dates-section .deadline-card .deadline-title {\n  font-size: 1.3rem;\n  margin-bottom: 12px;\n  color: var(--text-main);\n}\n.dates-section .deadline-card .deadline-desc {\n  font-size: 0.95rem;\n  margin-bottom: 20px;\n}\n.dates-section .deadline-card .deadline-status {\n  font-size: 0.8rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n  color: #999;\n}\n.connect-section {\n  background: white;\n  border-radius: 32px;\n  padding: 80px 60px;\n  box-shadow: var(--shadow-lg);\n  margin-bottom: 100px;\n}\n@media (max-width: 1024px) {\n  .connect-section {\n    padding: 40px;\n  }\n}\n@media (max-width: 640px) {\n  .connect-section {\n    padding: 30px 20px;\n  }\n}\n.connect-section .connect-grid {\n  display: grid;\n  grid-template-columns: 1.3fr 0.8fr;\n  gap: 80px;\n}\n@media (max-width: 1024px) {\n  .connect-section .connect-grid {\n    grid-template-columns: 1fr;\n    gap: 60px;\n  }\n}\n.connect-section h2 {\n  font-size: 2.2rem;\n  margin-bottom: 24px;\n}\n.connect-section p {\n  margin-bottom: 40px;\n  font-size: 1.1rem;\n}\n.connect-section .contact-form {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.connect-section .contact-form .form-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n@media (max-width: 640px) {\n  .connect-section .contact-form .form-row {\n    grid-template-columns: 1fr;\n  }\n}\n.connect-section .contact-form .form-group input,\n.connect-section .contact-form .form-group select,\n.connect-section .contact-form .form-group textarea {\n  width: 100%;\n  padding: 16px 20px;\n  border: 1px solid #eee;\n  border-radius: 12px;\n  font-family: inherit;\n  font-size: 1rem;\n  background: #fdfdfd;\n  transition: var(--transition);\n}\n.connect-section .contact-form .form-group input:focus,\n.connect-section .contact-form .form-group select:focus,\n.connect-section .contact-form .form-group textarea:focus {\n  outline: none;\n  border-color: var(--primary-color);\n  box-shadow: 0 0 0 4px rgba(109, 33, 60, 0.1);\n}\n.connect-section .contact-form .form-group textarea {\n  resize: vertical;\n}\n.connect-section .contact-form .form-group select {\n  cursor: pointer;\n}\n.connect-section .contact-form .submit-btn {\n  background: var(--primary-color);\n  color: white;\n  padding: 18px 40px;\n  border: none;\n  border-radius: 12px;\n  font-size: 1.1rem;\n  font-weight: 600;\n  cursor: pointer;\n  align-self: flex-start;\n  transition: var(--transition);\n  box-shadow: 0 10px 20px rgba(109, 33, 60, 0.2);\n}\n.connect-section .contact-form .submit-btn:hover:not(:disabled) {\n  background: #8e2b4e;\n  transform: translateY(-2px);\n}\n.connect-section .contact-form .submit-btn:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.connect-section .campus-info .tour-video-card {\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  margin-bottom: 40px;\n  cursor: pointer;\n}\n.connect-section .campus-info .tour-video-card img {\n  width: 100%;\n  height: auto;\n  display: block;\n}\n.connect-section .campus-info .tour-video-card .play-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(109, 33, 60, 0.3);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  transition: var(--transition);\n}\n.connect-section .campus-info .tour-video-card .play-overlay .material-icons {\n  font-size: 64px;\n  margin-bottom: 12px;\n}\n.connect-section .campus-info .tour-video-card .play-overlay span {\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.connect-section .campus-info .tour-video-card .play-overlay:hover {\n  background: rgba(109, 33, 60, 0.5);\n}\n.connect-section .campus-info .campus-services {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.connect-section .campus-info .campus-services h3 {\n  font-size: 1.5rem;\n  margin-bottom: 10px;\n}\n.connect-section .campus-info .campus-services .service-item {\n  display: flex;\n  gap: 16px;\n}\n.connect-section .campus-info .campus-services .service-item .material-icons {\n  color: var(--primary-color);\n}\n.connect-section .campus-info .campus-services .service-item .service-text strong {\n  display: block;\n  font-size: 1rem;\n  margin-bottom: 4px;\n}\n.connect-section .campus-info .campus-services .service-item .service-text span {\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.connect-section .campus-info .campus-services .schedule-btn {\n  margin-top: 10px;\n  background: transparent;\n  color: var(--primary-color);\n  border: 2px solid var(--primary-color);\n  padding: 14px 24px;\n  border-radius: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.connect-section .campus-info .campus-services .schedule-btn:hover {\n  background: var(--primary-color);\n  color: white;\n}\n.fade-in {\n  animation: fadeIn 0.8s ease-out forwards;\n}\n.fade-in-delay {\n  opacity: 0;\n  animation: fadeIn 0.8s ease-out 0.3s forwards;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=admission-info.component.css.map */\n'] }]
  }], () => [{ type: FormBuilder }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdmissionInfoComponent, { className: "AdmissionInfoComponent", filePath: "app/core/homefiles/admission-info/admission-info.component.ts", lineNumber: 12 });
})();
export {
  AdmissionInfoComponent
};
//# sourceMappingURL=chunk-SQNQE4FH.js.map
