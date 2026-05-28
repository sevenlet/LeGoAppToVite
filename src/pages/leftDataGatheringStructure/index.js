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

import { TRect, TRollingNumber, TRow, TText, TracePath } from '@ths/design';
export default {components: {
  TRect,
  TRollingNumber,
  TRow,
  TText,
  TracePath,
TTracePath: TracePath,
},


template: 
`<div id="t-l-c-leftDataGatheringStructure" class="t-l-c-leftDataGatheringStructure" >` +
`<t-rect id="t-rect-4b01.e5fdf9035" class="leftDataGatheringStructure-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-356e.6e00c5fcb" class="leftDataGatheringStructure-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-b59f.da59834a9" class="leftDataGatheringStructure-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-trace-path id="t-trace-path-b181.819fdc6a8" class="leftDataGatheringStructure-t-trace-path-0-3"  :c-style="tTracePathx0x3ComputedData.cStyle" :path="tTracePathx0x3ComputedData.path" :motion-trail-type="tTracePathx0x3ComputedData.motionTrailType" :basic-speed="tTracePathx0x3ComputedData.basicSpeed" :line-length="tTracePathx0x3ComputedData.lineLength" :line-width="tTracePathx0x3ComputedData.lineWidth" :gradient-list="tTracePathx0x3ComputedData.gradientList" :is-reverse="tTracePathx0x3ComputedData.isReverse">` +
`</t-trace-path>` +
`<t-trace-path id="t-trace-path-d803.1e45060e9" class="leftDataGatheringStructure-t-trace-path-0-4"  :c-style="tTracePathx0x4ComputedData.cStyle" :path="tTracePathx0x4ComputedData.path" :motion-trail-type="tTracePathx0x4ComputedData.motionTrailType" :basic-speed="tTracePathx0x4ComputedData.basicSpeed" :line-length="tTracePathx0x4ComputedData.lineLength" :line-width="tTracePathx0x4ComputedData.lineWidth" :gradient-list="tTracePathx0x4ComputedData.gradientList" :is-reverse="tTracePathx0x4ComputedData.isReverse">` +
`</t-trace-path>` +
`<t-text id="t-text-7e13.6f787897" class="leftDataGatheringStructure-t-text-0-5"  :label="tTextx0x5ComputedData.label" :editable="tTextx0x5ComputedData.editable" :c-style="tTextx0x5ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-690d.3bc395817" class="leftDataGatheringStructure-t-text-0-6"  :label="tTextx0x6ComputedData.label" :editable="tTextx0x6ComputedData.editable" :c-style="tTextx0x6ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-0c1e.3a8d802d6" class="leftDataGatheringStructure-t-text-0-7"  :label="tTextx0x7ComputedData.label" :editable="tTextx0x7ComputedData.editable" :c-style="tTextx0x7ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-6368.aa1db62af" class="leftDataGatheringStructure-t-text-0-8"  :label="tTextx0x8ComputedData.label" :editable="tTextx0x8ComputedData.editable" :c-style="tTextx0x8ComputedData.cStyle">` +
`</t-text>` +
`<t-row id="t-row-cdeb.2a60ff0fd" class="leftDataGatheringStructure-t-row-0-9"  :c-style="tRowx0x9ComputedData.cStyle" :gutter="tRowx0x9ComputedData.gutter" :justify="tRowx0x9ComputedData.justify" :align="tRowx0x9ComputedData.align">` +
`<t-text id="t-text-b72d.c009abb9b" class="leftDataGatheringStructure-t-text-0-9-0"  :label="tTextx0x9x0ComputedData.label" :editable="tTextx0x9x0ComputedData.editable" :c-style="tTextx0x9x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-8f04.3deb85d59" class="leftDataGatheringStructure-t-rolling-number-0-9-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_TBJSJHJ_DWCS, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x9x1ComputedData.prefix" :suffix="tRollingNumberx0x9x1ComputedData.suffix" :animation-duration="tRollingNumberx0x9x1ComputedData.animationDuration" :c-style="tRollingNumberx0x9x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-a6fb.e53da409d" class="leftDataGatheringStructure-t-row-0-10"  :c-style="tRowx0x10ComputedData.cStyle" :gutter="tRowx0x10ComputedData.gutter" :justify="tRowx0x10ComputedData.justify" :align="tRowx0x10ComputedData.align">` +
`<t-text id="t-text-6758.9e9d4ea53" class="leftDataGatheringStructure-t-text-0-10-0"  :label="tTextx0x10x0ComputedData.label" :editable="tTextx0x10x0ComputedData.editable" :c-style="tTextx0x10x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-b0ce.84e2db3f1" class="leftDataGatheringStructure-t-rolling-number-0-10-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_TBJSJZY, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x10x1ComputedData.prefix" :suffix="tRollingNumberx0x10x1ComputedData.suffix" :animation-duration="tRollingNumberx0x10x1ComputedData.animationDuration" :c-style="tRollingNumberx0x10x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-78e8.2050b8032" class="leftDataGatheringStructure-t-row-0-11"  :c-style="tRowx0x11ComputedData.cStyle" :gutter="tRowx0x11ComputedData.gutter" :justify="tRowx0x11ComputedData.justify" :align="tRowx0x11ComputedData.align">` +
`<t-text id="t-text-cc31.49bba8b58" class="leftDataGatheringStructure-t-text-0-11-0"  :label="tTextx0x11x0ComputedData.label" :editable="tTextx0x11x0ComputedData.editable" :c-style="tTextx0x11x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-cc4e.ecf12fbe8" class="leftDataGatheringStructure-t-rolling-number-0-11-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_SZDWSJZY, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x11x1ComputedData.prefix" :suffix="tRollingNumberx0x11x1ComputedData.suffix" :animation-duration="tRollingNumberx0x11x1ComputedData.animationDuration" :c-style="tRollingNumberx0x11x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-6442.2cc87b131" class="leftDataGatheringStructure-t-row-0-12"  :c-style="tRowx0x12ComputedData.cStyle" :gutter="tRowx0x12ComputedData.gutter" :justify="tRowx0x12ComputedData.justify" :align="tRowx0x12ComputedData.align">` +
`<t-text id="t-text-d381.4ef71bb5a" class="leftDataGatheringStructure-t-text-0-12-0"  :label="tTextx0x12x0ComputedData.label" :editable="tTextx0x12x0ComputedData.editable" :c-style="tTextx0x12x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-41a8.f9ecd78" class="leftDataGatheringStructure-t-rolling-number-0-12-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_SZDWSJHJ_DWCS, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x12x1ComputedData.prefix" :suffix="tRollingNumberx0x12x1ComputedData.suffix" :animation-duration="tRollingNumberx0x12x1ComputedData.animationDuration" :c-style="tRollingNumberx0x12x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-f7f9.64a344e77" class="leftDataGatheringStructure-t-row-0-13"  :c-style="tRowx0x13ComputedData.cStyle" :gutter="tRowx0x13ComputedData.gutter" :justify="tRowx0x13ComputedData.justify" :align="tRowx0x13ComputedData.align">` +
`<t-text id="t-text-d32b.d25199e36" class="leftDataGatheringStructure-t-text-0-13-0"  :label="tTextx0x13x0ComputedData.label" :editable="tTextx0x13x0ComputedData.editable" :c-style="tTextx0x13x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-bb5b.373f13272" class="leftDataGatheringStructure-t-rolling-number-0-13-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_STHJBSJHJ_DWCS, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x13x1ComputedData.prefix" :suffix="tRollingNumberx0x13x1ComputedData.suffix" :animation-duration="tRollingNumberx0x13x1ComputedData.animationDuration" :c-style="tRollingNumberx0x13x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-b1bf.0bb39fb59" class="leftDataGatheringStructure-t-row-0-14"  :c-style="tRowx0x14ComputedData.cStyle" :gutter="tRowx0x14ComputedData.gutter" :justify="tRowx0x14ComputedData.justify" :align="tRowx0x14ComputedData.align">` +
`<t-text id="t-text-aaab.e5409fb92" class="leftDataGatheringStructure-t-text-0-14-0"  :label="tTextx0x14x0ComputedData.label" :editable="tTextx0x14x0ComputedData.editable" :c-style="tTextx0x14x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-b17e.8d54d4dc" class="leftDataGatheringStructure-t-rolling-number-0-14-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_STHJBSJZY, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x14x1ComputedData.prefix" :suffix="tRollingNumberx0x14x1ComputedData.suffix" :animation-duration="tRollingNumberx0x14x1ComputedData.animationDuration" :c-style="tRollingNumberx0x14x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-d4c0.e365a073d" class="leftDataGatheringStructure-t-row-0-15"  :c-style="tRowx0x15ComputedData.cStyle" :gutter="tRowx0x15ComputedData.gutter" :justify="tRowx0x15ComputedData.justify" :align="tRowx0x15ComputedData.align">` +
`<t-text id="t-text-a22a.c42b05ad6" class="leftDataGatheringStructure-t-text-0-15-0"  :label="tTextx0x15x0ComputedData.label" :editable="tTextx0x15x0ComputedData.editable" :c-style="tTextx0x15x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-f5b9.6f06a6e62" class="leftDataGatheringStructure-t-rolling-number-0-15-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_SZSJHJ_DWCS, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x15x1ComputedData.prefix" :suffix="tRollingNumberx0x15x1ComputedData.suffix" :animation-duration="tRollingNumberx0x15x1ComputedData.animationDuration" :c-style="tRollingNumberx0x15x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-1498.b3eb8f486" class="leftDataGatheringStructure-t-row-0-16"  :c-style="tRowx0x16ComputedData.cStyle" :gutter="tRowx0x16ComputedData.gutter" :justify="tRowx0x16ComputedData.justify" :align="tRowx0x16ComputedData.align">` +
`<t-text id="t-text-17e5.56fa1bee4" class="leftDataGatheringStructure-t-text-0-16-0"  :label="tTextx0x16x0ComputedData.label" :editable="tTextx0x16x0ComputedData.editable" :c-style="tTextx0x16x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-e09b.77c7cd26d" class="leftDataGatheringStructure-t-rolling-number-0-16-1"  :number="replaceCssVariables(state.dataAggregateAll.SJHJ_SZSJZY, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x16x1ComputedData.prefix" :suffix="tRollingNumberx0x16x1ComputedData.suffix" :animation-duration="tRollingNumberx0x16x1ComputedData.animationDuration" :c-style="tRollingNumberx0x16x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-rect id="t-rect-634d.cf626b212" class="leftDataGatheringStructure-t-rect-0-17"  :tip="tRectx0x17ComputedData.tip" :label="tRectx0x17ComputedData.label" :active="tRectx0x17ComputedData.active" :c-style="tRectx0x17ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-6d3e.cd11f79ba" class="leftDataGatheringStructure-t-row-0-18"  :c-style="tRowx0x18ComputedData.cStyle" :gutter="tRowx0x18ComputedData.gutter" :justify="tRowx0x18ComputedData.justify" :align="tRowx0x18ComputedData.align">` +
`<t-rolling-number id="t-rolling-number-4c64.afc18090a" class="leftDataGatheringStructure-t-rolling-number-0-18-0"  :number="replaceCssVariables(state.dataAggregateAll.QFWHJ_TOTAL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x18x0ComputedData.prefix" :suffix="tRollingNumberx0x18x0ComputedData.suffix" :animation-duration="tRollingNumberx0x18x0ComputedData.animationDuration" :c-style="tRollingNumberx0x18x0ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-text id="t-text-596c.1f2e22a95" class="leftDataGatheringStructure-t-text-0-19"  :label="tTextx0x19ComputedData.label" :editable="tTextx0x19ComputedData.editable" :c-style="tTextx0x19ComputedData.cStyle">` +
`</t-text>` +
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
   tabSelect: "1",
   dataAggregateAll: {"SJHJ_TBJSJHJ_DWCS":0,"SJHJ_TBJSJZY":0,"SJHJ_STHJBSJHJ_DWCS":0,"SJHJ_STHJBSJZY":0,"SJHJ_SZDWSJHJ_DWCS":0,"SJHJ_SZDWSJZY":0,"SJHJ_SZSJHJ_DWCS":0,"SJHJ_SZSJZY":0,"QFWHJ_TOTAL":0},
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
            default: {"width":"400px","height":"197px","left":"2px","position":"unset","top":"65px","backgroundImage":"var(--t-data-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"197px","left":"2px","position":"unset","top":"65px","backgroundImage":"var(--t-data-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"180px","height":"180px","left":"114px","position":"unset","top":"74px","animationName":"","backgroundImage":"var(--t-data-dq)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","opacity":"50% !important"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"180px","height":"180px","left":"114px","position":"unset","top":"74px","animationName":"","backgroundImage":"var(--t-data-dq)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","opacity":"50% !important"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"148px","height":"148px","left":"130px","position":"unset","top":"90px","animationName":"customa8be6ee4de199,custom809350a3f84c","backgroundImage":"var(--t-data-xq)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationDuration":"2s,20s","animationTimingFunction":"linear,linear","animationDelay":"0s,0s","animationIterationCount":"infinite,infinite","animationDirection":"normal,normal"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"148px","height":"148px","left":"130px","position":"unset","top":"90px","animationName":"customa8be6ee4de199,custom809350a3f84c","backgroundImage":"var(--t-data-xq)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationDuration":"2s,20s","animationTimingFunction":"linear,linear","animationDelay":"0s,0s","animationIterationCount":"infinite,infinite","animationDirection":"normal,normal"}}}, 
 },
},
tTracePathx0x3: {
defaultStyle: {
            default: {"width":"47px","height":"150px","position":"unset","left":"155px","top":"101px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"47px","height":"150px","position":"unset","left":"155px","top":"101px","animationName":""}}},
path:"M46.5,0L0,17.5L0,110.5L46.5,127L46.5,0Z ",
motionTrailType:"yunsu",
basicSpeed:5,
lineLength:50,
lineWidth:1,
gradientList:[{"point":0,"color":"rgba(255, 255, 255, 0)"},{"point":1,"color":"rgba(255, 255, 255, 1)"}],
isReverse:false, 
 },
},
tTracePathx0x4: {
defaultStyle: {
            default: {"width":"74px","height":"150px","position":"unset","left":"202px","top":"101px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"74px","height":"150px","position":"unset","left":"202px","top":"101px","animationName":""}}},
path:"M46.5,110.5L46.5,17.5L0,0L0,127L46.5,110.5Z ",
motionTrailType:"yunsu",
basicSpeed:5,
lineLength:50,
lineWidth:1,
gradientList:[{"point":0,"color":"rgba(255, 255, 255, 0)"},{"point":1,"color":"rgba(255, 255, 255, 1)"}],
isReverse:false, 
 },
},
tTextx0x5: {
defaultStyle: {
            default: {"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"72px","left":"2px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
label:"环境厅本级",
editable:false,
cStyle:{"wrapper":{"default":{"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"72px","left":"2px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tTextx0x6: {
defaultStyle: {
            default: {"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"178px","left":"2px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
label:"外委办厅局",
editable:false,
cStyle:{"wrapper":{"default":{"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"178px","left":"2px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tTextx0x7: {
defaultStyle: {
            default: {"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"72px","left":"288px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
label:"生态环境部",
editable:false,
cStyle:{"wrapper":{"default":{"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"72px","left":"288px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tTextx0x8: {
defaultStyle: {
            default: {"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"178px","left":"288px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
label:"市环境局",
editable:false,
cStyle:{"wrapper":{"default":{"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"178px","left":"288px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tRowx0x9: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"13px","top":"96px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"13px","top":"96px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x9x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1310.3829294840496px","top":"-66.04670206705725px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"部门",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1310.3829294840496px","top":"-66.04670206705725px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x9x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1052px","top":"-233px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1052px","top":"-233px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRowx0x10: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"13px","top":"122px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"13px","top":"122px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x10x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1320.3829294840496px","top":"-56.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"数据",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1320.3829294840496px","top":"-56.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x10x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1062px","top":"-223px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"类",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1062px","top":"-223px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRowx0x11: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"13px","top":"228px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"13px","top":"228px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x11x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1330.3829294840496px","top":"-46.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"数据",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1330.3829294840496px","top":"-46.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x11x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1072px","top":"-213px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"类",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1072px","top":"-213px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRowx0x12: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"13px","top":"202px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"13px","top":"202px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x12x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1320.3829294840496px","top":"-56.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"部门",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1320.3829294840496px","top":"-56.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x12x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1062px","top":"-223px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1062px","top":"-223px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"400","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRowx0x13: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"299px","top":"96px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"299px","top":"96px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x13x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1320.3829294840496px","top":"-56.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"科室",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1320.3829294840496px","top":"-56.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x13x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1062px","top":"-223px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1062px","top":"-223px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRowx0x14: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"299px","top":"122px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"299px","top":"122px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x14x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1330.3829294840496px","top":"-46.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"数据",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1330.3829294840496px","top":"-46.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x14x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1072px","top":"-213px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"类",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1072px","top":"-213px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"400","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRowx0x15: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"299px","top":"202px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"299px","top":"202px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x15x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1330.3829294840496px","top":"-46.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"部门",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1330.3829294840496px","top":"-46.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x15x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1072px","top":"-213px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1072px","top":"-213px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRowx0x16: {
defaultStyle: {
            default: {"width":"93px","height":"26px","position":"unset","left":"299px","top":"228px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"93px","height":"26px","position":"unset","left":"299px","top":"228px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x16x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1340.3829294840496px","top":"-36.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"},
            
            },
 default: { 
 
label:"数据",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1340.3829294840496px","top":"-36.046702067057254px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"10px"}}}, 
 },
},
tRollingNumberx0x16x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1082px","top":"-203px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","color":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"类",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1082px","top":"-203px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","color":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRectx0x17: {
defaultStyle: {
            default: {"width":"182px","height":"56px","position":"unset","left":"110px","top":"208px","backgroundImage":"var(--t-data-text-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","textAlign":"center"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"182px","height":"56px","position":"unset","left":"110px","top":"208px","backgroundImage":"var(--t-data-text-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","textAlign":"center"}}}, 
 },
},
tRowx0x18: {
defaultStyle: {
            default: {"width":"182px","height":"56px","position":"unset","left":"110px","top":"208px","letterSpacing":"0px","animationName":"","fontWeight":"600","textAlign":"center","paddingTop":"6px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"182px","height":"56px","position":"unset","left":"110px","top":"208px","letterSpacing":"0px","animationName":"","fontWeight":"600","textAlign":"center","paddingTop":"6px"}}},
gutter:0,
justify:"center",
align:"top", 
 },
},
tRollingNumberx0x18x0: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1240.478515625px","top":"-507.6000061035156px","fontSize":"24px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1240.478515625px","top":"-507.6000061035156px","fontSize":"24px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":"","textAlign":"center"}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"24px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"24px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tTextx0x19: {
defaultStyle: {
            default: {"width":"40px","height":"19px","color":"var(--t-color-text-green)","position":"unset","left":"179px","top":"240px","backgroundColor":""},
            
            },
 default: { 
 
label:"万条",
editable:false,
cStyle:{"wrapper":{"default":{"width":"40px","height":"19px","color":"var(--t-color-text-green)","position":"unset","left":"179px","top":"240px","backgroundColor":""}}}, 
 },
},
});
// 接口函数
const getDataAggregateAll = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"5f4a17b194df087c1c04e5b1355e95e1","MONITORTIME":""},}).then((res) => {
     // 成功的操作
     if (res?.data?.data) {
  const data = res.data.data;
  for (let key in state.dataAggregateAll) {
    if (data.hasOwnProperty(key)) {
      state.dataAggregateAll[key] = data[key] || 0;
    }
  }
  console.log(state.dataAggregateAll);
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 初始请求，调取接口
getDataAggregateAll();
 function handleWindowResize() {
                            setPageScale('t-l-c-leftDataGatheringStructure', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-leftDataGatheringStructure', global.appScaleMode, 'normal');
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

 const tTracePathx0x3ComputedData = computed(() => _.merge({}, componentState.tTracePathx0x3.default, componentState.tTracePathx0x3?.[state.screenSize]));

 const tTracePathx0x4ComputedData = computed(() => _.merge({}, componentState.tTracePathx0x4.default, componentState.tTracePathx0x4?.[state.screenSize]));

 const tTextx0x5ComputedData = computed(() => _.merge({}, componentState.tTextx0x5.default, componentState.tTextx0x5?.[state.screenSize]));

 const tTextx0x6ComputedData = computed(() => _.merge({}, componentState.tTextx0x6.default, componentState.tTextx0x6?.[state.screenSize]));

 const tTextx0x7ComputedData = computed(() => _.merge({}, componentState.tTextx0x7.default, componentState.tTextx0x7?.[state.screenSize]));

 const tTextx0x8ComputedData = computed(() => _.merge({}, componentState.tTextx0x8.default, componentState.tTextx0x8?.[state.screenSize]));

 const tRowx0x9ComputedData = computed(() => _.merge({}, componentState.tRowx0x9.default, componentState.tRowx0x9?.[state.screenSize]));

 const tTextx0x9x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x9x0.default, componentState.tTextx0x9x0?.[state.screenSize]));

 const tRollingNumberx0x9x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x9x1.default, componentState.tRollingNumberx0x9x1?.[state.screenSize]));

 const tRowx0x10ComputedData = computed(() => _.merge({}, componentState.tRowx0x10.default, componentState.tRowx0x10?.[state.screenSize]));

 const tTextx0x10x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x10x0.default, componentState.tTextx0x10x0?.[state.screenSize]));

 const tRollingNumberx0x10x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x10x1.default, componentState.tRollingNumberx0x10x1?.[state.screenSize]));

 const tRowx0x11ComputedData = computed(() => _.merge({}, componentState.tRowx0x11.default, componentState.tRowx0x11?.[state.screenSize]));

 const tTextx0x11x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x11x0.default, componentState.tTextx0x11x0?.[state.screenSize]));

 const tRollingNumberx0x11x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x11x1.default, componentState.tRollingNumberx0x11x1?.[state.screenSize]));

 const tRowx0x12ComputedData = computed(() => _.merge({}, componentState.tRowx0x12.default, componentState.tRowx0x12?.[state.screenSize]));

 const tTextx0x12x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x12x0.default, componentState.tTextx0x12x0?.[state.screenSize]));

 const tRollingNumberx0x12x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x12x1.default, componentState.tRollingNumberx0x12x1?.[state.screenSize]));

 const tRowx0x13ComputedData = computed(() => _.merge({}, componentState.tRowx0x13.default, componentState.tRowx0x13?.[state.screenSize]));

 const tTextx0x13x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x13x0.default, componentState.tTextx0x13x0?.[state.screenSize]));

 const tRollingNumberx0x13x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x13x1.default, componentState.tRollingNumberx0x13x1?.[state.screenSize]));

 const tRowx0x14ComputedData = computed(() => _.merge({}, componentState.tRowx0x14.default, componentState.tRowx0x14?.[state.screenSize]));

 const tTextx0x14x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x14x0.default, componentState.tTextx0x14x0?.[state.screenSize]));

 const tRollingNumberx0x14x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x14x1.default, componentState.tRollingNumberx0x14x1?.[state.screenSize]));

 const tRowx0x15ComputedData = computed(() => _.merge({}, componentState.tRowx0x15.default, componentState.tRowx0x15?.[state.screenSize]));

 const tTextx0x15x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x15x0.default, componentState.tTextx0x15x0?.[state.screenSize]));

 const tRollingNumberx0x15x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x15x1.default, componentState.tRollingNumberx0x15x1?.[state.screenSize]));

 const tRowx0x16ComputedData = computed(() => _.merge({}, componentState.tRowx0x16.default, componentState.tRowx0x16?.[state.screenSize]));

 const tTextx0x16x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x16x0.default, componentState.tTextx0x16x0?.[state.screenSize]));

 const tRollingNumberx0x16x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x16x1.default, componentState.tRollingNumberx0x16x1?.[state.screenSize]));

 const tRectx0x17ComputedData = computed(() => _.merge({}, componentState.tRectx0x17.default, componentState.tRectx0x17?.[state.screenSize]));

 const tRowx0x18ComputedData = computed(() => _.merge({}, componentState.tRowx0x18.default, componentState.tRowx0x18?.[state.screenSize]));

 const tRollingNumberx0x18x0ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x18x0.default, componentState.tRollingNumberx0x18x0?.[state.screenSize]));

 const tTextx0x19ComputedData = computed(() => _.merge({}, componentState.tTextx0x19.default, componentState.tTextx0x19?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tRectx0x0ComputedData,
tRectx0x1ComputedData,
tRectx0x2ComputedData,
tTracePathx0x3ComputedData,
tTracePathx0x4ComputedData,
tTextx0x5ComputedData,
tTextx0x6ComputedData,
tTextx0x7ComputedData,
tTextx0x8ComputedData,
tRowx0x9ComputedData,
tTextx0x9x0ComputedData,
tRollingNumberx0x9x1ComputedData,
tRowx0x10ComputedData,
tTextx0x10x0ComputedData,
tRollingNumberx0x10x1ComputedData,
tRowx0x11ComputedData,
tTextx0x11x0ComputedData,
tRollingNumberx0x11x1ComputedData,
tRowx0x12ComputedData,
tTextx0x12x0ComputedData,
tRollingNumberx0x12x1ComputedData,
tRowx0x13ComputedData,
tTextx0x13x0ComputedData,
tRollingNumberx0x13x1ComputedData,
tRowx0x14ComputedData,
tTextx0x14x0ComputedData,
tRollingNumberx0x14x1ComputedData,
tRowx0x15ComputedData,
tTextx0x15x0ComputedData,
tRollingNumberx0x15x1ComputedData,
tRowx0x16ComputedData,
tTextx0x16x0ComputedData,
tRollingNumberx0x16x1ComputedData,
tRectx0x17ComputedData,
tRowx0x18ComputedData,
tRollingNumberx0x18x0ComputedData,
tTextx0x19ComputedData,
};
},
};
