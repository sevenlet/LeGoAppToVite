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

import { TGradientShadowText, TRect, TRollingNumber, TRow, TText } from '@ths/design';
export default {components: {
  TGradientShadowText,
  TRect,
  TRollingNumber,
  TRow,
  TText,
},


template: 
`<div id="t-l-c-rightFullDirectionalService" class="t-l-c-rightFullDirectionalService" >` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-2d18.5a4ed7147" class="rightFullDirectionalService-t-gradient-shadow-text-0-1"  :label="tGradientShadowTextx0x1ComputedData.label" :c-style="tGradientShadowTextx0x1ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x1ComputedData.shadowStyle" @click="onclick1741832311090">` +
`</t-gradient-shadow-text>` +
`<t-rect id="t-rect-94e9.69d51df3" class="rightFullDirectionalService-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-5f93.011403ff7" class="rightFullDirectionalService-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-955b.0d6f4f66f" class="rightFullDirectionalService-t-text-0-4"  :label="tTextx0x4ComputedData.label" :editable="tTextx0x4ComputedData.editable" :c-style="tTextx0x4ComputedData.cStyle" @click="onclick1740017719743">` +
`</t-text>` +
`<t-text id="t-text-c7ca.7ec9d229d" class="rightFullDirectionalService-t-text-0-5"  :label="tTextx0x5ComputedData.label" :editable="tTextx0x5ComputedData.editable" :c-style="tTextx0x5ComputedData.cStyle" @click="onclick1740017689906">` +
`</t-text>` +
`<t-text id="t-text-b492.f4db7538" class="rightFullDirectionalService-t-text-0-6"  :label="tTextx0x6ComputedData.label" :editable="tTextx0x6ComputedData.editable" :c-style="tTextx0x6ComputedData.cStyle" @click="onclick1740017656908">` +
`</t-text>` +
`<t-row id="t-row-7c42.13431a04f" class="rightFullDirectionalService-t-row-0-7"  :c-style="tRowx0x7ComputedData.cStyle" :gutter="tRowx0x7ComputedData.gutter" :justify="tRowx0x7ComputedData.justify" :align="tRowx0x7ComputedData.align">` +
`<t-text id="t-text-0531.7a1cbf569" class="rightFullDirectionalService-t-text-0-7-0"  :label="tTextx0x7x0ComputedData.label" :editable="tTextx0x7x0ComputedData.editable" :c-style="tTextx0x7x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-f05e.04d4022f1" class="rightFullDirectionalService-t-rolling-number-0-7-1"  :number="replaceCssVariables(state.allData.QYJGZ_FWDX, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x7x1ComputedData.prefix" :suffix="tRollingNumberx0x7x1ComputedData.suffix" :animation-duration="tRollingNumberx0x7x1ComputedData.animationDuration" :c-style="tRollingNumberx0x7x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-01fc.15fad0d5d" class="rightFullDirectionalService-t-row-0-8"  :c-style="tRowx0x8ComputedData.cStyle" :gutter="tRowx0x8ComputedData.gutter" :justify="tRowx0x8ComputedData.justify" :align="tRowx0x8ComputedData.align">` +
`<t-text id="t-text-aae3.b87c89d57" class="rightFullDirectionalService-t-text-0-8-0"  :label="tTextx0x8x0ComputedData.label" :editable="tTextx0x8x0ComputedData.editable" :c-style="tTextx0x8x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-772c.c7b8667f3" class="rightFullDirectionalService-t-rolling-number-0-8-1"  :number="replaceCssVariables(state.allData.QYJGZ_JKSL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x8x1ComputedData.prefix" :suffix="tRollingNumberx0x8x1ComputedData.suffix" :animation-duration="tRollingNumberx0x8x1ComputedData.animationDuration" :c-style="tRollingNumberx0x8x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-e00d.6c3912866" class="rightFullDirectionalService-t-row-0-9"  :c-style="tRowx0x9ComputedData.cStyle" :gutter="tRowx0x9ComputedData.gutter" :justify="tRowx0x9ComputedData.justify" :align="tRowx0x9ComputedData.align">` +
`<t-text id="t-text-f72e.f1a1d3e11" class="rightFullDirectionalService-t-text-0-9-0"  :label="tTextx0x9x0ComputedData.label" :editable="tTextx0x9x0ComputedData.editable" :c-style="tTextx0x9x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-50fb.368fb1417" class="rightFullDirectionalService-t-rolling-number-0-9-1"  :number="replaceCssVariables(state.allData.WWBTJ_FWDX, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x9x1ComputedData.prefix" :suffix="tRollingNumberx0x9x1ComputedData.suffix" :animation-duration="tRollingNumberx0x9x1ComputedData.animationDuration" :c-style="tRollingNumberx0x9x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-ad55.161501058" class="rightFullDirectionalService-t-row-0-10"  :c-style="tRowx0x10ComputedData.cStyle" :gutter="tRowx0x10ComputedData.gutter" :justify="tRowx0x10ComputedData.justify" :align="tRowx0x10ComputedData.align">` +
`<t-text id="t-text-49ae.c76801321" class="rightFullDirectionalService-t-text-0-10-0"  :label="tTextx0x10x0ComputedData.label" :editable="tTextx0x10x0ComputedData.editable" :c-style="tTextx0x10x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-a9c9.649a658f1" class="rightFullDirectionalService-t-rolling-number-0-10-1"  :number="replaceCssVariables(state.allData.WWBTJ_JKSL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x10x1ComputedData.prefix" :suffix="tRollingNumberx0x10x1ComputedData.suffix" :animation-duration="tRollingNumberx0x10x1ComputedData.animationDuration" :c-style="tRollingNumberx0x10x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-2183.d44cbfa76" class="rightFullDirectionalService-t-row-0-11"  :c-style="tRowx0x11ComputedData.cStyle" :gutter="tRowx0x11ComputedData.gutter" :justify="tRowx0x11ComputedData.justify" :align="tRowx0x11ComputedData.align">` +
`<t-text id="t-text-2895.4b4616648" class="rightFullDirectionalService-t-text-0-11-0"  :label="tTextx0x11x0ComputedData.label" :editable="tTextx0x11x0ComputedData.editable" :c-style="tTextx0x11x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-f92f.f1e072d4d" class="rightFullDirectionalService-t-rolling-number-0-11-1"  :number="replaceCssVariables(state.allData.SZF_JKSL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x11x1ComputedData.prefix" :suffix="tRollingNumberx0x11x1ComputedData.suffix" :animation-duration="tRollingNumberx0x11x1ComputedData.animationDuration" :c-style="tRollingNumberx0x11x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-rect id="t-rect-fbef.639995685" class="rightFullDirectionalService-t-rect-0-12"  :tip="tRectx0x12ComputedData.tip" :label="tRectx0x12ComputedData.label" :active="tRectx0x12ComputedData.active" :c-style="tRectx0x12ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-60d6.5b016311d" class="rightFullDirectionalService-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-cd15.878d49ca4" class="rightFullDirectionalService-t-rect-0-14"  :tip="tRectx0x14ComputedData.tip" :label="tRectx0x14ComputedData.label" :active="tRectx0x14ComputedData.active" :c-style="tRectx0x14ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-ddb6.1c29528e4" class="rightFullDirectionalService-t-rect-0-15"  :tip="tRectx0x15ComputedData.tip" :label="tRectx0x15ComputedData.label" :active="tRectx0x15ComputedData.active" :c-style="tRectx0x15ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-4226.289add20e" class="rightFullDirectionalService-t-row-0-16"  :c-style="tRowx0x16ComputedData.cStyle" :gutter="tRowx0x16ComputedData.gutter" :justify="tRowx0x16ComputedData.justify" :align="tRowx0x16ComputedData.align">` +
`<t-text id="t-text-adc1.ecb6ea977" class="rightFullDirectionalService-t-text-0-16-0"  :label="tTextx0x16x0ComputedData.label" :editable="tTextx0x16x0ComputedData.editable" :c-style="tTextx0x16x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-aa1d.e88bf4b6f" class="rightFullDirectionalService-t-rolling-number-0-16-1"  :number="replaceCssVariables(state.allData.SZF_FWDX, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x16x1ComputedData.prefix" :suffix="tRollingNumberx0x16x1ComputedData.suffix" :animation-duration="tRollingNumberx0x16x1ComputedData.animationDuration" :c-style="tRollingNumberx0x16x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-rect id="t-rect-530a.6505616e8" class="rightFullDirectionalService-t-rect-0-17"  :tip="tRectx0x17ComputedData.tip" :label="tRectx0x17ComputedData.label" :active="tRectx0x17ComputedData.active" :c-style="tRectx0x17ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f81b.28a47dd28" class="rightFullDirectionalService-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-7e13.6f787897" class="rightFullDirectionalService-t-text-0-19"  :label="tTextx0x19ComputedData.label" :editable="tTextx0x19ComputedData.editable" :c-style="tTextx0x19ComputedData.cStyle" @click="onclick1740017602456">` +
`</t-text>` +
`<t-row id="t-row-a85c.9c1362771" class="rightFullDirectionalService-t-row-0-20"  :c-style="tRowx0x20ComputedData.cStyle" :gutter="tRowx0x20ComputedData.gutter" :justify="tRowx0x20ComputedData.justify" :align="tRowx0x20ComputedData.align">` +
`<t-text id="t-text-cab5.3a4d0700c" class="rightFullDirectionalService-t-text-0-20-0"  :label="tTextx0x20x0ComputedData.label" :editable="tTextx0x20x0ComputedData.editable" :c-style="tTextx0x20x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-be6a.0db907354" class="rightFullDirectionalService-t-rolling-number-0-20-1"  :number="replaceCssVariables(state.allData.STHJT_JKSL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x20x1ComputedData.prefix" :suffix="tRollingNumberx0x20x1ComputedData.suffix" :animation-duration="tRollingNumberx0x20x1ComputedData.animationDuration" :c-style="tRollingNumberx0x20x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-cdeb.2a60ff0fd" class="rightFullDirectionalService-t-row-0-21"  :c-style="tRowx0x21ComputedData.cStyle" :gutter="tRowx0x21ComputedData.gutter" :justify="tRowx0x21ComputedData.justify" :align="tRowx0x21ComputedData.align">` +
`<t-text id="t-text-b72d.c009abb9b" class="rightFullDirectionalService-t-text-0-21-0"  :label="tTextx0x21x0ComputedData.label" :editable="tTextx0x21x0ComputedData.editable" :c-style="tTextx0x21x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-8f04.3deb85d59" class="rightFullDirectionalService-t-rolling-number-0-21-1"  :number="replaceCssVariables(state.allData.STHJT_FWDX, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x21x1ComputedData.prefix" :suffix="tRollingNumberx0x21x1ComputedData.suffix" :animation-duration="tRollingNumberx0x21x1ComputedData.animationDuration" :c-style="tRollingNumberx0x21x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-rect id="t-rect-4558.c69960912" class="rightFullDirectionalService-t-rect-0-22"  :tip="tRectx0x22ComputedData.tip" :label="tRectx0x22ComputedData.label" :active="tRectx0x22ComputedData.active" :c-style="tRectx0x22ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-634d.cf626b212" class="rightFullDirectionalService-t-rect-0-23"  :tip="tRectx0x23ComputedData.tip" :label="tRectx0x23ComputedData.label" :active="tRectx0x23ComputedData.active" :c-style="tRectx0x23ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4c44.bd7d5d3b8" class="rightFullDirectionalService-t-rect-0-24"  :tip="tRectx0x24ComputedData.tip" :label="tRectx0x24ComputedData.label" :active="tRectx0x24ComputedData.active" :c-style="tRectx0x24ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-6d3e.cd11f79ba" class="rightFullDirectionalService-t-row-0-25"  :c-style="tRowx0x25ComputedData.cStyle" :gutter="tRowx0x25ComputedData.gutter" :justify="tRowx0x25ComputedData.justify" :align="tRowx0x25ComputedData.align">` +
`<t-rolling-number id="t-rolling-number-4c64.afc18090a" class="rightFullDirectionalService-t-rolling-number-0-25-0"  :number="replaceCssVariables(state.allData.DATA_TOTAL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x25x0ComputedData.prefix" :suffix="tRollingNumberx0x25x0ComputedData.suffix" :animation-duration="tRollingNumberx0x25x0ComputedData.animationDuration" :c-style="tRollingNumberx0x25x0ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-rect id="t-rect-d99d.a2fa9bdc2" class="rightFullDirectionalService-t-rect-0-26"  :tip="tRectx0x26ComputedData.tip" :label="tRectx0x26ComputedData.label" :active="tRectx0x26ComputedData.active" :c-style="tRectx0x26ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-a640.8b9e47796" class="rightFullDirectionalService-t-rect-0-27"  :tip="tRectx0x27ComputedData.tip" :label="tRectx0x27ComputedData.label" :active="tRectx0x27ComputedData.active" :c-style="tRectx0x27ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-e142.3da096485" class="rightFullDirectionalService-t-rect-0-28"  :tip="tRectx0x28ComputedData.tip" :label="tRectx0x28ComputedData.label" :active="tRectx0x28ComputedData.active" :c-style="tRectx0x28ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-465e.955640d36" class="rightFullDirectionalService-t-rect-0-29"  :tip="tRectx0x29ComputedData.tip" :label="tRectx0x29ComputedData.label" :active="tRectx0x29ComputedData.active" :c-style="tRectx0x29ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-2ea8.87c3d7d38" class="rightFullDirectionalService-t-rect-0-30"  :tip="tRectx0x30ComputedData.tip" :label="tRectx0x30ComputedData.label" :active="tRectx0x30ComputedData.active" :c-style="tRectx0x30ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-031a.260e7dd18" class="rightFullDirectionalService-t-rect-0-31"  :tip="tRectx0x31ComputedData.tip" :label="tRectx0x31ComputedData.label" :active="tRectx0x31ComputedData.active" :c-style="tRectx0x31ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4049.f3cff9761" class="rightFullDirectionalService-t-rect-0-32"  :tip="tRectx0x32ComputedData.tip" :label="tRectx0x32ComputedData.label" :active="tRectx0x32ComputedData.active" :c-style="tRectx0x32ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-3251.bfd7ab869" class="rightFullDirectionalService-t-rect-0-33"  :tip="tRectx0x33ComputedData.tip" :label="tRectx0x33ComputedData.label" :active="tRectx0x33ComputedData.active" :c-style="tRectx0x33ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-9dbd.a04452c2a" class="rightFullDirectionalService-t-rect-0-34"  :tip="tRectx0x34ComputedData.tip" :label="tRectx0x34ComputedData.label" :active="tRectx0x34ComputedData.active" :c-style="tRectx0x34ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f199.41d7a6ce5" class="rightFullDirectionalService-t-rect-0-35"  :tip="tRectx0x35ComputedData.tip" :label="tRectx0x35ComputedData.label" :active="tRectx0x35ComputedData.active" :c-style="tRectx0x35ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-8437.7a955023a" class="rightFullDirectionalService-t-rect-0-36"  :tip="tRectx0x36ComputedData.tip" :label="tRectx0x36ComputedData.label" :active="tRectx0x36ComputedData.active" :c-style="tRectx0x36ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-3456.46e76b27b" class="rightFullDirectionalService-t-rect-0-37"  :tip="tRectx0x37ComputedData.tip" :label="tRectx0x37ComputedData.label" :active="tRectx0x37ComputedData.active" :c-style="tRectx0x37ComputedData.cStyle">` +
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
   allData: {"STHJT_FWDX":0,"STHJT_JKSL":0,"SZF_FWDX":0,"SZF_JKSL":0,"WWBTJ_FWDX":0,"WWBTJ_JKSL":0,"QYJGZ_FWDX":0,"QYJGZ_JKSL":0,"DATA_TOTAL":0},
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
tGradientShadowTextx0x1: {
defaultStyle: {
            default: {"width":"135px","height":"31px","position":"unset","left":"43px","top":"15px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-17/c72e2668a7de449bb18182809dbd87ab.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 16px","-webkit-mask-size":"","backgroundPosition":"100% 7px","-webkit-mask-position":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"全定向服务",
cStyle:{"wrapper":{"default":{"width":"135px","height":"31px","position":"unset","left":"43px","top":"15px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-17/c72e2668a7de449bb18182809dbd87ab.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 16px","-webkit-mask-size":"","backgroundPosition":"100% 7px","-webkit-mask-position":"","cursor":"pointer"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tRectx0x2: {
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
tRectx0x3: {
defaultStyle: {
            default: {"width":"118px","height":"45px","position":"unset","left":"12px","top":"5px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2024-11-27/f16083ce0e5e4eddb8df49cce653f0e2.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"custom0eab718ba2f9c","animationDuration":"3s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"normal"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"118px","height":"45px","position":"unset","left":"12px","top":"5px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2024-11-27/f16083ce0e5e4eddb8df49cce653f0e2.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"custom0eab718ba2f9c","animationDuration":"3s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"normal"}}}, 
 },
},
tTextx0x4: {
defaultStyle: {
            default: {"width":"97px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"171px","left":"283px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"企业及公众",
editable:false,
cStyle:{"wrapper":{"default":{"width":"97px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"171px","left":"283px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"}}}, 
 },
},
tTextx0x5: {
defaultStyle: {
            default: {"width":"97px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"170px","left":"11px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"外委办厅局",
editable:false,
cStyle:{"wrapper":{"default":{"width":"97px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"170px","left":"11px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"}}}, 
 },
},
tTextx0x6: {
defaultStyle: {
            default: {"width":"65.57142857142857px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"65.99999764960936px","left":"282.8701136294034px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"省政府",
editable:false,
cStyle:{"wrapper":{"default":{"width":"65.57142857142857px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"65.99999764960936px","left":"282.8701136294034px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"}}}, 
 },
},
tRowx0x7: {
defaultStyle: {
            default: {"width":"135px","height":"26px","position":"unset","left":"281px","top":"197px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"135px","height":"26px","position":"unset","left":"281px","top":"197px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x7x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1490.5461217758966px","top":"199.8696988549067px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"服务对象",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1490.5461217758966px","top":"199.8696988549067px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x7x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"189.1631922918474px","top":"32.91640092196394px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"189.1631922918474px","top":"32.91640092196394px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRowx0x8: {
defaultStyle: {
            default: {"width":"135px","height":"26px","position":"unset","left":"282px","top":"225px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"135px","height":"26px","position":"unset","left":"282px","top":"225px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x8x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1504.6864636305563px","top":"238.38487078624684px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"接口数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1504.6864636305563px","top":"238.38487078624684px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x8x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"203.30353414650716px","top":"71.43157285330409px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"203.30353414650716px","top":"71.43157285330409px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRowx0x9: {
defaultStyle: {
            default: {"width":"135px","height":"26px","position":"unset","left":"9px","top":"196px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"135px","height":"26px","position":"unset","left":"9px","top":"196px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x9x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1140.3851628651514px","top":"76.69901319274305px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"服务对象",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1140.3851628651514px","top":"76.69901319274305px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x9x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"-160.9977666188979px","top":"-90.2542847401997px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"-160.9977666188979px","top":"-90.2542847401997px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRowx0x10: {
defaultStyle: {
            default: {"width":"135px","height":"26px","position":"unset","left":"10px","top":"224px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"135px","height":"26px","position":"unset","left":"10px","top":"224px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x10x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1154.5255047198111px","top":"115.2141851240832px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"接口数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1154.5255047198111px","top":"115.2141851240832px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x10x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"-146.85742476423815px","top":"-51.739112808859545px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"-146.85742476423815px","top":"-51.739112808859545px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRowx0x11: {
defaultStyle: {
            default: {"width":"134.12337662337663px","height":"25.999999999999996px","position":"unset","left":"281.87660713589696px","top":"119.99999764960936px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"134.12337662337663px","height":"25.999999999999996px","position":"unset","left":"281.87660713589696px","top":"119.99999764960936px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x11x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1651.6104883709004px","top":"-8.043534206688491px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"接口数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1651.6104883709004px","top":"-8.043534206688491px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x11x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"350.227558886851px","top":"-174.99683213963124px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"350.227558886851px","top":"-174.99683213963124px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRectx0x12: {
defaultStyle: {
            default: {"width":"34px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"165px","left":"263px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"34px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"165px","left":"263px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"34px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"164px","left":"-9px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"34px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"164px","left":"-9px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x14: {
defaultStyle: {
            default: {"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"268px","top":"233px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"268px","top":"233px","animationName":""}}}, 
 },
},
tRectx0x15: {
defaultStyle: {
            default: {"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"-4px","top":"232px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"-4px","top":"232px","animationName":""}}}, 
 },
},
tRowx0x16: {
defaultStyle: {
            default: {"width":"134.12334630396458px","height":"25.999999999999996px","position":"unset","left":"280.88313096180246px","top":"91.99999764960936px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"134.12334630396458px","height":"25.999999999999996px","position":"unset","left":"280.88313096180246px","top":"91.99999764960936px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x16x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1637.4701465162407px","top":"-46.55870613802864px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"服务对象",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1637.4701465162407px","top":"-46.55870613802864px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x16x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"336.08721703219123px","top":"-213.5120040709714px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"336.08721703219123px","top":"-213.5120040709714px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRectx0x17: {
defaultStyle: {
            default: {"width":"33.779190459808746px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"59.99999529921871px","left":"263.0000283414063px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"33.779190459808746px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"59.99999529921871px","left":"263.0000283414063px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"268px","top":"128px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"268px","top":"128px","animationName":""}}}, 
 },
},
tTextx0x19: {
defaultStyle: {
            default: {"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"66px","left":"11px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"生态环境内部",
editable:false,
cStyle:{"wrapper":{"default":{"width":"114px","height":"20px","color":"var(--sjyy-theme)","fontSize":"16px","lineHeight":"20px","top":"66px","left":"11px","position":"unset","textAlign":"center","animationName":"","cursor":"pointer"}}}, 
 },
},
tRowx0x20: {
defaultStyle: {
            default: {"width":"135px","height":"26px","position":"unset","left":"10px","top":"120px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"135px","height":"26px","position":"unset","left":"10px","top":"120px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x20x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1324.5232713387093px","top":"-27.531530135717105px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"接口数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1324.5232713387093px","top":"-27.531530135717105px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x20x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"23.140341854659763px","top":"-194.48482806865985px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"23.140341854659763px","top":"-194.48482806865985px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRowx0x21: {
defaultStyle: {
            default: {"width":"135px","height":"26px","position":"unset","left":"9px","top":"92px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"135px","height":"26px","position":"unset","left":"9px","top":"92px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextx0x21x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1310.3829294840496px","top":"-66.04670206705725px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"},
            
            },
 default: { 
 
label:"服务对象",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"400","animationName":"","left":"1310.3829294840496px","top":"-66.04670206705725px","fontSize":"14px","lineHeight":"14px","marginLeft":"0px","marginRight":"4px"}}}, 
 },
},
tRollingNumberx0x21x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"9px","top":"-233px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"9px","top":"-233px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"20px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","fontStyle":"normal","marginRight":"0px","marginLeft":"2px"}}}, 
 },
},
tRectx0x22: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"119px","backgroundImage":"var(--sjyy-fxfw-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"119px","backgroundImage":"var(--sjyy-fxfw-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "}}}, 
 },
},
tRectx0x23: {
defaultStyle: {
            default: {"width":"130px","height":"36px","position":"unset","left":"139px","top":"210px","backgroundImage":"var(--t-data-text-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"36px","position":"unset","left":"139px","top":"210px","backgroundImage":"var(--t-data-text-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}}}, 
 },
},
tRectx0x24: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"119px","backgroundImage":"var(--sjyy-fxfw-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custome894a3c311b97","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"119px","backgroundImage":"var(--sjyy-fxfw-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custome894a3c311b97","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRowx0x25: {
defaultStyle: {
            default: {"width":"130px","height":"36px","position":"unset","left":"139px","top":"210px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"130px","height":"36px","position":"unset","left":"139px","top":"210px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tRollingNumberx0x25x0: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1240.478515625px","top":"-507.6000061035156px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"万条",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"24px","position":"unset","left":"1240.478515625px","top":"-507.6000061035156px","fontSize":"22px","fontFamily":"微软雅黑","marginLeft":"0px","animationName":""}},"separator":{"default":{"height":"44px","color":"var(--t-text)","fontSize":"22px","fontFamily":"优设标题黑","lineHeight":"44px"}},"number":{"default":{"width":"auto","height":"44px","margin":"0 6px","borderRadius":"6px","backgroundColor":"rgba(23, 228, 146, 0)","color":"var(--t-text)","fontSize":"24px","fontWeight":"700","textAlign":"center","paddingLeft":"0px","marginLeft":"0px","marginRight":"0px","fontFamily":"DIN-black","lineHeight":"44px"}},"suffix":{"default":{"fontSize":"12px","color":"var(--t-color-text-green)","fontWeight":"400","marginTop":"6px","marginLeft":"2px"}}}, 
 },
},
tRectx0x26: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"115px","backgroundImage":"var(--sjyy-fxfw-6)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"115px","backgroundImage":"var(--sjyy-fxfw-6)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "}}}, 
 },
},
tRectx0x27: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"34px","backgroundImage":"var(--sjyy-fxfw-6)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(180deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"34px","backgroundImage":"var(--sjyy-fxfw-6)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(180deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "}}}, 
 },
},
tRectx0x28: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"114px","backgroundImage":"var(--sjyy-fxfw-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"customc91acde38a9dd","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"114px","backgroundImage":"var(--sjyy-fxfw-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"customc91acde38a9dd","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x29: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"34px","backgroundImage":"var(--sjyy-fxfw-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom891d9cd207e4","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"34px","backgroundImage":"var(--sjyy-fxfw-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom891d9cd207e4","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x30: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"30px","backgroundImage":"var(--sjyy-fxfw-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(180deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"30px","backgroundImage":"var(--sjyy-fxfw-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(70deg) rotateY(0deg) rotateZ(180deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "}}}, 
 },
},
tRectx0x31: {
defaultStyle: {
            default: {"width":"66px","height":"66px","position":"unset","left":"167px","top":"112px","backgroundImage":"var(--sjyy-fxfw-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom19500dd7c9e1d","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"66px","height":"66px","position":"unset","left":"167px","top":"112px","backgroundImage":"var(--sjyy-fxfw-1)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom19500dd7c9e1d","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x32: {
defaultStyle: {
            default: {"width":"130px","height":"130px","position":"unset","left":"135px","top":"30px","backgroundImage":"var(--sjyy-fxfw-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom125e74f97e6f2","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"130px","height":"130px","position":"unset","left":"135px","top":"30px","backgroundImage":"var(--sjyy-fxfw-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom125e74f97e6f2","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationDuration":"2s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"reverse"}}}, 
 },
},
tRectx0x33: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"148px","top":"128px","backgroundImage":"var(--sjyy-fxfw-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom8dc5212f1384a","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"148px","top":"128px","backgroundImage":"var(--sjyy-fxfw-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom8dc5212f1384a","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate"}}}, 
 },
},
tRectx0x34: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"227px","top":"128px","backgroundImage":"var(--sjyy-fxfw-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom225d02644b162","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate-reverse"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"227px","top":"128px","backgroundImage":"var(--sjyy-fxfw-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":"custom225d02644b162","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"infinite","animationDirection":"alternate-reverse"}}}, 
 },
},
tRectx0x35: {
defaultStyle: {
            default: {"width":"88px","height":"110px","position":"unset","left":"156px","top":"87px","backgroundImage":"var(--sjyy-fxfw-7)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"88px","height":"110px","position":"unset","left":"156px","top":"87px","backgroundImage":"var(--sjyy-fxfw-7)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x36: {
defaultStyle: {
            default: {"width":"34px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"60px","left":"-9px","position":"unset"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"34px","height":"34px","backgroundImage":"var(--t-sjyy-arrow-icon)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","top":"60px","left":"-9px","position":"unset"}}}, 
 },
},
tRectx0x37: {
defaultStyle: {
            default: {"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"-4px","top":"128px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"143px","height":"25px","backgroundImage":"var(--t-interface-count-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"-4px","top":"128px"}}}, 
 },
},
});
const onclick1740017602456 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'showPopComponent',
                    value:'fullDirectionalServicePopComponent',
                    data: {
                      showPopComponent: 'fullDirectionalServicePopComponent'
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
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'typeCode',
                    value:'2',
                    data: {
                      typeCode: '2'
                    },
                  });
};
const onclick1740017656908 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'showPopComponent',
                    value:'fullDirectionalServicePopComponent',
                    data: {
                      showPopComponent: 'fullDirectionalServicePopComponent'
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
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'typeCode',
                    value:'省政府',
                    data: {
                      typeCode: '省政府'
                    },
                  });
};
const onclick1740017689906 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'showPopComponent',
                    value:'fullDirectionalServicePopComponent',
                    data: {
                      showPopComponent: 'fullDirectionalServicePopComponent'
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
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'typeCode',
                    value:'5',
                    data: {
                      typeCode: '5'
                    },
                  });
};
const onclick1740017719743 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'showPopComponent',
                    value:'fullDirectionalServicePopComponent',
                    data: {
                      showPopComponent: 'fullDirectionalServicePopComponent'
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
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'typeCode',
                    value:'6',
                    data: {
                      typeCode: '6'
                    },
                  });
};
const onclick1741832311090 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'showPopComponent',
                    value:'fullDirectionalServicePopComponent',
                    data: {
                      showPopComponent: 'fullDirectionalServicePopComponent'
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
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'typeCode',
                    value:'',
                    data: {
                      typeCode: ''
                    },
                  });
};
// 接口函数
const getAllData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"64f25a0f44a91d6a15f2bb45786a196e","MONITORTIME":""},}).then((res) => {
     // 成功的操作
     if (res?.data?.data) {
  const data = res.data.data;
  for (let key in state.allData) {
    if (data.hasOwnProperty(key)) {
      if(key == 'DATA_TOTAL'){
        state.allData[key] = (parseFloat(data[key] || 0) / 10000).toFixed(2);
      }else{
        state.allData[key] = data[key] || 0;
      }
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
// 初始请求，调取接口
getAllData();
 function handleWindowResize() {
                            setPageScale('t-l-c-rightFullDirectionalService', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-rightFullDirectionalService', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tGradientShadowTextx0x1ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x1.default, componentState.tGradientShadowTextx0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tTextx0x4ComputedData = computed(() => _.merge({}, componentState.tTextx0x4.default, componentState.tTextx0x4?.[state.screenSize]));

 const tTextx0x5ComputedData = computed(() => _.merge({}, componentState.tTextx0x5.default, componentState.tTextx0x5?.[state.screenSize]));

 const tTextx0x6ComputedData = computed(() => _.merge({}, componentState.tTextx0x6.default, componentState.tTextx0x6?.[state.screenSize]));

 const tRowx0x7ComputedData = computed(() => _.merge({}, componentState.tRowx0x7.default, componentState.tRowx0x7?.[state.screenSize]));

 const tTextx0x7x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x7x0.default, componentState.tTextx0x7x0?.[state.screenSize]));

 const tRollingNumberx0x7x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x7x1.default, componentState.tRollingNumberx0x7x1?.[state.screenSize]));

 const tRowx0x8ComputedData = computed(() => _.merge({}, componentState.tRowx0x8.default, componentState.tRowx0x8?.[state.screenSize]));

 const tTextx0x8x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x8x0.default, componentState.tTextx0x8x0?.[state.screenSize]));

 const tRollingNumberx0x8x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x8x1.default, componentState.tRollingNumberx0x8x1?.[state.screenSize]));

 const tRowx0x9ComputedData = computed(() => _.merge({}, componentState.tRowx0x9.default, componentState.tRowx0x9?.[state.screenSize]));

 const tTextx0x9x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x9x0.default, componentState.tTextx0x9x0?.[state.screenSize]));

 const tRollingNumberx0x9x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x9x1.default, componentState.tRollingNumberx0x9x1?.[state.screenSize]));

 const tRowx0x10ComputedData = computed(() => _.merge({}, componentState.tRowx0x10.default, componentState.tRowx0x10?.[state.screenSize]));

 const tTextx0x10x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x10x0.default, componentState.tTextx0x10x0?.[state.screenSize]));

 const tRollingNumberx0x10x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x10x1.default, componentState.tRollingNumberx0x10x1?.[state.screenSize]));

 const tRowx0x11ComputedData = computed(() => _.merge({}, componentState.tRowx0x11.default, componentState.tRowx0x11?.[state.screenSize]));

 const tTextx0x11x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x11x0.default, componentState.tTextx0x11x0?.[state.screenSize]));

 const tRollingNumberx0x11x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x11x1.default, componentState.tRollingNumberx0x11x1?.[state.screenSize]));

 const tRectx0x12ComputedData = computed(() => _.merge({}, componentState.tRectx0x12.default, componentState.tRectx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tRectx0x14ComputedData = computed(() => _.merge({}, componentState.tRectx0x14.default, componentState.tRectx0x14?.[state.screenSize]));

 const tRectx0x15ComputedData = computed(() => _.merge({}, componentState.tRectx0x15.default, componentState.tRectx0x15?.[state.screenSize]));

 const tRowx0x16ComputedData = computed(() => _.merge({}, componentState.tRowx0x16.default, componentState.tRowx0x16?.[state.screenSize]));

 const tTextx0x16x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x16x0.default, componentState.tTextx0x16x0?.[state.screenSize]));

 const tRollingNumberx0x16x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x16x1.default, componentState.tRollingNumberx0x16x1?.[state.screenSize]));

 const tRectx0x17ComputedData = computed(() => _.merge({}, componentState.tRectx0x17.default, componentState.tRectx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tTextx0x19ComputedData = computed(() => _.merge({}, componentState.tTextx0x19.default, componentState.tTextx0x19?.[state.screenSize]));

 const tRowx0x20ComputedData = computed(() => _.merge({}, componentState.tRowx0x20.default, componentState.tRowx0x20?.[state.screenSize]));

 const tTextx0x20x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x20x0.default, componentState.tTextx0x20x0?.[state.screenSize]));

 const tRollingNumberx0x20x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x20x1.default, componentState.tRollingNumberx0x20x1?.[state.screenSize]));

 const tRowx0x21ComputedData = computed(() => _.merge({}, componentState.tRowx0x21.default, componentState.tRowx0x21?.[state.screenSize]));

 const tTextx0x21x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x21x0.default, componentState.tTextx0x21x0?.[state.screenSize]));

 const tRollingNumberx0x21x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x21x1.default, componentState.tRollingNumberx0x21x1?.[state.screenSize]));

 const tRectx0x22ComputedData = computed(() => _.merge({}, componentState.tRectx0x22.default, componentState.tRectx0x22?.[state.screenSize]));

 const tRectx0x23ComputedData = computed(() => _.merge({}, componentState.tRectx0x23.default, componentState.tRectx0x23?.[state.screenSize]));

 const tRectx0x24ComputedData = computed(() => _.merge({}, componentState.tRectx0x24.default, componentState.tRectx0x24?.[state.screenSize]));

 const tRowx0x25ComputedData = computed(() => _.merge({}, componentState.tRowx0x25.default, componentState.tRowx0x25?.[state.screenSize]));

 const tRollingNumberx0x25x0ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x25x0.default, componentState.tRollingNumberx0x25x0?.[state.screenSize]));

 const tRectx0x26ComputedData = computed(() => _.merge({}, componentState.tRectx0x26.default, componentState.tRectx0x26?.[state.screenSize]));

 const tRectx0x27ComputedData = computed(() => _.merge({}, componentState.tRectx0x27.default, componentState.tRectx0x27?.[state.screenSize]));

 const tRectx0x28ComputedData = computed(() => _.merge({}, componentState.tRectx0x28.default, componentState.tRectx0x28?.[state.screenSize]));

 const tRectx0x29ComputedData = computed(() => _.merge({}, componentState.tRectx0x29.default, componentState.tRectx0x29?.[state.screenSize]));

 const tRectx0x30ComputedData = computed(() => _.merge({}, componentState.tRectx0x30.default, componentState.tRectx0x30?.[state.screenSize]));

 const tRectx0x31ComputedData = computed(() => _.merge({}, componentState.tRectx0x31.default, componentState.tRectx0x31?.[state.screenSize]));

 const tRectx0x32ComputedData = computed(() => _.merge({}, componentState.tRectx0x32.default, componentState.tRectx0x32?.[state.screenSize]));

 const tRectx0x33ComputedData = computed(() => _.merge({}, componentState.tRectx0x33.default, componentState.tRectx0x33?.[state.screenSize]));

 const tRectx0x34ComputedData = computed(() => _.merge({}, componentState.tRectx0x34.default, componentState.tRectx0x34?.[state.screenSize]));

 const tRectx0x35ComputedData = computed(() => _.merge({}, componentState.tRectx0x35.default, componentState.tRectx0x35?.[state.screenSize]));

 const tRectx0x36ComputedData = computed(() => _.merge({}, componentState.tRectx0x36.default, componentState.tRectx0x36?.[state.screenSize]));

 const tRectx0x37ComputedData = computed(() => _.merge({}, componentState.tRectx0x37.default, componentState.tRectx0x37?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tGradientShadowTextx0x1ComputedData,
tRectx0x2ComputedData,
tRectx0x3ComputedData,
tTextx0x4ComputedData,
tTextx0x5ComputedData,
tTextx0x6ComputedData,
tRowx0x7ComputedData,
tTextx0x7x0ComputedData,
tRollingNumberx0x7x1ComputedData,
tRowx0x8ComputedData,
tTextx0x8x0ComputedData,
tRollingNumberx0x8x1ComputedData,
tRowx0x9ComputedData,
tTextx0x9x0ComputedData,
tRollingNumberx0x9x1ComputedData,
tRowx0x10ComputedData,
tTextx0x10x0ComputedData,
tRollingNumberx0x10x1ComputedData,
tRowx0x11ComputedData,
tTextx0x11x0ComputedData,
tRollingNumberx0x11x1ComputedData,
tRectx0x12ComputedData,
tRectx0x13ComputedData,
tRectx0x14ComputedData,
tRectx0x15ComputedData,
tRowx0x16ComputedData,
tTextx0x16x0ComputedData,
tRollingNumberx0x16x1ComputedData,
tRectx0x17ComputedData,
tRectx0x18ComputedData,
tTextx0x19ComputedData,
tRowx0x20ComputedData,
tTextx0x20x0ComputedData,
tRollingNumberx0x20x1ComputedData,
tRowx0x21ComputedData,
tTextx0x21x0ComputedData,
tRollingNumberx0x21x1ComputedData,
tRectx0x22ComputedData,
tRectx0x23ComputedData,
tRectx0x24ComputedData,
tRowx0x25ComputedData,
tRollingNumberx0x25x0ComputedData,
tRectx0x26ComputedData,
tRectx0x27ComputedData,
tRectx0x28ComputedData,
tRectx0x29ComputedData,
tRectx0x30ComputedData,
tRectx0x31ComputedData,
tRectx0x32ComputedData,
tRectx0x33ComputedData,
tRectx0x34ComputedData,
tRectx0x35ComputedData,
tRectx0x36ComputedData,
tRectx0x37ComputedData,
onclick1741832311090,
onclick1740017719743,
onclick1740017689906,
onclick1740017656908,
onclick1740017602456,
};
},
};
