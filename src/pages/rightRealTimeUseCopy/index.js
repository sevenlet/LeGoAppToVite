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

import { TGradientShadowText, TRect, TRollingNumber, TText, TextUnit } from '@ths/design';
export default {components: {
  TGradientShadowText,
  TRect,
  TRollingNumber,
  TText,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-rightRealTimeUseCopy" class="t-l-c-rightRealTimeUseCopy" >` +
`<t-rect id="t-rect-2bc2.e85467dd9" class="rightRealTimeUse-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-3bc2.ab3cdfba9" class="rightRealTimeUse-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f585.cda758032" class="rightRealTimeUse-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4f5e.274e61d5f" class="rightRealTimeUse-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-525c.82970ba9f" class="rightRealTimeUse-t-text-0-5"  :label="tTextx0x5ComputedData.label" :editable="tTextx0x5ComputedData.editable" :c-style="tTextx0x5ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-361c.fe658e06a" class="rightRealTimeUse-t-rolling-number-0-6"  :number="replaceCssVariables(state.allData.RES_DOWNLOAD_NUM, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x6ComputedData.prefix" :suffix="tRollingNumberx0x6ComputedData.suffix" :animation-duration="tRollingNumberx0x6ComputedData.animationDuration" :c-style="tRollingNumberx0x6ComputedData.cStyle">` +
`</t-rolling-number>` +
`<t-rect id="t-rect-a295.45449621b" class="rightRealTimeUse-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-23e4.0039c1982" class="rightRealTimeUse-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-595d.1dbf7f692" class="rightRealTimeUse-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c80c.c268ae974" class="rightRealTimeUse-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="tRectx0x10ComputedData.label" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-a246.0e82893c2" class="rightRealTimeUse-t-text-0-11"  :label="tTextx0x11ComputedData.label" :editable="tTextx0x11ComputedData.editable" :c-style="tTextx0x11ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-981e.9c22adeab" class="rightRealTimeUse-t-rolling-number-0-12"  :number="replaceCssVariables(state.allData.SERVICE_NUM_TOTAL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x12ComputedData.prefix" :suffix="tRollingNumberx0x12ComputedData.suffix" :animation-duration="tRollingNumberx0x12ComputedData.animationDuration" :c-style="tRollingNumberx0x12ComputedData.cStyle">` +
`</t-rolling-number>` +
`<t-rect id="t-rect-dcb7.c5d32eceb" class="rightRealTimeUse-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7cbe.35371f77d" class="rightRealTimeUse-t-rect-0-14"  :tip="tRectx0x14ComputedData.tip" :label="tRectx0x14ComputedData.label" :active="tRectx0x14ComputedData.active" :c-style="tRectx0x14ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-8535.b9aa0c432" class="rightRealTimeUse-t-rect-0-15"  :tip="tRectx0x15ComputedData.tip" :label="tRectx0x15ComputedData.label" :active="tRectx0x15ComputedData.active" :c-style="tRectx0x15ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-e397.08945ec1b" class="rightRealTimeUse-t-rect-0-16"  :tip="tRectx0x16ComputedData.tip" :label="tRectx0x16ComputedData.label" :active="tRectx0x16ComputedData.active" :c-style="tRectx0x16ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-e053.ff3efc7fd" class="rightRealTimeUse-t-text-0-17"  :label="tTextx0x17ComputedData.label" :editable="tTextx0x17ComputedData.editable" :c-style="tTextx0x17ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-220f.62bdcca87" class="rightRealTimeUse-t-rolling-number-0-18"  :number="replaceCssVariables(state.allData.RES_ACCESS_NUM, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x18ComputedData.prefix" :suffix="tRollingNumberx0x18ComputedData.suffix" :animation-duration="tRollingNumberx0x18ComputedData.animationDuration" :c-style="tRollingNumberx0x18ComputedData.cStyle">` +
`</t-rolling-number>` +
`<t-rect id="t-rect-7539.a6207bb97" class="rightRealTimeUse-t-rect-0-19"  :tip="tRectx0x19ComputedData.tip" :label="tRectx0x19ComputedData.label" :active="tRectx0x19ComputedData.active" :c-style="tRectx0x19ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-40ae.4abf1a74c" class="rightRealTimeUse-t-rect-0-20"  :tip="tRectx0x20ComputedData.tip" :label="tRectx0x20ComputedData.label" :active="tRectx0x20ComputedData.active" :c-style="tRectx0x20ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7d08.367833672" class="rightRealTimeUse-t-rect-0-21"  :tip="tRectx0x21ComputedData.tip" :label="tRectx0x21ComputedData.label" :active="tRectx0x21ComputedData.active" :c-style="tRectx0x21ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-1671.62d4610cd" class="rightRealTimeUse-t-rect-0-22"  :tip="tRectx0x22ComputedData.tip" :label="tRectx0x22ComputedData.label" :active="tRectx0x22ComputedData.active" :c-style="tRectx0x22ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-fcf7.dae8c5037" class="rightRealTimeUse-t-text-0-23"  :label="tTextx0x23ComputedData.label" :editable="tTextx0x23ComputedData.editable" :c-style="tTextx0x23ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-d546.fd6eaad6b" class="rightRealTimeUse-t-rolling-number-0-24"  :number="replaceCssVariables(state.allData.CALL_NUM, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x24ComputedData.prefix" :suffix="tRollingNumberx0x24ComputedData.suffix" :animation-duration="tRollingNumberx0x24ComputedData.animationDuration" :c-style="tRollingNumberx0x24ComputedData.cStyle">` +
`</t-rolling-number>` +
`<t-rect id="t-rect-2071.0999c6abb" class="rightRealTimeUse-t-rect-0-25"  :tip="tRectx0x25ComputedData.tip" :label="tRectx0x25ComputedData.label" :active="tRectx0x25ComputedData.active" :c-style="tRectx0x25ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-ea5a.c9c44f948" class="rightRealTimeUse-t-rect-0-26"  :tip="tRectx0x26ComputedData.tip" :label="tRectx0x26ComputedData.label" :active="tRectx0x26ComputedData.active" :c-style="tRectx0x26ComputedData.cStyle">` +
`</t-rect>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-e199.f357f64ad" class="rightRealTimeUse-t-gradient-shadow-text-0-27"  :label="tGradientShadowTextx0x27ComputedData.label" :c-style="tGradientShadowTextx0x27ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x27ComputedData.shadowStyle" @click="onclick1741832244709">` +
`</t-gradient-shadow-text>` +
`<t-text-unit id="t-text-unit-f1a5.ee704a38f" class="rightRealTimeUse-t-text-unit-0-28"  :c-style="tTextUnitx0x28ComputedData.cStyle" :justify="tTextUnitx0x28ComputedData.justify" :align="tTextUnitx0x28ComputedData.align" :content="tTextUnitx0x28ComputedData.content" :unit="replaceCssVariables(state.showTime, global?.theme || global?.activeTheme || '默认主题')" :show-overflow-tooltip="tTextUnitx0x28ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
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
   timer: {},
   showTime: "",
   timeSecond: 0,
   MONITORTIME: "",
   allData: {"RES_ACCESS_NUM":0,"RES_DOWNLOAD_NUM":0,"CALL_NUM":0,"SERVICE_NUM":0,"SERVICE_NUM_TOTAL":0},
   tabSelect: "sthjt",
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
tRectx0x1: {
defaultStyle: {
            default: {"width":"73px","height":"73px","position":"unset","left":"208px","top":"80px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"73px","height":"73px","position":"unset","left":"208px","top":"80px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"229px","top":"94px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom1deb741bd67ef","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"229px","top":"94px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom1deb741bd67ef","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"224px","top":"89px","backgroundImage":"var(--t-real-time-use-resource-download-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"224px","top":"89px","backgroundImage":"var(--t-real-time-use-resource-download-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"131px","height":"78px","position":"unset","left":"275px","top":"83px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"131px","height":"78px","position":"unset","left":"275px","top":"83px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x5: {
defaultStyle: {
            default: {"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"286px","top":"96px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"},
            
            },
 default: { 
 
label:"资源下载量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"286px","top":"96px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"}}}, 
 },
},
tRollingNumberx0x6: {
defaultStyle: {
            default: {"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"287px","top":"118px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"287px","top":"118px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px","width":"0px"}},"number":{"default":{"width":"12px","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"24px","fontWeight":"400","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"24px"}},"suffix":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)","fontWeight":"400","lineHeight":"14px","display":"block"}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"73px","height":"73px","position":"unset","left":"208px","top":"173px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"73px","height":"73px","position":"unset","left":"208px","top":"173px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"229px","top":"187px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"customa506ea48efdf","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"229px","top":"187px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"customa506ea48efdf","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"224px","top":"182px","backgroundImage":"var(--t-real-time-use-service-data-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"224px","top":"182px","backgroundImage":"var(--t-real-time-use-service-data-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"131px","height":"78px","position":"unset","left":"275px","top":"176px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"131px","height":"78px","position":"unset","left":"275px","top":"176px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x11: {
defaultStyle: {
            default: {"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"286px","top":"189px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"},
            
            },
 default: { 
 
label:"服务数据量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"286px","top":"189px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"}}}, 
 },
},
tRollingNumberx0x12: {
defaultStyle: {
            default: {"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"287px","top":"211px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"条",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"287px","top":"211px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px","width":"0px"}},"number":{"default":{"width":"12px","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"24px","fontWeight":"400","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"24px"}},"suffix":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)","fontWeight":"400","lineHeight":"14px","display":"block"}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"73px","height":"73px","position":"unset","left":"-5px","top":"80px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"73px","height":"73px","position":"unset","left":"-5px","top":"80px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x14: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"16px","top":"94px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom2c8d8519084bc","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"16px","top":"94px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom2c8d8519084bc","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x15: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"11px","top":"89px","backgroundImage":"var(--t-real-time-use-resource-visit-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"11px","top":"89px","backgroundImage":"var(--t-real-time-use-resource-visit-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x16: {
defaultStyle: {
            default: {"width":"131px","height":"78px","position":"unset","left":"62px","top":"83px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"131px","height":"78px","position":"unset","left":"62px","top":"83px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x17: {
defaultStyle: {
            default: {"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"73px","top":"96px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"},
            
            },
 default: { 
 
label:"资源访问量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"73px","top":"96px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"}}}, 
 },
},
tRollingNumberx0x18: {
defaultStyle: {
            default: {"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"74px","top":"118px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"74px","top":"118px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px","width":"0px"}},"number":{"default":{"width":"12px","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"24px","fontWeight":"400","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"24px"}},"suffix":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)","fontWeight":"400","lineHeight":"14px","display":"block"}}}, 
 },
},
tRectx0x19: {
defaultStyle: {
            default: {"width":"73px","height":"73px","position":"unset","left":"-6px","top":"173px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"73px","height":"73px","position":"unset","left":"-6px","top":"173px","backgroundImage":"var(--t-real-time-use-item-rotate-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x20: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"15px","top":"187px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom458e08e033fd4","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"15px","top":"187px","backgroundImage":"var(--t-real-time-use-rotate-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom458e08e033fd4","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x21: {
defaultStyle: {
            default: {"width":"40px","height":"40px","position":"unset","left":"10px","top":"182px","backgroundImage":"var(--t-real-time-use-interface-use-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"40px","position":"unset","left":"10px","top":"182px","backgroundImage":"var(--t-real-time-use-interface-use-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x22: {
defaultStyle: {
            default: {"width":"131px","height":"78px","position":"unset","left":"61px","top":"176px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"131px","height":"78px","position":"unset","left":"61px","top":"176px","backgroundImage":"var(--t-real-time-use-item-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x23: {
defaultStyle: {
            default: {"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"72px","top":"189px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"},
            
            },
 default: { 
 
label:"接口调用次数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"117px","height":"16px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"72px","top":"189px","fontSize":"14px","lineHeight":"16px","marginLeft":"0px","marginRight":"10px","position":"unset","letterSpacing":"0.5px","textAlign":"center"}}}, 
 },
},
tRollingNumberx0x24: {
defaultStyle: {
            default: {"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"73px","top":"211px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"次",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"114px","height":"24px","position":"unset","left":"73px","top":"211px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center"}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px","width":"0px"}},"number":{"default":{"width":"12px","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"24px","fontWeight":"400","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"24px"}},"suffix":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)","fontWeight":"400","lineHeight":"14px","display":"block"}}}, 
 },
},
tRectx0x25: {
defaultStyle: {
            default: {"width":"400px","height":"50px","position":"unset","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"","backgroundColor":"rgba(23, 62, 228, 0)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"50px","position":"unset","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"","backgroundColor":"rgba(23, 62, 228, 0)"}}}, 
 },
},
tRectx0x26: {
defaultStyle: {
            default: {"width":"118px","height":"45px","position":"unset","left":"9px","top":"5px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2024-11-27/f16083ce0e5e4eddb8df49cce653f0e2.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"custom7a277f6019b42","animationDuration":"3s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"normal"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"118px","height":"45px","position":"unset","left":"9px","top":"5px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2024-11-27/f16083ce0e5e4eddb8df49cce653f0e2.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"custom7a277f6019b42","animationDuration":"3s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"normal"}}}, 
 },
},
tGradientShadowTextx0x27: {
defaultStyle: {
            default: {"width":"135px","height":"31px","position":"unset","left":"40px","top":"15px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-17/c72e2668a7de449bb18182809dbd87ab.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 16px","-webkit-mask-size":"","backgroundPosition":"100% 7px","-webkit-mask-position":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"实时用动态",
cStyle:{"wrapper":{"default":{"width":"135px","height":"31px","position":"unset","left":"40px","top":"15px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-17/c72e2668a7de449bb18182809dbd87ab.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 16px","-webkit-mask-size":"","backgroundPosition":"100% 7px","-webkit-mask-position":"","cursor":"pointer"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tTextUnitx0x28: {
defaultStyle: {
            default: {"width":"211px","height":"20px","top":"19px","left":"179px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"211px","height":"20px","top":"19px","left":"179px","position":"unset"}},"text":{"default":{"fontSize":"14px","lineHeight":"20px","color":"rgba(255, 255, 255, 0.7)"}},"unit":{"default":{"color":"var(--t-color-text-green)","fontSize":"14px","lineHeight":"20px"}}},
justify:"flex-end",
align:"flex-end",
content:"当前时间：",
unit:"",
showOverflowTooltip:true, 
 },
},
});
const setRealTimeTask = () => {
state.timer = setInterval(function(){
  state.showTime = dateFormate();
  console.log('当前时间:',state.showTime);
  state.timeSecond += 1;
  if(state.timeSecond >= 5){
    state.MONITORTIME = dateFormate(true);
    state.timeSecond = 0;
  }
},1000);
console.log('timerrrrr');
console.log(state.timer);

};
const dateFormate = (sec) => {
const date = new Date();
var year = date.getFullYear();
var month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
var day = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
var minutes =
  date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
var seconds =
  date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
  var result = year + "." + month + "." + day + " " + hours + ":" + minutes;
  if(sec){
    result += ":" + seconds;
  }
  return result;

};
const clearTimer = () => {
// 清除定时器
console.log('清除定时器----');
console.log(state.timer);
clearInterval(state.timer);
console.log(state.timer);
};
const onclick1741832244709 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'showPopComponent',
                    value:'realTimePopComponent',
                    data: {
                      showPopComponent: 'realTimePopComponent'
                    },
                  });
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'showPop',
                    value:true,
                    data: {
                      showPop: true
                    },
                  });
};
// 接口函数
const getAllData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"83bd2857dcfeeb9328454890f37f404f","MONITORTIME":state.MONITORTIME},}).then((res) => {
     // 成功的操作
     if (res?.data?.data) {
  const data = res.data.data;
  for (let key in state.allData) {
    if (data.hasOwnProperty(key)) {
      state.allData[key] = data[key] || 0;
    }
  }
  console.log(state.allData);
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [state.MONITORTIME], () => {
getAllData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getAllData();
 function handleWindowResize() {
                            setPageScale('t-l-c-rightRealTimeUseCopy', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
setRealTimeTask();
onUnmounted(() => {
// 页面离开时的操作
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
// 执行自定义方法
clearTimer();
});
onMounted(() => {
setPageScale('t-l-c-rightRealTimeUseCopy', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tTextx0x5ComputedData = computed(() => _.merge({}, componentState.tTextx0x5.default, componentState.tTextx0x5?.[state.screenSize]));

 const tRollingNumberx0x6ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x6.default, componentState.tRollingNumberx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tTextx0x11ComputedData = computed(() => _.merge({}, componentState.tTextx0x11.default, componentState.tTextx0x11?.[state.screenSize]));

 const tRollingNumberx0x12ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x12.default, componentState.tRollingNumberx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tRectx0x14ComputedData = computed(() => _.merge({}, componentState.tRectx0x14.default, componentState.tRectx0x14?.[state.screenSize]));

 const tRectx0x15ComputedData = computed(() => _.merge({}, componentState.tRectx0x15.default, componentState.tRectx0x15?.[state.screenSize]));

 const tRectx0x16ComputedData = computed(() => _.merge({}, componentState.tRectx0x16.default, componentState.tRectx0x16?.[state.screenSize]));

 const tTextx0x17ComputedData = computed(() => _.merge({}, componentState.tTextx0x17.default, componentState.tTextx0x17?.[state.screenSize]));

 const tRollingNumberx0x18ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x18.default, componentState.tRollingNumberx0x18?.[state.screenSize]));

 const tRectx0x19ComputedData = computed(() => _.merge({}, componentState.tRectx0x19.default, componentState.tRectx0x19?.[state.screenSize]));

 const tRectx0x20ComputedData = computed(() => _.merge({}, componentState.tRectx0x20.default, componentState.tRectx0x20?.[state.screenSize]));

 const tRectx0x21ComputedData = computed(() => _.merge({}, componentState.tRectx0x21.default, componentState.tRectx0x21?.[state.screenSize]));

 const tRectx0x22ComputedData = computed(() => _.merge({}, componentState.tRectx0x22.default, componentState.tRectx0x22?.[state.screenSize]));

 const tTextx0x23ComputedData = computed(() => _.merge({}, componentState.tTextx0x23.default, componentState.tTextx0x23?.[state.screenSize]));

 const tRollingNumberx0x24ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x24.default, componentState.tRollingNumberx0x24?.[state.screenSize]));

 const tRectx0x25ComputedData = computed(() => _.merge({}, componentState.tRectx0x25.default, componentState.tRectx0x25?.[state.screenSize]));

 const tRectx0x26ComputedData = computed(() => _.merge({}, componentState.tRectx0x26.default, componentState.tRectx0x26?.[state.screenSize]));

 const tGradientShadowTextx0x27ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x27.default, componentState.tGradientShadowTextx0x27?.[state.screenSize]));

 const tTextUnitx0x28ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x28.default, componentState.tTextUnitx0x28?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tRectx0x1ComputedData,
tRectx0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tTextx0x5ComputedData,
tRollingNumberx0x6ComputedData,
tRectx0x7ComputedData,
tRectx0x8ComputedData,
tRectx0x9ComputedData,
tRectx0x10ComputedData,
tTextx0x11ComputedData,
tRollingNumberx0x12ComputedData,
tRectx0x13ComputedData,
tRectx0x14ComputedData,
tRectx0x15ComputedData,
tRectx0x16ComputedData,
tTextx0x17ComputedData,
tRollingNumberx0x18ComputedData,
tRectx0x19ComputedData,
tRectx0x20ComputedData,
tRectx0x21ComputedData,
tRectx0x22ComputedData,
tTextx0x23ComputedData,
tRollingNumberx0x24ComputedData,
tRectx0x25ComputedData,
tRectx0x26ComputedData,
tGradientShadowTextx0x27ComputedData,
tTextUnitx0x28ComputedData,
onclick1741832244709,
};
},
};
