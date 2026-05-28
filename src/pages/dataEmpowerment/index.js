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

import { THighLightText, TRect, TTextCommon } from '@ths/design';
export default {components: {
  THighLightText,
  TRect,
  TTextCommon,
},


template: 
`<div id="t-l-c-dataEmpowerment" class="t-l-c-dataEmpowerment" >` +
`<t-rect id="t-rect-b0a3.3a62e268c" class="dataEmpowerment-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-d50f.b338cc4a4" class="dataEmpowerment-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-115e.97ffecc8e" class="dataEmpowerment-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-56ef.f679710f" class="dataEmpowerment-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-b498.f189127b4" class="dataEmpowerment-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-fcb2.2f7ab802" class="dataEmpowerment-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-ee58.949c3e8bc" class="dataEmpowerment-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-846e.f740d24f4" class="dataEmpowerment-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-da22.700637a9b" class="dataEmpowerment-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-47c0.208acbcac" class="dataEmpowerment-t-text-common-0-9"  :label="tTextCommonx0x9ComputedData.label" :editable="tTextCommonx0x9ComputedData.editable" :c-style="tTextCommonx0x9ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-1f63.74b801a97" class="dataEmpowerment-t-text-common-0-10"  :label="tTextCommonx0x10ComputedData.label" :editable="tTextCommonx0x10ComputedData.editable" :c-style="tTextCommonx0x10ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-19da.09eb46458" class="dataEmpowerment-t-rect-0-11"  :tip="tRectx0x11ComputedData.tip" :label="tRectx0x11ComputedData.label" :active="tRectx0x11ComputedData.active" :c-style="tRectx0x11ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-093c.511aaae8c" class="dataEmpowerment-t-text-common-0-12"  :label="tTextCommonx0x12ComputedData.label" :editable="tTextCommonx0x12ComputedData.editable" :c-style="tTextCommonx0x12ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-f92d.66875de34" class="dataEmpowerment-t-high-light-text-0-13"  :fragment-list="tHighLightTextx0x13ComputedData.fragmentList" :styles="tHighLightTextx0x13ComputedData.styles" :c-style="tHighLightTextx0x13ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-59b1.fe46d9445" class="dataEmpowerment-t-high-light-text-0-14"  :fragment-list="tHighLightTextx0x14ComputedData.fragmentList" :styles="tHighLightTextx0x14ComputedData.styles" :c-style="tHighLightTextx0x14ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-5251.67023372e" class="dataEmpowerment-t-high-light-text-0-15"  :fragment-list="tHighLightTextx0x15ComputedData.fragmentList" :styles="tHighLightTextx0x15ComputedData.styles" :c-style="tHighLightTextx0x15ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-e70d.976f53c6a" class="dataEmpowerment-t-high-light-text-0-16"  :fragment-list="tHighLightTextx0x16ComputedData.fragmentList" :styles="tHighLightTextx0x16ComputedData.styles" :c-style="tHighLightTextx0x16ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-10f0.83784e67e" class="dataEmpowerment-t-text-common-0-17"  :label="tTextCommonx0x17ComputedData.label" :editable="tTextCommonx0x17ComputedData.editable" :c-style="tTextCommonx0x17ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-1df6.e8c24539" class="dataEmpowerment-t-high-light-text-0-18"  :fragment-list="tHighLightTextx0x18ComputedData.fragmentList" :styles="tHighLightTextx0x18ComputedData.styles" :c-style="tHighLightTextx0x18ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-af7f.97b8532c2" class="dataEmpowerment-t-high-light-text-0-19"  :fragment-list="tHighLightTextx0x19ComputedData.fragmentList" :styles="tHighLightTextx0x19ComputedData.styles" :c-style="tHighLightTextx0x19ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-f7c1.906c3d6fa" class="dataEmpowerment-t-high-light-text-0-20"  :fragment-list="tHighLightTextx0x20ComputedData.fragmentList" :styles="tHighLightTextx0x20ComputedData.styles" :c-style="tHighLightTextx0x20ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-5b44.0fa9c3dac" class="dataEmpowerment-t-high-light-text-0-21"  :fragment-list="tHighLightTextx0x21ComputedData.fragmentList" :styles="tHighLightTextx0x21ComputedData.styles" :c-style="tHighLightTextx0x21ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-8e64.52b976ea7" class="dataEmpowerment-t-text-common-0-22"  :label="tTextCommonx0x22ComputedData.label" :editable="tTextCommonx0x22ComputedData.editable" :c-style="tTextCommonx0x22ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-5c0b.053dac81a" class="dataEmpowerment-t-high-light-text-0-23"  :fragment-list="tHighLightTextx0x23ComputedData.fragmentList" :styles="tHighLightTextx0x23ComputedData.styles" :c-style="tHighLightTextx0x23ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-ac12.82fcfb78b" class="dataEmpowerment-t-high-light-text-0-24"  :fragment-list="tHighLightTextx0x24ComputedData.fragmentList" :styles="tHighLightTextx0x24ComputedData.styles" :c-style="tHighLightTextx0x24ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-00ab.b16f3829b" class="dataEmpowerment-t-high-light-text-0-25"  :fragment-list="tHighLightTextx0x25ComputedData.fragmentList" :styles="tHighLightTextx0x25ComputedData.styles" :c-style="tHighLightTextx0x25ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-b4b4.d2ff5961" class="dataEmpowerment-t-text-common-0-26"  :label="tTextCommonx0x26ComputedData.label" :editable="tTextCommonx0x26ComputedData.editable" :c-style="tTextCommonx0x26ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-1e18.821fb63b8" class="dataEmpowerment-t-high-light-text-0-27"  :fragment-list="tHighLightTextx0x27ComputedData.fragmentList" :styles="tHighLightTextx0x27ComputedData.styles" :c-style="tHighLightTextx0x27ComputedData.cStyle" :undefined="tHighLightTextx0x27ComputedData.undefined">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-e02e.949505224" class="dataEmpowerment-t-high-light-text-0-28"  :fragment-list="tHighLightTextx0x28ComputedData.fragmentList" :styles="tHighLightTextx0x28ComputedData.styles" :c-style="tHighLightTextx0x28ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-1e19.1dc05ee8d" class="dataEmpowerment-t-high-light-text-0-29"  :fragment-list="tHighLightTextx0x29ComputedData.fragmentList" :styles="tHighLightTextx0x29ComputedData.styles" :c-style="tHighLightTextx0x29ComputedData.cStyle">` +
`</t-high-light-text>` +
`</div>` +
'',
setup() {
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
tRectx0x0: {
defaultStyle: {
            default: {"width":"590px","height":"302px","left":"0px","top":"51px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 100%","-webkit-mask-position":"","position":"unset"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"302px","left":"0px","top":"51px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 100%","-webkit-mask-position":"","position":"unset"}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"131px","height":"131px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"233px","top":"134px","animationName":"custom0ba5c9b8292fc","animationDuration":"15s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"131px","height":"131px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"233px","top":"134px","animationName":"custom0ba5c9b8292fc","animationDuration":"15s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"131px","height":"131px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"233px","top":"134px","animationName":"custom5907837f614c4","animationDuration":"15s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"normal"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"131px","height":"131px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"233px","top":"134px","animationName":"custom5907837f614c4","animationDuration":"15s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"normal"}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"545px","height":"280px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"23px","top":"61px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"545px","height":"280px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"23px","top":"61px"}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"190px","height":"190px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn-tran1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","position":"unset","left":"204px","top":"106px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"190px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-center-sjfn-tran1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","position":"unset","left":"204px","top":"106px","animationName":""}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"590px","height":"52px","position":"unset","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"52px","position":"unset","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"590px","height":"52px","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"100% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"52px","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"100% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"220px","height":"34px","left":"30px","top":"17px","backgroundImage":"var(--jsc-bgc-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"220px","height":"34px","left":"30px","top":"17px","backgroundImage":"var(--jsc-bgc-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"590px","height":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 11px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"-1px","top":"-1px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 11px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"-1px","top":"-1px"}}}, 
 },
},
tTextCommonx0x9: {
defaultStyle: {
            default: {"width":"570px","height":"52px","color":"#ffffff","top":"0px","left":"20px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","lineHeight":"52px","fontSize":"30px","fontFamily":"优设标题黑"},
            
            },
 default: { 
 
label:"数据赋能",
editable:false,
cStyle:{"wrapper":{"default":{"width":"570px","height":"52px","color":"#ffffff","top":"0px","left":"20px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","lineHeight":"52px","fontSize":"30px","fontFamily":"优设标题黑"}}}, 
 },
},
tTextCommonx0x10: {
defaultStyle: {
            default: {"width":"120px","height":"20px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","textAlign":"right","position":"unset","left":"447px","top":"28px"},
            
            },
 default: { 
 
label:"截至2025-09",
editable:false,
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","textAlign":"right","position":"unset","left":"447px","top":"28px"}}}, 
 },
},
tRectx0x11: {
defaultStyle: {
            default: {"width":"127px","height":"20px","left":"442px","top":"10px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"127px","height":"20px","left":"442px","top":"10px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tTextCommonx0x12: {
defaultStyle: {
            default: {"width":"96px","height":"16px","color":"var(--skin-font-color)","top":"68px","left":"16px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700"},
            
            },
 default: { 
 
label:"数据汇聚采集",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"16px","color":"var(--skin-font-color)","top":"68px","left":"16px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700"}}}, 
 },
},
tHighLightTextx0x13: {
defaultStyle: {
            default: {"width":"80px","height":"24px","position":"unset","left":"16px","top":"95px"},
            
            },
 default: { 
 
fragmentList:[{"text":"1653","styleName":"style1"},{"text":" TB","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":400,"color":"var(--skin-font-color)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"80px","height":"24px","position":"unset","left":"16px","top":"95px"}}}, 
 },
},
tHighLightTextx0x14: {
defaultStyle: {
            default: {"width":"80px","height":"24px","position":"unset","left":"96px","top":"95px","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"129","styleName":"style1"},{"text":" 亿余条","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":400,"color":"var(--skin-font-color)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"80px","height":"24px","position":"unset","left":"96px","top":"95px","animationName":""}}}, 
 },
},
tHighLightTextx0x15: {
defaultStyle: {
            default: {"width":"200px","height":"24px","position":"unset","left":"16px","top":"128px","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"结构化数据 ","styleName":"style3"},{"text":"13","styleName":"style1"},{"text":" TB","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"200px","height":"24px","position":"unset","left":"16px","top":"128px","animationName":""}}}, 
 },
},
tHighLightTextx0x16: {
defaultStyle: {
            default: {"width":"200px","height":"24px","position":"unset","left":"16px","top":"162px","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"非结构化数据","styleName":"style3"},{"text":" 29.5","styleName":"style1"},{"text":" TB","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"200px","height":"24px","position":"unset","left":"16px","top":"162px","animationName":""}}}, 
 },
},
tTextCommonx0x17: {
defaultStyle: {
            default: {"width":"96px","height":"16px","color":"var(--skin-font-color)","top":"219px","left":"16px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"数据对内赋能",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"16px","color":"var(--skin-font-color)","top":"219px","left":"16px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700","animationName":""}}}, 
 },
},
tHighLightTextx0x18: {
defaultStyle: {
            default: {"width":"160px","height":"24px","position":"unset","left":"16px","top":"246px","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"重点场景","styleName":"style3"},{"text":" 15","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":400,"color":"var(--skin-font-color)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"160px","height":"24px","position":"unset","left":"16px","top":"246px","animationName":""}}}, 
 },
},
tHighLightTextx0x19: {
defaultStyle: {
            default: {"width":"200px","height":"24px","position":"unset","left":"16px","top":"279px","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"提质增效","styleName":"style3"},{"text":" 5","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"200px","height":"24px","position":"unset","left":"16px","top":"279px","animationName":""}}}, 
 },
},
tHighLightTextx0x20: {
defaultStyle: {
            default: {"width":"120px","height":"24px","position":"unset","left":"16px","top":"313px","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"智慧赋能","styleName":"style3"},{"text":" 5","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"24px","position":"unset","left":"16px","top":"313px","animationName":""}}}, 
 },
},
tHighLightTextx0x21: {
defaultStyle: {
            default: {"width":"120px","height":"24px","position":"unset","left":"140px","top":"313px","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"服务赋能","styleName":"style3"},{"text":" 3","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"24px","position":"unset","left":"140px","top":"313px","animationName":""}}}, 
 },
},
tTextCommonx0x22: {
defaultStyle: {
            default: {"width":"160px","height":"16px","color":"var(--skin-font-color)","top":"68px","left":"420px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
label:"数据共享服务",
editable:false,
cStyle:{"wrapper":{"default":{"width":"160px","height":"16px","color":"var(--skin-font-color)","top":"68px","left":"420px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700","animationName":"","textAlign":"right"}}}, 
 },
},
tHighLightTextx0x23: {
defaultStyle: {
            default: {"width":"160px","height":"24px","position":"unset","left":"419px","top":"95px","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
fragmentList:[{"text":"开放数据集","styleName":"style3"},{"text":" 568","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":400,"color":"var(--skin-font-color)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"160px","height":"24px","position":"unset","left":"419px","top":"95px","animationName":"","textAlign":"right"}}}, 
 },
},
tHighLightTextx0x24: {
defaultStyle: {
            default: {"width":"160px","height":"24px","position":"unset","left":"420px","top":"162px","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
fragmentList:[{"text":"服务应用","styleName":"style3"},{"text":" 304","styleName":"style1"},{"text":" 个表","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"160px","height":"24px","position":"unset","left":"420px","top":"162px","animationName":"","textAlign":"right"}}}, 
 },
},
tHighLightTextx0x25: {
defaultStyle: {
            default: {"width":"160px","height":"24px","position":"unset","left":"420px","top":"130px","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
fragmentList:[{"text":"服务单位","styleName":"style3"},{"text":" 28","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"160px","height":"24px","position":"unset","left":"420px","top":"130px","animationName":"","textAlign":"right"}}}, 
 },
},
tTextCommonx0x26: {
defaultStyle: {
            default: {"width":"160px","height":"16px","color":"var(--skin-font-color)","top":"219px","left":"420px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
label:"数据对外赋能",
editable:false,
cStyle:{"wrapper":{"default":{"width":"160px","height":"16px","color":"var(--skin-font-color)","top":"219px","left":"420px","fontSize":"16px","position":"unset","lineHeight":"16px","fontWeight":"700","animationName":"","textAlign":"right"}}}, 
 },
},
tHighLightTextx0x27: {
defaultStyle: {
            default: {"width":"160px","height":"24px","position":"unset","left":"419px","top":"246px","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
fragmentList:[{"text":"重点应用","styleName":"style3"},{"text":" 7","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":400,"color":"var(--skin-font-color)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"160px","height":"24px","position":"unset","left":"419px","top":"246px","animationName":"","textAlign":"right"}}},
undefined:"数据对外赋能", 
 },
},
tHighLightTextx0x28: {
defaultStyle: {
            default: {"width":"160px","height":"24px","position":"unset","left":"420px","top":"313px","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
fragmentList:[{"text":"省市县联动","styleName":"style3"},{"text":" 2","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"160px","height":"24px","position":"unset","left":"420px","top":"313px","animationName":"","textAlign":"right"}}}, 
 },
},
tHighLightTextx0x29: {
defaultStyle: {
            default: {"width":"160px","height":"24px","position":"unset","left":"420px","top":"280px","animationName":"","textAlign":"right"},
            
            },
 default: { 
 
fragmentList:[{"text":"跨部门联动","styleName":"style3"},{"text":" 3","styleName":"style1"},{"text":" 个","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"160px","height":"24px","position":"unset","left":"420px","top":"280px","animationName":"","textAlign":"right"}}}, 
 },
},
});
 function handleWindowResize() {
                            setPageScale('t-l-c-dataEmpowerment', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-dataEmpowerment', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tRectx0x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x0.default, componentState.tRectx0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tRectx0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x5.default, componentState.tRectx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tTextCommonx0x9ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x9.default, componentState.tTextCommonx0x9?.[state.screenSize]));

 const tTextCommonx0x10ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x10.default, componentState.tTextCommonx0x10?.[state.screenSize]));

 const tRectx0x11ComputedData = computed(() => _.merge({}, componentState.tRectx0x11.default, componentState.tRectx0x11?.[state.screenSize]));

 const tTextCommonx0x12ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x12.default, componentState.tTextCommonx0x12?.[state.screenSize]));

 const tHighLightTextx0x13ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x13.default, componentState.tHighLightTextx0x13?.[state.screenSize]));

 const tHighLightTextx0x14ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x14.default, componentState.tHighLightTextx0x14?.[state.screenSize]));

 const tHighLightTextx0x15ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x15.default, componentState.tHighLightTextx0x15?.[state.screenSize]));

 const tHighLightTextx0x16ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x16.default, componentState.tHighLightTextx0x16?.[state.screenSize]));

 const tTextCommonx0x17ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x17.default, componentState.tTextCommonx0x17?.[state.screenSize]));

 const tHighLightTextx0x18ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x18.default, componentState.tHighLightTextx0x18?.[state.screenSize]));

 const tHighLightTextx0x19ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x19.default, componentState.tHighLightTextx0x19?.[state.screenSize]));

 const tHighLightTextx0x20ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x20.default, componentState.tHighLightTextx0x20?.[state.screenSize]));

 const tHighLightTextx0x21ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x21.default, componentState.tHighLightTextx0x21?.[state.screenSize]));

 const tTextCommonx0x22ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x22.default, componentState.tTextCommonx0x22?.[state.screenSize]));

 const tHighLightTextx0x23ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x23.default, componentState.tHighLightTextx0x23?.[state.screenSize]));

 const tHighLightTextx0x24ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x24.default, componentState.tHighLightTextx0x24?.[state.screenSize]));

 const tHighLightTextx0x25ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x25.default, componentState.tHighLightTextx0x25?.[state.screenSize]));

 const tTextCommonx0x26ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x26.default, componentState.tTextCommonx0x26?.[state.screenSize]));

 const tHighLightTextx0x27ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x27.default, componentState.tHighLightTextx0x27?.[state.screenSize]));

 const tHighLightTextx0x28ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x28.default, componentState.tHighLightTextx0x28?.[state.screenSize]));

 const tHighLightTextx0x29ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x29.default, componentState.tHighLightTextx0x29?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tRectx0x0ComputedData,
tRectx0x1ComputedData,
tRectx0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tRectx0x5ComputedData,
tRectx0x6ComputedData,
tRectx0x7ComputedData,
tRectx0x8ComputedData,
tTextCommonx0x9ComputedData,
tTextCommonx0x10ComputedData,
tRectx0x11ComputedData,
tTextCommonx0x12ComputedData,
tHighLightTextx0x13ComputedData,
tHighLightTextx0x14ComputedData,
tHighLightTextx0x15ComputedData,
tHighLightTextx0x16ComputedData,
tTextCommonx0x17ComputedData,
tHighLightTextx0x18ComputedData,
tHighLightTextx0x19ComputedData,
tHighLightTextx0x20ComputedData,
tHighLightTextx0x21ComputedData,
tTextCommonx0x22ComputedData,
tHighLightTextx0x23ComputedData,
tHighLightTextx0x24ComputedData,
tHighLightTextx0x25ComputedData,
tTextCommonx0x26ComputedData,
tHighLightTextx0x27ComputedData,
tHighLightTextx0x28ComputedData,
tHighLightTextx0x29ComputedData,
};
},
};
