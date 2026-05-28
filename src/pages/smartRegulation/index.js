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
`<div id="t-l-c-smartRegulation" class="t-l-c-smartRegulation" >` +
`<t-rect id="t-rect-b0a3.3a62e268c" class="smartRegulation-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-8137.4d0d78e7a" class="smartRegulation-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-6619.13496979c" class="smartRegulation-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-a030.a9f4ca61e" class="smartRegulation-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-dbb4.27ec88892" class="smartRegulation-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-49d4.dc3e6a181" class="smartRegulation-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-fcb2.2f7ab802" class="smartRegulation-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-ee58.949c3e8bc" class="smartRegulation-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-846e.f740d24f4" class="smartRegulation-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-da22.700637a9b" class="smartRegulation-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-high-light-text id="t-high-light-text-407d.6540cd03" class="smartRegulation-t-high-light-text-0-10"  :fragment-list="tHighLightTextx0x10ComputedData.fragmentList" :styles="tHighLightTextx0x10ComputedData.styles" :c-style="tHighLightTextx0x10ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-19fe.15bdc5874" class="smartRegulation-t-high-light-text-0-11"  :fragment-list="tHighLightTextx0x11ComputedData.fragmentList" :styles="tHighLightTextx0x11ComputedData.styles" :c-style="tHighLightTextx0x11ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-045f.e1bab6a45" class="smartRegulation-t-high-light-text-0-12"  :fragment-list="tHighLightTextx0x12ComputedData.fragmentList" :styles="tHighLightTextx0x12ComputedData.styles" :c-style="tHighLightTextx0x12ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-b423.a83a5e5fb" class="smartRegulation-t-high-light-text-0-13"  :fragment-list="tHighLightTextx0x13ComputedData.fragmentList" :styles="tHighLightTextx0x13ComputedData.styles" :c-style="tHighLightTextx0x13ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-32d4.df7ff3498" class="smartRegulation-t-high-light-text-0-14"  :fragment-list="tHighLightTextx0x14ComputedData.fragmentList" :styles="tHighLightTextx0x14ComputedData.styles" :c-style="tHighLightTextx0x14ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-a02a.d034a0b" class="smartRegulation-t-high-light-text-0-15"  :fragment-list="tHighLightTextx0x15ComputedData.fragmentList" :styles="tHighLightTextx0x15ComputedData.styles" :c-style="tHighLightTextx0x15ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-7ec1.5dd943de5" class="smartRegulation-t-high-light-text-0-16"  :fragment-list="tHighLightTextx0x16ComputedData.fragmentList" :styles="tHighLightTextx0x16ComputedData.styles" :c-style="tHighLightTextx0x16ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-081d.4e7e11a82" class="smartRegulation-t-high-light-text-0-17"  :fragment-list="tHighLightTextx0x17ComputedData.fragmentList" :styles="tHighLightTextx0x17ComputedData.styles" :c-style="tHighLightTextx0x17ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-47c0.208acbcac" class="smartRegulation-t-text-common-0-18"  :label="tTextCommonx0x18ComputedData.label" :editable="tTextCommonx0x18ComputedData.editable" :c-style="tTextCommonx0x18ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-1f63.74b801a97" class="smartRegulation-t-text-common-0-19"  :label="tTextCommonx0x19ComputedData.label" :editable="tTextCommonx0x19ComputedData.editable" :c-style="tTextCommonx0x19ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-19da.09eb46458" class="smartRegulation-t-rect-0-20"  :tip="tRectx0x20ComputedData.tip" :label="tRectx0x20ComputedData.label" :active="tRectx0x20ComputedData.active" :c-style="tRectx0x20ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-7139.b2aebbaf2" class="smartRegulation-t-text-common-0-21"  :label="tTextCommonx0x21ComputedData.label" :editable="tTextCommonx0x21ComputedData.editable" :c-style="tTextCommonx0x21ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-d2e5.fda5ff088" class="smartRegulation-t-text-common-0-22"  :label="tTextCommonx0x22ComputedData.label" :editable="tTextCommonx0x22ComputedData.editable" :c-style="tTextCommonx0x22ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-0e51.88f11b407" class="smartRegulation-t-text-common-0-23"  :label="tTextCommonx0x23ComputedData.label" :editable="tTextCommonx0x23ComputedData.editable" :c-style="tTextCommonx0x23ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-b8fa.2157ef06" class="smartRegulation-t-text-common-0-24"  :label="tTextCommonx0x24ComputedData.label" :editable="tTextCommonx0x24ComputedData.editable" :c-style="tTextCommonx0x24ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-3406.e29e50e8c" class="smartRegulation-t-text-common-0-25"  :label="tTextCommonx0x25ComputedData.label" :editable="tTextCommonx0x25ComputedData.editable" :c-style="tTextCommonx0x25ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-1f95.4f88b74e7" class="smartRegulation-t-rect-0-26"  :tip="tRectx0x26ComputedData.tip" :label="tRectx0x26ComputedData.label" :active="tRectx0x26ComputedData.active" :c-style="tRectx0x26ComputedData.cStyle">` +
`</t-rect>` +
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
            default: {"width":"590px","height":"192px","left":"0px","top":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 100%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"192px","left":"0px","top":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 100%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"553px","height":"84px","backgroundImage":"var(--jsc-right-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"19px","top":"147px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"553px","height":"84px","backgroundImage":"var(--jsc-right-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"19px","top":"147px"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"66px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"66px","animationName":""}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"158px","top":"66px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"158px","top":"66px","animationName":""}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"300px","top":"66px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"300px","top":"66px","animationName":""}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"442px","top":"66px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"62px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-zb-bgc-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"442px","top":"66px","animationName":""}}}, 
 },
},
tRectx0x6: {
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
tRectx0x7: {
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
tRectx0x8: {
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
tRectx0x9: {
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
tHighLightTextx0x10: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"16px","top":"98px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"13692","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"16px","top":"98px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x11: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"38px","top":"198px","textAlign":"left","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"总数 ","styleName":"style3"},{"text":"5575","styleName":"style2"},{"text":" 件","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-blue)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"38px","top":"198px","textAlign":"left","animationName":""}}}, 
 },
},
tHighLightTextx0x12: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"164px","top":"198px","textAlign":"left","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"办结","styleName":"style3"},{"text":" 5427 ","styleName":"style2"},{"text":" 件","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"164px","top":"198px","textAlign":"left","animationName":""}}}, 
 },
},
tHighLightTextx0x13: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"289px","top":"198px","textAlign":"left","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"阶段性办结","styleName":"style3"},{"text":" 148","styleName":"style2"},{"text":" 个","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"289px","top":"198px","textAlign":"left","animationName":""}}}, 
 },
},
tHighLightTextx0x14: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"433px","top":"198px","textAlign":"left","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"已销号","styleName":"style3"},{"text":" 5310 ","styleName":"style2"},{"text":" 个","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"433px","top":"198px","textAlign":"left","animationName":""}}}, 
 },
},
tHighLightTextx0x15: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"158px","top":"98px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"3384","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"158px","top":"98px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x16: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"300px","top":"98px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"13692","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"300px","top":"98px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x17: {
defaultStyle: {
            default: {"width":"134px","height":"20px","position":"unset","left":"442px","top":"98px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"50366","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"134px","height":"20px","position":"unset","left":"442px","top":"98px","textAlign":"center","animationName":""}}}, 
 },
},
tTextCommonx0x18: {
defaultStyle: {
            default: {"width":"570px","height":"52px","color":"#ffffff","top":"0px","left":"20px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","lineHeight":"52px","fontSize":"30px","fontFamily":"优设标题黑"},
            
            },
 default: { 
 
label:"智慧监管",
editable:false,
cStyle:{"wrapper":{"default":{"width":"570px","height":"52px","color":"#ffffff","top":"0px","left":"20px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","lineHeight":"52px","fontSize":"30px","fontFamily":"优设标题黑"}}}, 
 },
},
tTextCommonx0x19: {
defaultStyle: {
            default: {"width":"120px","height":"20px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","textAlign":"right","position":"unset","left":"447px","top":"28px"},
            
            },
 default: { 
 
label:"截至2025-09",
editable:false,
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","textAlign":"right","position":"unset","left":"447px","top":"28px"}}}, 
 },
},
tRectx0x20: {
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
tTextCommonx0x21: {
defaultStyle: {
            default: {"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"16px","top":"75px","animationName":""},
            
            },
 default: { 
 
label:"累计发证总量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"16px","top":"75px","animationName":""}}}, 
 },
},
tTextCommonx0x22: {
defaultStyle: {
            default: {"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"158px","top":"75px","animationName":""},
            
            },
 default: { 
 
label:"重点管理数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"158px","top":"75px","animationName":""}}}, 
 },
},
tTextCommonx0x23: {
defaultStyle: {
            default: {"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"300px","top":"75px","animationName":""},
            
            },
 default: { 
 
label:"简化管理数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"300px","top":"75px","animationName":""}}}, 
 },
},
tTextCommonx0x24: {
defaultStyle: {
            default: {"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"442px","top":"75px","animationName":""},
            
            },
 default: { 
 
label:"登记管理数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"134px","height":"19px","color":"var(--skin-font-color)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"442px","top":"75px","animationName":""}}}, 
 },
},
tTextCommonx0x25: {
defaultStyle: {
            default: {"width":"300px","height":"19px","color":"var(--skin-font-color)","fontSize":"16px","fontWeight":"700","position":"unset","left":"38px","top":"160px"},
            
            },
 default: { 
 
label:"第三轮中央生态环境保护督察信访件进展",
editable:false,
cStyle:{"wrapper":{"default":{"width":"300px","height":"19px","color":"var(--skin-font-color)","fontSize":"16px","fontWeight":"700","position":"unset","left":"38px","top":"160px"}}}, 
 },
},
tRectx0x26: {
defaultStyle: {
            default: {"width":"511px","height":"1px","position":"unset","left":"39px","top":"189px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":" rgba(255, 255, 255, 0.5)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"511px","height":"1px","position":"unset","left":"39px","top":"189px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":" rgba(255, 255, 255, 0.5)"}}}, 
 },
},
});
 function handleWindowResize() {
                            setPageScale('t-l-c-smartRegulation', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-smartRegulation', global.appScaleMode, 'normal');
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

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tHighLightTextx0x10ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x10.default, componentState.tHighLightTextx0x10?.[state.screenSize]));

 const tHighLightTextx0x11ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x11.default, componentState.tHighLightTextx0x11?.[state.screenSize]));

 const tHighLightTextx0x12ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x12.default, componentState.tHighLightTextx0x12?.[state.screenSize]));

 const tHighLightTextx0x13ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x13.default, componentState.tHighLightTextx0x13?.[state.screenSize]));

 const tHighLightTextx0x14ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x14.default, componentState.tHighLightTextx0x14?.[state.screenSize]));

 const tHighLightTextx0x15ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x15.default, componentState.tHighLightTextx0x15?.[state.screenSize]));

 const tHighLightTextx0x16ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x16.default, componentState.tHighLightTextx0x16?.[state.screenSize]));

 const tHighLightTextx0x17ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x17.default, componentState.tHighLightTextx0x17?.[state.screenSize]));

 const tTextCommonx0x18ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x18.default, componentState.tTextCommonx0x18?.[state.screenSize]));

 const tTextCommonx0x19ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x19.default, componentState.tTextCommonx0x19?.[state.screenSize]));

 const tRectx0x20ComputedData = computed(() => _.merge({}, componentState.tRectx0x20.default, componentState.tRectx0x20?.[state.screenSize]));

 const tTextCommonx0x21ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x21.default, componentState.tTextCommonx0x21?.[state.screenSize]));

 const tTextCommonx0x22ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x22.default, componentState.tTextCommonx0x22?.[state.screenSize]));

 const tTextCommonx0x23ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x23.default, componentState.tTextCommonx0x23?.[state.screenSize]));

 const tTextCommonx0x24ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x24.default, componentState.tTextCommonx0x24?.[state.screenSize]));

 const tTextCommonx0x25ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x25.default, componentState.tTextCommonx0x25?.[state.screenSize]));

 const tRectx0x26ComputedData = computed(() => _.merge({}, componentState.tRectx0x26.default, componentState.tRectx0x26?.[state.screenSize]));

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
tRectx0x9ComputedData,
tHighLightTextx0x10ComputedData,
tHighLightTextx0x11ComputedData,
tHighLightTextx0x12ComputedData,
tHighLightTextx0x13ComputedData,
tHighLightTextx0x14ComputedData,
tHighLightTextx0x15ComputedData,
tHighLightTextx0x16ComputedData,
tHighLightTextx0x17ComputedData,
tTextCommonx0x18ComputedData,
tTextCommonx0x19ComputedData,
tRectx0x20ComputedData,
tTextCommonx0x21ComputedData,
tTextCommonx0x22ComputedData,
tTextCommonx0x23ComputedData,
tTextCommonx0x24ComputedData,
tTextCommonx0x25ComputedData,
tRectx0x26ComputedData,
};
},
};
