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

import { TComponent, TGradientShadowText, TLine, TListCard, TRect } from '@ths/design';
export default {components: {
  TComponent,
  TGradientShadowText,
  TLine,
  TListCard,
  TRect,
},


template: 
`<div id="t-l-c-ecologicalCloudRightDefault" class="t-l-c-ecologicalCloudRightDefault" >` +
`<t-rect id="t-rect-edcd.1292503a5" class="ecologicalCloudRightDefault-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-3e3a.cb840559" class="ecologicalCloudRightDefault-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-0970.d567301a8" class="ecologicalCloudRightDefault-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7cb5.c67f03d6e" class="ecologicalCloudRightDefault-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f20f.3548da196" class="ecologicalCloudRightDefault-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-27b9.85f3c36ea" class="ecologicalCloudRightDefault-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-component id="t-component-11ad.2e2fd201c" class="ecologicalCloudRightDefault-t-component-0-6"  :name="tComponentx0x6ComputedData.name" :c-style="tComponentx0x6ComputedData.cStyle" :src="tComponentx0x6ComputedData.src" :component-name="tComponentx0x6ComputedData.componentName">` +
`</t-component>` +
`<t-component id="t-component-7137.2e7ff2db5" class="ecologicalCloudRightDefault-t-component-0-7"  :name="tComponentx0x7ComputedData.name" :c-style="tComponentx0x7ComputedData.cStyle" :src="tComponentx0x7ComputedData.src" :component-name="tComponentx0x7ComputedData.componentName">` +
`</t-component>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-214c.62fc219fb" class="ecologicalCloudRightDefault-t-gradient-shadow-text-0-8"  :label="tGradientShadowTextx0x8ComputedData.label" :c-style="tGradientShadowTextx0x8ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x8ComputedData.shadowStyle">` +
`</t-gradient-shadow-text>` +
`<t-list-card id="t-list-card-a499.02465ec45" class="ecologicalCloudRightDefault-t-list-card-0-9"  :data="replaceCssVariables(state.hyhjData, global?.theme || global?.activeTheme || '默认主题')" :spacing-x="tListCardx0x9ComputedData.spacingX" :col="tListCardx0x9ComputedData.col" :direction="tListCardx0x9ComputedData.direction" :exchange-order="tListCardx0x9ComputedData.exchangeOrder" :unit-break="tListCardx0x9ComputedData.unitBreak" :key-field="tListCardx0x9ComputedData.keyField" :active-key-field="tListCardx0x9ComputedData.activeKeyField" :active="tListCardx0x9ComputedData.active" :c-style="tListCardx0x9ComputedData.cStyle" @click="onclick1741833616390">` +
`</t-list-card>` +
`<t-component id="t-component-6050.1fcb14e7d" class="ecologicalCloudRightDefault-t-component-0-10"  :name="tComponentx0x10ComputedData.name" :c-style="tComponentx0x10ComputedData.cStyle" :src="tComponentx0x10ComputedData.src" :component-name="tComponentx0x10ComputedData.componentName">` +
`</t-component>` +
`<t-component id="t-component-eded.b20b448c2" class="ecologicalCloudRightDefault-t-component-0-11"  :name="tComponentx0x11ComputedData.name" :c-style="tComponentx0x11ComputedData.cStyle" :src="tComponentx0x11ComputedData.src" :component-name="tComponentx0x11ComputedData.componentName">` +
`</t-component>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-654a.0cdaf5333" class="ecologicalCloudRightDefault-t-gradient-shadow-text-0-12"  :label="tGradientShadowTextx0x12ComputedData.label" :c-style="tGradientShadowTextx0x12ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x12ComputedData.shadowStyle">` +
`</t-gradient-shadow-text>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-4bb6.f3db337a" class="ecologicalCloudRightDefault-t-gradient-shadow-text-0-13"  :label="tGradientShadowTextx0x13ComputedData.label" :c-style="tGradientShadowTextx0x13ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x13ComputedData.shadowStyle">` +
`</t-gradient-shadow-text>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-6126.3acbfdb8f" class="ecologicalCloudRightDefault-t-gradient-shadow-text-0-14"  :label="tGradientShadowTextx0x14ComputedData.label" :c-style="tGradientShadowTextx0x14ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x14ComputedData.shadowStyle">` +
`</t-gradient-shadow-text>` +
`<t-list-card id="t-list-card-033a.08580dac5" class="ecologicalCloudRightDefault-t-list-card-0-15"  :data="replaceCssVariables(state.trhjData, global?.theme || global?.activeTheme || '默认主题')" :spacing-x="tListCardx0x15ComputedData.spacingX" :col="tListCardx0x15ComputedData.col" :direction="tListCardx0x15ComputedData.direction" :exchange-order="tListCardx0x15ComputedData.exchangeOrder" :unit-break="tListCardx0x15ComputedData.unitBreak" :key-field="tListCardx0x15ComputedData.keyField" :active-key-field="tListCardx0x15ComputedData.activeKeyField" :active="tListCardx0x15ComputedData.active" :c-style="tListCardx0x15ComputedData.cStyle" @click="onclick1741833647141">` +
`</t-list-card>` +
`<t-list-card id="t-list-card-a8b1.a802e15a3" class="ecologicalCloudRightDefault-t-list-card-0-16"  :data="replaceCssVariables(state.pwxkData, global?.theme || global?.activeTheme || '默认主题')" :spacing-x="tListCardx0x16ComputedData.spacingX" :col="tListCardx0x16ComputedData.col" :direction="tListCardx0x16ComputedData.direction" :exchange-order="tListCardx0x16ComputedData.exchangeOrder" :unit-break="tListCardx0x16ComputedData.unitBreak" :key-field="tListCardx0x16ComputedData.keyField" :active-key-field="tListCardx0x16ComputedData.activeKeyField" :active="tListCardx0x16ComputedData.active" :c-style="tListCardx0x16ComputedData.cStyle" @click="onclick1741833673654">` +
`</t-list-card>` +
`<t-list-card id="t-list-card-4482.a3988744d" class="ecologicalCloudRightDefault-t-list-card-0-17"  :data="replaceCssVariables(state.xfjbData, global?.theme || global?.activeTheme || '默认主题')" :spacing-x="tListCardx0x17ComputedData.spacingX" :col="tListCardx0x17ComputedData.col" :direction="tListCardx0x17ComputedData.direction" :exchange-order="tListCardx0x17ComputedData.exchangeOrder" :unit-break="tListCardx0x17ComputedData.unitBreak" :key-field="tListCardx0x17ComputedData.keyField" :active-key-field="tListCardx0x17ComputedData.activeKeyField" :active="tListCardx0x17ComputedData.active" :c-style="tListCardx0x17ComputedData.cStyle" @click="onclick1741833700700">` +
`</t-list-card>` +
`<t-list-card id="t-list-card-a7c9.aacca630a" class="ecologicalCloudRightDefault-t-list-card-0-18"  :data="replaceCssVariables(state.hjzfData, global?.theme || global?.activeTheme || '默认主题')" :spacing-x="tListCardx0x18ComputedData.spacingX" :col="tListCardx0x18ComputedData.col" :direction="tListCardx0x18ComputedData.direction" :exchange-order="tListCardx0x18ComputedData.exchangeOrder" :unit-break="tListCardx0x18ComputedData.unitBreak" :key-field="tListCardx0x18ComputedData.keyField" :active-key-field="tListCardx0x18ComputedData.activeKeyField" :active="tListCardx0x18ComputedData.active" :c-style="tListCardx0x18ComputedData.cStyle" @click="onclick1741833741717">` +
`</t-list-card>` +
`<t-list-card id="t-list-card-ff42.10cf924c4" class="ecologicalCloudRightDefault-t-list-card-0-19"  :data="replaceCssVariables(state.zwfwData, global?.theme || global?.activeTheme || '默认主题')" :spacing-x="tListCardx0x19ComputedData.spacingX" :col="tListCardx0x19ComputedData.col" :direction="tListCardx0x19ComputedData.direction" :exchange-order="tListCardx0x19ComputedData.exchangeOrder" :unit-break="tListCardx0x19ComputedData.unitBreak" :key-field="tListCardx0x19ComputedData.keyField" :active-key-field="tListCardx0x19ComputedData.activeKeyField" :active="tListCardx0x19ComputedData.active" :c-style="tListCardx0x19ComputedData.cStyle">` +
`</t-list-card>` +
`<t-line id="t-line-071b.b42270fd3" class="ecologicalCloudRightDefault-t-line-0-20"  :c-style="tLinex0x20ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-78f7.304c8b222" class="ecologicalCloudRightDefault-t-line-0-21"  :c-style="tLinex0x21ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-b83a.838323af1" class="ecologicalCloudRightDefault-t-line-0-22"  :c-style="tLinex0x22ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-004f.5399ff72e" class="ecologicalCloudRightDefault-t-line-0-23"  :c-style="tLinex0x23ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-c156.c1844737f" class="ecologicalCloudRightDefault-t-line-0-24"  :c-style="tLinex0x24ComputedData.cStyle">` +
`</t-line>` +
`<t-component id="t-component-1054.6d833e128" class="ecologicalCloudRightDefault-t-component-0-25"  :name="tComponentx0x25ComputedData.name" :c-style="tComponentx0x25ComputedData.cStyle" :src="tComponentx0x25ComputedData.src" :component-name="tComponentx0x25ComputedData.componentName">` +
`</t-component>` +
`<t-component id="t-component-5857.9f31bef28" class="ecologicalCloudRightDefault-t-component-0-26"  :name="tComponentx0x26ComputedData.name" :c-style="tComponentx0x26ComputedData.cStyle" :src="tComponentx0x26ComputedData.src" :component-name="tComponentx0x26ComputedData.componentName">` +
`</t-component>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-8cbc.b65930f57" class="ecologicalCloudRightDefault-t-gradient-shadow-text-0-27"  :label="tGradientShadowTextx0x27ComputedData.label" :c-style="tGradientShadowTextx0x27ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x27ComputedData.shadowStyle">` +
`</t-gradient-shadow-text>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-9ec1.36b8580c8" class="ecologicalCloudRightDefault-t-gradient-shadow-text-0-28"  :label="tGradientShadowTextx0x28ComputedData.label" :c-style="tGradientShadowTextx0x28ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x28ComputedData.shadowStyle">` +
`</t-gradient-shadow-text>` +
`<t-gradient-shadow-text id="t-gradient-shadow-text-45eb.78fbf3ed4" class="ecologicalCloudRightDefault-t-gradient-shadow-text-0-29"  :label="tGradientShadowTextx0x29ComputedData.label" :c-style="tGradientShadowTextx0x29ComputedData.cStyle" :shadow-style="tGradientShadowTextx0x29ComputedData.shadowStyle">` +
`</t-gradient-shadow-text>` +
`<t-line id="t-line-9e30.0fa50e148" class="ecologicalCloudRightDefault-t-line-0-30"  :c-style="tLinex0x30ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-924d.d6fe64367" class="ecologicalCloudRightDefault-t-line-0-31"  :c-style="tLinex0x31ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-943b.93f268c6c" class="ecologicalCloudRightDefault-t-line-0-32"  :c-style="tLinex0x32ComputedData.cStyle">` +
`</t-line>` +
`<t-rect v-if="state.ecologicalCloudAllState.selectedBlock === 'hyhjEnvironment'" id="t-rect-78f5.1ee430974" class="ecologicalCloudRightDefault-t-rect-0-33"  :tip="tRectx0x33ComputedData.tip" :label="tRectx0x33ComputedData.label" :active="tRectx0x33ComputedData.active" :c-style="tRectx0x33ComputedData.cStyle">` +
`</t-rect>` +
`<t-line id="t-line-edba.a05946a5f" class="ecologicalCloudRightDefault-t-line-0-34"  :c-style="tLinex0x34ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-96a6.2bacafe75" class="ecologicalCloudRightDefault-t-line-0-35"  :c-style="tLinex0x35ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-9a2b.a74878779" class="ecologicalCloudRightDefault-t-line-0-36"  :c-style="tLinex0x36ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-99d6.572ab7bb5" class="ecologicalCloudRightDefault-t-line-0-37"  :c-style="tLinex0x37ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-b7a8.fc9188f" class="ecologicalCloudRightDefault-t-line-0-38"  :c-style="tLinex0x38ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-6a99.cf3367d3" class="ecologicalCloudRightDefault-t-line-0-39"  :c-style="tLinex0x39ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-61bb.fd791540b" class="ecologicalCloudRightDefault-t-line-0-40"  :c-style="tLinex0x40ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-eb7e.894ec077e" class="ecologicalCloudRightDefault-t-line-0-41"  :c-style="tLinex0x41ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-017a.d6e868d5" class="ecologicalCloudRightDefault-t-line-0-42"  :c-style="tLinex0x42ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-5a32.48b8881d5" class="ecologicalCloudRightDefault-t-line-0-43"  :c-style="tLinex0x43ComputedData.cStyle">` +
`</t-line>` +
`<t-rect v-if="state.ecologicalCloudAllState.selectedBlock === 'pwxkEnforcement'" id="t-rect-c4b8.9ca5d6417" class="ecologicalCloudRightDefault-t-rect-0-44"  :tip="tRectx0x44ComputedData.tip" :label="tRectx0x44ComputedData.label" :active="tRectx0x44ComputedData.active" :c-style="tRectx0x44ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.ecologicalCloudAllState.selectedBlock === 'xfjbEnforcement'" id="t-rect-0fcd.a25508206" class="ecologicalCloudRightDefault-t-rect-0-45"  :tip="tRectx0x45ComputedData.tip" :label="tRectx0x45ComputedData.label" :active="tRectx0x45ComputedData.active" :c-style="tRectx0x45ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.ecologicalCloudAllState.selectedBlock === 'trhjEnvironment'" id="t-rect-9204.8e8aeb0e2" class="ecologicalCloudRightDefault-t-rect-0-46"  :tip="tRectx0x46ComputedData.tip" :label="tRectx0x46ComputedData.label" :active="tRectx0x46ComputedData.active" :c-style="tRectx0x46ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.ecologicalCloudAllState.selectedBlock === 'hjzfEnforcement'" id="t-rect-c1a3.ebe1e8a45" class="ecologicalCloudRightDefault-t-rect-0-47"  :tip="tRectx0x47ComputedData.tip" :label="tRectx0x47ComputedData.label" :active="tRectx0x47ComputedData.active" :c-style="tRectx0x47ComputedData.cStyle">` +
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
   pwxkTypeAppURL: "http://192.168.0.202:7777/mapgo2.0/preview.html?appID=b36b11367b0846e099e0cf40a1cd8efc&appType=2D&appName=%E9%A9%BE%E9%A9%B6%E8%88%B1-%E7%94%9F%E6%80%81%E4%BA%91-%E5%8F%B3%E5%B1%8F",
   ecologicalCloudAllState: {"selectedBlock":""},
   excellentRateAppURL: "http://192.168.0.202:7777/mapgo5.0/preview.html?appID=600e7e5a31914ca5a057f74a08302395&appType=2D&appName=%E9%A9%BE%E9%A9%B6%E8%88%B1-%E6%A6%82%E8%A7%88-%E5%9C%BA%E6%99%AF%E6%95%B4%E5%90%88",
   trhjFarmingMonitorTime: "",
   trhjConstructMonitorTime: "",
   hyhjMonitorTime: "",
   zwfwData: [{"title":"新增行政事项","num":"--","unit":"个"},{"title":"创建资源目录数量","num":"--","unit":"个"},{"title":"上传共享数据集","num":"--","unit":"个"},{"title":"公开共享数据集","num":"--","unit":"个"}],
   hjzfData: [{"title":"累计执法数量","num":"--","unit":"件"},{"title":"年人均执法数","num":"--","unit":"件/人.年"},{"title":"年检查家次","num":"--","unit":"家次"},{"title":"本月非现场检查次数","num":"--","unit":"次"}],
   xfjbData: [{"title":"累计信访投诉量","num":"--","unit":"件"},{"title":"累计办结回复量","num":"--","unit":"件"},{"title":"本月大气污染投诉量","num":"--","unit":"件"},{"title":"本月噪声污染投诉量","num":"--","unit":"件"}],
   pwxkData: [{"title":"累计发证量","num":"--","unit":"家"},{"title":"重点管理","num":"--","unit":"家"},{"title":"简化管理","num":"--","unit":"家"},{"title":"登记管理","num":"--","unit":"家"}],
   trhjData: [{"title":"受污染耕地安全利用率","num":"--","unit":"%"},{"title":"调查地块","num":"--","unit":"个"},{"title":"建设用地","num":"--","unit":"个"},{"title":"重点建设用地安全利用率","num":"--","unit":"%"}],
   hyhjData: [{"title":"本月水质优良率","num":"--","unit":"%"},{"title":"近岸海域监测点","num":"--","unit":"个"},{"title":"本月超标点位","num":"--","unit":"个"},{"title":"漂浮垃圾岸段","num":"--","unit":"个"}],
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
            default: {"width":"400px","height":"85px","position":"unset","left":"0px","top":"51px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"85px","position":"unset","left":"0px","top":"51px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)"}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"400px","height":"85px","position":"unset","left":"0px","top":"206px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"85px","position":"unset","left":"0px","top":"206px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"400px","height":"85px","position":"unset","left":"0px","top":"363px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"85px","position":"unset","left":"0px","top":"363px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"400px","height":"85px","position":"unset","left":"0px","top":"521px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"85px","position":"unset","left":"0px","top":"521px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"400px","height":"85px","position":"unset","left":"0px","top":"680px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"85px","position":"unset","left":"0px","top":"680px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"400px","height":"85px","position":"unset","left":"0px","top":"838px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"85px","position":"unset","left":"0px","top":"838px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","backgroundColor":"var(--t-card-bgc)","animationName":""}}}, 
 },
},
tComponentx0x6: {
defaultStyle: {
            default: {"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"0px","animationName":""},
            
            },
 default: { 
 
name:"secondTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"0px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/secondTitle",
componentName:"secondTitleComponent", 
 },
},
tComponentx0x7: {
defaultStyle: {
            default: {"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"313px","animationName":""},
            
            },
 default: { 
 
name:"secondTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"313px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/secondTitle",
componentName:"secondTitleComponent", 
 },
},
tGradientShadowTextx0x8: {
defaultStyle: {
            default: {"width":"137px","height":"31px","position":"unset","left":"43px","top":"15px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
label:"海洋环境",
cStyle:{"wrapper":{"default":{"width":"137px","height":"31px","position":"unset","left":"43px","top":"15px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tListCardx0x9: {
defaultStyle: {
            default: {"width":"400px","height":"70px","position":"unset","left":"0px","top":"58px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","cursor":"pointer"},
            
            },
 default: { 
 
data:[{"title":"本月水质优良率","num":"--","unit":"%"},{"title":"近岸海域监测点","num":"--","unit":"个"},{"title":"本月超标点位","num":"--","unit":"个"},{"title":"漂浮垃圾岸段","num":"--","unit":"个"}],
spacingX:16,
col:4,
direction:"vertical",
exchangeOrder:false,
unitBreak:false,
keyField:{"icon":"icon","title":"title","num":"num","unit":"unit","color":"color","special":"special","selectIcon":"selectIcon"},
activeKeyField:"title",
active:"",
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","position":"unset","left":"0px","top":"58px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","cursor":"pointer"}},"itemWrapper":{"default":{"height":"70px","cursor":"pointer","backgroundColor":"rgba(26, 27, 31, 0)","borderRight":"1px none rgb(23,62,228)"}},"title":{"default":{"whiteSpace":"nowrap","textOverflow":"ellipsis","max-width":"84px","overflow":"hidden","fontSize":"14px","color":"var(--t-text)"}},"num":{"default":{"fontSize":"22px","fontWeight":"700","fontFamily":"DIN-black","color":"var(--t-text)","max-width":"50px","overflow":"hidden"}},"unit":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)"}},"outerWrapper":{"default":{"borderRight":"1px none rgb(23,62,228)","cursor":"auto"}}}, 
 },
},
tComponentx0x10: {
defaultStyle: {
            default: {"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"156px","animationName":""},
            
            },
 default: { 
 
name:"secondTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"156px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/secondTitle",
componentName:"secondTitleComponent", 
 },
},
tComponentx0x11: {
defaultStyle: {
            default: {"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"630px","animationName":""},
            
            },
 default: { 
 
name:"secondTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"630px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/secondTitle",
componentName:"secondTitleComponent", 
 },
},
tGradientShadowTextx0x12: {
defaultStyle: {
            default: {"width":"137px","height":"31px","position":"unset","left":"43px","top":"171px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
label:"土壤环境",
cStyle:{"wrapper":{"default":{"width":"137px","height":"31px","position":"unset","left":"43px","top":"171px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tGradientShadowTextx0x13: {
defaultStyle: {
            default: {"width":"137px","height":"31px","position":"unset","left":"43px","top":"328px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
label:"排污许可",
cStyle:{"wrapper":{"default":{"width":"137px","height":"31px","position":"unset","left":"43px","top":"328px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tGradientShadowTextx0x14: {
defaultStyle: {
            default: {"width":"137px","height":"31px","position":"unset","left":"43px","top":"645px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
label:"环境执法",
cStyle:{"wrapper":{"default":{"width":"137px","height":"31px","position":"unset","left":"43px","top":"645px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tListCardx0x15: {
defaultStyle: {
            default: {"width":"400px","height":"70px","position":"unset","left":"0px","top":"214px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
data:[{"title":"受污染耕地安全利用率","num":"--","unit":"%"},{"title":"调查地块","num":"--","unit":"个"},{"title":"建设用地","num":"--","unit":"个"},{"title":"重点建设用地安全利用率","num":"--","unit":"%"}],
spacingX:16,
col:4,
direction:"vertical",
exchangeOrder:false,
unitBreak:false,
keyField:{"icon":"icon","title":"title","num":"num","unit":"unit","color":"color","special":"special","selectIcon":"selectIcon"},
activeKeyField:"title",
active:"",
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","position":"unset","left":"0px","top":"214px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"}},"itemWrapper":{"default":{"height":"70px","cursor":"pointer","backgroundColor":"rgba(26, 27, 31, 0)","borderRight":"1px none rgb(23,62,228)"}},"title":{"default":{"whiteSpace":"nowrap","textOverflow":"ellipsis","max-width":"84px","overflow":"hidden","fontSize":"14px","color":"var(--t-text)"}},"num":{"default":{"fontSize":"22px","fontWeight":"700","fontFamily":"DIN-black","color":"var(--t-text)","max-width":"50px","overflow":"hidden"}},"unit":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)"}},"outerWrapper":{"default":{"borderRight":"1px none rgb(23,62,228)"}}}, 
 },
},
tListCardx0x16: {
defaultStyle: {
            default: {"width":"400px","height":"70px","position":"unset","left":"0px","top":"371px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
data:[{"title":"累计发证量","num":"--","unit":"家"},{"title":"重点管理","num":"--","unit":"家"},{"title":"简化管理","num":"--","unit":"家"},{"title":"登记管理","num":"--","unit":"家"}],
spacingX:16,
col:4,
direction:"vertical",
exchangeOrder:false,
unitBreak:false,
keyField:{"icon":"icon","title":"title","num":"num","unit":"unit","color":"color","special":"special","selectIcon":"selectIcon"},
activeKeyField:"title",
active:"",
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","position":"unset","left":"0px","top":"371px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"}},"itemWrapper":{"default":{"height":"70px","cursor":"pointer","backgroundColor":"rgba(26, 27, 31, 0)","borderRight":"1px none rgb(23,62,228)"}},"title":{"default":{"whiteSpace":"nowrap","textOverflow":"ellipsis","max-width":"84px","overflow":"hidden","fontSize":"14px","color":"var(--t-text)"}},"num":{"default":{"fontSize":"22px","fontWeight":"700","fontFamily":"DIN-black","color":"var(--t-text)","max-width":"50px","overflow":"hidden"}},"unit":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)"}},"outerWrapper":{"default":{"borderRight":"1px none rgb(23,62,228)"}}}, 
 },
},
tListCardx0x17: {
defaultStyle: {
            default: {"width":"400px","height":"70px","position":"unset","left":"0px","top":"529px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
data:[{"title":"累计信访投诉量","num":"--","unit":"件"},{"title":"累计办结回复量","num":"--","unit":"件"},{"title":"本月大气污染投诉量","num":"--","unit":"件"},{"title":"本月噪声污染投诉量","num":"--","unit":"件"}],
spacingX:16,
col:4,
direction:"vertical",
exchangeOrder:false,
unitBreak:false,
keyField:{"icon":"icon","title":"title","num":"num","unit":"unit","color":"color","special":"special","selectIcon":"selectIcon"},
activeKeyField:"title",
active:"",
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","position":"unset","left":"0px","top":"529px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"}},"itemWrapper":{"default":{"height":"70px","cursor":"pointer","backgroundColor":"rgba(26, 27, 31, 0)","borderRight":"1px none rgb(23,62,228)"}},"title":{"default":{"whiteSpace":"nowrap","textOverflow":"ellipsis","max-width":"84px","overflow":"hidden","fontSize":"14px","color":"var(--t-text)"}},"num":{"default":{"fontSize":"22px","fontWeight":"700","fontFamily":"DIN-black","color":"var(--t-text)","max-width":"50px","overflow":"hidden"}},"unit":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)"}},"outerWrapper":{"default":{"borderRight":"1px none rgb(23,62,228)"}}}, 
 },
},
tListCardx0x18: {
defaultStyle: {
            default: {"width":"400px","height":"70px","position":"unset","left":"0px","top":"688px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
data:[{"title":"累计执法数量","num":"--","unit":"件"},{"title":"年人均执法数","num":"--","unit":"件/人.年"},{"title":"年检查家次","num":"--","unit":"家次"},{"title":"本月非现场检查次数","num":"--","unit":"次"}],
spacingX:16,
col:4,
direction:"vertical",
exchangeOrder:false,
unitBreak:false,
keyField:{"icon":"icon","title":"title","num":"num","unit":"unit","color":"color","special":"special","selectIcon":"selectIcon"},
activeKeyField:"title",
active:"",
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","position":"unset","left":"0px","top":"688px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"pointer"}},"itemWrapper":{"default":{"height":"70px","cursor":"pointer","backgroundColor":"rgba(26, 27, 31, 0)","borderRight":"1px none rgb(23,62,228)"}},"title":{"default":{"whiteSpace":"nowrap","textOverflow":"ellipsis","max-width":"84px","overflow":"hidden","fontSize":"14px","color":"var(--t-text)"}},"num":{"default":{"fontSize":"22px","fontWeight":"700","fontFamily":"DIN-black","color":"var(--t-text)","max-width":"50px","overflow":"hidden"}},"unit":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)"}},"outerWrapper":{"default":{"borderRight":"1px none rgb(23,62,228)"}}}, 
 },
},
tListCardx0x19: {
defaultStyle: {
            default: {"width":"400px","height":"70px","position":"unset","left":"0px","top":"848px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
data:[{"title":"新增行政事项","num":"--","unit":"个"},{"title":"创建资源目录数量","num":"--","unit":"个"},{"title":"上传共享数据集","num":"--","unit":"个"},{"title":"公开共享数据集","num":"--","unit":"个"}],
spacingX:16,
col:4,
direction:"vertical",
exchangeOrder:false,
unitBreak:false,
keyField:{"icon":"icon","title":"title","num":"num","unit":"unit","color":"color","special":"special","selectIcon":"selectIcon"},
activeKeyField:"title",
active:"",
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","position":"unset","left":"0px","top":"848px","backgroundImage":"var(--sty-card-bgc)","border":"1px solid","borderImage":"var(--sty-card-border) 1","animationName":"","cursor":"auto"}},"itemWrapper":{"default":{"height":"70px","cursor":"auto","backgroundColor":"rgba(26, 27, 31, 0)","borderRight":"1px none rgb(23,62,228)"}},"title":{"default":{"whiteSpace":"nowrap","textOverflow":"ellipsis","max-width":"84px","overflow":"hidden","fontSize":"14px","color":"var(--t-text)"}},"num":{"default":{"fontSize":"22px","fontWeight":"700","fontFamily":"DIN-black","color":"var(--t-text)","max-width":"50px","overflow":"hidden"}},"unit":{"default":{"fontSize":"14px","color":"var(--t-color-text-green)"}},"outerWrapper":{"default":{"borderRight":"1px none rgb(23,62,228)"}}}, 
 },
},
tLinex0x20: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"73px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"73px"}}}, 
 },
},
tLinex0x21: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"73px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"73px","animationName":""}}}, 
 },
},
tLinex0x22: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"73px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"73px","animationName":""}}}, 
 },
},
tLinex0x23: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"229px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"229px","animationName":""}}}, 
 },
},
tLinex0x24: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"229px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"229px","animationName":""}}}, 
 },
},
tComponentx0x25: {
defaultStyle: {
            default: {"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"471px","animationName":""},
            
            },
 default: { 
 
name:"secondTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"471px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/secondTitle",
componentName:"secondTitleComponent", 
 },
},
tComponentx0x26: {
defaultStyle: {
            default: {"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"788px","animationName":""},
            
            },
 default: { 
 
name:"secondTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"52px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"788px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/secondTitle",
componentName:"secondTitleComponent", 
 },
},
tGradientShadowTextx0x27: {
defaultStyle: {
            default: {"width":"137px","height":"31px","position":"unset","left":"43px","top":"486px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
label:"信访举报",
cStyle:{"wrapper":{"default":{"width":"137px","height":"31px","position":"unset","left":"43px","top":"486px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tGradientShadowTextx0x28: {
defaultStyle: {
            default: {"width":"166px","height":"31px","position":"unset","left":"44px","top":"803px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
label:"政务及公共服务",
cStyle:{"wrapper":{"default":{"width":"166px","height":"31px","position":"unset","left":"44px","top":"803px","fontFamily":"方正综艺","fontSize":"20px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"300","color":"rgba(255, 255, 255, 1)","fontSize":"20px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tGradientShadowTextx0x29: {
defaultStyle: {
            default: {"width":"170px","height":"20px","position":"unset","left":"206px","top":"808px","fontFamily":"方正综艺","fontSize":"14px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"},
            
            },
 default: { 
 
label:"（与省政府平台联动）",
cStyle:{"wrapper":{"default":{"width":"170px","height":"20px","position":"unset","left":"206px","top":"808px","fontFamily":"方正综艺","fontSize":"14px","color":"","textAlign":"left","backgroundColor":"","letterSpacing":"2px","paddingLeft":"0px","marginLeft":"0px","animationName":"","cursor":"auto"}},"textStyle":{"default":{"-webkit-text-fill-color":"transparent","-webkit-background-clip":"text","backgroundImage":"linear-gradient(rgba(255, 255, 255, 1),rgba(255, 255, 255, 1))","fontWeight":"400","color":"rgba(255, 255, 255, 1)","fontSize":"14px","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","fontFamily":"方正综艺","paddingLeft":"0px","paddingTop":"4px"}},"textShadowStyle":{"default":{"fontWeight":"bold","color":"","fontFamily":"方正综艺","paddingLeft":"10px","paddingTop":"4px","fontSize":"14px"}}},
shadowStyle:{"blur":"8PX","color":"#00738A"}, 
 },
},
tLinex0x30: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"703px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"703px","animationName":""}}}, 
 },
},
tLinex0x31: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"863px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"863px","animationName":""}}}, 
 },
},
tLinex0x32: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"863px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"863px","animationName":""}}}, 
 },
},
tRectx0x33: {
defaultStyle: {
            default: {"width":"400px","height":"70px","position":"unset","left":"0px","top":"58px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","position":"unset","left":"0px","top":"58px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"}}}, 
 },
},
tLinex0x34: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"229px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"229px","animationName":""}}}, 
 },
},
tLinex0x35: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"386px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"386px","animationName":""}}}, 
 },
},
tLinex0x36: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"386px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"386px","animationName":""}}}, 
 },
},
tLinex0x37: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"386px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"386px","animationName":""}}}, 
 },
},
tLinex0x38: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"544px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"544px","animationName":""}}}, 
 },
},
tLinex0x39: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"544px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"299px","top":"544px","animationName":""}}}, 
 },
},
tLinex0x40: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"544px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"544px","animationName":""}}}, 
 },
},
tLinex0x41: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"703px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"100px","top":"703px","animationName":""}}}, 
 },
},
tLinex0x42: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"703px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"703px","animationName":""}}}, 
 },
},
tLinex0x43: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"863px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"199px","top":"863px","animationName":""}}}, 
 },
},
tRectx0x44: {
defaultStyle: {
            default: {"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"}}}, 
 },
},
tRectx0x45: {
defaultStyle: {
            default: {"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"}}}, 
 },
},
tRectx0x46: {
defaultStyle: {
            default: {"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none"}}}, 
 },
},
tRectx0x47: {
defaultStyle: {
            default: {"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none","position":"unset","left":"0px","top":"688px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"70px","box-shadow":"rgba(255, 232, 168, 1) 0px 0px 10px 0px inset","borderLeft":"1px solid #FFE8A8","borderTop":"1px solid #FFE8A8","borderRight":"1px solid #FFE8A8","borderBottom":"1px solid #FFE8A8","pointerEvents":"none","position":"unset","left":"0px","top":"688px"}}}, 
 },
},
});
const changeCardSelect = (typeValue) => {
/**
 * typeValue 卡片类型值
 */

// 卡片选中(hyhjEnvironment-海洋环境,trhjEnvironment-土壤环境
// pwxkEnforcement-排污许可,xfjbEnforcement-信访举报，hjzfEnforcement-环境执法
// zwfw-政务服务)

// state.cardSelect = (state.cardSelect === typeValue || !typeValue) ? '' : typeValue;
if (typeValue !== state.ecologicalCloudAllState.selectedBlock) {
  state.ecologicalCloudAllState.selectedBlock = typeValue;
  sendExcellentRateMes();
  sendPwxkTypeMes();
}
};
const sendExcellentRateMes = () => {
const regionLevelText = getRegionLevel(global.REGION_CODE);
const indicatorMap = {
  // 海洋环境
  'hyhjEnvironment': '5',
  // 土壤环境
  'trhjEnvironment': '7'
}
const selectedIndicatorCode = indicatorMap[state.ecologicalCloudAllState.selectedBlock];

function sendChangeAllStatusMes(indicatorCode) {
  /**
   * @params indicatorCode 指标
   */
  const theme = global.theme === '蓝色主题' ? 'blue' : 'green';
  rootData.rootSocket.emit('message', {
    room: global.socketRoom,
    type: 'changeAllStatus',
    data: {
      indicator: indicatorCode, // 指标
      time: state.ecologicalCloudAllState.selectedBlock === 'hyhjEnvironment' ? state.hyhjMonitorTime : '', // 时间
      dateType: 'CUR_MONTH', //时间类型，默认DAY,月：CUR_MONTH、年：ACC_MONTH
      REGION_NAME: global.REGION_NAME, // 行政区名称，非必须
      REGION_CODE: global.REGION_CODE, // 行政区编码
      theme: theme,
      dataSource: 'sty', // 如果是生态云发送的消息，加上这个值
    },
  });
}

if (
  state.ecologicalCloudAllState.selectedBlock
  && state.ecologicalCloudAllState.selectedBlock.endsWith('Environment')
  && !state.ecologicalCloudAllState.realtimeBtnActive
) {
  if (regionLevelText === 'province') {
    state.ecologicalCloudAllState.isExcellentRateSendAR = false;
    sendChangeAllStatusMes(selectedIndicatorCode);
  } else if (regionLevelText === 'city' || regionLevelText === 'county') {
    if (!state.ecologicalCloudAllState.isExcellentRateSendAR) {
      // 先移除，再加载
      // 引入生态云整体（父级页面）的方法，并赋值给state对应的变量，调用直接state.xxx()
      if (state.removeExistedMapScenes) {
        state.removeExistedMapScenes();
      }

      setTimeout(() => {
        rootData.rootSocket.emit('message', {
          room: global.socketRoom, // 房间号
          type: 'setAppAR', // 消息名称
          data: [
            {
              resCode: 'air',
              resName: '大气',
              opType: 'add',
              appURL: state.excellentRateAppURL,
            }
          ],
        });
      }, 500);

      global.mapChangeAllStatusParams = {
        indicator: selectedIndicatorCode, // 指标
        time: state.hyhjMonitorTime,
        dateType: 'CUR_MONTH', //时间类型，默认DAY,月：CUR_MONTH、年：ACC_MONTH
        rendType: 'idw',
      };
      state.ecologicalCloudAllState.isExcellentRateSendAR = true;
      // 其他是否切换场景置为false，以便再次点击对应内容的时候切换对应的二维场景
      state.ecologicalCloudAllState.isProportionSendAppAR = false;
      state.ecologicalCloudAllState.isPollutionConcentrationSendAR = false;
      state.ecologicalCloudAllState.isSectionSendAppAR = false;
      state.ecologicalCloudAllState.isPwxkTypeSendAppAR = false;
      return;
    }
    sendChangeAllStatusMes(selectedIndicatorCode);
  }
}

};
const getProvider = () => {
// 生态云整体-state
const wholeRootData = inject('ecologicalCloudAllState');
state.ecologicalCloudAllState = wholeRootData;

// 引入生态云整体（父级页面）的方法，并赋值给state对应的变量，调用直接state.xxx()
state.removeExistedMapScenes = inject('removeExistedMapScenes');
state.closeRealtimeSide = inject('closeRealtimeSide');
global.isMapTool = false;
};
const watchValues = () => {
watch(() => global.REGION_CODE, () => {
  sendExcellentRateMes();
  sendPwxkTypeMes();
});
};
const sendPwxkTypeMes = () => {
const regionLevelText = getRegionLevel(global.REGION_CODE);
const indicatorMap = {
  // 排污许可
  'pwxkEnforcement': 'pwxk',
  // 信访举报
  'xfjbEnforcement': 'xfts',
  // 环境执法
  'hjzfEnforcement': 'hjzf',
}
const selectedIndicatorCode = indicatorMap[state.ecologicalCloudAllState.selectedBlock];

function sendChangeAllStatusMes(indicatorCode) {
  /**
   * @params indicatorCode 指标
   */
  const theme = global.theme === '蓝色主题' ? 'blue' : 'green';
  rootData.rootSocket.emit('message', {
    room: global.socketRoom,
    type: 'changeAllStatus',
    data: {
      indicator: indicatorCode, // 指标
      REGION_NAME: global.REGION_NAME, // 行政区名称，非必须
      REGION_CODE: global.REGION_CODE, // 行政区编码
      theme: theme,
      dataSource: 'sty', // 如果是生态云发送的消息，加上这个值
    },
  });
}

if (
  state.ecologicalCloudAllState.selectedBlock
  && state.ecologicalCloudAllState.selectedBlock.endsWith('Enforcement')
  && !state.ecologicalCloudAllState.realtimeBtnActive
) {
  if (regionLevelText === 'province') {
    state.ecologicalCloudAllState.isPwxkTypeSendAppAR = false;

    sendChangeAllStatusMes(selectedIndicatorCode);
  } else if (regionLevelText === 'city' || regionLevelText === 'county') {
    if (!state.ecologicalCloudAllState.isPwxkTypeSendAppAR) {
      // 先移除，再加载
      // 引入生态云整体（父级页面）的方法，并赋值给state对应的变量，调用直接state.xxx()
      if (state.removeExistedMapScenes) {
        state.removeExistedMapScenes();
      }

      rootData.rootSocket.emit('message', {
        room: global.socketRoom, // 房间号
        type: 'setAppAR', // 消息名称
        data: [
          {
            resCode: 'pwxk_or_xfts',
            resName: '排污许可-信访投诉-环境执法',
            opType: 'add',
            appURL: state.pwxkTypeAppURL,
          }
        ],
      });

      global.mapChangeAllStatusParams = {
        indicator: selectedIndicatorCode, // 指标
        time: '',
        rendType: '',
      };
      state.ecologicalCloudAllState.isPwxkTypeSendAppAR = true;
      // 其他是否切换场景置为false，以便再次点击对应内容的时候切换对应的二维场景
      state.ecologicalCloudAllState.isExcellentRateSendAR = false;
      state.ecologicalCloudAllState.isProportionSendAppAR = false;
      state.ecologicalCloudAllState.isPollutionConcentrationSendAR = false;
      state.ecologicalCloudAllState.isSectionSendAppAR = false;
      return;
    }
    sendChangeAllStatusMes(selectedIndicatorCode);
  }
}

};
const onclick1741833741717 = () => {
// 执行自定义方法
changeCardSelect("hjzfEnforcement");
};
const onclick1741833700700 = () => {
// 执行自定义方法
changeCardSelect("xfjbEnforcement");
};
const onclick1741833673654 = () => {
// 执行自定义方法
changeCardSelect("pwxkEnforcement");
};
const onclick1741833647141 = () => {
// 执行自定义方法
changeCardSelect("trhjEnvironment");
};
const onclick1741833616390 = () => {
// 执行自定义方法
changeCardSelect("hyhjEnvironment");
};
// 接口函数
const getHjzfData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"REGION_CODE":global.REGION_CODE,"interfaceId":"07eb6d693ee8b8e06bc48381be52821e"},}).then((res) => {
     // 成功的操作
     state.hjzfData[0].num = '--';
state.hjzfData[1].num = '--';
state.hjzfData[2].num = '--';
state.hjzfData[3].num = '--';

const { data } = res.data;
if (data) {
  const curData = data[0] || {};
  // 累计执法数量
  state.hjzfData[0].num = handleNoVal(curData.TOTAL_COUNT);
  // 年人均执法数
  state.hjzfData[1].num = handleNoVal(curData.NJCJC_COUNT);
  // 年检查家次
  state.hjzfData[2].num = handleNoVal(curData.NRJZFS);
  // 本月非现场检查次数
  state.hjzfData[3].num = handleNoVal(curData.FXC_COUNT);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.hjzfData[0].num = '--';
state.hjzfData[1].num = '--';
state.hjzfData[2].num = '--';
state.hjzfData[3].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE], () => {
getHjzfData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getHjzfData();
// 接口函数
const getZwfwData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"50985596644aae9dd239896a89be1147"},}).then((res) => {
     // 成功的操作
     state.zwfwData[0].num = '--';
state.zwfwData[1].num = '--';
state.zwfwData[2].num = '--';
state.zwfwData[3].num = '--';
const { data } = res.data;
if (data) {
  const curData = data || {};
  // 新增行政事项
  state.zwfwData[0].num = handleNoVal(curData.XZ_XZSX);
  // 创建资源目录数量
  state.zwfwData[1].num = handleNoVal(curData.CJZYMLSL);
  // 上传共享数据集
  state.zwfwData[2].num = handleNoVal(curData.SCGXSJJ);
  // 公开共享数据集
  state.zwfwData[3].num = handleNoVal(curData.GKGXSJJ);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.zwfwData[0].num = '--';
state.zwfwData[1].num = '--';
state.zwfwData[2].num = '--';
state.zwfwData[3].num = '--';
      reject(error);
    });
  });
};
// 初始请求，调取接口
getZwfwData();
// 接口函数
const getTrhjConstructLatestTime = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"DATA_TYPE":"1","REGION_CODE":global.REGION_CODE,"interfaceId":"cf4f7ad527874b5e3e23fda8ef013e45"},}).then((res) => {
     // 成功的操作
     const { data } = res.data;
if (data) {
  state.trhjConstructMonitorTime = data.NDTIME || dateFormat(new Date(), 'yyyy');
} else {
  state.trhjConstructMonitorTime = dateFormat(new Date(), 'yyyy');
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.trhjConstructMonitorTime = dateFormat(new Date(), 'yyyy');
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE], () => {
getTrhjConstructLatestTime();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getTrhjConstructLatestTime();
// 接口函数
const getTrhjConstructPercentData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"TYPE":"EN","DATA_TYPE":"CUR_MONTH","REGION_CODE":global.REGION_CODE,"interfaceId":"7935d95132f9932bb0fc1f45111c83ef"},}).then((res) => {
     // 成功的操作
     state.trhjData[3].num = '--';
const { data } = res.data;
if (data) {
  const curData = data[0] || {};
  // 建设用地数量
  state.trhjData[3].num = handleNoVal(curData.GOOD_RATE);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.trhjData[3].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => ["CUR_MONTH",global.REGION_CODE], () => {
getTrhjConstructPercentData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getTrhjConstructPercentData();
// 接口函数
const getHyhjLatestTime = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"CODE_WQDATASOURCETYPE":"offshore","REGION_CODE":global.REGION_CODE,"interfaceId":"5f5f4baf49bb7379158533c9ee1f62a0"},}).then((res) => {
     // 成功的操作
     const { data } = res.data;
if (data) {
  state.hyhjMonitorTime = data.MONITORTIME || dateFormat(new Date(), 'yyyy-MM');
} else {
  state.hyhjMonitorTime = dateFormat(new Date(), 'yyyy-MM');
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.hyhjMonitorTime = dateFormat(new Date(), 'yyyy-MM');
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE], () => {
getHyhjLatestTime();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getHyhjLatestTime();
// 接口函数
const getTrhjFarmingLatestTime = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"DATA_TYPE":"2","REGION_CODE":global.REGION_CODE,"interfaceId":"cf4f7ad527874b5e3e23fda8ef013e45"},}).then((res) => {
     // 成功的操作
     const { data } = res.data;
if (data) {
  state.trhjFarmingMonitorTime = data.NDTIME || dateFormat(new Date(), 'yyyy');
} else {
  state.trhjFarmingMonitorTime = dateFormat(new Date(), 'yyyy');
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.trhjFarmingMonitorTime = dateFormat(new Date(), 'yyyy');
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE], () => {
getTrhjFarmingLatestTime();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getTrhjFarmingLatestTime();
// 接口函数
const getTrhjConstructCountData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"DATA_TYPE":"1","NDTIME":state.trhjConstructMonitorTime,"REGION_CODE":global.REGION_CODE,"interfaceId":"34983ba23f86fccbc5beccda475d10a7"},}).then((res) => {
     // 成功的操作
     state.trhjData[2].num = '--';
const { data } = res.data;
if (data) {
  // 建设用地数量
  state.trhjData[2].num = handleNoVal(data.TOTAL_COUNT);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.trhjData[2].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [state.trhjConstructMonitorTime,global.REGION_CODE], () => {
getTrhjConstructCountData();
},{
deep: true, // 深度监听
});
// 接口函数
const getTrhjFarmingCountData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"DATA_TYPE":"2","NDTIME":state.trhjFarmingMonitorTime,"REGION_CODE":global.REGION_CODE,"interfaceId":"34983ba23f86fccbc5beccda475d10a7"},}).then((res) => {
     // 成功的操作
     state.trhjData[1].num = '--';
const { data } = res.data;
if (data) {
  // 调查地块数量
  state.trhjData[1].num = handleNoVal(data.TOTAL_COUNT);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.trhjData[1].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [state.trhjFarmingMonitorTime,global.REGION_CODE], () => {
getTrhjFarmingCountData();
},{
deep: true, // 深度监听
});
// 接口函数
const getTrhjFarmingPercentData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"TYPE":"PL","DATA_TYPE":"CUR_MONTH","REGION_CODE":global.REGION_CODE,"interfaceId":"7935d95132f9932bb0fc1f45111c83ef"},}).then((res) => {
     // 成功的操作
     state.trhjData[0].num = '--';
const { data } = res.data;
if (data) {
  const curData = data[0] || {};
  // 建设用地数量
  state.trhjData[0].num = handleNoVal(curData.GOOD_RATE);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.trhjData[0].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => ["CUR_MONTH",global.REGION_CODE], () => {
getTrhjFarmingPercentData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getTrhjFarmingPercentData();
// 接口函数
const getHyhjOffshoreAreaPointData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"REGION_CODE":global.REGION_CODE,"CODE_WQDATASOURCETYPE":"offshore","MONITORTIME":state.hyhjMonitorTime,"interfaceId":"c864a2b46d9b7e4bb2947d25e5c2e23a"},}).then((res) => {
     // 成功的操作
     state.hyhjData[1].num = '--';
const { data } = res.data;
if (data) {
  // 近岸海域监测点
  state.hyhjData[1].num = handleNoVal(data.POINT_COUNT);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.hyhjData[1].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE,state.hyhjMonitorTime], () => {
getHyhjOffshoreAreaPointData();
},{
deep: true, // 深度监听
});
// 接口函数
const getPwxkData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"REGION_CODE":global.REGION_CODE,"interfaceId":"9421d3b2dbb6f1f6b821ca625522a430"},}).then((res) => {
     // 成功的操作
     state.pwxkData[0].num = '--';
state.pwxkData[1].num = '--';
state.pwxkData[2].num = '--';
state.pwxkData[3].num = '--';
const { data } = res.data;
if (data) {
  const curData = data[0] || {};
  // 累计发证
  state.pwxkData[0].num = handleNoVal(curData.LJFZL);
  // 重点管理
  state.pwxkData[1].num = handleNoVal(curData.ZDGL);
  // 简化管理
  state.pwxkData[2].num = handleNoVal(curData.JHGL);
  // 登记管理
  state.pwxkData[3].num = handleNoVal(curData.SQDJ);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.pwxkData[0].num = '--';
state.pwxkData[1].num = '--';
state.pwxkData[2].num = '--';
state.pwxkData[3].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE], () => {
getPwxkData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getPwxkData();
// 接口函数
const getHyhjFloatGarbageSectionData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"MONITORTIME":state.hyhjMonitorTime,"REGION_CODE":global.REGION_CODE,"interfaceId":"cca7784e56cab3fe54ecc54cea35b209"},}).then((res) => {
     // 成功的操作
     state.hyhjData[3].num = '--';
const { data } = res.data;
if (data) {
  // 浮漂垃圾岸段
  state.hyhjData[3].num = handleNoVal(data.PFLJ_POINT_COUNT);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.hyhjData[3].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [state.hyhjMonitorTime,global.REGION_CODE], () => {
getHyhjFloatGarbageSectionData();
},{
deep: true, // 深度监听
});
// 接口函数
const getXfjbData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"REGION_CODE":global.REGION_CODE,"interfaceId":"ae03783336b5cd724f864a7826a8e738"},}).then((res) => {
     // 成功的操作
     state.xfjbData[0].num = '--';
state.xfjbData[1].num = '--';
state.xfjbData[2].num = '--';
state.xfjbData[3].num = '--';
const { data } = res.data;
if (data) {
  const curData = data[0] || {};
  // 累计信访投诉量
  state.xfjbData[0].num = handleNoVal(curData.TOTAL_COUNT);
  // 累计办结回复量
  state.xfjbData[1].num = handleNoVal(curData.REPLY_COUNT);
  // 本月大气污染投诉量
  state.xfjbData[2].num = handleNoVal(curData.AIR_COUNT);
  // 本月噪声污染投诉量
  state.xfjbData[3].num = handleNoVal(curData.SOUND_COUNT);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.xfjbData[0].num = '--';
state.xfjbData[1].num = '--';
state.xfjbData[2].num = '--';
state.xfjbData[3].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [global.REGION_CODE], () => {
getXfjbData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getXfjbData();
// 接口函数
const getHyhjExcellentRate = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"MONITORTIME":state.hyhjMonitorTime,"REGION_CODE":global.REGION_CODE,"SEA_TYPE":"OFFSHORE","DATA_TYPE":"CUR_MONTH","interfaceId":"a3bf1607799124c7ac8e053cfd72d6b7"},}).then((res) => {
     // 成功的操作
     state.hyhjData[0].num = '--';
state.hyhjData[2].num = '--';
const { data } = res.data;
if (data) {
  const curData = data[0] || {};
  // 水质优良率
  state.hyhjData[0].num = handleNoVal(curData.GOOD_RATE);
  // 超标点位个数
  state.hyhjData[2].num = handleNoVal(curData.CBDW_TOTAL);
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.hyhjData[0].num = '--';
state.hyhjData[2].num = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [state.hyhjMonitorTime,global.REGION_CODE], () => {
getHyhjExcellentRate();
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-ecologicalCloudRightDefault', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
getProvider();
// 执行自定义方法
watchValues();
/* 接收socket.io消息 */
const onSocketChangec5c84bbc5b78410190dc = function (data) {
if(data.type === "closeStyRealtime"){
try{
// 执行自定义方法
sendExcellentRateMes();
// 执行自定义方法
sendPwxkTypeMes();
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChangec5c84bbc5b78410190dc);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChangec5c84bbc5b78410190dc);
});
onMounted(() => {
setPageScale('t-l-c-ecologicalCloudRightDefault', global.appScaleMode, 'normal');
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

 const tComponentx0x6ComputedData = computed(() => _.merge({}, componentState.tComponentx0x6.default, componentState.tComponentx0x6?.[state.screenSize]));

 const tComponentx0x7ComputedData = computed(() => _.merge({}, componentState.tComponentx0x7.default, componentState.tComponentx0x7?.[state.screenSize]));

 const tGradientShadowTextx0x8ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x8.default, componentState.tGradientShadowTextx0x8?.[state.screenSize]));

 const tListCardx0x9ComputedData = computed(() => _.merge({}, componentState.tListCardx0x9.default, componentState.tListCardx0x9?.[state.screenSize]));

 const tComponentx0x10ComputedData = computed(() => _.merge({}, componentState.tComponentx0x10.default, componentState.tComponentx0x10?.[state.screenSize]));

 const tComponentx0x11ComputedData = computed(() => _.merge({}, componentState.tComponentx0x11.default, componentState.tComponentx0x11?.[state.screenSize]));

 const tGradientShadowTextx0x12ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x12.default, componentState.tGradientShadowTextx0x12?.[state.screenSize]));

 const tGradientShadowTextx0x13ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x13.default, componentState.tGradientShadowTextx0x13?.[state.screenSize]));

 const tGradientShadowTextx0x14ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x14.default, componentState.tGradientShadowTextx0x14?.[state.screenSize]));

 const tListCardx0x15ComputedData = computed(() => _.merge({}, componentState.tListCardx0x15.default, componentState.tListCardx0x15?.[state.screenSize]));

 const tListCardx0x16ComputedData = computed(() => _.merge({}, componentState.tListCardx0x16.default, componentState.tListCardx0x16?.[state.screenSize]));

 const tListCardx0x17ComputedData = computed(() => _.merge({}, componentState.tListCardx0x17.default, componentState.tListCardx0x17?.[state.screenSize]));

 const tListCardx0x18ComputedData = computed(() => _.merge({}, componentState.tListCardx0x18.default, componentState.tListCardx0x18?.[state.screenSize]));

 const tListCardx0x19ComputedData = computed(() => _.merge({}, componentState.tListCardx0x19.default, componentState.tListCardx0x19?.[state.screenSize]));

 const tLinex0x20ComputedData = computed(() => _.merge({}, componentState.tLinex0x20.default, componentState.tLinex0x20?.[state.screenSize]));

 const tLinex0x21ComputedData = computed(() => _.merge({}, componentState.tLinex0x21.default, componentState.tLinex0x21?.[state.screenSize]));

 const tLinex0x22ComputedData = computed(() => _.merge({}, componentState.tLinex0x22.default, componentState.tLinex0x22?.[state.screenSize]));

 const tLinex0x23ComputedData = computed(() => _.merge({}, componentState.tLinex0x23.default, componentState.tLinex0x23?.[state.screenSize]));

 const tLinex0x24ComputedData = computed(() => _.merge({}, componentState.tLinex0x24.default, componentState.tLinex0x24?.[state.screenSize]));

 const tComponentx0x25ComputedData = computed(() => _.merge({}, componentState.tComponentx0x25.default, componentState.tComponentx0x25?.[state.screenSize]));

 const tComponentx0x26ComputedData = computed(() => _.merge({}, componentState.tComponentx0x26.default, componentState.tComponentx0x26?.[state.screenSize]));

 const tGradientShadowTextx0x27ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x27.default, componentState.tGradientShadowTextx0x27?.[state.screenSize]));

 const tGradientShadowTextx0x28ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x28.default, componentState.tGradientShadowTextx0x28?.[state.screenSize]));

 const tGradientShadowTextx0x29ComputedData = computed(() => _.merge({}, componentState.tGradientShadowTextx0x29.default, componentState.tGradientShadowTextx0x29?.[state.screenSize]));

 const tLinex0x30ComputedData = computed(() => _.merge({}, componentState.tLinex0x30.default, componentState.tLinex0x30?.[state.screenSize]));

 const tLinex0x31ComputedData = computed(() => _.merge({}, componentState.tLinex0x31.default, componentState.tLinex0x31?.[state.screenSize]));

 const tLinex0x32ComputedData = computed(() => _.merge({}, componentState.tLinex0x32.default, componentState.tLinex0x32?.[state.screenSize]));

 const tRectx0x33ComputedData = computed(() => _.merge({}, componentState.tRectx0x33.default, componentState.tRectx0x33?.[state.screenSize]));

 const tLinex0x34ComputedData = computed(() => _.merge({}, componentState.tLinex0x34.default, componentState.tLinex0x34?.[state.screenSize]));

 const tLinex0x35ComputedData = computed(() => _.merge({}, componentState.tLinex0x35.default, componentState.tLinex0x35?.[state.screenSize]));

 const tLinex0x36ComputedData = computed(() => _.merge({}, componentState.tLinex0x36.default, componentState.tLinex0x36?.[state.screenSize]));

 const tLinex0x37ComputedData = computed(() => _.merge({}, componentState.tLinex0x37.default, componentState.tLinex0x37?.[state.screenSize]));

 const tLinex0x38ComputedData = computed(() => _.merge({}, componentState.tLinex0x38.default, componentState.tLinex0x38?.[state.screenSize]));

 const tLinex0x39ComputedData = computed(() => _.merge({}, componentState.tLinex0x39.default, componentState.tLinex0x39?.[state.screenSize]));

 const tLinex0x40ComputedData = computed(() => _.merge({}, componentState.tLinex0x40.default, componentState.tLinex0x40?.[state.screenSize]));

 const tLinex0x41ComputedData = computed(() => _.merge({}, componentState.tLinex0x41.default, componentState.tLinex0x41?.[state.screenSize]));

 const tLinex0x42ComputedData = computed(() => _.merge({}, componentState.tLinex0x42.default, componentState.tLinex0x42?.[state.screenSize]));

 const tLinex0x43ComputedData = computed(() => _.merge({}, componentState.tLinex0x43.default, componentState.tLinex0x43?.[state.screenSize]));

 const tRectx0x44ComputedData = computed(() => _.merge({}, componentState.tRectx0x44.default, componentState.tRectx0x44?.[state.screenSize]));

 const tRectx0x45ComputedData = computed(() => _.merge({}, componentState.tRectx0x45.default, componentState.tRectx0x45?.[state.screenSize]));

 const tRectx0x46ComputedData = computed(() => _.merge({}, componentState.tRectx0x46.default, componentState.tRectx0x46?.[state.screenSize]));

 const tRectx0x47ComputedData = computed(() => _.merge({}, componentState.tRectx0x47.default, componentState.tRectx0x47?.[state.screenSize]));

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
tComponentx0x6ComputedData,
tComponentx0x7ComputedData,
tGradientShadowTextx0x8ComputedData,
tListCardx0x9ComputedData,
tComponentx0x10ComputedData,
tComponentx0x11ComputedData,
tGradientShadowTextx0x12ComputedData,
tGradientShadowTextx0x13ComputedData,
tGradientShadowTextx0x14ComputedData,
tListCardx0x15ComputedData,
tListCardx0x16ComputedData,
tListCardx0x17ComputedData,
tListCardx0x18ComputedData,
tListCardx0x19ComputedData,
tLinex0x20ComputedData,
tLinex0x21ComputedData,
tLinex0x22ComputedData,
tLinex0x23ComputedData,
tLinex0x24ComputedData,
tComponentx0x25ComputedData,
tComponentx0x26ComputedData,
tGradientShadowTextx0x27ComputedData,
tGradientShadowTextx0x28ComputedData,
tGradientShadowTextx0x29ComputedData,
tLinex0x30ComputedData,
tLinex0x31ComputedData,
tLinex0x32ComputedData,
tRectx0x33ComputedData,
tLinex0x34ComputedData,
tLinex0x35ComputedData,
tLinex0x36ComputedData,
tLinex0x37ComputedData,
tLinex0x38ComputedData,
tLinex0x39ComputedData,
tLinex0x40ComputedData,
tLinex0x41ComputedData,
tLinex0x42ComputedData,
tLinex0x43ComputedData,
tRectx0x44ComputedData,
tRectx0x45ComputedData,
tRectx0x46ComputedData,
tRectx0x47ComputedData,
onclick1741833616390,
onclick1741833647141,
onclick1741833673654,
onclick1741833700700,
onclick1741833741717,
};
},
};
