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

import { TComponent, TRect, TRow, TSwiperBase, TTable, TText } from '@ths/design';
export default {components: {
  TComponent,
  TRect,
  TRow,
  TSwiperBase,
  TTable,
  TText,
},


template: 
`<div id="t-l-c-zrstSpeciesDetailsPopUpCopy" class="t-l-c-zrstSpeciesDetailsPopUpCopy" >` +
`<t-rect id="t-rect-043e.a1b16b833" class="zrstSpeciesDetailsPopUp-t-rect-0-0"  :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle" :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label">` +
`</t-rect>` +
`<t-rect id="t-rect-8215.cfb22935f" class="zrstSpeciesDetailsPopUp-t-rect-0-1"  :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle" :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label">` +
`</t-rect>` +
`<t-rect id="t-rect-f4ba.1e59c8929" class="zrstSpeciesDetailsPopUp-t-rect-0-2"  :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle" :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label">` +
`</t-rect>` +
`<t-rect id="t-rect-be12.736d01427" class="zrstSpeciesDetailsPopUp-t-rect-0-3"  :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle" :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label">` +
`</t-rect>` +
`<t-rect id="t-rect-f86b.d81f17751" class="zrstSpeciesDetailsPopUp-t-rect-0-4"  :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle" :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label">` +
`</t-rect>` +
`<t-text id="t-text-7113.87eb723f5" class="zrstSpeciesDetailsPopUp-t-text-0-5"  :editable="tTextx0x5ComputedData.editable" :c-style="tTextx0x5ComputedData.cStyle" :label="replaceCssVariables(filterData(state.title, componentPropBindingMap?.['t-text-7113.87eb723f5']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-rect id="t-rect-37c6.692e3ecf6" class="zrstSpeciesDetailsPopUp-t-rect-0-6"  :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle" :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label">` +
`</t-rect>` +
`<t-rect id="t-rect-9164.e9af62483" class="zrstSpeciesDetailsPopUp-t-rect-0-7"  :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle" :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label">` +
`</t-rect>` +
`<t-rect id="t-rect-c40a.43ad1d3c9" class="zrstSpeciesDetailsPopUp-t-rect-0-8"  :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle" :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label">` +
`</t-rect>` +
`<t-text id="t-text-7cd4.9b9fe0f0b" class="zrstSpeciesDetailsPopUp-t-text-0-9"  :editable="tTextx0x9ComputedData.editable" :c-style="tTextx0x9ComputedData.cStyle" :label="tTextx0x9ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-5c1c.5aa20de32" class="zrstSpeciesDetailsPopUp-t-text-0-10"  :editable="tTextx0x10ComputedData.editable" :c-style="tTextx0x10ComputedData.cStyle" :label="tTextx0x10ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-0f3e.39c9c34ae" class="zrstSpeciesDetailsPopUp-t-text-0-11"  :editable="tTextx0x11ComputedData.editable" :c-style="tTextx0x11ComputedData.cStyle" :label="tTextx0x11ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-f890.16e3333f3" class="zrstSpeciesDetailsPopUp-t-text-0-12"  :editable="tTextx0x12ComputedData.editable" :c-style="tTextx0x12ComputedData.cStyle" :label="tTextx0x12ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-5610.0b08afe39" class="zrstSpeciesDetailsPopUp-t-text-0-13"  :editable="tTextx0x13ComputedData.editable" :c-style="tTextx0x13ComputedData.cStyle" :label="tTextx0x13ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-6ca0.cc5195192" class="zrstSpeciesDetailsPopUp-t-text-0-14"  :editable="tTextx0x14ComputedData.editable" :c-style="tTextx0x14ComputedData.cStyle" :label="tTextx0x14ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-fcc6.749fb1553" class="zrstSpeciesDetailsPopUp-t-text-0-15"  :editable="tTextx0x15ComputedData.editable" :c-style="tTextx0x15ComputedData.cStyle" :label="tTextx0x15ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-f171.5ee80ca7c" class="zrstSpeciesDetailsPopUp-t-text-0-16"  :editable="tTextx0x16ComputedData.editable" :c-style="tTextx0x16ComputedData.cStyle" :label="tTextx0x16ComputedData.label">` +
`</t-text>` +
`<t-text id="t-text-c8d4.c188241bb" class="zrstSpeciesDetailsPopUp-t-text-0-17"  :editable="tTextx0x17ComputedData.editable" :show-title="tTextx0x17ComputedData.showTitle" :c-style="tTextx0x17ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.TAXA_NAME_XM, componentPropBindingMap?.['t-text-c8d4.c188241bb']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-text id="t-text-2703.bdb05b674" class="zrstSpeciesDetailsPopUp-t-text-0-18"  :editable="tTextx0x18ComputedData.editable" :show-title="tTextx0x18ComputedData.showTitle" :c-style="tTextx0x18ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.PHYLUM_NAME, componentPropBindingMap?.['t-text-2703.bdb05b674']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-text id="t-text-df4c.6bfc89fd1" class="zrstSpeciesDetailsPopUp-t-text-0-19"  :editable="tTextx0x19ComputedData.editable" :show-title="tTextx0x19ComputedData.showTitle" :c-style="tTextx0x19ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.CLASS_NAME, componentPropBindingMap?.['t-text-df4c.6bfc89fd1']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-radio-menu id="t-radio-menu-052a.17aa7bb91" class="zrstSpeciesDetailsPopUp-t-radio-menu-0-20"  :selected-data="replaceCssVariables(filterData(state.fileType, componentPropBindingMap?.['t-radio-menu-052a.17aa7bb91']['selectedData'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :data="tRadioMenux0x20ComputedData.data" :alias="tRadioMenux0x20ComputedData.alias" :c-style="tRadioMenux0x20ComputedData.cStyle" @item-click="onitemClick1715917699634">` +
`</t-radio-menu>` +
`<t-text id="t-text-141e.45934ffd1" class="zrstSpeciesDetailsPopUp-t-text-0-21"  :editable="tTextx0x21ComputedData.editable" :show-title="tTextx0x21ComputedData.showTitle" :c-style="tTextx0x21ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.ORDER_NAME, componentPropBindingMap?.['t-text-141e.45934ffd1']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-text id="t-text-ef88.b2f9e326" class="zrstSpeciesDetailsPopUp-t-text-0-22"  :editable="tTextx0x22ComputedData.editable" :show-title="tTextx0x22ComputedData.showTitle" :c-style="tTextx0x22ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.FAMILY_NAME, componentPropBindingMap?.['t-text-ef88.b2f9e326']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-text id="t-text-d38d.ec299f27c" class="zrstSpeciesDetailsPopUp-t-text-0-23"  :editable="tTextx0x23ComputedData.editable" :show-title="tTextx0x23ComputedData.showTitle" :c-style="tTextx0x23ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.GENUS_NAME, componentPropBindingMap?.['t-text-d38d.ec299f27c']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-text id="t-text-9812.ac088ffa7" class="zrstSpeciesDetailsPopUp-t-text-0-24"  :editable="tTextx0x24ComputedData.editable" :show-title="tTextx0x24ComputedData.showTitle" :c-style="tTextx0x24ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.AREA_NAMES, componentPropBindingMap?.['t-text-9812.ac088ffa7']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-text id="t-text-ed34.937b11c2" class="zrstSpeciesDetailsPopUp-t-text-0-25"  :editable="tTextx0x25ComputedData.editable" :show-title="tTextx0x25ComputedData.showTitle" :c-style="tTextx0x25ComputedData.cStyle" :label="replaceCssVariables(filterData(state.baseData.REMARKS, componentPropBindingMap?.['t-text-ed34.937b11c2']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-text>` +
`<t-rect id="t-rect-d9c8.3375f2bcf" class="zrstSpeciesDetailsPopUp-t-rect-0-26"  :active="tRectx0x26ComputedData.active" :c-style="tRectx0x26ComputedData.cStyle" :tip="tRectx0x26ComputedData.tip" :label="tRectx0x26ComputedData.label">` +
`</t-rect>` +
`<t-swiper-base v-if="state.fileType === 'PHOTO'" id="t-swiper-base-c1e7.57152a587" class="zrstSpeciesDetailsPopUp-t-swiper-base-0-27"  :data="replaceCssVariables(filterData(state.pictureData, componentPropBindingMap?.['t-swiper-base-c1e7.57152a587']['data'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :arrow="tSwiperBasex0x27ComputedData.arrow" :pause-on-hover="tSwiperBasex0x27ComputedData.pauseOnHover" :c-style="tSwiperBasex0x27ComputedData.cStyle" :indicator-position="tSwiperBasex0x27ComputedData.indicatorPosition" :type="tSwiperBasex0x27ComputedData.type" :series-setting="tSwiperBasex0x27ComputedData.seriesSetting" :autoplay="tSwiperBasex0x27ComputedData.autoplay">` +
`</t-swiper-base>` +
`<t-rect id="t-rect-dcd4.32b685c62" class="zrstSpeciesDetailsPopUp-t-rect-0-28"  :active="tRectx0x28ComputedData.active" :c-style="tRectx0x28ComputedData.cStyle" :tip="tRectx0x28ComputedData.tip" :label="replaceCssVariables(filterData(state.baseData.TAXA_LEVEL_NAME, componentPropBindingMap?.['t-rect-dcd4.32b685c62']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')">` +
`</t-rect>` +
`<t-row id="t-row-dd6a.233985a33" class="zrstSpeciesDetailsPopUp-t-row-0-29"  :gutter="tRowx0x29ComputedData.gutter" :justify="tRowx0x29ComputedData.justify" :c-style="tRowx0x29ComputedData.cStyle" :align="tRowx0x29ComputedData.align">` +
`</t-row>` +
`<t-component v-if="state.pictureData.length === 0" id="t-component-6478.01ca00965" class="zrstSpeciesDetailsPopUp-t-component-0-30"  :src="tComponentx0x30ComputedData.src" :name="tComponentx0x30ComputedData.name" :c-style="tComponentx0x30ComputedData.cStyle" :component-name="tComponentx0x30ComputedData.componentName">` +
`</t-component>` +
`<t-rect v-if="state.ECO_CODE !== 'null'" id="t-rect-a4ec.ac99d0936" class="zrstSpeciesDetailsPopUp-t-rect-0-32"  :active="tRectx0x32ComputedData.active" :c-style="tRectx0x32ComputedData.cStyle" :tip="tRectx0x32ComputedData.tip" :label="tRectx0x32ComputedData.label" @click="onclick1715847946265_0_0">` +
`</t-rect>` +
`<t-table v-if="state.fileType !== 'PHOTO'" id="t-table-bd3c.b30079811" class="zrstSpeciesDetailsPopUp-t-table-0-33"  :border="tTablex0x33ComputedData.border" :data="replaceCssVariables(filterData(state.pictureData, componentPropBindingMap?.['t-table-bd3c.b30079811']['data'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :max-height="tTablex0x33ComputedData.maxHeight" :columns="tTablex0x33ComputedData.columns" :stripe="tTablex0x33ComputedData.stripe" :c-style="tTablex0x33ComputedData.cStyle" :default-sort="tTablex0x33ComputedData.defaultSort" :auto-scroll="tTablex0x33ComputedData.autoScroll" :speed="tTablex0x33ComputedData.speed" :height="tTablex0x33ComputedData.height" @cell-click="oncellClick1715920339405">` +
`</t-table>` +
`<t-rect v-if="state.showVideo === true" id="t-rect-c86d.ac9c1eb4f" class="zrstSpeciesDetailsPopUp-t-rect-0-35"  :active="tRectx0x35ComputedData.active" :c-style="tRectx0x35ComputedData.cStyle" :tip="tRectx0x35ComputedData.tip" :label="tRectx0x35ComputedData.label" @click="onclick1715925967200">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-rect-043e.a1b16b833":{"attributeName":"tRectx0x0","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-rect-8215.cfb22935f":{"attributeName":"tRectx0x1","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-rect-f4ba.1e59c8929":{"attributeName":"tRectx0x2","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-rect-be12.736d01427":{"attributeName":"tRectx0x3","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-rect-f86b.d81f17751":{"attributeName":"tRectx0x4","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-text-7113.87eb723f5":{"attributeName":"tTextx0x5","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-rect-37c6.692e3ecf6":{"attributeName":"tRectx0x6","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-rect-9164.e9af62483":{"attributeName":"tRectx0x7","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-rect-c40a.43ad1d3c9":{"attributeName":"tRectx0x8","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-text-7cd4.9b9fe0f0b":{"attributeName":"tTextx0x9","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-5c1c.5aa20de32":{"attributeName":"tTextx0x10","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-0f3e.39c9c34ae":{"attributeName":"tTextx0x11","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-f890.16e3333f3":{"attributeName":"tTextx0x12","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-5610.0b08afe39":{"attributeName":"tTextx0x13","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-6ca0.cc5195192":{"attributeName":"tTextx0x14","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-fcc6.749fb1553":{"attributeName":"tTextx0x15","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-f171.5ee80ca7c":{"attributeName":"tTextx0x16","editable":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-c8d4.c188241bb":{"attributeName":"tTextx0x17","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-2703.bdb05b674":{"attributeName":"tTextx0x18","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-df4c.6bfc89fd1":{"attributeName":"tTextx0x19","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-radio-menu-052a.17aa7bb91":{"attributeName":"tRadioMenux0x20","selectedData":{"filters":[]},"data":{"filters":[]},"alias":{"filters":[]},"cStyle":{"filters":[]}},"t-text-141e.45934ffd1":{"attributeName":"tTextx0x21","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-ef88.b2f9e326":{"attributeName":"tTextx0x22","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-d38d.ec299f27c":{"attributeName":"tTextx0x23","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-9812.ac088ffa7":{"attributeName":"tTextx0x24","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-text-ed34.937b11c2":{"attributeName":"tTextx0x25","editable":{"filters":[]},"showTitle":{"filters":[]},"cStyle":{"filters":[]},"label":{"filters":[]}},"t-rect-d9c8.3375f2bcf":{"attributeName":"tRectx0x26","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-swiper-base-c1e7.57152a587":{"attributeName":"tSwiperBasex0x27","data":{"filters":[]},"arrow":{"filters":[]},"pauseOnHover":{"filters":[]},"cStyle":{"filters":[]},"indicatorPosition":{"filters":[]},"type":{"filters":[]},"seriesSetting":{"filters":[]},"autoplay":{"filters":[]}},"t-rect-dcd4.32b685c62":{"attributeName":"tRectx0x28","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-row-dd6a.233985a33":{"attributeName":"tRowx0x29","gutter":{"filters":[]},"justify":{"filters":[]},"cStyle":{"filters":[]},"align":{"filters":[]}},"t-component-6478.01ca00965":{"attributeName":"tComponentx0x30","src":{"filters":[]},"name":{"filters":[]},"cStyle":{"filters":[]},"componentName":{"filters":[]}},"t-image-base-3920.7025af363":{"attributeName":"tImageBasex0x31"},"t-rect-a4ec.ac99d0936":{"attributeName":"tRectx0x32","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}},"t-table-bd3c.b30079811":{"attributeName":"tTablex0x33","border":{"filters":[]},"data":{"filters":[]},"maxHeight":{"filters":[]},"columns":{"filters":[]},"stripe":{"filters":[]},"cStyle":{"filters":[]},"defaultSort":{"filters":[]},"autoScroll":{"filters":[]},"speed":{"filters":[]},"height":{"filters":[]}},"t-rect-cfef.53949d089":{"attributeName":"tRectx0x34"},"t-rect-c86d.ac9c1eb4f":{"attributeName":"tRectx0x35","active":{"filters":[]},"cStyle":{"filters":[]},"tip":{"filters":[]},"label":{"filters":[]}}};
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
   showVideo: false,
   current: -1,
   audio: {},
   playing: false,
   fileType: "PHOTO",
   dialogName: "zrstProtectAnimal",
   SURVEY_NUM: "",
   ECO_CODE: "",
   code: "-",
   preTitle: "-",
   queryComponent: "",
   pictureData: [],
   pointId: "",
   pointCode: "",
   speciesTag: "--",
   title: "--",
   baseData: {"TAXA_NAME_XM":"--","SPECIES_NAME":"--","GENUS_NAME":"--","FAMILY_NAME":"--","ORDER_NAME":"--","CLASS_NAME":"--","PHYLUM_NAME":"--","KINDOM_NAME":"--","TAXA_LEVEL_NAME":"--","AREA_NAMES":"--","REMARKS":"--"},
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
            default: {"borderLeft":"1px solid rgba(0,213,255,0.5)","box-shadow":"rgba(0, 213, 255, 0.52) 0px 0px 16px 0px inset","backgroundColor":"rgba(26, 34, 36, 0.8)","top":"1px","left":"1px","borderRight":"1px solid rgba(0,213,255,0.5)","width":"798px","position":"unset","borderTop":"1px solid rgba(0,213,255,0.5)","borderBottom":"1px solid rgba(0,213,255,0.5)","height":"578px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"borderLeft":"1px solid rgba(0,213,255,0.5)","box-shadow":"rgba(0, 213, 255, 0.52) 0px 0px 16px 0px inset","backgroundColor":"rgba(26, 34, 36, 0.8)","top":"1px","left":"1px","borderRight":"1px solid rgba(0,213,255,0.5)","width":"798px","position":"unset","borderTop":"1px solid rgba(0,213,255,0.5)","borderBottom":"1px solid rgba(0,213,255,0.5)","height":"578px"}}},
tip:false,
label:"", 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"-webkit-mask-position":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","top":"0px","left":"0px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"-webkit-mask-position":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","top":"0px","left":"0px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"}}},
tip:false,
label:"", 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(-90deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","top":"569px","left":"0px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(-90deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","top":"569px","left":"0px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"}}},
tip:false,
label:"", 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(90deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","top":"0px","left":"789px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(90deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","top":"0px","left":"789px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"}}},
tip:false,
label:"", 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(180deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","top":"569px","left":"788px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-pop-up-arrow)","-webkit-mask-repeat":"","borderTop":"1px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(180deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","top":"569px","left":"788px","borderRight":"1px none rgb(23,62,228)","width":"12px","backgroundSize":"auto","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","backgroundRepeat":"no-repeat","borderBottom":"1px none rgb(23,62,228)","height":"11px"}}},
tip:false,
label:"", 
 },
},
tTextx0x5: {
defaultStyle: {
            default: {"marginRight":"4px","animationName":"","color":"var(--t-white)","top":"16px","left":"44px","width":"auto","fontSize":"var(--t-font-size-18)","position":"unset","height":"19px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"marginRight":"4px","animationName":"","color":"var(--t-white)","top":"16px","left":"44px","width":"auto","fontSize":"var(--t-font-size-18)","position":"unset","height":"19px"}}},
label:"--", 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"-webkit-mask-position":"","animationName":"","backgroundColor":"","backgroundImage":"var(--t-map-dialog-detail)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","top":"20px","left":"23px","borderRight":"0px none rgb(23,62,228)","width":"17px","backgroundSize":"contain","position":"unset","-webkit-mask-image":"","backgroundPosition":"50% 50%","backgroundRepeat":"no-repeat","borderBottom":"0px none rgb(23,62,228)","height":"13px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"-webkit-mask-position":"","animationName":"","backgroundColor":"","backgroundImage":"var(--t-map-dialog-detail)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","top":"20px","left":"23px","borderRight":"0px none rgb(23,62,228)","width":"17px","backgroundSize":"contain","position":"unset","-webkit-mask-image":"","backgroundPosition":"50% 50%","backgroundRepeat":"no-repeat","borderBottom":"0px none rgb(23,62,228)","height":"13px"}}},
tip:false,
label:"", 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-line)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","top":"55px","left":"22px","borderRight":"0px none rgb(23,62,228)","width":"750px","backgroundSize":"cover","position":"unset","-webkit-mask-image":"","backgroundPosition":"50% 50%","backgroundRepeat":"no-repeat","borderBottom":"0px none rgb(23,62,228)","height":"1px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"-webkit-mask-position":"","animationName":"","backgroundImage":"var(--t-map-line)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","top":"55px","left":"22px","borderRight":"0px none rgb(23,62,228)","width":"750px","backgroundSize":"cover","position":"unset","-webkit-mask-image":"","backgroundPosition":"50% 50%","backgroundRepeat":"no-repeat","borderBottom":"0px none rgb(23,62,228)","height":"1px"}}},
tip:false,
label:"", 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"borderLeft":"1px solid rgba(0,213,255,0.1)","backgroundColor":"rgba(0, 213, 255, 0.04)","top":"74px","left":"22px","borderRight":"1px solid rgba(0,213,255,0.1)","width":"752px","position":"unset","borderTop":"1px solid rgba(0,213,255,0.1)","borderBottom":"1px solid rgba(0,213,255,0.1)","height":"264px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"borderLeft":"1px solid rgba(0,213,255,0.1)","backgroundColor":"rgba(0, 213, 255, 0.04)","top":"74px","left":"22px","borderRight":"1px solid rgba(0,213,255,0.1)","width":"752px","position":"unset","borderTop":"1px solid rgba(0,213,255,0.1)","borderBottom":"1px solid rgba(0,213,255,0.1)","height":"264px"}}},
tip:false,
label:"", 
 },
},
tTextx0x9: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"94px","left":"36px","width":"75px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"94px","left":"36px","width":"75px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"拉丁学名：", 
 },
},
tTextx0x10: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"94px","left":"284px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"94px","left":"284px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"门：", 
 },
},
tTextx0x11: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"94px","left":"534px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"94px","left":"534px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"纲：", 
 },
},
tTextx0x12: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"121px","left":"36px","width":"75px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"121px","left":"36px","width":"75px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"目：", 
 },
},
tTextx0x13: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"121px","left":"284px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"121px","left":"284px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"科：", 
 },
},
tTextx0x14: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"121px","left":"534px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"121px","left":"534px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"属：", 
 },
},
tTextx0x15: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"148px","left":"36px","width":"75px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"148px","left":"36px","width":"75px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"分布区域：", 
 },
},
tTextx0x16: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-search-text-color)","top":"175px","left":"36px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-search-text-color)","top":"175px","left":"36px","width":"30px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","position":"unset","height":"15px"}}},
label:"简介", 
 },
},
tTextx0x17: {
defaultStyle: {
            default: {"overflow":"hidden","whiteSpace":"nowrap","color":"var(--t-white)","top":"94px","left":"125px","textAlign":"left","width":"136px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"overflow":"hidden","whiteSpace":"nowrap","color":"var(--t-white)","top":"94px","left":"125px","textAlign":"left","width":"136px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"}}},
label:"--", 
 },
},
tTextx0x18: {
defaultStyle: {
            default: {"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"94px","left":"328px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"94px","left":"328px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"}}},
label:"--", 
 },
},
tTextx0x19: {
defaultStyle: {
            default: {"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"94px","left":"578px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"94px","left":"578px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"}}},
label:"--", 
 },
},
tRadioMenux0x20: {
defaultStyle: {
            default: {"animationName":"","top":"358px","left":"24px","borderRight":"1px solid rgba(0,213,255,0.2)","width":"92px","position":"unset","height":"205px"},
            
            },
 default: { 
 
selectedData:"PHOTO",
data:[{"children":[],"label":"图片","value":"PHOTO"},{"children":[],"label":"音频","value":"AUDIO"},{"children":[],"label":"视频","value":"VIDEO"}],
alias:{"date":"value","children":"children"},
cStyle:{"menuItemText":{"default":{"fontSize":"var(--t-font-size-15)"},"active":{"color":"var(--t-overall-total-color)","fontSize":"var(--t-font-size-15)"}},"menuItemArrow":{"default":{"backgroundImage":"url(assets/images/itemArrow.png)","display":"none","width":"42px","height":"35px"}},"wrapper":{"default":{"animationName":"","top":"358px","left":"24px","borderRight":"1px solid rgba(0,213,255,0.2)","width":"92px","position":"unset","height":"205px"}},"subMenuItem":{"default":{"background":"linear-gradient(270deg, rgba(51,149,255,0.00) 0%, rgba(51,149,255,0.26) 100%)","fontSize":"36px","paddingLeft":"21px","height":"74px"},"active":{"background":"linear-gradient(270deg, rgba(51,149,255,0.00) 0%, rgba(0,255,247,0.62) 100%)"}},"menuItem":{"default":{"-webkit-mask-position":"","alignItems":"center","backgroundImage":"url(img/background-image-default.80b0a61b.svg)","flexDirection":"row","paddingRight":"0px","-webkit-mask-repeat":"","display":"flex","borderTop":"1px none rgb(23,62,228)","justifyContent":"center","-webkit-mask-size":"","borderLeft":"1px none rgb(23,62,228)","borderRight":"1px solid rgba(23,62,228,0)","backgroundSize":"0px 0px","marginBottom":"0px","-webkit-mask-image":"","backgroundPosition":"0% 0%","paddingLeft":"0px","backgroundRepeat":"repeat","borderBottom":"1px none rgb(23,62,228)","height":"45px"},"active":{"-webkit-mask-size":"","-webkit-mask-position":"","backgroundImage":"linear-gradient(90deg,rgba(0, 213, 255, 0) 0%,rgba(0, 213, 255, 0.17) 100%),url(assets/images/menuItemActive.png)","borderRight":"2px solid #00D5FF","-webkit-mask-repeat":"","backgroundSize":"auto,0px 0px","-webkit-mask-image":"","backgroundPosition":"0% 0%","backgroundRepeat":"repeat"}}}, 
 },
},
tTextx0x21: {
defaultStyle: {
            default: {"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"121px","left":"125px","width":"136px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"121px","left":"125px","width":"136px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"}}},
label:"--", 
 },
},
tTextx0x22: {
defaultStyle: {
            default: {"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"121px","left":"328px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"121px","left":"328px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"}}},
label:"--", 
 },
},
tTextx0x23: {
defaultStyle: {
            default: {"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"121px","left":"578px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"121px","left":"578px","width":"181px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"}}},
label:"--", 
 },
},
tTextx0x24: {
defaultStyle: {
            default: {"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"148px","left":"125px","width":"635px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"animationName":"","whiteSpace":"nowrap","color":"var(--t-white)","textAlign":"left","overflow":"hidden","top":"148px","left":"125px","width":"635px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-15)","textOverflow":"ellipsis","position":"unset","height":"15px"}}},
label:"--", 
 },
},
tTextx0x25: {
defaultStyle: {
            default: {"animationName":"","whiteSpace":"normal","color":"var(--t-white)","textAlign":"left","columnCount":"auto","overflow":"hidden","top":"198px","left":"36px","width":"725px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-20)","textOverflow":"ellipsis","position":"unset","height":"120px"},
            
            },
 default: { 
 
editable:false,
showTitle:true,
cStyle:{"wrapper":{"default":{"animationName":"","whiteSpace":"normal","color":"var(--t-white)","textAlign":"left","columnCount":"auto","overflow":"hidden","top":"198px","left":"36px","width":"725px","fontSize":"var(--t-font-size-15)","lineHeight":"var(--t-font-size-20)","textOverflow":"ellipsis","position":"unset","height":"120px"}}},
label:"--", 
 },
},
tRectx0x26: {
defaultStyle: {
            default: {"borderLeft":"1px solid rgba(0,213,255,0.2)","top":"358px","left":"121px","borderRight":"1px solid rgba(0,213,255,0.2)","width":"652px","position":"unset","borderTop":"1px solid rgba(0,213,255,0.2)","borderBottom":"1px solid rgba(0,213,255,0.2)","height":"204px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"borderLeft":"1px solid rgba(0,213,255,0.2)","top":"358px","left":"121px","borderRight":"1px solid rgba(0,213,255,0.2)","width":"652px","position":"unset","borderTop":"1px solid rgba(0,213,255,0.2)","borderBottom":"1px solid rgba(0,213,255,0.2)","height":"204px"}}},
tip:false,
label:"", 
 },
},
tSwiperBasex0x27: {
defaultStyle: {
            default: {"animationName":"","top":"374px","left":"129px","width":"636px","position":"unset","height":"172px"},
            
            },
 default: { 
 
data:[],
arrow:"always",
pauseOnHover:true,
cStyle:{"itemWrapper":{"default":{"object-fit":"contain","height":"100%"}},"wrapper":{"default":{"animationName":"","top":"374px","left":"129px","width":"636px","position":"unset","height":"172px"}},"toggleButton":{"hover":{"backgroundColor":"rgba(0, 213, 255, 0.2)","color":"rgba(75, 225, 255, 1)"},"default":{"backgroundColor":"rgba(0, 213, 255, 0.05)","borderBottomLeftRadius":"0px","width":"20px","borderBottomRightRadius":"0px","borderTopRightRadius":"0px","height":"172px","borderTopLeftRadius":"0px"}}},
indicatorPosition:"none",
type:"card",
seriesSetting:{"data":{"dataKey":"src","nameKey":"desc"},"interval":3000},
autoplay:true, 
 },
},
tRectx0x28: {
defaultStyle: {
            default: {"animationName":"","color":"var(--t-list-bottom-normal-color)","borderTop":"1px none rgb(23,62,228)","borderLeft":"1px none rgb(23,62,228)","top":"16px","borderBottomLeftRadius":"12px","left":"128px","background":"radial-gradient(32% 32% at 50% 95%, rgba(78, 119, 255, 0.2) 0%, rgba(76, 117, 255, 0) 100%), radial-gradient(28% 28% at 50% 5%, rgba(0, 213, 255, 0.33) 0%, rgba(0, 213, 255, 0) 100%), linear-gradient(270deg, rgba(0, 213, 255, 0.2) 0%, rgba(78, 102, 255, 0.2) 100%)","borderRight":"1px none rgb(23,62,228)","width":"153px","borderTopRightRadius":"12px","fontSize":"var(--t-font-size-15)","lineHeight":"23px","position":"unset","borderBottom":"1px none rgb(23,62,228)","height":"23px","min-width":"47px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"default":{"animationName":"","color":"var(--t-list-bottom-normal-color)","borderTop":"1px none rgb(23,62,228)","borderLeft":"1px none rgb(23,62,228)","top":"16px","borderBottomLeftRadius":"12px","left":"128px","background":"radial-gradient(32% 32% at 50% 95%, rgba(78, 119, 255, 0.2) 0%, rgba(76, 117, 255, 0) 100%), radial-gradient(28% 28% at 50% 5%, rgba(0, 213, 255, 0.33) 0%, rgba(0, 213, 255, 0) 100%), linear-gradient(270deg, rgba(0, 213, 255, 0.2) 0%, rgba(78, 102, 255, 0.2) 100%)","borderRight":"1px none rgb(23,62,228)","width":"153px","borderTopRightRadius":"12px","fontSize":"var(--t-font-size-15)","lineHeight":"23px","position":"unset","borderBottom":"1px none rgb(23,62,228)","height":"23px","min-width":"47px"}}},
tip:false,
label:"--", 
 },
},
tRowx0x29: {
defaultStyle: {
            default: {"animationName":"","max-height":"none","whiteSpace":"nowrap","letterSpacing":"0px","borderTop":"1px none rgb(23,62,228)","marginLeft":"0px","borderLeft":"1px none rgb(23,62,228)","overflow":"visible","max-width":"none","top":"15px","left":"44px","borderRight":"1px none rgb(23,62,228)","width":"0px","textOverflow":"ellipsis","position":"unset","borderBottom":"1px none rgb(23,62,228)","fontWeight":"600","height":"0px"},
            
            },
 default: { 
 
gutter:0,
justify:"start",
cStyle:{"wrapper":{"default":{"animationName":"","max-height":"none","whiteSpace":"nowrap","letterSpacing":"0px","borderTop":"1px none rgb(23,62,228)","marginLeft":"0px","borderLeft":"1px none rgb(23,62,228)","overflow":"visible","max-width":"none","top":"15px","left":"44px","borderRight":"1px none rgb(23,62,228)","width":"0px","textOverflow":"ellipsis","position":"unset","borderBottom":"1px none rgb(23,62,228)","fontWeight":"600","height":"0px"}}},
align:"middle", 
 },
},
tComponentx0x30: {
defaultStyle: {
            default: {"-webkit-mask-position":"","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","backgroundImage":"","-webkit-mask-repeat":"","-webkit-mask-size":"","top":"399px","left":"384px","width":"88px","backgroundSize":"","-webkit-mask-image":"","backgroundPosition":"","position":"unset","backgroundRepeat":"","height":"136px"},
            
            },
 default: { 
 
src:"/legopro-generated-apps/lego_file/app/src/05f14f2015ee488ababdfcebff12add1/index.html#/emptyData",
name:"emptyDataComponent",
cStyle:{"wrapper":{"default":{"-webkit-mask-position":"","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","backgroundImage":"","-webkit-mask-repeat":"","-webkit-mask-size":"","top":"399px","left":"384px","width":"88px","backgroundSize":"","-webkit-mask-image":"","backgroundPosition":"","position":"unset","backgroundRepeat":"","height":"136px"}}},
componentName:"emptyDataComponent", 
 },
},
tRectx0x32: {
defaultStyle: {
            default: {"cursor":"pointer","-webkit-mask-position":"","animationName":"","backgroundImage":"url(/legopro-generated-apps/lego_file/res/2024-05-16/7cc587c8059243289d6c27deb199d679.png)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","borderLeft":"0px none rgb(23,62,228)","-webkit-mask-size":"","top":"-41px","left":"725px","borderRight":"0px none rgb(23,62,228)","width":"14px","backgroundSize":"contain","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","borderBottom":"0px none rgb(23,62,228)","backgroundRepeat":"no-repeat","height":"14px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"hover":{"-webkit-mask-size":"","-webkit-mask-position":"","backgroundImage":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-image":"","backgroundPosition":"","backgroundRepeat":""},"default":{"cursor":"pointer","-webkit-mask-position":"","animationName":"","backgroundImage":"url(/legopro-generated-apps/lego_file/res/2024-05-16/7cc587c8059243289d6c27deb199d679.png)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","borderLeft":"0px none rgb(23,62,228)","-webkit-mask-size":"","top":"-41px","left":"725px","borderRight":"0px none rgb(23,62,228)","width":"14px","backgroundSize":"contain","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","borderBottom":"0px none rgb(23,62,228)","backgroundRepeat":"no-repeat","height":"14px"}}},
tip:false,
label:"", 
 },
},
tTablex0x33: {
defaultStyle: {
            default: {"animationName":"","backgroundColor":"","borderTopLeftRadius":"0px","top":"369px","left":"143px","borderBottomLeftRadius":"0px","--el-text-color-secondary":"transparent","width":"610px","borderBottomRightRadius":"0px","borderTopRightRadius":"0px","position":"unset","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","height":"183px"},
            
            },
 default: { 
 
border:false,
data:[],
maxHeight:"180",
columns:[{"headerAlign":"left","width":"300PX","style":{"fontStyle":{"padding":"","margin":"0 2px","color":"","fontSize":"15PX","fontWeight":"normal"},"imageStyle":{"margin":"4px 0 0 0","backgroundImage":"","width":"14PX","height":"16PX"}},"label":"名称","sortable":false,"type":"default","align":"left","showOverflowTooltip":true,"key":"FILE_NAME","stateKey":""},{"headerAlign":"center","width":"200PX","style":{"fontStyle":{"padding":"","margin":"0 2px","color":"","fontSize":"15PX","fontWeight":"normal"},"imageStyle":{"margin":"4px 0 0 0","backgroundImage":"","width":"14PX","height":"16PX"}},"label":"时间","sortable":false,"type":"default","align":"center","showOverflowTooltip":true,"key":"CREATE_TIME","stateKey":""},{"headerAlign":"center","operationList":[{"visible":true,"name":"播放","id":"play","fontStyle":{"padding":"","margin":"5px","color":"var(--t-list-bottom-normal-color)","borderRadius":"","background":"","width":"","fontSize":"15PX","lineHeight":"","fontWeight":"normal","height":""},"imageStyle":{"marginRight":"","borderRadius":"","width":"","height":""}},{"visible":true,"name":"暂停","id":"pause","fontStyle":{"padding":"","margin":"5px","color":"var(--t-list-bottom-normal-color)","borderRadius":"","background":"","width":"","fontSize":"15PX","lineHeight":"","fontWeight":"normal","height":""},"imageStyle":{"marginRight":"","borderRadius":"","width":"","height":""}}],"width":"100PX","style":{"fontStyle":{"padding":"","margin":"0 2px","color":"","fontSize":"15PX","fontWeight":"normal"},"cellStyle":{"cursor":"pointer"},"imageStyle":{"margin":"4px 0 0 0","backgroundImage":"","width":"14PX","height":"16PX"}},"label":"操作","sortable":false,"type":"operation","align":"center","showOverflowTooltip":true,"key":"operation","stateKey":""}],
stripe:false,
cStyle:{"bodyCell":{"hover":{"backgroundColor":"rgba(56, 96, 136, 0)"},"default":{"borderLeft":"1px none ","backgroundColor":"","paddingBottom":"0px","color":"rgba(255, 255, 255, 1)","borderRight":"0px solid ","paddingTop":"0px","borderBottom":"1px solid rgba(100,157,225,0.3)","borderTop":"0px solid ","height":"35px"}},"headerSortTop":{"default":{"left":"0"}},"headerSortContainer":{"default":{"width":"9px"}},"rowWrapper":{"default":{"borderBottom":"1px none rgb(23,62,228)"}},"stripeBodyCell":{"default":{"borderLeft":"0px solid rgba(23,62,228,0)","backgroundColor":"rgba(0, 46, 88, 1)","borderRight":"0px solid rgba(23,62,228,0)","marginBottom":"2px","borderTop":"0px solid rgba(23,62,228,0)","borderBottom":"2px solid rgba(23,62,228,0)","marginTop":"2px"}},"headerCell":{"default":{"-webkit-mask-position":"","backgroundColor":"rgba(20, 112, 204, 0)","color":"var(--t-pager-color)","backgroundImage":"","-webkit-mask-repeat":"","borderTop":"0px solid ","marginRight":"0px","borderLeft":"0px solid ","-webkit-mask-size":"","paddingBottom":"10px","borderRight":"0px solid ","width":"418px","fontSize":"var(--t-font-size-16)","marginBottom":"0px","backgroundSize":"","paddingTop":"7px","-webkit-mask-image":"","backgroundPosition":"","borderBottom":"2px none rgba(26,27,31,1)","backgroundRepeat":"","paddingLeft":"0px","fontWeight":"300","height":"32px"}},"headerSortBottom":{"default":{"left":"0"}},"wrapper":{"default":{"animationName":"","backgroundColor":"","borderTopLeftRadius":"0px","top":"369px","left":"143px","borderBottomLeftRadius":"0px","--el-text-color-secondary":"transparent","width":"610px","borderBottomRightRadius":"0px","borderTopRightRadius":"0px","position":"unset","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","height":"183px"}},"headerRowWrapper":{"default":{"-webkit-mask-position":"","backgroundColor":"rgba(23, 62, 228, 0)","backgroundImage":"var(--t-map-dialog-table-head)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","backgroundSize":"cover","-webkit-mask-image":"","backgroundPosition":"0% 0%","backgroundRepeat":"repeat","borderBottom":"0px none rgb(23,62,228)","height":"35px"}}},
defaultSort:{"prop":"number","order":"ascending"},
autoScroll:"null",
speed:3,
height:"180", 
 },
},
tRectx0x35: {
defaultStyle: {
            default: {"cursor":"pointer","-webkit-mask-position":"","animationName":"","backgroundImage":"url(/legopro-generated-apps/lego_file/res/2023-10-12/a80283e93c1d4a0597d83ce001633334.png)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","borderLeft":"0px none rgb(23,62,228)","-webkit-mask-size":"","top":"72px","left":"738px","borderRight":"0px none rgb(23,62,228)","width":"39px","backgroundSize":"contain","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","borderBottom":"0px none rgb(23,62,228)","backgroundRepeat":"no-repeat","height":"39px"},
            
            },
 default: { 
 
active:false,
cStyle:{"wrapper":{"hover":{"-webkit-mask-size":"","-webkit-mask-position":"","backgroundImage":"var(--t-map-close-hover)","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-image":"","backgroundPosition":"50% 50%","backgroundRepeat":"no-repeat"},"default":{"cursor":"pointer","-webkit-mask-position":"","animationName":"","backgroundImage":"url(/legopro-generated-apps/lego_file/res/2023-10-12/a80283e93c1d4a0597d83ce001633334.png)","-webkit-mask-repeat":"","borderTop":"0px none rgb(23,62,228)","borderLeft":"0px none rgb(23,62,228)","-webkit-mask-size":"","top":"72px","left":"738px","borderRight":"0px none rgb(23,62,228)","width":"39px","backgroundSize":"contain","-webkit-mask-image":"","backgroundPosition":"50% 50%","position":"unset","borderBottom":"0px none rgb(23,62,228)","backgroundRepeat":"no-repeat","height":"39px"}}},
tip:false,
label:"", 
 },
},
});
const getPointParams = () => {
state.pointCode = getUrlParam('TAXA_CODE') || '35BA82062E1A11B2827BE75046C8E56F';
state.pointId = getUrlParam('POINT_ID') || 'POINT1';
state.preTitle = decodeURIComponent(getUrlParam('title')) || '-'
state.code = decodeURIComponent(getUrlParam('code')) || '-'
state.ECO_CODE = decodeURIComponent(getUrlParam('ECO_CODE')) || ''
state.SURVEY_NUM = decodeURIComponent(getUrlParam('SURVEY_NUM')) || ''
console.log('cessss',state.ECO_CODE)

};
const goback = () => {
const [POINT_CODE, SURVEY_NAME, ECO_CODE, SURVEY_NUM] = [state.code, state.preTitle, state.ECO_CODE, state.SURVEY_NUM];
const { width, height, left, top, type } = global.proBaseMainInfo.detailDialog;
const newName = global.proBaseMainInfo.detailDialog.name;
// 打开详情弹窗
initDialog(
  { POINT_CODE, SURVEY_NAME, SURVEY_NUM, ECO_CODE, componentName: state.componentName },
  global.pageBasePath,
  global.socketIp,
  global.socketRoom,
  newName,
  state.dialogName,
  width,
  height,
  left,
  top,
  type
)
};
const playAudio = (row,col) => {

  // 第一次点击，直接赋值
  if (state.current === -1) {
    state.current = row.FILE_NAME;
    state.audio = new Audio(row.FILE_PATH);
    state.audio.play();
    state.playing = true;
    row.operation = 'pause';

    // 监听音频播放完
    state.audio.addEventListener('ended', () => {
      console.log('11音频播放完了');
      row.operation = 'play';
    });
    return;
  }

  // 如果点击的是同一行，切换播放状态
  if (state.current === row.FILE_NAME) {
    if (state.playing) {
      state.audio.play();
      row.operation = 'pause';
    } else {
      state.audio.pause();
      row.operation = 'play';
    }
    state.playing = !state.playing;
    return;
  }

  // 如果点击的是其他行，停止当前行的音频播放，开始播放新音频
  if (state.current && state.current !== row.FILE_NAME) {
    state.audio.pause();
    let item = state.pictureData.find(obj => obj.FILE_NAME === state.current);
    if (item) {
      item.operation = 'play';
    }
    state.audio = new Audio(row.FILE_PATH);
    state.audio.play();
    state.playing = true;
    state.current = row.FILE_NAME;
    row.operation = 'pause';
    
    // 监听音频播放完
    state.audio.addEventListener('ended', () => {
      console.log('22音频播放完了');
      row.operation = 'play';
    });
    return;
  }
};
const playVideo = (row,col) => {
state.showVideo = true;

setTimeout(() => {
  const rect = document.getElementById('t-rect-cfef.53949d089');
  const text = rect.getElementsByClassName('t-text')[0];
  // 创建video标签
  state.audio = document.createElement('video');
  state.audio.src = row.FILE_PATH; // 设置视频源
  state.audio.controls = true; // 显示播放控件
  state.audio.width = 700;
  text.appendChild(state.audio); // 将video标签添加到页面中
  state.audio.play();
}, 500)
};
const reset = () => {
// resetCamera();
if ((state.queryComponent || global.proCommonParams.peripheralQuery) === 'peripheQueryContainerComponent') {
  return;
}
// 清除辐射圈
window.AC.PointBuffer.clear({
  callbackFn:function(result){
    console.log("PointBuffer.clear",result)
  }
});

rootData.rootSocket.emit(
   // 固定的消息名称，不能修改
  'message',
  {
    // 键名不能改 房间号，这里为默认值，一般无需修改，如果变量名称自己定义的则需要修改
    room: global.socketRoom,
    // 键名不能改 消息名称
    type: "resetPoint",
    // 键名不能改 消息内容 对象格式
    data: {},
  }
);
};
const viewDetailPage = (row,col) => {
if (col.label === "操作") {
  console.log(row);
  console.log(col);
  if (state.fileType === 'AUDIO') {
    // 播放音频
    playAudio(row, col);
  } else if(state.fileType === 'VIDEO'){
    // 播放视频
    playVideo(row, col);
  }
}
};
const onitemClick1715917699634 = (data) => {
// 设置变量值
state.fileType = data.date;
// 设置变量值
state.pictureData = [];
// 设置变量值
state.current = -1;
};
const onclick1715847946265_0_0 = () => {
// 执行自定义方法
closeDialog(global.proBaseMainInfo.detailDialog.name);
// 执行自定义方法
goback();
};
const oncellClick1715920339405 = (row,column,cell,event) => {
// 执行自定义方法
viewDetailPage(row,column);
};
const onclick1715925967200 = () => {
// 设置变量值
state.showVideo = false;
};let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-zrstSpeciesDetailsPopUpCopy', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
getPointParams();
// 事件交互-请求调用接口
apiRegistry.getPictureData.request().then((res) => {
// 接口调取成功
}).catch((error) => {
// 接口调取失败
});
// 事件交互-请求调用接口
apiRegistry.getBaseData.request().then((res) => {
// 接口调取成功
}).catch((error) => {
// 接口调取失败
});
onMounted(() => {
setPageScale('t-l-c-zrstSpeciesDetailsPopUpCopy', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "dialogLoaded", // 消息名称
data: {}, // 发送的数据
});
/* 接收socket.io消息 */
const onSocketChange2e4fa372062548858d98 = function (data) {
if(data.type === "setQueryComponent"){
try{
// 设置变量值
state.queryComponent = data.data.component;
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChange2e4fa372062548858d98);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChange2e4fa372062548858d98);
});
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

 const tTextx0x5ComputedData = computed(() => _.merge({}, componentState.tTextx0x5.default, componentState.tTextx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tTextx0x9ComputedData = computed(() => _.merge({}, componentState.tTextx0x9.default, componentState.tTextx0x9?.[state.screenSize]));

 const tTextx0x10ComputedData = computed(() => _.merge({}, componentState.tTextx0x10.default, componentState.tTextx0x10?.[state.screenSize]));

 const tTextx0x11ComputedData = computed(() => _.merge({}, componentState.tTextx0x11.default, componentState.tTextx0x11?.[state.screenSize]));

 const tTextx0x12ComputedData = computed(() => _.merge({}, componentState.tTextx0x12.default, componentState.tTextx0x12?.[state.screenSize]));

 const tTextx0x13ComputedData = computed(() => _.merge({}, componentState.tTextx0x13.default, componentState.tTextx0x13?.[state.screenSize]));

 const tTextx0x14ComputedData = computed(() => _.merge({}, componentState.tTextx0x14.default, componentState.tTextx0x14?.[state.screenSize]));

 const tTextx0x15ComputedData = computed(() => _.merge({}, componentState.tTextx0x15.default, componentState.tTextx0x15?.[state.screenSize]));

 const tTextx0x16ComputedData = computed(() => _.merge({}, componentState.tTextx0x16.default, componentState.tTextx0x16?.[state.screenSize]));

 const tTextx0x17ComputedData = computed(() => _.merge({}, componentState.tTextx0x17.default, componentState.tTextx0x17?.[state.screenSize]));

 const tTextx0x18ComputedData = computed(() => _.merge({}, componentState.tTextx0x18.default, componentState.tTextx0x18?.[state.screenSize]));

 const tTextx0x19ComputedData = computed(() => _.merge({}, componentState.tTextx0x19.default, componentState.tTextx0x19?.[state.screenSize]));

 const tRadioMenux0x20ComputedData = computed(() => _.merge({}, componentState.tRadioMenux0x20.default, componentState.tRadioMenux0x20?.[state.screenSize]));

 const tTextx0x21ComputedData = computed(() => _.merge({}, componentState.tTextx0x21.default, componentState.tTextx0x21?.[state.screenSize]));

 const tTextx0x22ComputedData = computed(() => _.merge({}, componentState.tTextx0x22.default, componentState.tTextx0x22?.[state.screenSize]));

 const tTextx0x23ComputedData = computed(() => _.merge({}, componentState.tTextx0x23.default, componentState.tTextx0x23?.[state.screenSize]));

 const tTextx0x24ComputedData = computed(() => _.merge({}, componentState.tTextx0x24.default, componentState.tTextx0x24?.[state.screenSize]));

 const tTextx0x25ComputedData = computed(() => _.merge({}, componentState.tTextx0x25.default, componentState.tTextx0x25?.[state.screenSize]));

 const tRectx0x26ComputedData = computed(() => _.merge({}, componentState.tRectx0x26.default, componentState.tRectx0x26?.[state.screenSize]));

 const tSwiperBasex0x27ComputedData = computed(() => _.merge({}, componentState.tSwiperBasex0x27.default, componentState.tSwiperBasex0x27?.[state.screenSize]));

 const tRectx0x28ComputedData = computed(() => _.merge({}, componentState.tRectx0x28.default, componentState.tRectx0x28?.[state.screenSize]));

 const tRowx0x29ComputedData = computed(() => _.merge({}, componentState.tRowx0x29.default, componentState.tRowx0x29?.[state.screenSize]));

 const tComponentx0x30ComputedData = computed(() => _.merge({}, componentState.tComponentx0x30.default, componentState.tComponentx0x30?.[state.screenSize]));

 const tRectx0x32ComputedData = computed(() => _.merge({}, componentState.tRectx0x32.default, componentState.tRectx0x32?.[state.screenSize]));

 const tTablex0x33ComputedData = computed(() => _.merge({}, componentState.tTablex0x33.default, componentState.tTablex0x33?.[state.screenSize]));

 const tRectx0x35ComputedData = computed(() => _.merge({}, componentState.tRectx0x35.default, componentState.tRectx0x35?.[state.screenSize]));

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
tRectx0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tTextx0x5ComputedData,
tRectx0x6ComputedData,
tRectx0x7ComputedData,
tRectx0x8ComputedData,
tTextx0x9ComputedData,
tTextx0x10ComputedData,
tTextx0x11ComputedData,
tTextx0x12ComputedData,
tTextx0x13ComputedData,
tTextx0x14ComputedData,
tTextx0x15ComputedData,
tTextx0x16ComputedData,
tTextx0x17ComputedData,
tTextx0x18ComputedData,
tTextx0x19ComputedData,
tRadioMenux0x20ComputedData,
tTextx0x21ComputedData,
tTextx0x22ComputedData,
tTextx0x23ComputedData,
tTextx0x24ComputedData,
tTextx0x25ComputedData,
tRectx0x26ComputedData,
tSwiperBasex0x27ComputedData,
tRectx0x28ComputedData,
tRowx0x29ComputedData,
tComponentx0x30ComputedData,
tRectx0x32ComputedData,
tTablex0x33ComputedData,
tRectx0x35ComputedData,
onitemClick1715917699634,
onclick1715847946265_0_0,
oncellClick1715920339405,
onclick1715925967200,
};
},
};
