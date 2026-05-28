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

import { TCol, TRect, TRow } from '@ths/design';
export default {components: {
  TCol,
  TRect,
  TRow,
},


template: 
`<div id="t-l-c-dialogTitle" class="t-l-c-dialogTitle" >` +
`<t-rect id="t-rect-56ab.4c756f614" class="dialogTitle-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7313.f94d9ea5c" class="dialogTitle-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-0f99.a95eabfc2" class="dialogTitle-t-row-0-3"  :c-style="tRowx0x3ComputedData.cStyle" :gutter="tRowx0x3ComputedData.gutter" :justify="tRowx0x3ComputedData.justify" :align="tRowx0x3ComputedData.align">` +
`<t-col id="t-col-f894.3cf0569e8" class="dialogTitle-t-col-0-3-0"  :span="tColx0x3x0ComputedData.span" :offset="tColx0x3x0ComputedData.offset" :push="tColx0x3x0ComputedData.push" :pull="tColx0x3x0ComputedData.pull" :c-style="tColx0x3x0ComputedData.cStyle">` +
`<t-rect id="t-rect-47d2.3ef9d78fc" class="dialogTitle-t-rect-0-3-0-0"  :tip="tRectx0x3x0x0ComputedData.tip" :label="tRectx0x3x0x0ComputedData.label" :active="tRectx0x3x0x0ComputedData.active" :c-style="tRectx0x3x0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-937f.7147103a6" class="dialogTitle-t-rect-0-3-0-1"  :tip="tRectx0x3x0x1ComputedData.tip" :label="tRectx0x3x0x1ComputedData.label" :active="tRectx0x3x0x1ComputedData.active" :c-style="tRectx0x3x0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-d1cd.a20ac10f8" class="dialogTitle-t-rect-0-3-0-2"  :tip="tRectx0x3x0x2ComputedData.tip" :label="tRectx0x3x0x2ComputedData.label" :active="tRectx0x3x0x2ComputedData.active" :c-style="tRectx0x3x0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-40fb.0e913dee2" class="dialogTitle-t-rect-0-3-0-3"  :tip="tRectx0x3x0x3ComputedData.tip" :label="tRectx0x3x0x3ComputedData.label" :active="tRectx0x3x0x3ComputedData.active" :c-style="tRectx0x3x0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-1c6c.54bdbd4d4" class="dialogTitle-t-rect-0-3-0-4"  :tip="tRectx0x3x0x4ComputedData.tip" :label="tRectx0x3x0x4ComputedData.label" :active="tRectx0x3x0x4ComputedData.active" :c-style="tRectx0x3x0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-0e57.e387ece7c" class="dialogTitle-t-rect-0-3-0-5"  :tip="tRectx0x3x0x5ComputedData.tip" :label="tRectx0x3x0x5ComputedData.label" :active="tRectx0x3x0x5ComputedData.active" :c-style="tRectx0x3x0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-0632.1e2813402" class="dialogTitle-t-rect-0-3-0-6"  :tip="tRectx0x3x0x6ComputedData.tip" :label="tRectx0x3x0x6ComputedData.label" :active="tRectx0x3x0x6ComputedData.active" :c-style="tRectx0x3x0x6ComputedData.cStyle">` +
`</t-rect>` +
`</t-col>` +
`</t-row>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-rect-56ab.4c756f614":{"attributeName":"tRectx0x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-7313.f94d9ea5c":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-4264.068cf23a":{"attributeName":"tRectx0x2"},"t-row-0f99.a95eabfc2":{"attributeName":"tRowx0x3","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-f894.3cf0569e8":{"attributeName":"tColx0x3x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-47d2.3ef9d78fc":{"attributeName":"tRectx0x3x0x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-937f.7147103a6":{"attributeName":"tRectx0x3x0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-d1cd.a20ac10f8":{"attributeName":"tRectx0x3x0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-40fb.0e913dee2":{"attributeName":"tRectx0x3x0x3","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-1c6c.54bdbd4d4":{"attributeName":"tRectx0x3x0x4","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-0e57.e387ece7c":{"attributeName":"tRectx0x3x0x5","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-0632.1e2813402":{"attributeName":"tRectx0x3x0x6","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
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
            default: {"width":"100%","height":"31px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","-webkit-mask-image":"","-webkit-mask-position":"","-webkit-mask-repeat":"","-webkit-mask-size":"","backgroundImage":"","backgroundPosition":"","backgroundRepeat":"","backgroundSize":"","position":"unset","left":"36px","top":"1px","animationName":"","background":"var(--business-title-second-bg)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"31px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","-webkit-mask-image":"","-webkit-mask-position":"","-webkit-mask-repeat":"","-webkit-mask-size":"","backgroundImage":"","backgroundPosition":"","backgroundRepeat":"","backgroundSize":"","position":"unset","left":"36px","top":"1px","animationName":"","background":"var(--business-title-second-bg)"}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"41px","height":"36px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2024-12-04/3b0d6f226d5f40619c1675b604ec5b04.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","top":"-2px","left":"-7px","position":"unset","animationName":"custom6123448937c6e,custom653e5cee1dd05","animationDuration":"1.5s,1.3s","animationTimingFunction":"ease-in,ease-in-out","animationDelay":"0s,0s","animationIterationCount":"infinite,infinite","animationDirection":"alternate,alternate-reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"41px","height":"36px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2024-12-04/3b0d6f226d5f40619c1675b604ec5b04.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","top":"-2px","left":"-7px","position":"unset","animationName":"custom6123448937c6e,custom653e5cee1dd05","animationDuration":"1.5s,1.3s","animationTimingFunction":"ease-in,ease-in-out","animationDelay":"0s,0s","animationIterationCount":"infinite,infinite","animationDirection":"alternate,alternate-reverse"}}}, 
 },
},
tRowx0x3: {
defaultStyle: {
            default: {"width":"100%","height":"32px","display":"flex","justifyContent":"right","alignItems":"end","left":"0px","top":"0px","paddingTop":"0px","paddingRight":"20px","position":"absolute"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"32px","display":"flex","justifyContent":"right","alignItems":"end","left":"0px","top":"0px","paddingTop":"0px","paddingRight":"20px","position":"absolute"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x3x0: {
defaultStyle: {
            default: {"width":"100px","height":"auto","display":"flex","justifyContent":"right","alignItems":"center","gap":"10px"},
            
            },
 default: { 
 
span:10,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100px","height":"auto","display":"flex","justifyContent":"right","alignItems":"center","gap":"10px"}}}, 
 },
},
tRectx0x3x0x0: {
defaultStyle: {
            default: {"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"481px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"481px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x3x0x1: {
defaultStyle: {
            default: {"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"502px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"0.5s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"502px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"0.5s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x3x0x2: {
defaultStyle: {
            default: {"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"523px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"1s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"523px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"1s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x3x0x3: {
defaultStyle: {
            default: {"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"544px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"1.5s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"544px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"1.5s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x3x0x4: {
defaultStyle: {
            default: {"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"565px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"2s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"565px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"2s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x3x0x5: {
defaultStyle: {
            default: {"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"586px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"2.5s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"586px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"2.5s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x3x0x6: {
defaultStyle: {
            default: {"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"607px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"3s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"13px","height":"24px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"linear-gradient(0deg,rgba(0, 183, 255, 0.49) 6.756756756756757%,rgba(0, 183, 255, 0) 100%)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"7px","left":"607px","transform":"perspective(0px) translate3d(0px, 0px, 0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      skewX(-36deg) skewY(0deg)\n      ","position":"unset","animationName":"opacity","animationDuration":"2s","animationTimingFunction":"ease-in-out","animationDelay":"3s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
});let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-dialogTitle', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-dialogTitle', global.appScaleMode, 'normal');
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

 const tRowx0x3ComputedData = computed(() => _.merge({}, componentState.tRowx0x3.default, componentState.tRowx0x3?.[state.screenSize]));

 const tColx0x3x0ComputedData = computed(() => _.merge({}, componentState.tColx0x3x0.default, componentState.tColx0x3x0?.[state.screenSize]));

 const tRectx0x3x0x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x3x0x0.default, componentState.tRectx0x3x0x0?.[state.screenSize]));

 const tRectx0x3x0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x3x0x1.default, componentState.tRectx0x3x0x1?.[state.screenSize]));

 const tRectx0x3x0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x3x0x2.default, componentState.tRectx0x3x0x2?.[state.screenSize]));

 const tRectx0x3x0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3x0x3.default, componentState.tRectx0x3x0x3?.[state.screenSize]));

 const tRectx0x3x0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x3x0x4.default, componentState.tRectx0x3x0x4?.[state.screenSize]));

 const tRectx0x3x0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x3x0x5.default, componentState.tRectx0x3x0x5?.[state.screenSize]));

 const tRectx0x3x0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x3x0x6.default, componentState.tRectx0x3x0x6?.[state.screenSize]));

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
tRectx0x0ComputedData,
tRectx0x1ComputedData,
tRowx0x3ComputedData,
tColx0x3x0ComputedData,
tRectx0x3x0x0ComputedData,
tRectx0x3x0x1ComputedData,
tRectx0x3x0x2ComputedData,
tRectx0x3x0x3ComputedData,
tRectx0x3x0x4ComputedData,
tRectx0x3x0x5ComputedData,
tRectx0x3x0x6ComputedData,
};
},
};
