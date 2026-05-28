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

import { TCol, TComponent, TRect, TRow, TText, TextUnit } from '@ths/design';
export default {components: {
  TCol,
  TComponent,
  TRect,
  TRow,
  TText,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-letterDetails" class="t-l-c-letterDetails" >` +
`<t-rect id="t-rect-d458.efd98a2e1" class="letterDetails-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-a59f.56b8d2656" class="letterDetails-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-4726.26c377488" class="letterDetails-t-row-0-2"  :c-style="tRowx0x2ComputedData.cStyle" :gutter="tRowx0x2ComputedData.gutter" :justify="tRowx0x2ComputedData.justify" :align="tRowx0x2ComputedData.align">` +
`<t-col id="t-col-d6ce.5e39a7186" class="letterDetails-t-col-0-2-0"  :span="tColx0x2x0ComputedData.span" :offset="tColx0x2x0ComputedData.offset" :push="tColx0x2x0ComputedData.push" :pull="tColx0x2x0ComputedData.pull" :c-style="tColx0x2x0ComputedData.cStyle">` +
`<t-row id="t-row-ca25.12cd4aefa" class="letterDetails-t-row-0-2-0-0"  :c-style="tRowx0x2x0x0ComputedData.cStyle" :gutter="tRowx0x2x0x0ComputedData.gutter" :justify="tRowx0x2x0x0ComputedData.justify" :align="tRowx0x2x0x0ComputedData.align">` +
`<t-col id="t-col-496b.9d2bc12f4" class="letterDetails-t-col-0-2-0-0-0"  :span="tColx0x2x0x0x0ComputedData.span" :offset="tColx0x2x0x0x0ComputedData.offset" :push="tColx0x2x0x0x0ComputedData.push" :pull="tColx0x2x0x0x0ComputedData.pull" :c-style="tColx0x2x0x0x0ComputedData.cStyle">` +
`<t-text id="t-text-3969.09744f8e4" class="letterDetails-t-text-0-2-0-0-0-0"  :label="tTextx0x2x0x0x0x0ComputedData.label" :editable="tTextx0x2x0x0x0x0ComputedData.editable" :c-style="tTextx0x2x0x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-9d4f.c9da9acb1" class="letterDetails-t-col-0-2-0-0-1"  :span="tColx0x2x0x0x1ComputedData.span" :offset="tColx0x2x0x0x1ComputedData.offset" :push="tColx0x2x0x0x1ComputedData.push" :pull="tColx0x2x0x0x1ComputedData.pull" :c-style="tColx0x2x0x0x1ComputedData.cStyle">` +
`<t-text id="t-text-7be7.6fbf83fa4" class="letterDetails-t-text-0-2-0-0-1-0"  :label="replaceCssVariables(filterData(state.problem_name, componentPropBindingMap?.['t-text-7be7.6fbf83fa4']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x0x0x1x0ComputedData.editable" :c-style="tTextx0x2x0x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-a69b.71d6f54f6" class="letterDetails-t-col-0-2-1"  :span="tColx0x2x1ComputedData.span" :offset="tColx0x2x1ComputedData.offset" :push="tColx0x2x1ComputedData.push" :pull="tColx0x2x1ComputedData.pull" :c-style="tColx0x2x1ComputedData.cStyle">` +
`<t-row id="t-row-8895.c7d937b25" class="letterDetails-t-row-0-2-1-0"  :c-style="tRowx0x2x1x0ComputedData.cStyle" :gutter="tRowx0x2x1x0ComputedData.gutter" :justify="tRowx0x2x1x0ComputedData.justify" :align="tRowx0x2x1x0ComputedData.align">` +
`<t-col id="t-col-dc17.ade43219a" class="letterDetails-t-col-0-2-1-0-0"  :span="tColx0x2x1x0x0ComputedData.span" :offset="tColx0x2x1x0x0ComputedData.offset" :push="tColx0x2x1x0x0ComputedData.push" :pull="tColx0x2x1x0x0ComputedData.pull" :c-style="tColx0x2x1x0x0ComputedData.cStyle">` +
`<t-text id="t-text-3805.f2d90f652" class="letterDetails-t-text-0-2-1-0-0-0"  :label="tTextx0x2x1x0x0x0ComputedData.label" :editable="tTextx0x2x1x0x0x0ComputedData.editable" :c-style="tTextx0x2x1x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-3f91.23b7061d2" class="letterDetails-t-col-0-2-1-0-1"  :span="tColx0x2x1x0x1ComputedData.span" :offset="tColx0x2x1x0x1ComputedData.offset" :push="tColx0x2x1x0x1ComputedData.push" :pull="tColx0x2x1x0x1ComputedData.pull" :c-style="tColx0x2x1x0x1ComputedData.cStyle">` +
`<t-text id="t-text-162b.e0237e651" class="letterDetails-t-text-0-2-1-0-1-0"  :label="replaceCssVariables(filterData(state.problem_content, componentPropBindingMap?.['t-text-162b.e0237e651']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x1x0x1x0ComputedData.editable" :c-style="tTextx0x2x1x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-9d49.8af461c4f" class="letterDetails-t-col-0-2-2"  :span="tColx0x2x2ComputedData.span" :offset="tColx0x2x2ComputedData.offset" :push="tColx0x2x2ComputedData.push" :pull="tColx0x2x2ComputedData.pull" :c-style="tColx0x2x2ComputedData.cStyle">` +
`<t-row id="t-row-3d3b.b2fafd4ac" class="letterDetails-t-row-0-2-2-0"  :c-style="tRowx0x2x2x0ComputedData.cStyle" :gutter="tRowx0x2x2x0ComputedData.gutter" :justify="tRowx0x2x2x0ComputedData.justify" :align="tRowx0x2x2x0ComputedData.align">` +
`<t-col id="t-col-0242.d744617f" class="letterDetails-t-col-0-2-2-0-0"  :span="tColx0x2x2x0x0ComputedData.span" :offset="tColx0x2x2x0x0ComputedData.offset" :push="tColx0x2x2x0x0ComputedData.push" :pull="tColx0x2x2x0x0ComputedData.pull" :c-style="tColx0x2x2x0x0ComputedData.cStyle">` +
`<t-text id="t-text-132d.3a58a880b" class="letterDetails-t-text-0-2-2-0-0-0"  :label="tTextx0x2x2x0x0x0ComputedData.label" :editable="tTextx0x2x2x0x0x0ComputedData.editable" :c-style="tTextx0x2x2x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-0e5e.963e62e72" class="letterDetails-t-col-0-2-2-0-1"  :span="tColx0x2x2x0x1ComputedData.span" :offset="tColx0x2x2x0x1ComputedData.offset" :push="tColx0x2x2x0x1ComputedData.push" :pull="tColx0x2x2x0x1ComputedData.pull" :c-style="tColx0x2x2x0x1ComputedData.cStyle">` +
`<t-text id="t-text-6483.b4f3e02c6" class="letterDetails-t-text-0-2-2-0-1-0"  :label="replaceCssVariables(filterData(state.zg_company, componentPropBindingMap?.['t-text-6483.b4f3e02c6']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x2x0x1x0ComputedData.editable" :c-style="tTextx0x2x2x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-62b7.aa10d57b5" class="letterDetails-t-col-0-2-3"  :span="tColx0x2x3ComputedData.span" :offset="tColx0x2x3ComputedData.offset" :push="tColx0x2x3ComputedData.push" :pull="tColx0x2x3ComputedData.pull" :c-style="tColx0x2x3ComputedData.cStyle">` +
`<t-row id="t-row-a7f3.fb438fcd4" class="letterDetails-t-row-0-2-3-0"  :c-style="tRowx0x2x3x0ComputedData.cStyle" :gutter="tRowx0x2x3x0ComputedData.gutter" :justify="tRowx0x2x3x0ComputedData.justify" :align="tRowx0x2x3x0ComputedData.align">` +
`<t-col id="t-col-0ea5.2197c224a" class="letterDetails-t-col-0-2-3-0-0"  :span="tColx0x2x3x0x0ComputedData.span" :offset="tColx0x2x3x0x0ComputedData.offset" :push="tColx0x2x3x0x0ComputedData.push" :pull="tColx0x2x3x0x0ComputedData.pull" :c-style="tColx0x2x3x0x0ComputedData.cStyle">` +
`<t-text id="t-text-6cba.818bd81fe" class="letterDetails-t-text-0-2-3-0-0-0"  :label="tTextx0x2x3x0x0x0ComputedData.label" :editable="tTextx0x2x3x0x0x0ComputedData.editable" :c-style="tTextx0x2x3x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-3d5c.debe869f6" class="letterDetails-t-col-0-2-3-0-1"  :span="tColx0x2x3x0x1ComputedData.span" :offset="tColx0x2x3x0x1ComputedData.offset" :push="tColx0x2x3x0x1ComputedData.push" :pull="tColx0x2x3x0x1ComputedData.pull" :c-style="tColx0x2x3x0x1ComputedData.cStyle">` +
`<t-text id="t-text-585d.de137753b" class="letterDetails-t-text-0-2-3-0-1-0"  :label="replaceCssVariables(filterData(state.finish_status, componentPropBindingMap?.['t-text-585d.de137753b']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x3x0x1x0ComputedData.editable" :c-style="tTextx0x2x3x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`</t-row>` +
`<t-text id="t-text-081b.58b6db61c" class="letterDetails-t-text-0-3"  :label="tTextx0x3ComputedData.label" :editable="tTextx0x3ComputedData.editable" :c-style="tTextx0x3ComputedData.cStyle">` +
`</t-text>` +
`<t-component id="t-component-fbb0.fe0c5eddc" class="letterDetails-t-component-0-4"  :name="tComponentx0x4ComputedData.name" :loading="tComponentx0x4ComputedData.loading" :c-style="tComponentx0x4ComputedData.cStyle" :src="tComponentx0x4ComputedData.src" :component-name="tComponentx0x4ComputedData.componentName" :page-id="tComponentx0x4ComputedData.pageId" :page-code="tComponentx0x4ComputedData.pageCode">` +
`</t-component>` +
`<t-text-unit id="t-text-unit-9461.aeaf3d708" class="letterDetails-t-text-unit-0-5"  :c-style="tTextUnitx0x5ComputedData.cStyle" :content="tTextUnitx0x5ComputedData.content" :unit="tTextUnitx0x5ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x5ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-9aa6.4066f39ca" class="letterDetails-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle" @click="onclick1768960547932">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-rect-d458.efd98a2e1":{"attributeName":"tRectx0x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-a59f.56b8d2656":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-row-4726.26c377488":{"attributeName":"tRowx0x2","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-d6ce.5e39a7186":{"attributeName":"tColx0x2x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-ca25.12cd4aefa":{"attributeName":"tRowx0x2x0x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-496b.9d2bc12f4":{"attributeName":"tColx0x2x0x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3969.09744f8e4":{"attributeName":"tTextx0x2x0x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-9d4f.c9da9acb1":{"attributeName":"tColx0x2x0x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-7be7.6fbf83fa4":{"attributeName":"tTextx0x2x0x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-a69b.71d6f54f6":{"attributeName":"tColx0x2x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-8895.c7d937b25":{"attributeName":"tRowx0x2x1x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-dc17.ade43219a":{"attributeName":"tColx0x2x1x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3805.f2d90f652":{"attributeName":"tTextx0x2x1x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-3f91.23b7061d2":{"attributeName":"tColx0x2x1x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-162b.e0237e651":{"attributeName":"tTextx0x2x1x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-9d49.8af461c4f":{"attributeName":"tColx0x2x2","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-3d3b.b2fafd4ac":{"attributeName":"tRowx0x2x2x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-0242.d744617f":{"attributeName":"tColx0x2x2x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-132d.3a58a880b":{"attributeName":"tTextx0x2x2x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-0e5e.963e62e72":{"attributeName":"tColx0x2x2x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-6483.b4f3e02c6":{"attributeName":"tTextx0x2x2x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-62b7.aa10d57b5":{"attributeName":"tColx0x2x3","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-a7f3.fb438fcd4":{"attributeName":"tRowx0x2x3x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-0ea5.2197c224a":{"attributeName":"tColx0x2x3x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-6cba.818bd81fe":{"attributeName":"tTextx0x2x3x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-3d5c.debe869f6":{"attributeName":"tColx0x2x3x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-585d.de137753b":{"attributeName":"tTextx0x2x3x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-081b.58b6db61c":{"attributeName":"tTextx0x3","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-component-fbb0.fe0c5eddc":{"attributeName":"tComponentx0x4","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-unit-9461.aeaf3d708":{"attributeName":"tTextUnitx0x5","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-9aa6.4066f39ca":{"attributeName":"tRectx0x6","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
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
   problem_name: "-",
   finish_status: "-",
   zg_company: "-",
   problem_content: "-",
   PKID: "",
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
            default: {"width":"100%","height":"760px","borderLeft":"1px solid var(--t-point-pop-border)","borderTop":"1px solid var(--t-point-pop-border)","borderRight":"1px solid var(--t-point-pop-border)","borderBottom":"1px solid var(--t-point-pop-border)","left":"0px","top":"0px","backgroundColor":"var(--t-point-pop-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomLeftRadius":"16px","borderBottomRightRadius":"16px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"760px","borderLeft":"1px solid var(--t-point-pop-border)","borderTop":"1px solid var(--t-point-pop-border)","borderRight":"1px solid var(--t-point-pop-border)","borderBottom":"1px solid var(--t-point-pop-border)","left":"0px","top":"0px","backgroundColor":"var(--t-point-pop-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomLeftRadius":"16px","borderBottomRightRadius":"16px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"1000px","height":"46px","backgroundColor":"var(--t-point-pop-header-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px solid var(--t-point-pop-border)","position":"unset","left":"0px","top":"0px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1000px","height":"46px","backgroundColor":"var(--t-point-pop-header-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px solid var(--t-point-pop-border)","position":"unset","left":"0px","top":"0px","animationName":""}}}, 
 },
},
tRowx0x2: {
defaultStyle: {
            default: {"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"10px","top":"106px","gap":"4px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"10px","top":"106px","gap":"4px"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"}}}, 
 },
},
tRowx0x2x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"24px","top":"45px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"24px","top":"45px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x0x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"108px","top":"-272px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"108px","top":"-272px"}}}, 
 },
},
tTextx0x2x0x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"128px","top":"-259px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingLeft":"10px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"举报内容",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"128px","top":"-259px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingLeft":"10px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x0x0x1: {
defaultStyle: {
            default: {"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"108px","top":"-272px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"108px","top":"-272px"}}}, 
 },
},
tTextx0x2x0x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"-",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x1: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tRowx0x2x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"34px","top":"55px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"34px","top":"55px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x1x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x2x1x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingBottom":"5px","paddingLeft":"0px"},
            
            },
 default: { 
 
label:"处理和整改情况",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingBottom":"5px","paddingLeft":"0px"}}}, 
 },
},
tColx0x2x1x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x2x1x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"-",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x2: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"20px","top":"20px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"20px","top":"20px"}}}, 
 },
},
tRowx0x2x2x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"44px","top":"65px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"44px","top":"65px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x2x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x2x2x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"整改责任单位",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x2x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x2x2x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"-",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x3: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"30px","top":"30px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"30px","top":"30px"}}}, 
 },
},
tRowx0x2x3x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"54px","top":"75px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"54px","top":"75px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x3x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"138px","top":"-242px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"138px","top":"-242px"}}}, 
 },
},
tTextx0x2x3x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"158px","top":"-229px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"销号情况",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"158px","top":"-229px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--t-dialog-detail-font-size)","animationName":"","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x3x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"138px","top":"-242px","paddingTop":"unset"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"138px","top":"-242px","paddingTop":"unset"}}}, 
 },
},
tTextx0x2x3x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"280px","top":"-229px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"-",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"280px","top":"-229px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--t-dialog-detail-font-size)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tTextx0x3: {
defaultStyle: {
            default: {"width":"589px","height":"22px","color":"rgba(255, 255, 255, 1)","lineHeight":"22px","fontSize":"20px","fontFamily":"方正综艺","top":"13px","left":"26px","position":"unset","animationName":""},
            
            },
 default: { 
 
label:"详情",
editable:false,
cStyle:{"wrapper":{"default":{"width":"589px","height":"22px","color":"rgba(255, 255, 255, 1)","lineHeight":"22px","fontSize":"20px","fontFamily":"方正综艺","top":"13px","left":"26px","position":"unset","animationName":""}}}, 
 },
},
tComponentx0x4: {
defaultStyle: {
            default: {"width":"100%","height":"33px","margin":"0 auto","top":"58.5px","left":"-1px","position":"unset"},
            
            },
 default: { 
 
name:"dialogTitleComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"100%","height":"33px","margin":"0 auto","top":"58.5px","left":"-1px","position":"unset"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/dialogTitle",
componentName:"dialogTitleComponent",
pageId:"051aca1b22bc4dbeb1baf06b72818d98",
pageCode:"dialogTitle", 
 },
},
tTextUnitx0x5: {
defaultStyle: {
            default: {"width":"282px","height":"20px","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"unset","left":"56px","top":"65px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"282px","height":"20px","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"unset","left":"56px","top":"65px"}},"unit":{"default":{"fontSize":"17px","fontFamily":"方正综艺","lineHeight":"20px"}},"text":{"default":{"lineHeight":"20px","fontSize":"17px"}}},
content:"信访件详情",
unit:"",
showOverflowTooltip:true, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"24px","height":"24px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px none var(--business-btn-default)","borderTop":"1px none var(--business-btn-default)","borderRight":"1px none var(--business-btn-default)","borderBottom":"1px none var(--business-btn-default)","position":"unset","left":"955px","top":"10px","backgroundColor":"var(--business-show-bg30)","backgroundImage":"var(--t-point-pop-close-btn)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"24px","height":"24px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px none var(--business-btn-default)","borderTop":"1px none var(--business-btn-default)","borderRight":"1px none var(--business-btn-default)","borderBottom":"1px none var(--business-btn-default)","position":"unset","left":"955px","top":"10px","backgroundColor":"var(--business-show-bg30)","backgroundImage":"var(--t-point-pop-close-btn)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":""},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","cursor":"pointer"}},"numBox":{"default":{"borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}}}, 
 },
},
});
const initData = () => {
state.PKID = global.supervisorPopParams.pkid || '0003';
apiRegistry.getCockpitDialogContentList.request();
};
const onclick1768960547932 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'supervisorPopName',
                    value:'threeInquirySuesTablePopComponent',
                    data: {
                      supervisorPopName: 'threeInquirySuesTablePopComponent'
                    },
                  });
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getCockpitDialogContentList: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"PKID":"state.PKID","FINISH_STATUS":"","ROUND":"","SOURCE":"","TYPE":"","REGION_PATH":"","interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"PKID":state.PKID,"FINISH_STATUS":"","ROUND":"","SOURCE":"","TYPE":"","REGION_PATH":"","interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"PKID":state.PKID,"FINISH_STATUS":"","ROUND":"","SOURCE":"","TYPE":"","REGION_PATH":"","interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getCockpitDialogContentList'] = res.data;
                
     
state.problem_content = '-';
state.zg_company = '-';
state.finish_status = '-';
state.problem_name = '-';
if (res.data.head.statusCode === '200' && res.data?.data?.length) {
    state.problem_content = res.data.data[0].problem_content || '-';
  state.problem_name = res.data.data[0].problem_name || '-';
  state.zg_company = res.data.data[0].zg_company || '-';
  state.finish_status = res.data.data[0].finish_status === '1' ? '已销号' : '未销号';
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
},
              },
};
 function handleWindowResize() {
                            setPageScale('t-l-c-letterDetails', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
initData();
onMounted(() => {
setPageScale('t-l-c-letterDetails', global.appScaleMode, 'normal');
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

 const tRowx0x2ComputedData = computed(() => _.merge({}, componentState.tRowx0x2.default, componentState.tRowx0x2?.[state.screenSize]));

 const tColx0x2x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x0.default, componentState.tColx0x2x0?.[state.screenSize]));

 const tRowx0x2x0x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x0x0.default, componentState.tRowx0x2x0x0?.[state.screenSize]));

 const tColx0x2x0x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x0x0x0.default, componentState.tColx0x2x0x0x0?.[state.screenSize]));

 const tTextx0x2x0x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x0x0x0x0.default, componentState.tTextx0x2x0x0x0x0?.[state.screenSize]));

 const tColx0x2x0x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x0x0x1.default, componentState.tColx0x2x0x0x1?.[state.screenSize]));

 const tTextx0x2x0x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x0x0x1x0.default, componentState.tTextx0x2x0x0x1x0?.[state.screenSize]));

 const tColx0x2x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x1.default, componentState.tColx0x2x1?.[state.screenSize]));

 const tRowx0x2x1x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x1x0.default, componentState.tRowx0x2x1x0?.[state.screenSize]));

 const tColx0x2x1x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x1x0x0.default, componentState.tColx0x2x1x0x0?.[state.screenSize]));

 const tTextx0x2x1x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x1x0x0x0.default, componentState.tTextx0x2x1x0x0x0?.[state.screenSize]));

 const tColx0x2x1x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x1x0x1.default, componentState.tColx0x2x1x0x1?.[state.screenSize]));

 const tTextx0x2x1x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x1x0x1x0.default, componentState.tTextx0x2x1x0x1x0?.[state.screenSize]));

 const tColx0x2x2ComputedData = computed(() => _.merge({}, componentState.tColx0x2x2.default, componentState.tColx0x2x2?.[state.screenSize]));

 const tRowx0x2x2x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x2x0.default, componentState.tRowx0x2x2x0?.[state.screenSize]));

 const tColx0x2x2x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x2x0x0.default, componentState.tColx0x2x2x0x0?.[state.screenSize]));

 const tTextx0x2x2x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x2x0x0x0.default, componentState.tTextx0x2x2x0x0x0?.[state.screenSize]));

 const tColx0x2x2x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x2x0x1.default, componentState.tColx0x2x2x0x1?.[state.screenSize]));

 const tTextx0x2x2x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x2x0x1x0.default, componentState.tTextx0x2x2x0x1x0?.[state.screenSize]));

 const tColx0x2x3ComputedData = computed(() => _.merge({}, componentState.tColx0x2x3.default, componentState.tColx0x2x3?.[state.screenSize]));

 const tRowx0x2x3x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x3x0.default, componentState.tRowx0x2x3x0?.[state.screenSize]));

 const tColx0x2x3x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x3x0x0.default, componentState.tColx0x2x3x0x0?.[state.screenSize]));

 const tTextx0x2x3x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x3x0x0x0.default, componentState.tTextx0x2x3x0x0x0?.[state.screenSize]));

 const tColx0x2x3x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x3x0x1.default, componentState.tColx0x2x3x0x1?.[state.screenSize]));

 const tTextx0x2x3x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x3x0x1x0.default, componentState.tTextx0x2x3x0x1x0?.[state.screenSize]));

 const tTextx0x3ComputedData = computed(() => _.merge({}, componentState.tTextx0x3.default, componentState.tTextx0x3?.[state.screenSize]));

 const tComponentx0x4ComputedData = computed(() => _.merge({}, componentState.tComponentx0x4.default, componentState.tComponentx0x4?.[state.screenSize]));

 const tTextUnitx0x5ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x5.default, componentState.tTextUnitx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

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
tRowx0x2ComputedData,
tColx0x2x0ComputedData,
tRowx0x2x0x0ComputedData,
tColx0x2x0x0x0ComputedData,
tTextx0x2x0x0x0x0ComputedData,
tColx0x2x0x0x1ComputedData,
tTextx0x2x0x0x1x0ComputedData,
tColx0x2x1ComputedData,
tRowx0x2x1x0ComputedData,
tColx0x2x1x0x0ComputedData,
tTextx0x2x1x0x0x0ComputedData,
tColx0x2x1x0x1ComputedData,
tTextx0x2x1x0x1x0ComputedData,
tColx0x2x2ComputedData,
tRowx0x2x2x0ComputedData,
tColx0x2x2x0x0ComputedData,
tTextx0x2x2x0x0x0ComputedData,
tColx0x2x2x0x1ComputedData,
tTextx0x2x2x0x1x0ComputedData,
tColx0x2x3ComputedData,
tRowx0x2x3x0ComputedData,
tColx0x2x3x0x0ComputedData,
tTextx0x2x3x0x0x0ComputedData,
tColx0x2x3x0x1ComputedData,
tTextx0x2x3x0x1x0ComputedData,
tTextx0x3ComputedData,
tComponentx0x4ComputedData,
tTextUnitx0x5ComputedData,
tRectx0x6ComputedData,
onclick1768960547932,
};
},
};
