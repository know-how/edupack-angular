import {
  MatTooltipModule
} from "./chunk-FCHLOEBL.js";
import {
  MAT_TOOLTIP_DEFAULT_OPTIONS,
  MAT_TOOLTIP_DEFAULT_OPTIONS_FACTORY,
  MAT_TOOLTIP_SCROLL_STRATEGY,
  MAT_TOOLTIP_SCROLL_STRATEGY_FACTORY,
  MAT_TOOLTIP_SCROLL_STRATEGY_FACTORY_PROVIDER,
  MatTooltip,
  SCROLL_THROTTLE_MS,
  TOOLTIP_PANEL_CLASS,
  TooltipComponent,
  getMatTooltipInvalidPositionError
} from "./chunk-G5252PKU.js";
import "./chunk-QKWFSHW5.js";
import "./chunk-HJWJMSDD.js";
import "./chunk-3U7JKKI5.js";
import "./chunk-VENV3F3G.js";
import "./chunk-Y5L3SB4J.js";
import "./chunk-GWFLKVBH.js";
import "./chunk-RER3RSJG.js";
import "./chunk-ITAR2BPT.js";
import "./chunk-7MD5Q32Y.js";
import "./chunk-ZUA6DQ2X.js";
import "./chunk-JQHSYPNI.js";
import "./chunk-2ZKSKDON.js";
import "./chunk-AEJ2WT5L.js";
import "./chunk-7UJZXIJQ.js";
import "./chunk-YDHRCAYI.js";
import "./chunk-MZVJP6II.js";
import "./chunk-23DSCZMN.js";
import "./chunk-HNFYQKKO.js";
import "./chunk-7HZEMQH2.js";
import "./chunk-LYW64TTQ.js";
import "./chunk-V435P63I.js";
import "./chunk-6FEIEDGK.js";
import "./chunk-ZJ25XCV3.js";
import "./chunk-5OSMSXEK.js";
import "./chunk-CTXEKBJK.js";
import "./chunk-HWYXSU2G.js";
import "./chunk-JRFR6BLO.js";
import "./chunk-MARUHEWW.js";
import "./chunk-WDMUDEB6.js";

// node_modules/@angular/material/fesm2022/tooltip.mjs
var matTooltipAnimations = {
  // Represents:
  // trigger('state', [
  //   state('initial, void, hidden', style({opacity: 0, transform: 'scale(0.8)'})),
  //   state('visible', style({transform: 'scale(1)'})),
  //   transition('* => visible', animate('150ms cubic-bezier(0, 0, 0.2, 1)')),
  //   transition('* => hidden', animate('75ms cubic-bezier(0.4, 0, 1, 1)')),
  // ])
  /** Animation that transitions a tooltip in and out. */
  tooltipState: {
    type: 7,
    name: "state",
    definitions: [
      {
        type: 0,
        name: "initial, void, hidden",
        styles: { type: 6, styles: { opacity: 0, transform: "scale(0.8)" }, offset: null }
      },
      {
        type: 0,
        name: "visible",
        styles: { type: 6, styles: { transform: "scale(1)" }, offset: null }
      },
      {
        type: 1,
        expr: "* => visible",
        animation: { type: 4, styles: null, timings: "150ms cubic-bezier(0, 0, 0.2, 1)" },
        options: null
      },
      {
        type: 1,
        expr: "* => hidden",
        animation: { type: 4, styles: null, timings: "75ms cubic-bezier(0.4, 0, 1, 1)" },
        options: null
      }
    ],
    options: {}
  }
};
export {
  MAT_TOOLTIP_DEFAULT_OPTIONS,
  MAT_TOOLTIP_DEFAULT_OPTIONS_FACTORY,
  MAT_TOOLTIP_SCROLL_STRATEGY,
  MAT_TOOLTIP_SCROLL_STRATEGY_FACTORY,
  MAT_TOOLTIP_SCROLL_STRATEGY_FACTORY_PROVIDER,
  MatTooltip,
  MatTooltipModule,
  SCROLL_THROTTLE_MS,
  TOOLTIP_PANEL_CLASS,
  TooltipComponent,
  getMatTooltipInvalidPositionError,
  matTooltipAnimations
};
//# sourceMappingURL=@angular_material_tooltip.js.map
