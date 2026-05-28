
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

import { TChartDesign, TCol, TComponent, TDatePicker, TRow, TSelect, TTabsBase, TTextCommon } from '@ths/design';
export default {components: {
  TChartDesign,
  TCol,
  TComponent,
  TDatePicker,
  TRow,
  TSelect,
  TTabsBase,
  TTextCommon,
},


template: 
`<div id="t-l-c-wysgjgyFylzndContent" class="t-l-c-wysgjgyFylzndContent" >` +
`<t-select id="t-select-f31e.3e24368ce" class="wysgjgyFylzndContent-t-select-0-0"  :active-value="replaceCssVariables(filterData(state.pollute, componentPropBindingMap?.['t-select-f31e.3e24368ce']['activeValue'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :options="tSelectx0x0ComputedData.options" :alias="tSelectx0x0ComputedData.alias" :multiple="tSelectx0x0ComputedData.multiple" :placeholder="tSelectx0x0ComputedData.placeholder" :clearable="tSelectx0x0ComputedData.clearable" :disabled="tSelectx0x0ComputedData.disabled" :name="tSelectx0x0ComputedData.name" :autocomplete="tSelectx0x0ComputedData.autocomplete" :filterable="tSelectx0x0ComputedData.filterable" :no-match-text="tSelectx0x0ComputedData.no-match-text" :no-data-text="tSelectx0x0ComputedData.no-data-text" :c-style="tSelectx0x0ComputedData.cStyle" :scrollbar-thumb-color="tSelectx0x0ComputedData.scrollbarThumbColor" :scrollbar-track-color="tSelectx0x0ComputedData.scrollbarTrackColor" :scrollbar-width="tSelectx0x0ComputedData.scrollbarWidth" :data="tSelectx0x0ComputedData.data" @change="onchange1772101154008_0_0">` +
`</t-select>` +
`<t-date-picker id="t-date-picker-2818.d9c85dc9e" class="wysgjgyFylzndContent-t-date-picker-0-1"  :placeholder="tDatePickerx0x1ComputedData.placeholder" :start-placeholder="tDatePickerx0x1ComputedData.startPlaceholder" :end-placeholder="tDatePickerx0x1ComputedData.endPlaceholder" :type="tDatePickerx0x1ComputedData.type" :clearable="tDatePickerx0x1ComputedData.clearable" :range-separator="tDatePickerx0x1ComputedData.rangeSeparator" :default-date="replaceCssVariables(filterData(state.timeRange, componentPropBindingMap?.['t-date-picker-2818.d9c85dc9e']['default-date'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :separator="tDatePickerx0x1ComputedData.separator" :readonly="tDatePickerx0x1ComputedData.readonly" :editable="tDatePickerx0x1ComputedData.editable" :c-style="tDatePickerx0x1ComputedData.cStyle" @date-change="ondateChange1772101160531_0_0">` +
`</t-date-picker>` +
`<t-component id="t-component-aa51.d7e97e3b2" class="wysgjgyFylzndContent-t-component-0-2"  :name="tComponentx0x2ComputedData.name" :loading="tComponentx0x2ComputedData.loading" :c-style="tComponentx0x2ComputedData.cStyle" :src="tComponentx0x2ComputedData.src" :component-name="tComponentx0x2ComputedData.componentName" :page-id="tComponentx0x2ComputedData.pageId" :page-code="tComponentx0x2ComputedData.pageCode">` +
`</t-component>` +
`<t-text-common id="t-text-common-f623.c786e01fc" class="wysgjgyFylzndContent-t-text-common-0-3"  :label="tTextCommonx0x3ComputedData.label" :editable="tTextCommonx0x3ComputedData.editable" :c-style="tTextCommonx0x3ComputedData.cStyle">` +
`</t-text-common>` +
`<t-tabs-base id="t-tabs-base-afe7.7af68d073" class="wysgjgyFylzndContent-t-tabs-base-0-4"  :data="tTabsBasex0x4ComputedData.data" :space="tTabsBasex0x4ComputedData.space" :selected-tab-val="replaceCssVariables(filterData(state.type, componentPropBindingMap?.['t-tabs-base-afe7.7af68d073']['selectedTabVal'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :inner-shadow-color="tTabsBasex0x4ComputedData.innerShadowColor" :active-inner-shadow-color="tTabsBasex0x4ComputedData.activeInnerShadowColor" :alias="tTabsBasex0x4ComputedData.alias" :c-style="tTabsBasex0x4ComputedData.cStyle" @tab-click="ontabClick1772103022649">` +
`</t-tabs-base>` +
`<t-chart-design id="t-chart-design-60a0.266fe42eb" class="wysgjgyFylzndContent-t-chart-design-0-5"  :register-map-name="tChartDesignx0x5ComputedData.registerMapName" :geo-json="tChartDesignx0x5ComputedData.geoJson" :empty-img="tChartDesignx0x5ComputedData.emptyImg" :c-style="tChartDesignx0x5ComputedData.cStyle" :options="replaceCssVariables(filterData(state.chartOption, componentPropBindingMap?.['t-chart-design-60a0.266fe42eb']['options'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-chart-design>` +
`<t-row id="t-row-9670.728e73edc" class="wysgjgyFylzndContent-t-row-0-6"  :c-style="tRowx0x6ComputedData.cStyle" :gutter="tRowx0x6ComputedData.gutter" :justify="tRowx0x6ComputedData.justify" :align="tRowx0x6ComputedData.align">` +
`<t-col id="t-col-03c4.b3e6392a4" class="wysgjgyFylzndContent-t-col-0-6-0"  :span="tColx0x6x0ComputedData.span" :offset="tColx0x6x0ComputedData.offset" :push="tColx0x6x0ComputedData.push" :pull="tColx0x6x0ComputedData.pull" :c-style="tColx0x6x0ComputedData.cStyle">` +
`<t-text-common id="t-text-common-cdf2.8e8543f03" class="wysgjgyFylzndContent-t-text-common-0-6-0-0"  :label="tTextCommonx0x6x0x0ComputedData.label" :editable="tTextCommonx0x6x0x0ComputedData.editable" :c-style="tTextCommonx0x6x0x0ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`<t-col id="t-col-aad5.9e26289f1" class="wysgjgyFylzndContent-t-col-0-6-1"  :span="tColx0x6x1ComputedData.span" :offset="tColx0x6x1ComputedData.offset" :push="tColx0x6x1ComputedData.push" :pull="tColx0x6x1ComputedData.pull" :c-style="tColx0x6x1ComputedData.cStyle">` +
`<t-text-common id="t-text-common-6e3e.ac0d391ec" class="wysgjgyFylzndContent-t-text-common-0-6-1-0"  :label="replaceCssVariables(filterData(state.baseInfo.area, componentPropBindingMap?.['t-text-common-6e3e.ac0d391ec']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x6x1x0ComputedData.editable" :c-style="tTextCommonx0x6x1x0ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`<t-col id="t-col-6fc3.ef44b5a48" class="wysgjgyFylzndContent-t-col-0-6-2"  :span="tColx0x6x2ComputedData.span" :offset="tColx0x6x2ComputedData.offset" :push="tColx0x6x2ComputedData.push" :pull="tColx0x6x2ComputedData.pull" :c-style="tColx0x6x2ComputedData.cStyle">` +
`<t-text-common id="t-text-common-60c7.dd2d15cbd" class="wysgjgyFylzndContent-t-text-common-0-6-2-0"  :label="tTextCommonx0x6x2x0ComputedData.label" :editable="tTextCommonx0x6x2x0ComputedData.editable" :c-style="tTextCommonx0x6x2x0ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`<t-col id="t-col-b9cc.6b7efd674" class="wysgjgyFylzndContent-t-col-0-6-3"  :span="tColx0x6x3ComputedData.span" :offset="tColx0x6x3ComputedData.offset" :push="tColx0x6x3ComputedData.push" :pull="tColx0x6x3ComputedData.pull" :c-style="tColx0x6x3ComputedData.cStyle">` +
`<t-text-common id="t-text-common-56c1.878ebbeb2" class="wysgjgyFylzndContent-t-text-common-0-6-3-0"  :label="replaceCssVariables(filterData(state.baseInfo.latitude, componentPropBindingMap?.['t-text-common-56c1.878ebbeb2']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x6x3x0ComputedData.editable" :c-style="tTextCommonx0x6x3x0ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`<t-col id="t-col-f65a.7bb57ea62" class="wysgjgyFylzndContent-t-col-0-6-4"  :span="tColx0x6x4ComputedData.span" :offset="tColx0x6x4ComputedData.offset" :push="tColx0x6x4ComputedData.push" :pull="tColx0x6x4ComputedData.pull" :c-style="tColx0x6x4ComputedData.cStyle">` +
`<t-text-common id="t-text-common-60cd.c6b5b981e" class="wysgjgyFylzndContent-t-text-common-0-6-4-0"  :label="tTextCommonx0x6x4x0ComputedData.label" :editable="tTextCommonx0x6x4x0ComputedData.editable" :c-style="tTextCommonx0x6x4x0ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`<t-col id="t-col-b068.81f7cc7ad" class="wysgjgyFylzndContent-t-col-0-6-5"  :span="tColx0x6x5ComputedData.span" :offset="tColx0x6x5ComputedData.offset" :push="tColx0x6x5ComputedData.push" :pull="tColx0x6x5ComputedData.pull" :c-style="tColx0x6x5ComputedData.cStyle">` +
`<t-text-common id="t-text-common-5bc0.cb1c87118" class="wysgjgyFylzndContent-t-text-common-0-6-5-0"  :label="replaceCssVariables(filterData(state.baseInfo.longitude, componentPropBindingMap?.['t-text-common-5bc0.cb1c87118']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x6x5x0ComputedData.editable" :c-style="tTextCommonx0x6x5x0ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`</t-row>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-select-f31e.3e24368ce":{"attributeName":"tSelectx0x0","activeValue":{"filters":[]},"options":{"filters":[]},"alias":{"filters":[]},"multiple":{"filters":[]},"placeholder":{"filters":[]},"clearable":{"filters":[]},"disabled":{"filters":[]},"name":{"filters":[]},"autocomplete":{"filters":[]},"filterable":{"filters":[]},"no-match-text":{"filters":[]},"no-data-text":{"filters":[]},"cStyle":{"filters":[]},"scrollbarThumbColor":{"filters":[]},"scrollbarTrackColor":{"filters":[]},"scrollbarWidth":{"filters":[]},"data":{"filters":[]}},"t-date-picker-2818.d9c85dc9e":{"attributeName":"tDatePickerx0x1","placeholder":{"filters":[]},"startPlaceholder":{"filters":[]},"endPlaceholder":{"filters":[]},"type":{"filters":[]},"clearable":{"filters":[]},"rangeSeparator":{"filters":[]},"default-date":{"filters":[]},"separator":{"filters":[]},"readonly":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-component-aa51.d7e97e3b2":{"attributeName":"tComponentx0x2","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-common-f623.c786e01fc":{"attributeName":"tTextCommonx0x3","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-tabs-base-afe7.7af68d073":{"attributeName":"tTabsBasex0x4","data":{"filters":[]},"space":{"filters":[]},"selectedTabVal":{"filters":[]},"innerShadowColor":{"filters":[]},"activeInnerShadowColor":{"filters":[]},"alias":{"filters":[]},"cStyle":{"filters":[]}},"t-chart-design-60a0.266fe42eb":{"attributeName":"tChartDesignx0x5","registerMapName":{"filters":[]},"geoJson":{"filters":[]},"emptyImg":{"filters":[]},"cStyle":{"filters":[]},"options":{"filters":[]}},"t-row-9670.728e73edc":{"attributeName":"tRowx0x6","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-03c4.b3e6392a4":{"attributeName":"tColx0x6x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-cdf2.8e8543f03":{"attributeName":"tTextCommonx0x6x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-aad5.9e26289f1":{"attributeName":"tColx0x6x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-6e3e.ac0d391ec":{"attributeName":"tTextCommonx0x6x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-6fc3.ef44b5a48":{"attributeName":"tColx0x6x2","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-60c7.dd2d15cbd":{"attributeName":"tTextCommonx0x6x2x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-b9cc.6b7efd674":{"attributeName":"tColx0x6x3","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-56c1.878ebbeb2":{"attributeName":"tTextCommonx0x6x3x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-f65a.7bb57ea62":{"attributeName":"tColx0x6x4","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-60cd.c6b5b981e":{"attributeName":"tTextCommonx0x6x4x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-b068.81f7cc7ad":{"attributeName":"tColx0x6x5","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-5bc0.cb1c87118":{"attributeName":"tTextCommonx0x6x5x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}}};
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
   isShowChart: false,
   chartData: [85,420,1100,1450,800,260,1250],
   xData: ["2026-02-26 10","2026-02-26 11","2026-02-26 12","2026-02-26 13","2026-02-26 14","2026-02-26 15","2026-02-26 16"],
   baseInfo: {"area":"武夷山国家公园","longitude":"117.185415","latitude":"27.458414"},
   pollute: "fylznd",
   type: "hour",
   endTime: "",
   startTime: "",
   timeRange: [],
   chartOption: {},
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
tSelectx0x0: {
defaultStyle: {
            default: {"width":"268px","height":"32px","fontSize":"14px","color":"var(--business-white)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","position":"unset","left":"1294px","top":"109px","animationName":""},
            
            },
 default: { 
 
activeValue:"fylznd",
options:[{"region_code":"fylznd","region_name":"负氧离子浓度(个/cm³)"},{"region_code":"wd","region_name":"温度(℃)"},{"region_code":"sd","region_name":"湿度(%RH)"},{"region_code":"pm25","region_name":"PM₂.₅ (μg/m³)"},{"region_code":"pm10","region_name":"PM₁₀ (μg/m³)"}],
alias:{"label":"region_name","value":"region_code","disabled":"disabled"},
multiple:false,
placeholder:"请选择",
clearable:false,
disabled:false,
name:"",
autocomplete:"off",
filterable:false,
'no-match-text':"无匹配数据",
'no-data-text':"无数据",
cStyle:{"wrapper":{"default":{"width":"268px","height":"32px","fontSize":"14px","color":"var(--business-white)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","position":"unset","left":"1294px","top":"109px","animationName":""},"hover":{"borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--t-select-fill-bg-hover)","borderLeft":"1px solid var(--business-select-border-hover)","borderTop":"1px solid var(--business-select-border-hover)","borderRight":"1px solid var(--business-select-border-hover)","borderBottom":"1px solid var(--business-select-border-hover)"},"focus":{"borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--t-select-fill-bg-hover)","borderLeft":"1px solid var(--business-select-border-hover)","borderTop":"1px solid var(--business-select-border-hover)","borderRight":"1px solid var(--business-select-border-hover)","borderBottom":"1px solid var(--business-select-border-hover)","box-shadow":"var(--business-select-shadow) 0px 0px 0px 2px "}},"placeholder":{"default":{"color":"#fff"}},"arrow":{"default":{"color":"rgba(255, 255, 255, 0.9)","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","marginLeft":"0px","right":"0","position":"relative","left":"7px"}},"dropdownArrow":{"default":{"backgroundColor":"rgba(69, 87, 163, 0)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}},"dropdownWrapper":{"default":{"backgroundColor":"var(--business-select-drop-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"6px","borderTopRightRadius":"6px","borderBottomLeftRadius":"6px","borderBottomRightRadius":"6px","width":"268px","paddingLeft":"6px","paddingRight":"6px"}},"dropdownItem":{"default":{"fontSize":"14px","color":"rgba(255, 255, 255, 0.9)","height":"28px","lineHeight":"28px","width":"254px","marginBottom":"4px","paddingLeft":"8px","paddingRight":"8px"},"hover":{"color":"#fff","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"active":{"color":"var(--business-text-hover)","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"disabledWrapper":{"default":{"borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}},
scrollbarThumbColor:"rgb(193,193,193)",
scrollbarTrackColor:"rgb(241,241,241)",
scrollbarWidth:"6px",
data:{"filters":[{"id":"8dc8b02cc32b4abbbeed2e69e95b87fb","name":"selectOptionAddAll"}],"data":[]}, 
 },
},
tDatePickerx0x1: {
defaultStyle: {
            default: {"width":"507px","height":"31px","--t-date-picker-input-placeholder-color":"var(--business-text-avianize) !important","--t-date-picker-splitline-color":"var(--business-show-bg50) !important","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","overflow":"hidden","animationName":"","position":"unset","left":"31px","top":"103px"},
            
            },
 default: { 
 
placeholder:"请选择日期",
startPlaceholder:"开始日期",
endPlaceholder:"结束日期",
type:"datetimerangehour",
clearable:false,
rangeSeparator:"-",
'default-date':[],
separator:"-",
readonly:false,
editable:false,
cStyle:{"wrapper":{"default":{"width":"507px","height":"31px","--t-date-picker-input-placeholder-color":"var(--business-text-avianize) !important","--t-date-picker-splitline-color":"var(--business-show-bg50) !important","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","overflow":"hidden","animationName":"","position":"unset","left":"31px","top":"103px"},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)"}},"inputWrapper":{"default":{"backgroundColor":"var(--business-show-bg30)","borderLeft":"1px none var(--business-show-bg50)","borderTop":"1px none var(--business-show-bg50)","borderRight":"1px none var(--business-show-bg50)","borderBottom":"1px none var(--business-show-bg50)","color":"#fff","fontSize":"14px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","height":"100%"}},"inputDateIcons":{"default":{"color":"var(--business-text-avianize)"}},"dateWrapper":{"default":{"backgroundColor":"var(--business-dialog-bg)","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)"}},"prevAndNextMonthDate":{"default":{"color":"rgba(255, 255, 255, 0.4)"}},"todayWrapper":{"default":{"color":"var(--business-theme)","backgroundColor":"var(--business-show-bg15)","borderTopLeftRadius":"18px","borderTopRightRadius":"18px","borderBottomLeftRadius":"18px","borderBottomRightRadius":"18px"}},"currentDateWrapper":{"default":{"color":"rgba(255, 255, 255, 0.8)"},"hover":{"color":"var(--business-theme)"},"active":{"color":"rgba(255, 255, 255, 1)","backgroundColor":"var(--business-btn-default)","borderTopLeftRadius":"18px","borderTopRightRadius":"18px","borderBottomLeftRadius":"18px","borderBottomRightRadius":"18px"}},"selCurrentDateWrapper":{"default":{"backgroundColor":"var(--business-btn-default)","color":"rgba(255, 255, 255, 1)"}},"operatorArrow":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)"}},"dateHeaderWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)"}},"weekWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"}},"textBtnWrapper":{"default":{"borderLeft":"1px none rgba(253,9,1,0)","borderTop":"1px none rgba(253,9,1,0)","borderRight":"1px none rgba(253,9,1,0)","borderBottom":"1px none rgba(253,9,1,0)","color":"var(--business-btn-default)"},"hover":{"color":"var(--business-theme)"}},"okWrapper":{"default":{"color":"rgba(255, 255, 255, 1)","borderLeft":"1px solid rgba(255,255,255,1)","borderTop":"1px solid rgba(255,255,255,1)","borderRight":"1px solid rgba(255,255,255,1)","borderBottom":"1px solid rgba(255,255,255,1)"},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)","color":"var(--business-theme)","backgroundColor":"rgba(255, 255, 255, 0)"}},"timePanelWrapper":{"default":{"backgroundColor":"var(--business-dialog-bg)","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","color":"rgba(239, 0, 0, 1)"}},"timePanelNumWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)","backgroundColor":"rgba(255, 255, 255, 0)"}},"currentWeekWrapper":{"default":{"backgroundColor":"var(--business-show-bg15)"},"hover":{"backgroundColor":"var(--business-show-bg15)","color":"rgba(255, 255, 255, 1)"}},"rangeInputWrapper":{"default":{"backgroundColor":"rgba(255, 255, 255, 0)","fontSize":"14px","height":"100%"}},"rangeTimeWrapper":{"default":{"backgroundColor":"var(--business-show-bg15)"}}}, 
 },
},
tComponentx0x2: {
defaultStyle: {
            default: {"width":"1552px","height":"36px","margin":"0 auto","position":"unset","left":"16px","top":"55px"},
            
            },
 default: { 
 
name:"dialogTitleComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"1552px","height":"36px","margin":"0 auto","position":"unset","left":"16px","top":"55px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/dialogTitle",
componentName:"dialogTitleComponent",
pageId:"051aca1b22bc4dbeb1baf06b72818d98",
pageCode:"dialogTitle", 
 },
},
tTextCommonx0x3: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#ffffff","fontFamily":"方正综艺","fontWeight":"400","fontSize":"18px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"53px","top":"62px","background":"unset","backgroundClip":"unset"},
            
            },
 default: { 
 
label:"变化趋势",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#ffffff","fontFamily":"方正综艺","fontWeight":"400","fontSize":"18px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"53px","top":"62px","background":"unset","backgroundClip":"unset"}}}, 
 },
},
tTabsBasex0x4: {
defaultStyle: {
            default: {"width":"137px","height":"32px","position":"unset","left":"780px","top":"106px"},
            
            },
 default: { 
 
data:[{"label":"小时","value":"hour"},{"label":"日","value":"day"}],
space:5,
selectedTabVal:"hour",
innerShadowColor:"rgba(0,0,0,0)",
activeInnerShadowColor:"rgba(0,0,0,0)",
alias:{"label":"label","value":"value","disabled":"disabled"},
cStyle:{"wrapper":{"default":{"width":"137px","height":"32px","position":"unset","left":"780px","top":"106px"}},"label":{"default":{"display":"block","width":"100%","height":"auto","color":"var(--t-tabs-base-text-color)","fontWeight":"400","fontSize":"var(--t-tabs-base-text-fontsize)","lineHeight":"32px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"},"hover":{"color":"var(--t-tabs-base-hover-text-color)"},"active":{"color":"var(--t-tabs-base-active-text-color)"}},"itemWrapper":{"default":{"width":"100%","flex":"unset","height":"32px","padding":"0","margin":"0","borderRadius":"4px","background":"var(--t-tabs-base-bg-color)","color":"var(--t-tabs-base-text-color)","fontWeight":"var(--t-tabs-base-text-weight)","fontSize":"var(--t-tabs-base-text-fontsize)","lineHeight":"32px","textAlign":"center","cursor":"pointer","fillType":"color","backgroundColor":"var(--syjj-tab-bgc)"},"hover":{"margin":"0 !important","background":"var(--t-tabs-base-hover-bg-color)","fillType":"color"},"active":{"margin":"0 !important","background":"var(--t-tabs-base-active-bg-color)","fillType":"color","backgroundColor":"var(--t-tool-border-small)"},"disabled":{"color":"var(--t-tabs-vertical-disabled-text-color)"}},"tabsContainer":{"default":{"display":"flex","height":"100%","justifyContent":"space-between","alignItems":"center","gap":"5px","flexDirection":"row"}}}, 
 },
},
tChartDesignx0x5: {
defaultStyle: {
            default: {"height":"731px","width":"1559px","position":"unset","left":"21px","top":"154px"},
            
            },
 default: { 
 
registerMapName:"",
geoJson:{},
emptyImg:"assets/images/emptyImg.png",
cStyle:{"wrapper":{"default":{"height":"731px","width":"1559px","position":"unset","left":"21px","top":"154px"}}},
options: computed(() => _.merge({}, activeChartThemeOptions.value, {})), 
 },
},
tRowx0x6: {
defaultStyle: {
            default: {"width":"1529px","height":"54px","display":"flex","justifyContent":"left","alignItems":"center","position":"unset","left":"28px","top":"-2px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1529px","height":"54px","display":"flex","justifyContent":"left","alignItems":"center","position":"unset","left":"28px","top":"-2px"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x6x0: {
defaultStyle: {
            default: {"width":"auto","height":"32px","display":"flex","justifyContent":"right","alignItems":"center","animationName":"","left":"490px","top":"-401px","backgroundColor":"var(--business-show-bg30)"},
            
            },
 default: { 
 
span:2,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","display":"flex","justifyContent":"right","alignItems":"center","animationName":"","left":"490px","top":"-401px","backgroundColor":"var(--business-show-bg30)"}}}, 
 },
},
tTextCommonx0x6x0x0: {
defaultStyle: {
            default: {"width":"66px","height":"20px","color":"var(--t-text-rh-color)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"29px","top":"-44px","background":"unset","backgroundClip":"unset","paddingRight":"10px"},
            
            },
 default: { 
 
label:"监测区域",
editable:false,
cStyle:{"wrapper":{"default":{"width":"66px","height":"20px","color":"var(--t-text-rh-color)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"29px","top":"-44px","background":"unset","backgroundClip":"unset","paddingRight":"10px"}}}, 
 },
},
tColx0x6x1: {
defaultStyle: {
            default: {"width":"auto","height":"32px","display":"flex","justifyContent":"left","alignItems":"center","animationName":"","left":"500px","top":"-391px","backgroundColor":"var(--business-show-bg50)"},
            
            },
 default: { 
 
span:14,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","display":"flex","justifyContent":"left","alignItems":"center","animationName":"","left":"500px","top":"-391px","backgroundColor":"var(--business-show-bg50)"}}}, 
 },
},
tTextCommonx0x6x1x0: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"var(--t-white)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"-34px","background":"unset","backgroundClip":"unset","animationName":"","paddingLeft":"10px"},
            
            },
 default: { 
 
label:"武夷山国家公园",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"var(--t-white)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"-34px","background":"unset","backgroundClip":"unset","animationName":"","paddingLeft":"10px"}}}, 
 },
},
tColx0x6x2: {
defaultStyle: {
            default: {"width":"auto","height":"32px","display":"flex","justifyContent":"right","alignItems":"center","animationName":"","left":"510px","top":"-381px","backgroundColor":"var(--business-show-bg30)"},
            
            },
 default: { 
 
span:2,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","display":"flex","justifyContent":"right","alignItems":"center","animationName":"","left":"510px","top":"-381px","backgroundColor":"var(--business-show-bg30)"}}}, 
 },
},
tTextCommonx0x6x2x0: {
defaultStyle: {
            default: {"width":"66px","height":"20px","color":"var(--t-text-rh-color)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"-34px","background":"unset","backgroundClip":"unset","animationName":""},
            
            },
 default: { 
 
label:"纬度",
editable:false,
cStyle:{"wrapper":{"default":{"width":"66px","height":"20px","color":"var(--t-text-rh-color)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"-34px","background":"unset","backgroundClip":"unset","animationName":""}}}, 
 },
},
tColx0x6x3: {
defaultStyle: {
            default: {"width":"auto","height":"32px","display":"flex","justifyContent":"left","alignItems":"center","animationName":"","left":"520px","top":"-371px","backgroundColor":"var(--business-show-bg50)"},
            
            },
 default: { 
 
span:2,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","display":"flex","justifyContent":"left","alignItems":"center","animationName":"","left":"520px","top":"-371px","backgroundColor":"var(--business-show-bg50)"}}}, 
 },
},
tTextCommonx0x6x3x0: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"var(--t-white)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"49px","top":"-24px","background":"unset","backgroundClip":"unset","animationName":"","paddingLeft":"10px"},
            
            },
 default: { 
 
label:"27.458414",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"var(--t-white)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"49px","top":"-24px","background":"unset","backgroundClip":"unset","animationName":"","paddingLeft":"10px"}}}, 
 },
},
tColx0x6x4: {
defaultStyle: {
            default: {"width":"auto","height":"32px","display":"flex","justifyContent":"right","alignItems":"center","animationName":"","left":"530px","top":"-361px","backgroundColor":"var(--business-show-bg30)"},
            
            },
 default: { 
 
span:2,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","display":"flex","justifyContent":"right","alignItems":"center","animationName":"","left":"530px","top":"-361px","backgroundColor":"var(--business-show-bg30)"}}}, 
 },
},
tTextCommonx0x6x4x0: {
defaultStyle: {
            default: {"width":"66px","height":"20px","color":"var(--t-text-rh-color)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"49px","top":"-24px","background":"unset","backgroundClip":"unset","animationName":""},
            
            },
 default: { 
 
label:"经度",
editable:false,
cStyle:{"wrapper":{"default":{"width":"66px","height":"20px","color":"var(--t-text-rh-color)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"49px","top":"-24px","background":"unset","backgroundClip":"unset","animationName":""}}}, 
 },
},
tColx0x6x5: {
defaultStyle: {
            default: {"width":"auto","height":"32px","display":"flex","justifyContent":"left","alignItems":"center","backgroundColor":"var(--business-show-bg50)"},
            
            },
 default: { 
 
span:2,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","display":"flex","justifyContent":"left","alignItems":"center","backgroundColor":"var(--business-show-bg50)"}}}, 
 },
},
tTextCommonx0x6x5x0: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"var(--t-white)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"59px","top":"-14px","background":"unset","backgroundClip":"unset","animationName":"","paddingLeft":"10px"},
            
            },
 default: { 
 
label:"117.185415",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"var(--t-white)","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"59px","top":"-14px","background":"unset","backgroundClip":"unset","animationName":"","paddingLeft":"10px"}}}, 
 },
},
});
const initParams = () => {
// 初始化时间
handleTypeChange();

// 请求数据并渲染图表
renderChart();


};
const initEcharts = () => {
// const dateList = ['2026-02-26 10', '2026-02-26 11', '2026-02-26 12', '2026-02-26 13', '2026-02-26 14', '2026-02-26 15', '2026-02-26 16'];
// const dataValues = [85, 420, 1100, 1450, 800, 260, 1250];

const levelColors = {
    level4: '#FF4D4F', // Ⅳ级
    level3: '#FFA940', // Ⅲ级
    level2: '#FFEC3D', // Ⅱ级
    level1: '#73D13D'  // Ⅰ级
};

state.chartOption = {
    backgroundColor: 'transparent',
    // 1. 使用 visualMap 充当图例，这样颜色和数值是绝对匹配的
    visualMap: {
        show: true,
        type: 'piecewise', // 分段型
        orient: 'horizontal', // 横向排列
        left: 'center',
        top: '5%',
        textStyle: { color: '#DEFDFF' },
        itemGap: 20,
        pieces: [
            { gt: 1200, color: levelColors.level1, label: 'Ⅰ级 (≥1200)' },
            { gt: 500, lte: 1200, color: levelColors.level2, label: 'Ⅱ级 (500-1200)' },
            { gt: 100, lte: 500, color: levelColors.level3, label: 'Ⅲ级 (100-500)' },
            { gt: 0, lte: 100, color: levelColors.level4, label: 'Ⅳ级 (≤100)' }
        ]
    },
    tooltip: {
        trigger: "axis",
        axisPointer: { type: "line", lineStyle: { color: 'rgba(255,255,255,0.3)', type: 'dashed' } },
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderColor: 'transparent',
        textStyle: { color: '#FFFFFF', fontSize: 14 },
        formatter: (params) => {
            let val = params[0].value;
            let color = val <= 100 ? levelColors.level4 : val <= 500 ? levelColors.level3 : val <= 1200 ? levelColors.level2 : levelColors.level1;
            return `
                <div style="color: #DEFDFF;">${params[0].name}:00</div>
                <div style="display:flex; align-items:center;">
                    <span style="display:inline-block;margin-right:8px;border-radius:50%;width:10px;height:10px;background-color:${color};"></span>
                    <span>数值: <b>${val}</b> 个/cm³</span>
                </div>`;
        },
    },
    toolbox: {
        show: true,
        right: '5%',
        top: '5%',
        feature: {
            magicType: { type: ['line', 'bar'], title: { line: '折线', bar: '柱图' } }
        },
        iconStyle: { borderColor: '#DEFDFF' }
    },
    grid: {
        left: '3%',
        right: '5%',
        bottom: '10%',
        top: '20%',
        containLabel: true
    },
    xAxis: {
        type: 'category',
        data: state.xData,
        axisLine: { lineStyle: { color: 'rgba(255,255,255,.2)' } },
        axisLabel: { color: '#DEFDFF', rotate: 20 }
    },
    yAxis: {
        type: 'value',
        name: "个/cm³",
        nameTextStyle: {
            color: '#FFFFFF' 
        },
        splitLine: { lineStyle: { type: 'dashed', color: 'rgba(255,255,255,.05)' } },
        axisLabel: { color: '#DEFDFF' }
    },
    series: [
        {
            name: '监测浓度',
            type: 'line', // 默认折线
            data: state.chartData,
            smooth: true,
            symbolSize: 8,
            barWidth: 10, // 切换到柱图时生效
            itemStyle: {
                borderRadius: [4, 4, 0, 0] // 柱图圆角
            },
            lineStyle: { width: 4 },
            areaStyle: { opacity: 0.1 },
            label: { show: true, position: "top", color: "#DEFDFF", fontSize: 10 }
        }
    ]
};
};
const getRecentTimeList = (type) => {
const end = new Date(); // 当前时间
const start = new Date();

if (type === 'day') {
  // 近 7 天：从 6 天前的 00:00:00 到 今天的 23:59:59 (或者当前时间)
  start.setDate(end.getDate() - 6);

  // 格式化为 YYYY-MM-DD
  function formatDate(d) { d.toISOString().split('T')[0] };
  return [formatDate(start), formatDate(end)];
}

if (type === 'hour') {
  // 最近 24 小时
  start.setHours(end.getHours() - 24);

  // 格式化为 YYYY-MM-DD HH:mm:ss (Element Plus datetimerange 标准格式)
  function formatDateTime(d) {
    const date = d.toISOString().split('T')[0];
    const time = d.toTimeString().split(' ')[0]; // 获取 HH:mm:ss
    return `${date} ${time}`;
  };
  return [formatDateTime(start), formatDateTime(end)];
}

return [];
};
const handleTypeChange = () => {
// 根据当前选中的时间类型，获取最近的时间数组
state.timeRange = getRecentTimeList(state.type);
console.log('state.timeRange', state.type, state.timeRange);
// 格式化时间
formatTime();
};
const formatTime = () => {
if (state.type === 'hour') {
  state.startTime = state.timeRange[0].substr(0, 16);
  state.endTime = state.timeRange[1].substr(0, 16);
} else if (state.type === 'day') {
  state.startTime = state.timeRange[0].substr(0, 10);
  state.endTime = state.timeRange[1].substr(0, 10);
}

};
const renderChart = () => {
// TODO: 请求图表数据

// 隐藏图表
state.isShowChart = false;
// 初始化图表
initEcharts();
// 显示图表
state.isShowChart = true;
};
const onchange1768895242556 = (value,selectValueArr,selectValueItem) => {
// 设置变量值
state.regionCode = value;
};
const onchange1772101154008_0_0 = (value,selectValueArr,selectValueItem) => {
// 设置变量值
state.pollute = value;
// 执行自定义方法
renderChart();
};
const ondateChange1768895207616 = (data) => {
// 执行自定义方法
setStartAndEndTimes(data);
};
const ondateChange1772101160531_0_0 = (data) => {
// 设置变量值
state.timeRange = data;
// 执行自定义方法
formatTime();
// 执行自定义方法
renderChart();
};
const ontabClick1772103022649 = (data) => {
// 设置变量值
state.type = data.value;
// 执行自定义方法
renderChart();
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getBaseInfo: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"kingdomType":"state.kingdomType","ECO_CODE":"state.ecoCode","SURVEY_CODE":"state.survekCode","interfaceId":"e2e6f608b00db307a4a89475586ca5de"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"kingdomType":state.kingdomType,"ECO_CODE":state.ecoCode,"SURVEY_CODE":state.survekCode,"interfaceId":"e2e6f608b00db307a4a89475586ca5de"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"kingdomType":state.kingdomType,"ECO_CODE":state.ecoCode,"SURVEY_CODE":state.survekCode,"interfaceId":"e2e6f608b00db307a4a89475586ca5de"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getBaseInfo'] = res.data;
                
     if (res.data?.head.statusCode === '200' && res.data?.data) {
  const { data } = res.data
  let dataStr = ''

  state.titleText = ''

  // if(state.SURVEY_NUM == 0){
  //   state.titleText = '物种共0种。'
  // }
  data.forEach(item =>{
    dataStr += `${item.TAXA_NAME_C}${item.FAMILY_NUM}种，`
  })
  dataStr = dataStr.slice(0, -1) + '。'
  state.titleText = `物种共${state.SURVEY_NUM}种，其中${dataStr}`
} else {
  state.titleText = ''
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
},
              },
// 接口函数
 getListData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"kingdomType":"state.kingdomType","ECO_CODE":"state.ecoCode","SURVEY_CODE":"state.survekCode","interfaceId":"b1374b3cb8f92f192600eb5b6407918d"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"kingdomType":state.kingdomType,"ECO_CODE":state.ecoCode,"SURVEY_CODE":state.survekCode,"interfaceId":"b1374b3cb8f92f192600eb5b6407918d"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"kingdomType":state.kingdomType,"ECO_CODE":state.ecoCode,"SURVEY_CODE":state.survekCode,"interfaceId":"b1374b3cb8f92f192600eb5b6407918d"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getListData'] = res.data;
                
     
if (res?.data?.head.statusCode === '200') {

  const list = res.data.data;
  state.list = []
  state.list = list.map(item => {
    return {
      TAXA_CODE: item.TAXA_CODE,
      TAXA_NAME_C: item.TAXA_NAME_C,
      TAXA_NAME_XM: item.TAXA_NAME_XM,
      FAMILY_NAME: item.FAMILY_NAME,
      optName: '查看详情'
    }
  })

} else {
  state.list = []
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
},
              },
// 接口函数
 getRegioData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"IS_SELF":"1","PARENT_REGION_CODE":"global.REGION_CODE","interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"IS_SELF":"1","PARENT_REGION_CODE":global.REGION_CODE,"interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"IS_SELF":"1","PARENT_REGION_CODE":global.REGION_CODE,"interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getRegioData'] = res.data;
                
     
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.tableList = [];
      reject(error);
    });
  });
},
              },
};
 function handleWindowResize() {
                            setPageScale('t-l-c-wysgjgyFylzndContent', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
initParams();
onMounted(() => {
setPageScale('t-l-c-wysgjgyFylzndContent', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tSelectx0x0ComputedData = computed(() => _.merge({}, componentState.tSelectx0x0.default, componentState.tSelectx0x0?.[state.screenSize]));

 const tDatePickerx0x1ComputedData = computed(() => _.merge({}, componentState.tDatePickerx0x1.default, componentState.tDatePickerx0x1?.[state.screenSize]));

 const tComponentx0x2ComputedData = computed(() => _.merge({}, componentState.tComponentx0x2.default, componentState.tComponentx0x2?.[state.screenSize]));

 const tTextCommonx0x3ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x3.default, componentState.tTextCommonx0x3?.[state.screenSize]));

 const tTabsBasex0x4ComputedData = computed(() => _.merge({}, componentState.tTabsBasex0x4.default, componentState.tTabsBasex0x4?.[state.screenSize]));

 const tChartDesignx0x5ComputedData = computed(() => replaceCssVariables(_.merge({}, componentState.tChartDesignx0x5.default, componentState.tChartDesignx0x5?.[state.screenSize]), global?.theme || global?.activeTheme || '默认主题'));

 const tRowx0x6ComputedData = computed(() => _.merge({}, componentState.tRowx0x6.default, componentState.tRowx0x6?.[state.screenSize]));

 const tColx0x6x0ComputedData = computed(() => _.merge({}, componentState.tColx0x6x0.default, componentState.tColx0x6x0?.[state.screenSize]));

 const tTextCommonx0x6x0x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6x0x0.default, componentState.tTextCommonx0x6x0x0?.[state.screenSize]));

 const tColx0x6x1ComputedData = computed(() => _.merge({}, componentState.tColx0x6x1.default, componentState.tColx0x6x1?.[state.screenSize]));

 const tTextCommonx0x6x1x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6x1x0.default, componentState.tTextCommonx0x6x1x0?.[state.screenSize]));

 const tColx0x6x2ComputedData = computed(() => _.merge({}, componentState.tColx0x6x2.default, componentState.tColx0x6x2?.[state.screenSize]));

 const tTextCommonx0x6x2x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6x2x0.default, componentState.tTextCommonx0x6x2x0?.[state.screenSize]));

 const tColx0x6x3ComputedData = computed(() => _.merge({}, componentState.tColx0x6x3.default, componentState.tColx0x6x3?.[state.screenSize]));

 const tTextCommonx0x6x3x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6x3x0.default, componentState.tTextCommonx0x6x3x0?.[state.screenSize]));

 const tColx0x6x4ComputedData = computed(() => _.merge({}, componentState.tColx0x6x4.default, componentState.tColx0x6x4?.[state.screenSize]));

 const tTextCommonx0x6x4x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6x4x0.default, componentState.tTextCommonx0x6x4x0?.[state.screenSize]));

 const tColx0x6x5ComputedData = computed(() => _.merge({}, componentState.tColx0x6x5.default, componentState.tColx0x6x5?.[state.screenSize]));

 const tTextCommonx0x6x5x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6x5x0.default, componentState.tTextCommonx0x6x5x0?.[state.screenSize]));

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
tSelectx0x0ComputedData,
tDatePickerx0x1ComputedData,
tComponentx0x2ComputedData,
tTextCommonx0x3ComputedData,
tTabsBasex0x4ComputedData,
tChartDesignx0x5ComputedData,
tRowx0x6ComputedData,
tColx0x6x0ComputedData,
tTextCommonx0x6x0x0ComputedData,
tColx0x6x1ComputedData,
tTextCommonx0x6x1x0ComputedData,
tColx0x6x2ComputedData,
tTextCommonx0x6x2x0ComputedData,
tColx0x6x3ComputedData,
tTextCommonx0x6x3x0ComputedData,
tColx0x6x4ComputedData,
tTextCommonx0x6x4x0ComputedData,
tColx0x6x5ComputedData,
tTextCommonx0x6x5x0ComputedData,
onchange1772101154008_0_0,
ondateChange1772101160531_0_0,
ontabClick1772103022649,
};
},
};
