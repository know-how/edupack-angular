import {
  RouterLink,
  RouterModule
} from "./chunk-JQSNJEU4.js";
import "./chunk-F34MLHQ7.js";
import "./chunk-BJJCOLQ5.js";
import {
  CommonModule
} from "./chunk-H3WRYBJM.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-K6SHDSEK.js";
import "./chunk-TXDUYLVM.js";

// src/app/core/landingpage/landingpage.component.ts
var _c0 = () => ["/landing-page"];
var _c1 = () => ["/job-list"];
var _c2 = () => ["/student-application"];
function LandingpageComponent_For_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275element(1, "img", 40);
    \u0275\u0275elementStart(2, "div", 41)(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r1.image, \u0275\u0275sanitizeUrl)("alt", item_r1.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.title);
  }
}
function LandingpageComponent_For_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "img", 43);
    \u0275\u0275elementStart(2, "div", 44)(3, "p", 45);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3", 46);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 47);
    \u0275\u0275text(8, "Read More ");
    \u0275\u0275element(9, "i", 48);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const post_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", post_r2.image, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", post_r2.category, " \u2022 ", post_r2.date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(post_r2.title);
  }
}
var _LandingpageComponent = class _LandingpageComponent {
  constructor() {
    this.currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    this.galleryItems = [
      { image: "/assets/images/gallery/gallery-1.jpg", title: "Graduation Day" },
      { image: "/assets/images/gallery/gallery-2.jpg", title: "Science Fair" },
      { image: "/assets/images/gallery/gallery-3.jpg", title: "Library Study Session" },
      { image: "/assets/images/gallery/gallery-4.jpg", title: "Sports Championship" },
      { image: "/assets/images/gallery/gallery-5.jpg", title: "Art Exhibition" },
      { image: "/assets/images/gallery/gallery-6.jpg", title: "Campus Green" }
    ];
    this.newsItems = [
      {
        image: "/assets/images/news/news-1.jpg",
        category: "Academics",
        date: "Oct 26, 2023",
        title: "University Launches New AI and Data Science Program"
      },
      {
        image: "/assets/images/news/news-2.jpg",
        category: "Campus Life",
        date: "Oct 22, 2023",
        title: "Annual Founders Day Celebrated with Grand Festivities"
      },
      {
        image: "/assets/images/news/news-3.jpg",
        category: "Research",
        date: "Oct 18, 2023",
        title: "Breakthrough in Renewable Energy Research by Engineering Dept."
      }
    ];
  }
};
_LandingpageComponent.\u0275fac = function LandingpageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LandingpageComponent)();
};
_LandingpageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingpageComponent, selectors: [["app-landingpage"]], decls: 109, vars: 7, consts: [[1, "landing-wrapper"], [1, "landing-header", "glass-container"], [1, "container"], ["href", "#", 1, "logo"], ["src", "assets/images/logos/edupack-logo-no-bg.png", "alt", "EDUPACK", "height", "30"], [1, "nav-links"], [3, "routerLink"], ["href", "#about"], ["href", "#gallery"], ["href", "#news"], ["href", "#contact"], ["routerLink", "/login", 1, "login-btn", "mdc-button"], [1, "mdc-button__label"], ["id", "home", 1, "hero-section"], [1, "hero-title"], [1, "hero-subtitle"], ["href", "#about", "color", "primary", 1, "mdc-button"], ["id", "about", 1, "section"], [1, "section-title"], [1, "features-grid"], [1, "feature-card", "glass-container"], [1, "feature-icon"], [1, "ti-user"], [1, "ti-wallet"], [1, "ti-book"], ["id", "gallery", 1, "section"], [1, "gallery-grid"], [1, "gallery-item"], ["id", "news", 1, "section"], [1, "news-grid"], [1, "news-card", "glass-container"], ["id", "contact", 1, "section", "cta-section"], ["href", "#", "color", "accent", 1, "mdc-button"], [1, "landing-footer"], [1, "footer-content"], [1, "footer-socials"], ["href", "#"], [1, "ti-facebook"], [1, "ti-twitter-alt"], [1, "ti-linkedin"], [3, "src", "alt"], [1, "gallery-overlay"], [1, "ti-search"], ["alt", "News Image", 1, "news-card-img", 3, "src"], [1, "news-card-content"], [1, "news-card-meta"], [1, "news-card-title"], ["href", "#", 1, "news-card-link"], [1, "ti-arrow-right"]], template: function LandingpageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "nav", 2)(3, "a", 3);
    \u0275\u0275element(4, "img", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 5)(6, "li")(7, "a", 6);
    \u0275\u0275text(8, "Home");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "li")(10, "a", 7);
    \u0275\u0275text(11, "About Us");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "li")(13, "a", 6);
    \u0275\u0275text(14, "Careers");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "li")(16, "a", 8);
    \u0275\u0275text(17, "Gallery");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "li")(19, "a", 9);
    \u0275\u0275text(20, "News");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "li")(22, "a", 10);
    \u0275\u0275text(23, "Contact Us");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "li")(25, "a", 6);
    \u0275\u0275text(26, "Student Application");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "a", 11)(28, "span", 12);
    \u0275\u0275text(29, "Login");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "section", 13)(31, "div", 2)(32, "h1", 14);
    \u0275\u0275text(33, "Empowering Education, One Click at a Time.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 15);
    \u0275\u0275text(35, "The unified platform for seamless academic and administrative management.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "a", 16)(37, "span", 12);
    \u0275\u0275text(38, "Discover More");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(39, "section", 17)(40, "div", 2)(41, "div", 18)(42, "h2");
    \u0275\u0275text(43, "Why Choose EDUPACK?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "p");
    \u0275\u0275text(45, "A comprehensive suite of tools designed for modern educational institutions.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 19)(47, "div", 20)(48, "div", 21);
    \u0275\u0275element(49, "i", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "h3");
    \u0275\u0275text(51, "Student Management");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "p");
    \u0275\u0275text(53, "Centralized records, admissions, and communications for your entire student body.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 20)(55, "div", 21);
    \u0275\u0275element(56, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "h3");
    \u0275\u0275text(58, "Financial Control");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "p");
    \u0275\u0275text(60, "Streamline fee collection, invoicing, and financial reporting with precision.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "div", 20)(62, "div", 21);
    \u0275\u0275element(63, "i", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "h3");
    \u0275\u0275text(65, "Academic Excellence");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "p");
    \u0275\u0275text(67, "Manage curriculum, examinations, and grading with powerful, intuitive tools.");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(68, "section", 25)(69, "div", 2)(70, "div", 18)(71, "h2");
    \u0275\u0275text(72, "Campus Life in Focus");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "p");
    \u0275\u0275text(74, "Explore moments that define our vibrant community.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div", 26);
    \u0275\u0275repeaterCreate(76, LandingpageComponent_For_77_Template, 6, 3, "div", 27, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(78, "section", 28)(79, "div", 2)(80, "div", 18)(81, "h2");
    \u0275\u0275text(82, "Latest News & Updates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "p");
    \u0275\u0275text(84, "Stay informed about our latest developments and institutional achievements.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(85, "div", 29);
    \u0275\u0275repeaterCreate(86, LandingpageComponent_For_87_Template, 10, 4, "div", 30, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "section", 31)(89, "div", 2)(90, "h2");
    \u0275\u0275text(91, "Ready to Transform Your Institution?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "p");
    \u0275\u0275text(93, "Get in touch with our team today for a personalized demo and see the future of education management.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "a", 32)(95, "span", 12);
    \u0275\u0275text(96, "Request a Demo");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(97, "footer", 33)(98, "div", 2)(99, "div", 34)(100, "p");
    \u0275\u0275text(101);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "div", 35)(103, "a", 36);
    \u0275\u0275element(104, "i", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "a", 36);
    \u0275\u0275element(106, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "a", 36);
    \u0275\u0275element(108, "i", 39);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(4, _c0));
    \u0275\u0275advance(6);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(5, _c1));
    \u0275\u0275advance(12);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(6, _c2));
    \u0275\u0275advance(51);
    \u0275\u0275repeater(ctx.galleryItems);
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx.newsItems);
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate1("\xA9 ", ctx.currentYear, " EDUPACK. All Rights Reserved.");
  }
}, dependencies: [
  CommonModule,
  RouterModule,
  RouterLink
], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n}\n.landing-header[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  background: rgba(15, 23, 42, 0.6);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.landing-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.landing-header[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  text-decoration: none;\n}\n.landing-header[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 40px;\n  width: auto;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  list-style: none !important;\n  margin: 0;\n  padding: 0;\n  gap: 2rem;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: rgba(255, 255, 255, 0.7);\n  font-weight: 500;\n  font-size: 0.95rem;\n  transition: color 0.2s;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #fff;\n}\n.landing-header[_ngcontent-%COMP%]   .nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  color: var(--corp-yellow);\n}\n.landing-header[_ngcontent-%COMP%]   .login-btn[_ngcontent-%COMP%] {\n  padding: 0.5rem 1.5rem;\n  border-radius: 6px;\n  background: var(--corp-yellow);\n  color: #0f172a !important;\n  font-weight: 600;\n  text-decoration: none;\n  transition: all 0.2s;\n  border: none !important;\n}\n.landing-header[_ngcontent-%COMP%]   .login-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(250, 204, 21, 0.3);\n}\n.hero-section[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 0 1rem;\n}\n.hero-section[_ngcontent-%COMP%]   .hero-title[_ngcontent-%COMP%] {\n  font-size: clamp(2.5rem, 6vw, 4.5rem);\n  font-weight: 700;\n  color: var(--light-text);\n  line-height: 1.2;\n  margin-bottom: 1.5rem;\n}\n.hero-section[_ngcontent-%COMP%]   .hero-subtitle[_ngcontent-%COMP%] {\n  font-size: clamp(1rem, 2vw, 1.25rem);\n  color: var(--muted-text);\n  max-width: 700px;\n  margin: 0 auto 2.5rem;\n}\n.section[_ngcontent-%COMP%] {\n  padding: 100px 0;\n  position: relative;\n}\n.section-title[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 4rem;\n}\n.section-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  margin-bottom: 1rem;\n  color: var(--light-text);\n}\n.section-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: var(--muted-text);\n  max-width: 600px;\n  margin: 0 auto;\n}\n.features-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 2rem;\n}\n.feature-card[_ngcontent-%COMP%] {\n  padding: 2.5rem 2rem;\n  text-align: center;\n  transition: transform 0.3s ease, border-color 0.3s ease;\n}\n.feature-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-10px);\n  border-color: var(--corp-yellow);\n}\n.feature-icon[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  margin: 0 auto 1.5rem;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: rgba(0, 74, 153, 0.3);\n}\n.feature-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  color: var(--corp-yellow);\n}\n.gallery-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 1rem;\n}\n.gallery-item[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  border-radius: 16px;\n  aspect-ratio: 4/3;\n  cursor: pointer;\n}\n.gallery-item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.4s ease;\n}\n.gallery-item[_ngcontent-%COMP%]   .gallery-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.8) 0%,\n      transparent 70%);\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  padding: 1.5rem;\n  opacity: 0;\n  transition: opacity 0.4s ease;\n}\n.gallery-item[_ngcontent-%COMP%]   .gallery-overlay[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #fff;\n  transform: translateY(20px);\n  transition: transform 0.4s ease;\n}\n.gallery-item[_ngcontent-%COMP%]   .gallery-overlay[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: var(--corp-yellow);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%) scale(0.5);\n  transition: transform 0.4s ease;\n}\n.gallery-item[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n}\n.gallery-item[_ngcontent-%COMP%]:hover   .gallery-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.gallery-item[_ngcontent-%COMP%]:hover   .gallery-overlay[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  transform: translateY(0);\n}\n.gallery-item[_ngcontent-%COMP%]:hover   .gallery-overlay[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transform: translate(-50%, -50%) scale(1);\n}\n.news-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 2rem;\n}\n.news-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  transition: transform 0.3s ease, border-color 0.3s ease;\n  display: flex;\n  flex-direction: column;\n}\n.news-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-10px);\n  border-color: var(--corp-yellow);\n}\n.news-card[_ngcontent-%COMP%]   .news-card-img[_ngcontent-%COMP%] {\n  width: 100%;\n  aspect-ratio: 16/9;\n  object-fit: cover;\n}\n.news-card[_ngcontent-%COMP%]   .news-card-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  flex-grow: 1;\n  display: flex;\n  flex-direction: column;\n}\n.news-card[_ngcontent-%COMP%]   .news-card-meta[_ngcontent-%COMP%] {\n  color: var(--muted-text);\n  font-size: 0.85rem;\n  margin-bottom: 0.5rem;\n}\n.news-card[_ngcontent-%COMP%]   .news-card-title[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: var(--light-text);\n  margin-bottom: 1rem;\n  flex-grow: 1;\n}\n.news-card[_ngcontent-%COMP%]   .news-card-link[_ngcontent-%COMP%] {\n  color: var(--corp-yellow);\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.news-card[_ngcontent-%COMP%]   .news-card-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transition: transform 0.3s ease;\n}\n.news-card[_ngcontent-%COMP%]   .news-card-link[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  transform: translateX(5px);\n}\n.cta-section[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.cta-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 600px;\n  margin: 1rem auto 2rem;\n}\n.landing-footer[_ngcontent-%COMP%] {\n  padding: 2rem 0;\n  background-color: rgba(10, 18, 30, 0.5);\n  border-top: 1px solid var(--glass-border);\n}\n.landing-footer[_ngcontent-%COMP%]   .footer-content[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.landing-footer[_ngcontent-%COMP%]   .footer-socials[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.5rem;\n}\n.landing-footer[_ngcontent-%COMP%]   .footer-socials[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--muted-text);\n}\n.landing-footer[_ngcontent-%COMP%]   .footer-socials[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--light-text);\n}\n/*# sourceMappingURL=landingpage.component.css.map */"] });
var LandingpageComponent = _LandingpageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingpageComponent, [{
    type: Component,
    args: [{ selector: "app-landingpage", standalone: true, imports: [
      CommonModule,
      RouterModule
    ], template: `<!-- The main wrapper for the landing page -->
<div class="landing-wrapper">

  <!-- ============================================ -->
  <!-- HEADER & NAVIGATION                          -->
  <!-- ============================================ -->
  <header class="landing-header glass-container">
    <nav class="container">
      <a href="#" class="logo">
        <img src="assets/images/logos/edupack-logo-no-bg.png" alt="EDUPACK" height="30">
      </a>
      <ul class="nav-links">
        <li><a [routerLink]="['/landing-page']">Home</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a [routerLink]="['/job-list']">Careers</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#news">News</a></li>
        <li><a href="#contact">Contact Us</a></li>
        <li><a [routerLink]="['/student-application']">Student Application</a></li>
      </ul>
      <a routerLink="/login" class="login-btn mdc-button">
        <span class="mdc-button__label">Login</span>
      </a>
    </nav>
  </header>

  <!-- ============================================ -->
  <!-- HERO SECTION                                 -->
  <!-- ============================================ -->
  <section class="hero-section" id="home">
    <div class="container">
      <h1 class="hero-title">Empowering Education, One Click at a Time.</h1>
      <p class="hero-subtitle">The unified platform for seamless academic and administrative management.</p>
      <a href="#about" class="mdc-button" color="primary">
        <span class="mdc-button__label">Discover More</span>
      </a>
    </div>
  </section>

  <!-- ============================================ -->
  <!-- ABOUT US / FEATURES SECTION                  -->
  <!-- ============================================ -->
  <section class="section" id="about">
    <div class="container">
      <div class="section-title">
        <h2>Why Choose EDUPACK?</h2>
        <p>A comprehensive suite of tools designed for modern educational institutions.</p>
      </div>
      <div class="features-grid">
        <!-- Feature Item 1 -->
        <div class="feature-card glass-container">
          <div class="feature-icon"><i class="ti-user"></i></div>
          <h3>Student Management</h3>
          <p>Centralized records, admissions, and communications for your entire student body.</p>
        </div>
        <!-- Feature Item 2 -->
        <div class="feature-card glass-container">
          <div class="feature-icon"><i class="ti-wallet"></i></div>
          <h3>Financial Control</h3>
          <p>Streamline fee collection, invoicing, and financial reporting with precision.</p>
        </div>
        <!-- Feature Item 3 -->
        <div class="feature-card glass-container">
          <div class="feature-icon"><i class="ti-book"></i></div>
          <h3>Academic Excellence</h3>
          <p>Manage curriculum, examinations, and grading with powerful, intuitive tools.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ============================================ -->
  <!-- GALLERY SECTION                              -->
  <!-- ============================================ -->
  <section class="section" id="gallery">
    <div class="container">
      <div class="section-title">
        <h2>Campus Life in Focus</h2>
        <p>Explore moments that define our vibrant community.</p>
      </div>
      <div class="gallery-grid">
        @for (item of galleryItems; track item) {
        <div class="gallery-item">
          <img [src]="item.image" [alt]="item.title">
          <div class="gallery-overlay">
            <h3>{{ item.title }}</h3>
            <i class="ti-search"></i>
          </div>
        </div>
        }
      </div>
    </div>
  </section>

  <!-- ============================================ -->
  <!-- NEWS SECTION                                 -->
  <!-- ============================================ -->
  <section class="section" id="news">
    <div class="container">
      <div class="section-title">
        <h2>Latest News & Updates</h2>
        <p>Stay informed about our latest developments and institutional achievements.</p>
      </div>
      <div class="news-grid">
        <!-- News Card -->
        @for (post of newsItems; track post) {
        <div class="news-card glass-container">
          <img [src]="post.image" alt="News Image" class="news-card-img">
          <div class="news-card-content">
            <p class="news-card-meta">{{ post.category }} \u2022 {{ post.date }}</p>
            <h3 class="news-card-title">{{ post.title }}</h3>
            <a href="#" class="news-card-link">Read More <i class="ti-arrow-right"></i></a>
          </div>
        </div>
        }
      </div>
    </div>
  </section>

  <!-- ============================================ -->
  <!-- CONTACT / FINAL CTA SECTION                  -->
  <!-- ============================================ -->
  <section class="section cta-section" id="contact">
    <div class="container">
      <h2>Ready to Transform Your Institution?</h2>
      <p>Get in touch with our team today for a personalized demo and see the future of education management.</p>
      <a href="#" class="mdc-button" color="accent">
        <span class="mdc-button__label">Request a Demo</span>
      </a>
    </div>
  </section>

  <!-- ============================================ -->
  <!-- FOOTER                                       -->
  <!-- ============================================ -->
  <footer class="landing-footer">
    <div class="container">
      <div class="footer-content">
        <p>&copy; {{ currentYear }} EDUPACK. All Rights Reserved.</p>
        <div class="footer-socials">
          <a href="#"><i class="ti-facebook"></i></a>
          <a href="#"><i class="ti-twitter-alt"></i></a>
          <a href="#"><i class="ti-linkedin"></i></a>
        </div>
      </div>
    </div>
  </footer>

</div>`, styles: ["/* src/app/core/landingpage/landingpage.component.scss */\n:host {\n  display: block;\n}\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n}\n.landing-header {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  background: rgba(15, 23, 42, 0.6);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.landing-header nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.landing-header .logo {\n  display: flex;\n  align-items: center;\n  text-decoration: none;\n}\n.landing-header .logo img {\n  height: 40px;\n  width: auto;\n}\n.landing-header .nav-links {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  list-style: none !important;\n  margin: 0;\n  padding: 0;\n  gap: 2rem;\n}\n.landing-header .nav-links li {\n  margin: 0;\n  padding: 0;\n}\n.landing-header .nav-links a {\n  text-decoration: none;\n  color: rgba(255, 255, 255, 0.7);\n  font-weight: 500;\n  font-size: 0.95rem;\n  transition: color 0.2s;\n}\n.landing-header .nav-links a:hover {\n  color: #fff;\n}\n.landing-header .nav-links a.active {\n  color: var(--corp-yellow);\n}\n.landing-header .login-btn {\n  padding: 0.5rem 1.5rem;\n  border-radius: 6px;\n  background: var(--corp-yellow);\n  color: #0f172a !important;\n  font-weight: 600;\n  text-decoration: none;\n  transition: all 0.2s;\n  border: none !important;\n}\n.landing-header .login-btn:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(250, 204, 21, 0.3);\n}\n.hero-section {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 0 1rem;\n}\n.hero-section .hero-title {\n  font-size: clamp(2.5rem, 6vw, 4.5rem);\n  font-weight: 700;\n  color: var(--light-text);\n  line-height: 1.2;\n  margin-bottom: 1.5rem;\n}\n.hero-section .hero-subtitle {\n  font-size: clamp(1rem, 2vw, 1.25rem);\n  color: var(--muted-text);\n  max-width: 700px;\n  margin: 0 auto 2.5rem;\n}\n.section {\n  padding: 100px 0;\n  position: relative;\n}\n.section-title {\n  text-align: center;\n  margin-bottom: 4rem;\n}\n.section-title h2 {\n  font-size: 2.5rem;\n  margin-bottom: 1rem;\n  color: var(--light-text);\n}\n.section-title p {\n  font-size: 1.1rem;\n  color: var(--muted-text);\n  max-width: 600px;\n  margin: 0 auto;\n}\n.features-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 2rem;\n}\n.feature-card {\n  padding: 2.5rem 2rem;\n  text-align: center;\n  transition: transform 0.3s ease, border-color 0.3s ease;\n}\n.feature-card:hover {\n  transform: translateY(-10px);\n  border-color: var(--corp-yellow);\n}\n.feature-icon {\n  width: 80px;\n  height: 80px;\n  margin: 0 auto 1.5rem;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: rgba(0, 74, 153, 0.3);\n}\n.feature-icon i {\n  font-size: 2.5rem;\n  color: var(--corp-yellow);\n}\n.gallery-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 1rem;\n}\n.gallery-item {\n  position: relative;\n  overflow: hidden;\n  border-radius: 16px;\n  aspect-ratio: 4/3;\n  cursor: pointer;\n}\n.gallery-item img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.4s ease;\n}\n.gallery-item .gallery-overlay {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.8) 0%,\n      transparent 70%);\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  padding: 1.5rem;\n  opacity: 0;\n  transition: opacity 0.4s ease;\n}\n.gallery-item .gallery-overlay h3 {\n  font-size: 1.2rem;\n  color: #fff;\n  transform: translateY(20px);\n  transition: transform 0.4s ease;\n}\n.gallery-item .gallery-overlay i {\n  font-size: 2rem;\n  color: var(--corp-yellow);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%) scale(0.5);\n  transition: transform 0.4s ease;\n}\n.gallery-item:hover img {\n  transform: scale(1.05);\n}\n.gallery-item:hover .gallery-overlay {\n  opacity: 1;\n}\n.gallery-item:hover .gallery-overlay h3 {\n  transform: translateY(0);\n}\n.gallery-item:hover .gallery-overlay i {\n  transform: translate(-50%, -50%) scale(1);\n}\n.news-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 2rem;\n}\n.news-card {\n  overflow: hidden;\n  transition: transform 0.3s ease, border-color 0.3s ease;\n  display: flex;\n  flex-direction: column;\n}\n.news-card:hover {\n  transform: translateY(-10px);\n  border-color: var(--corp-yellow);\n}\n.news-card .news-card-img {\n  width: 100%;\n  aspect-ratio: 16/9;\n  object-fit: cover;\n}\n.news-card .news-card-content {\n  padding: 1.5rem;\n  flex-grow: 1;\n  display: flex;\n  flex-direction: column;\n}\n.news-card .news-card-meta {\n  color: var(--muted-text);\n  font-size: 0.85rem;\n  margin-bottom: 0.5rem;\n}\n.news-card .news-card-title {\n  font-size: 1.25rem;\n  color: var(--light-text);\n  margin-bottom: 1rem;\n  flex-grow: 1;\n}\n.news-card .news-card-link {\n  color: var(--corp-yellow);\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.news-card .news-card-link i {\n  transition: transform 0.3s ease;\n}\n.news-card .news-card-link:hover i {\n  transform: translateX(5px);\n}\n.cta-section {\n  text-align: center;\n}\n.cta-section p {\n  max-width: 600px;\n  margin: 1rem auto 2rem;\n}\n.landing-footer {\n  padding: 2rem 0;\n  background-color: rgba(10, 18, 30, 0.5);\n  border-top: 1px solid var(--glass-border);\n}\n.landing-footer .footer-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.landing-footer .footer-socials {\n  display: flex;\n  gap: 1.5rem;\n}\n.landing-footer .footer-socials a {\n  color: var(--muted-text);\n}\n.landing-footer .footer-socials a:hover {\n  color: var(--light-text);\n}\n/*# sourceMappingURL=landingpage.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingpageComponent, { className: "LandingpageComponent", filePath: "app/core/landingpage/landingpage.component.ts", lineNumber: 16 });
})();
export {
  LandingpageComponent
};
//# sourceMappingURL=chunk-GURAMEJZ.js.map
