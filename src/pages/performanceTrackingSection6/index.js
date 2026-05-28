import _ from 'lodash';
import {
  reactive, ref, computed, watch, watchEffect,
  onMounted, onUnmounted, onBeforeMount, onBeforeUnmount,
  provide, inject, toRefs, toRef, nextTick, isRef,
  shallowRef, shallowReactive, triggerRef,
  h, createVNode, createElementBlock, openBlock,
  withCtx, withDirectives, withModifiers,
  resolveComponent, defineAsyncComponent,
  defineProps, defineEmits, defineExpose,
  markRaw, toRaw, toDisplayString, createElementVNode,
} from 'vue';
import { useRoute } from 'vue-router';
import http from '@/http.js';
import * as echarts from 'echarts';
import { ComponentLoader, watchComponentVisible, generateCacheKey, requestApi, ResourceLoader, replaceCssVariables, getUrlParam, getQueryParam, guid, runAnimation, setPageScale, mountDynamicComponent, loadInitialApis, fetchApiData, getDataValue, applyFilter, filterData } from '@/utils.js';
import { themes } from '@/theme.js';

import { TImageBase, TRect, TText, TextUnit } from '@ths/design';
export default {components: {
  TImageBase,
  TRect,
  TText,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-performanceTrackingSection6" class="t-l-c-performanceTrackingSection6" >` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 13" id="t-image-base-982d.223060cca" class="performanceTrackingSection6-t-image-base-0-0"  :src="tImageBasex0x0ComputedData.src" :fit="tImageBasex0x0ComputedData.fit" :c-style="tImageBasex0x0ComputedData.cStyle" @click="onclick1769484606539">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 13" id="t-image-base-3e4b.e5d88bb28" class="performanceTrackingSection6-t-image-base-0-1"  :src="tImageBasex0x1ComputedData.src" :fit="tImageBasex0x1ComputedData.fit" :c-style="tImageBasex0x1ComputedData.cStyle" @click="onclick1769484769491">` +
`</t-image-base>` +
`<t-text id="t-text-3e92.667e8af67" class="performanceTrackingSection6-t-text-0-2"  :label="tTextx0x2ComputedData.label" :editable="tTextx0x2ComputedData.editable" :c-style="tTextx0x2ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-83c9.7db3d45bc" class="performanceTrackingSection6-t-text-0-3"  :label="tTextx0x3ComputedData.label" :editable="tTextx0x3ComputedData.editable" :c-style="tTextx0x3ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-4b92.2fed16062" class="performanceTrackingSection6-t-text-0-4"  :label="tTextx0x4ComputedData.label" :editable="tTextx0x4ComputedData.editable" :c-style="tTextx0x4ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-8d4c.d4411f833" class="performanceTrackingSection6-t-text-0-5"  :label="tTextx0x5ComputedData.label" :editable="tTextx0x5ComputedData.editable" :c-style="tTextx0x5ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-c32b.34bb3c063" class="performanceTrackingSection6-t-text-unit-0-6"  :c-style="tTextUnitx0x6ComputedData.cStyle" :content="replaceCssVariables(filterData(global.dashboardGlobalVariables.supervision.cardData.PROBLEM_SOURCE3.STATUS_2, componentPropBindingMap?.['t-text-unit-c32b.34bb3c063']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x6ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x6ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-2337.cc4f6ebac" class="performanceTrackingSection6-t-text-unit-0-7"  :c-style="tTextUnitx0x7ComputedData.cStyle" :content="replaceCssVariables(filterData(global.dashboardGlobalVariables.supervision.cardData.PROBLEM_SOURCE3.TOTAL, componentPropBindingMap?.['t-text-unit-2337.cc4f6ebac']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x7ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x7ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-fcd0.f113d1b44" class="performanceTrackingSection6-t-text-unit-0-8"  :c-style="tTextUnitx0x8ComputedData.cStyle" :content="replaceCssVariables(filterData(global.dashboardGlobalVariables.supervision.cardData.PROBLEM_SOURCE3.STATUS_3, componentPropBindingMap?.['t-text-unit-fcd0.f113d1b44']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x8ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x8ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isWhite0 === true" id="t-text-unit-8475.2197363e8" class="performanceTrackingSection6-t-text-unit-0-9"  :c-style="tTextUnitx0x9ComputedData.cStyle" :content="replaceCssVariables(filterData(global.dashboardGlobalVariables.supervision.cardData.PROBLEM_SOURCE3.STATUS_4, componentPropBindingMap?.['t-text-unit-8475.2197363e8']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x9ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x9ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-5669.5eb322c9a" class="performanceTrackingSection6-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="tRectx0x10ComputedData.label" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle" @click="onclick1763618644613_27_0">` +
`</t-rect>` +
`<t-text id="t-text-b934.755c946e4" class="performanceTrackingSection6-t-text-0-11"  :label="tTextx0x11ComputedData.label" :editable="tTextx0x11ComputedData.editable" :c-style="tTextx0x11ComputedData.cStyle" @click="onclick1763618644613_30_0">` +
`</t-text>` +
`<t-rect id="t-rect-83d2.cd1fee4a6" class="performanceTrackingSection6-t-rect-0-12"  :tip="tRectx0x12ComputedData.tip" :label="tRectx0x12ComputedData.label" :active="tRectx0x12ComputedData.active" :c-style="tRectx0x12ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-b69f.30a4cf0a3" class="performanceTrackingSection6-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-63fe.271e21218" class="performanceTrackingSection6-t-rect-0-14"  :tip="tRectx0x14ComputedData.tip" :label="tRectx0x14ComputedData.label" :active="tRectx0x14ComputedData.active" :c-style="tRectx0x14ComputedData.cStyle">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-image-base-982d.223060cca":{"attributeName":"tImageBasex0x0","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-3e4b.e5d88bb28":{"attributeName":"tImageBasex0x1","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3e92.667e8af67":{"attributeName":"tTextx0x2","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-83c9.7db3d45bc":{"attributeName":"tTextx0x3","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-4b92.2fed16062":{"attributeName":"tTextx0x4","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-8d4c.d4411f833":{"attributeName":"tTextx0x5","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-c32b.34bb3c063":{"attributeName":"tTextUnitx0x6","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-2337.cc4f6ebac":{"attributeName":"tTextUnitx0x7","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-fcd0.f113d1b44":{"attributeName":"tTextUnitx0x8","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-8475.2197363e8":{"attributeName":"tTextUnitx0x9","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-5669.5eb322c9a":{"attributeName":"tRectx0x10","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-b934.755c946e4":{"attributeName":"tTextx0x11","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-83d2.cd1fee4a6":{"attributeName":"tRectx0x12","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-b69f.30a4cf0a3":{"attributeName":"tRectx0x13","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-63fe.271e21218":{"attributeName":"tRectx0x14","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
// 页面内注入全局变量和事件
const rootData = inject('root');
const global = reactive({
...toRefs(rootData)
});
// 路由
const route = useRoute();
// 创建 DOM 引用

// 当前页面使用的变量
const state = reactive({
   screenSize: "",
   isNoStorard: false,
   isStorard: true,
   isSelectedBg1: false,
   isSelectedBg2: false,
   isRed0: false,
   isGreen0: false,
   isWhite0: true,
   isRed1: false,
   isGreen1: false,
   isWhite1: true,
   riskData: {"GOOD_RATE":"--","GOOD_RATE_JQN":"--","GOOD_RATE_TARGET":"--","GOOD_RATE_YYMB":"--","ISSTANDARDS_STR":"--"},
   constructData: {"GOOD_RATE":"--","GOOD_RATE_JQN":"--","GOOD_RATE_TARGET":"--","GOOD_RATE_YYMB":"--","ISSTANDARDS_STR":"--","DATA_3":"--"},
   isOk0: 0,
   isOk1: 0,
});
// 选中的图表主题
const activeChartTheme = computed(() => {
const activeTheme = _.cloneDeep(themes.find((item) => item.name === global.activeTheme));
return activeTheme.chartVariables;
});
// 选中的图表主题的options
const activeChartThemeOptions = computed(() => {
if (activeChartTheme.value) {
// 公用的主题配置
const themeConfig = {
backgroundColor: activeChartTheme.value.backgroundColor, // 背景色
color: activeChartTheme.value.color, // 系列颜色
title: activeChartTheme.value.title, // 标题
legend: activeChartTheme.value.legend, // 图例
tooltip: activeChartTheme.value.tooltip, // 提示框
xAxis: activeChartTheme.value.categoryAxis, // x轴
yAxis: activeChartTheme.value.valueAxis, // y轴
};
return themeConfig;
} else {
return {};
}
});
// 当前页面中组件的属性
const componentState = reactive({
tImageBasex0x0: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"0px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"0px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x1: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"0px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"0px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tTextx0x2: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"54px"},
            
            },
 default: { 
 
label:"总数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"54px"}}}, 
 },
},
tTextx0x3: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"54px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"正在办理",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"54px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x4: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"54px"},
            
            },
 default: { 
 
label:"未分办",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"54px"}}}, 
 },
},
tTextx0x5: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"54px"},
            
            },
 default: { 
 
label:"已办结",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"54px"}}}, 
 },
},
tTextUnitx0x6: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"76px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"76px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-yellow)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"项",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x7: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"76px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"76px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"项",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x8: {
defaultStyle: {
            default: {"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"16px","color":"var(--t-color-text-green)","width":"auto","height":""}}},
content:"--",
unit:"项",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x9: {
defaultStyle: {
            default: {"width":"66px","height":"22px","position":"unset","left":"313px","top":"76px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","position":"unset","left":"313px","top":"76px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-blue)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"项",
showOverflowTooltip:true, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-card7)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"7px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-card7)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"7px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x11: {
defaultStyle: {
            default: {"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"14px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"体检问题",
editable:false,
cStyle:{"wrapper":{"default":{"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"14px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x12: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"56px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"56px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"56px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"56px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x14: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"56px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"56px","position":"unset","animationName":""}}}, 
 },
},
});
const handleSelectCard = (index) => {
global.isLoop = false;
global.isSelectedBg = index;
global.currentIndex = index + 1;

// 全局变量中驾驶舱专题变量中记录了选择的指标索引 从1开始
global.dashboardGlobalVariables.selectedIndicatorIndex = index;
// 全局变量中驾驶舱专题变量中记录了当前的模块 用于地图下方弹窗显示使用
global.dashboardGlobalVariables.activeTopic = 'supervision';
global.dashboardGlobalVariables.supervision.layerSwitch = false;
global.dashboardGlobalVariables.supervision.layerSwitchVisible = true;
global.dashboardGlobalVariables.supervision.PROBLEM_SOURCE = '3';
global.dashboardGlobalVariables.supervision.ROUND_NO = '';

// 添加指标图层
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeIndicator', // 消息名称
  data: {
    indicator: index,
    time: global.dashboardGlobalVariables.supervision.monitorTime,
  },
});

// 修改监测时间 重新添加图层
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeMonitorTime', // 消息名称
  data: {
    time: global.dashboardGlobalVariables.supervision.monitorTime,
  },
});

// 显示图层
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'setProblemVisibility',  // 消息类型名称
    data: {                   // 消息内容，对象格式
      visible: true,
    }
  }
);

// 隐藏问题清单中打开的图层
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'setProblemStatus',  // 消息类型名称
    data: {                   // 消息内容，对象格式
      visible: false,
    }
  }
);

// 改变全局参数
// global.mapChangeAllStatusParams = {
//   time: global.cityTime,
//   indicator: index + 1,
// };

if (global.intervalId) {
  clearInterval(global.intervalId);
}

// 打开弹窗
// global.showPhysicalExamCenterPop = true
// global.dialogName = 'physicalExamCenterPopComponent'

// 创建弹窗
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'createDialog',  // 消息类型名称
    data: {
      data: {
        headerComName: "",
        contentComName: "physicalExamCenterPopComponent",
        maxWidth: "1600px",
        maxHeight: "930px",
        minWidth: "1000px",
        minHeight: "500px",
        isScalse: false,
        title: "体检问题"
      }
    }
  }
);
};
const onclick1763618644613_27_0 = () => {
// 执行自定义方法
handleSelectCard(13);
};
const onclick1763618644613_30_0 = () => {
// 执行自定义方法
handleSelectCard(13);
};
const onclick1769484606539 = () => {
// 执行自定义方法
handleSelectCard(13);
};
const onclick1769484769491 = () => {
// 执行自定义方法
handleSelectCard(13);
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getConstructData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":"global.REGION_CODE","TYPE":"EN"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"EN"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"EN"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getConstructData'] = res.data;
                
     if (res?.data?.data && res?.data?.data.length > 0) {
  console.log(res, '受污染耕地和建设用地安全利用率');
  const data = res.data.data[0];
  global.constructTime = data.MONITORTIME;
  for (let key in state.constructData) {
    if (data.hasOwnProperty(key)) {
      state.constructData[key] = data[key] || '--';
    }
  }
  if (Number(data.GOOD_RATE_JQN) > 0) {
    state.isOk1 = 1;
  } else if (Number(data.GOOD_RATE_JQN) < 0) {
    state.isOk1 = -1;
  } else {
    state.isOk1 = 0;
  }
  setColor(data.GOOD_RATE_YYMB, 1, state);
} else {
  global.constructTime = '--';
  for (let key in state.constructData) {
    state.constructData[key] = '--';
  }
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      global.constructTime = '--';
      reject(error);
    });
  });
},
              },
// 接口函数
 getRiskData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":"global.REGION_CODE","TYPE":"PL"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"PL"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"PL"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getRiskData'] = res.data;
                
     if (res?.data?.data && res?.data?.data.length > 0) {
  console.log(res, '受污染耕地和建设用地安全利用率');
  const data = res.data.data[0];
  global.constructTime = data.MONITORTIME;
  for (let key in state.riskData) {
    if (data.hasOwnProperty(key)) {
      state.riskData[key] = data[key] || '--';
    }
  }
  if (Number(data.GOOD_RATE_JQN) > 0) {
    state.isOk0 = 1;
  } else if (Number(data.GOOD_RATE_JQN) < 0) {
    state.isOk0 = -1;
  } else {
    state.isOk0 = 0;
  }
  setColor(data.GOOD_RATE_YYMB, 0, state);
} else {
    global.constructTime = '--';
  for (let key in state.riskData) {
    state.riskData[key] = '--';
  }
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
        global.constructTime = '--';
      reject(error);
    });
  });
},
              },
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getConstructData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
// 监听变量，调取接口
watch(() => ["",global.REGION_CODE], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getRiskData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-performanceTrackingSection6', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-performanceTrackingSection6', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tImageBasex0x0ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x0.default, componentState.tImageBasex0x0?.[state.screenSize]));

 const tImageBasex0x1ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x1.default, componentState.tImageBasex0x1?.[state.screenSize]));

 const tTextx0x2ComputedData = computed(() => _.merge({}, componentState.tTextx0x2.default, componentState.tTextx0x2?.[state.screenSize]));

 const tTextx0x3ComputedData = computed(() => _.merge({}, componentState.tTextx0x3.default, componentState.tTextx0x3?.[state.screenSize]));

 const tTextx0x4ComputedData = computed(() => _.merge({}, componentState.tTextx0x4.default, componentState.tTextx0x4?.[state.screenSize]));

 const tTextx0x5ComputedData = computed(() => _.merge({}, componentState.tTextx0x5.default, componentState.tTextx0x5?.[state.screenSize]));

 const tTextUnitx0x6ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x6.default, componentState.tTextUnitx0x6?.[state.screenSize]));

 const tTextUnitx0x7ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x7.default, componentState.tTextUnitx0x7?.[state.screenSize]));

 const tTextUnitx0x8ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x8.default, componentState.tTextUnitx0x8?.[state.screenSize]));

 const tTextUnitx0x9ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x9.default, componentState.tTextUnitx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tTextx0x11ComputedData = computed(() => _.merge({}, componentState.tTextx0x11.default, componentState.tTextx0x11?.[state.screenSize]));

 const tRectx0x12ComputedData = computed(() => _.merge({}, componentState.tRectx0x12.default, componentState.tRectx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tRectx0x14ComputedData = computed(() => _.merge({}, componentState.tRectx0x14.default, componentState.tRectx0x14?.[state.screenSize]));

      if (apiRegistry && Object.keys(apiRegistry).length) {
        // 加载初始接口
        loadInitialApis(apiRegistry, apiDataCache, componentState, componentPropBindingMap, function(cacheKey, data, apiName) {
            // 更新缓存
            apiDataCache[cacheKey] = data;
            apiDataMap[apiName] = data;
        });

        /* 监听组件可视变化，获取组件绑定的接口数据 */
        watchComponentVisible(apiRegistry, apiDataCache, componentState, componentPropBindingMap, function(cacheKey, data, apiName) {
            // 更新缓存
            apiDataCache[cacheKey] = data;
            apiDataMap[apiName] = data;
        });
      }
       
       /* 获取接口数据 */
       const getApiData = (id, key) => {
          return computed(() => getDataValue(apiDataMap, componentPropBindingMap[id][key]));
       };
      
return {
replaceCssVariables,
getApiData,
filterData,
componentPropBindingMap,
global,
state,
componentState,
tImageBasex0x0ComputedData,
tImageBasex0x1ComputedData,
tTextx0x2ComputedData,
tTextx0x3ComputedData,
tTextx0x4ComputedData,
tTextx0x5ComputedData,
tTextUnitx0x6ComputedData,
tTextUnitx0x7ComputedData,
tTextUnitx0x8ComputedData,
tTextUnitx0x9ComputedData,
tRectx0x10ComputedData,
tTextx0x11ComputedData,
tRectx0x12ComputedData,
tRectx0x13ComputedData,
tRectx0x14ComputedData,
onclick1769484606539,
onclick1769484769491,
onclick1763618644613_27_0,
onclick1763618644613_30_0,
};
},
};
