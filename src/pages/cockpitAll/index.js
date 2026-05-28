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

import { TButton, TComponent, TIframe, TImageBase, TRect } from '@ths/design';
export default {components: {
  TButton,
  TComponent,
  TIframe,
  TImageBase,
  TRect,
},


template: 
`<div id="t-l-c-cockpitAll" class="t-l-c-cockpitAll" >` +
`<t-component id="t-component-2d21.b7875e6fe" class="cockpitAll-t-component-0-0"  :name="tComponentx0x0ComputedData.name" :loading="tComponentx0x0ComputedData.loading" :c-style="tComponentx0x0ComputedData.cStyle" :src="tComponentx0x0ComputedData.src" :component-name="tComponentx0x0ComputedData.componentName" :page-id="tComponentx0x0ComputedData.pageId" :page-code="tComponentx0x0ComputedData.pageCode">` +
`</t-component>` +
`<t-rect id="t-rect-b909.e4079774c" class="cockpitAll-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-47d6.8e518a055" class="cockpitAll-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-component id="t-component-889e.ee0c08459" class="cockpitAll-t-component-0-3"  :name="tComponentx0x3ComputedData.name" :c-style="tComponentx0x3ComputedData.cStyle" :src="tComponentx0x3ComputedData.src" :component-name="tComponentx0x3ComputedData.componentName">` +
`</t-component>` +
`<t-component id="t-component-1574.96f009f64" class="cockpitAll-t-component-0-4"  :name="tComponentx0x4ComputedData.name" :c-style="tComponentx0x4ComputedData.cStyle" :src="tComponentx0x4ComputedData.src" :component-name="tComponentx0x4ComputedData.componentName">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.activeTopic === 'villageSewage'" id="t-component-f050.861270cc8" class="cockpitAll-t-component-0-6"  :name="tComponentx0x6ComputedData.name" :loading="tComponentx0x6ComputedData.loading" :c-style="tComponentx0x6ComputedData.cStyle" :src="tComponentx0x6ComputedData.src" :component-name="tComponentx0x6ComputedData.componentName" :page-id="tComponentx0x6ComputedData.pageId" :page-code="tComponentx0x6ComputedData.pageCode">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.activeTopic === 'negativeIonMonitoring'" id="t-component-9424.ca94aa1ed" class="cockpitAll-t-component-0-7"  :name="tComponentx0x7ComputedData.name" :loading="tComponentx0x7ComputedData.loading" :c-style="tComponentx0x7ComputedData.cStyle" :src="tComponentx0x7ComputedData.src" :component-name="tComponentx0x7ComputedData.componentName" :page-id="tComponentx0x7ComputedData.pageId" :page-code="tComponentx0x7ComputedData.pageCode">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.activeTopic === 'groundwater'" id="t-component-0684.56bca55e3" class="cockpitAll-t-component-0-8"  :name="tComponentx0x8ComputedData.name" :loading="tComponentx0x8ComputedData.loading" :c-style="tComponentx0x8ComputedData.cStyle" :src="tComponentx0x8ComputedData.src" :component-name="tComponentx0x8ComputedData.componentName" :page-id="tComponentx0x8ComputedData.pageId" :page-code="tComponentx0x8ComputedData.pageCode">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.activeTopic === 'complaints'" id="t-component-20af.aaf0b39ee" class="cockpitAll-t-component-0-9"  :name="tComponentx0x9ComputedData.name" :loading="tComponentx0x9ComputedData.loading" :c-style="tComponentx0x9ComputedData.cStyle" :src="tComponentx0x9ComputedData.src" :component-name="tComponentx0x9ComputedData.componentName" :page-id="tComponentx0x9ComputedData.pageId" :page-code="tComponentx0x9ComputedData.pageCode">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.activeTopic === 'supervision'" id="t-component-7e43.123b3ca" class="cockpitAll-t-component-0-10"  :name="tComponentx0x10ComputedData.name" :loading="tComponentx0x10ComputedData.loading" :c-style="tComponentx0x10ComputedData.cStyle" :src="tComponentx0x10ComputedData.src" :component-name="tComponentx0x10ComputedData.componentName" :page-id="tComponentx0x10ComputedData.pageId" :page-code="tComponentx0x10ComputedData.pageCode">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.activeTopic === 'air'" id="t-component-43a2.18a2cfe78" class="cockpitAll-t-component-0-11"  :name="tComponentx0x11ComputedData.name" :loading="tComponentx0x11ComputedData.loading" :c-style="tComponentx0x11ComputedData.cStyle" :src="tComponentx0x11ComputedData.src" :component-name="tComponentx0x11ComputedData.componentName" :page-id="tComponentx0x11ComputedData.pageId" :page-code="tComponentx0x11ComputedData.pageCode">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.activeTopic === 'water'" id="t-component-7baa.c5dd92546" class="cockpitAll-t-component-0-12"  :name="tComponentx0x12ComputedData.name" :loading="tComponentx0x12ComputedData.loading" :c-style="tComponentx0x12ComputedData.cStyle" :src="tComponentx0x12ComputedData.src" :component-name="tComponentx0x12ComputedData.componentName" :page-id="tComponentx0x12ComputedData.pageId" :page-code="tComponentx0x12ComputedData.pageCode">` +
`</t-component>` +
`<t-rect id="t-rect-ecac.462640bf8" class="cockpitAll-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle" @click="onclick1766043549549">` +
`</t-rect>` +
`<t-button id="t-button-aa3a.b870f00fb" class="cockpitAll-t-button-0-14"  :label="tButtonx0x14ComputedData.label" :round="tButtonx0x14ComputedData.round" :plain="tButtonx0x14ComputedData.plain" :disabled="tButtonx0x14ComputedData.disabled" :type="tButtonx0x14ComputedData.type" :size="tButtonx0x14ComputedData.size" :native-type="tButtonx0x14ComputedData.native-type" :c-style="tButtonx0x14ComputedData.cStyle" @click="onclick1768560182664_0_0">` +
`</t-button>` +
`<t-button id="t-button-718e.eaaf35543" class="cockpitAll-t-button-0-15"  :label="tButtonx0x15ComputedData.label" :round="tButtonx0x15ComputedData.round" :plain="tButtonx0x15ComputedData.plain" :disabled="tButtonx0x15ComputedData.disabled" :type="tButtonx0x15ComputedData.type" :size="tButtonx0x15ComputedData.size" :native-type="tButtonx0x15ComputedData.native-type" :c-style="tButtonx0x15ComputedData.cStyle" @click="onclick1768638559724_0_0">` +
`</t-button>` +
`<t-iframe v-if="state.dialogUrlSmall !== ''" id="t-iframe-0225.5bb1f97f8" class="cockpitAll-t-iframe-0-16"  :src="replaceCssVariables(filterData(state.dialogUrlSmall, componentPropBindingMap?.['t-iframe-0225.5bb1f97f8']['src'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :srcdoc="tIframex0x16ComputedData.srcdoc" :scrolling="tIframex0x16ComputedData.scrolling" :c-style="tIframex0x16ComputedData.cStyle">` +
`</t-iframe>` +
`<t-iframe v-if="state.dialogUrlLarge !== ''" id="t-iframe-e692.bf1c1e994" class="cockpitAll-t-iframe-0-17"  :src="replaceCssVariables(filterData(state.dialogUrlLarge, componentPropBindingMap?.['t-iframe-e692.bf1c1e994']['src'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :srcdoc="tIframex0x17ComputedData.srcdoc" :scrolling="tIframex0x17ComputedData.scrolling" :c-style="tIframex0x17ComputedData.cStyle">` +
`</t-iframe>` +
`<t-rect v-if="state.dialogUrlLarge !== ''" id="t-rect-5cdf.d501f72ef" class="cockpitAll-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle" @click="onclick1768559858794">` +
`</t-rect>` +
`<t-rect v-if="state.dialogUrlSmall !== ''" id="t-rect-c121.c52c4fd3d" class="cockpitAll-t-rect-0-19"  :tip="tRectx0x19ComputedData.tip" :label="tRectx0x19ComputedData.label" :active="tRectx0x19ComputedData.active" :c-style="tRectx0x19ComputedData.cStyle" @click="onclick1768645790010_0_0">` +
`</t-rect>` +
`<t-component v-if="state.isPop === true" id="t-component-c66a.fe1217dae" class="cockpitAll-t-component-0-20"  :name="replaceCssVariables(filterData(global.supervisorPopName, componentPropBindingMap?.['t-component-c66a.fe1217dae']['name'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :loading="tComponentx0x20ComputedData.loading" :c-style="tComponentx0x20ComputedData.cStyle" :src="tComponentx0x20ComputedData.src" :component-name="replaceCssVariables(filterData(global.supervisorPopName, componentPropBindingMap?.['t-component-c66a.fe1217dae']['componentName'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :page-id="tComponentx0x20ComputedData.pageId" :page-code="tComponentx0x20ComputedData.pageCode">` +
`</t-component>` +
`<t-component v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 17" id="t-component-2744.5160ca8d2" class="cockpitAll-t-component-0-22"  :name="tComponentx0x22ComputedData.name" :loading="tComponentx0x22ComputedData.loading" :c-style="tComponentx0x22ComputedData.cStyle" :src="tComponentx0x22ComputedData.src" :component-name="tComponentx0x22ComputedData.componentName" :page-id="tComponentx0x22ComputedData.pageId" :page-code="tComponentx0x22ComputedData.pageCode">` +
`</t-component>` +
`<t-image-base v-if="state.ishideLayer === false" id="t-image-base-1302.a6cfd503a" class="cockpitAll-t-image-base-0-25"  :src="tImageBasex0x25ComputedData.src" :fit="tImageBasex0x25ComputedData.fit" :c-style="tImageBasex0x25ComputedData.cStyle" @click="onclick1774421412516">` +
`</t-image-base>` +
`<t-rect v-if="state.ishideLayer === true" id="t-rect-0dae.8c69a6a8a" class="cockpitAll-t-rect-0-26"  :tip="tRectx0x26ComputedData.tip" :label="tRectx0x26ComputedData.label" :active="tRectx0x26ComputedData.active" :c-style="tRectx0x26ComputedData.cStyle" @click="onclick1774581462398">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-component-2d21.b7875e6fe":{"attributeName":"tComponentx0x0","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-rect-b909.e4079774c":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-47d6.8e518a055":{"attributeName":"tRectx0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-component-889e.ee0c08459":{"attributeName":"tComponentx0x3","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-component-1574.96f009f64":{"attributeName":"tComponentx0x4","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-component-ac00.935e07ee8":{"attributeName":"tComponentx0x5"},"t-component-f050.861270cc8":{"attributeName":"tComponentx0x6","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-component-9424.ca94aa1ed":{"attributeName":"tComponentx0x7","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-component-0684.56bca55e3":{"attributeName":"tComponentx0x8","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-component-20af.aaf0b39ee":{"attributeName":"tComponentx0x9","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-component-7e43.123b3ca":{"attributeName":"tComponentx0x10","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-component-43a2.18a2cfe78":{"attributeName":"tComponentx0x11","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-component-7baa.c5dd92546":{"attributeName":"tComponentx0x12","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-rect-ecac.462640bf8":{"attributeName":"tRectx0x13","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-button-aa3a.b870f00fb":{"attributeName":"tButtonx0x14","label":{"filters":[]},"round":{"filters":[]},"plain":{"filters":[]},"disabled":{"filters":[]},"type":{"filters":[]},"size":{"filters":[]},"native-type":{"filters":[]},"cStyle":{"filters":[]}},"t-button-718e.eaaf35543":{"attributeName":"tButtonx0x15","label":{"filters":[]},"round":{"filters":[]},"plain":{"filters":[]},"disabled":{"filters":[]},"type":{"filters":[]},"size":{"filters":[]},"native-type":{"filters":[]},"cStyle":{"filters":[]}},"t-iframe-0225.5bb1f97f8":{"attributeName":"tIframex0x16","src":{"filters":[]},"srcdoc":{"filters":[]},"scrolling":{"filters":[]},"cStyle":{"filters":[]}},"t-iframe-e692.bf1c1e994":{"attributeName":"tIframex0x17","src":{"filters":[]},"srcdoc":{"filters":[]},"scrolling":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-5cdf.d501f72ef":{"attributeName":"tRectx0x18","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-c121.c52c4fd3d":{"attributeName":"tRectx0x19","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-component-c66a.fe1217dae":{"attributeName":"tComponentx0x20","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-button-41fd.b6bd20d4c":{"attributeName":"tButtonx0x21"},"t-component-2744.5160ca8d2":{"attributeName":"tComponentx0x22","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-button-3c15.a617bc173":{"attributeName":"tButtonx0x23"},"t-button-1b51.58a0b1475":{"attributeName":"tButtonx0x24"},"t-image-base-1302.a6cfd503a":{"attributeName":"tImageBasex0x25","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-0dae.8c69a6a8a":{"attributeName":"tRectx0x26","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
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
   ishideLayer: false,
   isPop: false,
   dialogUrlLarge: "",
   dialogUrlSmall: "",
   iframeUrl: "http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f8f896326ab0447e8b14f3b1cd6a1174_1_1/index.html#/root",
   appURL: "http://192.168.0.202:7777/mapgo5.0/preview.html?appID=600e7e5a31914ca5a057f74a08302395&appType=2D&appName=%E9%A9%BE%E9%A9%B6%E8%88%B1-%E6%A6%82%E8%A7%88-%E5%9C%BA%E6%99%AF%E6%95%B4%E5%90%88",
   isSendAppAR: false,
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
tComponentx0x0: {
defaultStyle: {
            default: {"width":"1148px","height":"261px","margin":"0 auto","left":"384px","position":"unset","top":"7px"},
            
            },
 default: { 
 
name:"cockpitCenterHeaderComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"1148px","height":"261px","margin":"0 auto","left":"384px","position":"unset","top":"7px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/cockpitCenterHeader",
componentName:"cockpitCenterHeaderComponent",
pageId:"6332340bcda249d2acb12128cb781aeb",
pageCode:"cockpitCenterHeader", 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"457px","height":"1069px","position":"unset","left":"0px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-left-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":"","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"457px","height":"1069px","position":"unset","left":"0px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-left-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":"","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"457px","height":"1069px","position":"unset","left":"1460px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-right-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"457px","height":"1069px","position":"unset","left":"1460px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-right-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""}}}, 
 },
},
tComponentx0x3: {
defaultStyle: {
            default: {"width":"400px","height":"912px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"57px","top":"84px","animationName":"custom67486a6d3719f","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"normal","animationFillMode":"forwards"},
            
            },
 default: { 
 
name:"leftCockpitIndexComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"912px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"57px","top":"84px","animationName":"custom67486a6d3719f","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"normal","animationFillMode":"forwards"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/leftCockpitIndex",
componentName:"leftCockpitIndexComponent", 
 },
},
tComponentx0x4: {
defaultStyle: {
            default: {"width":"400px","height":"912px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"1460px","top":"84px","animationName":"customa5a44d5e6e9dc","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"reverse","animationFillMode":"forwards"},
            
            },
 default: { 
 
name:"rightCockpitIndexComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"912px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"1460px","top":"84px","animationName":"customa5a44d5e6e9dc","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"reverse","animationFillMode":"forwards"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/rightCockpitIndex",
componentName:"rightCockpitIndexComponent", 
 },
},
tComponentx0x6: {
defaultStyle: {
            default: {"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""},
            
            },
 default: { 
 
name:"domesticSewageComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/domesticSewage",
componentName:"domesticSewageComponent",
pageId:"b4813126b4f84af894fa8811793a1109",
pageCode:"domesticSewage", 
 },
},
tComponentx0x7: {
defaultStyle: {
            default: {"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""},
            
            },
 default: { 
 
name:"negativeIonMonitoringComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/negativeIonMonitoring",
componentName:"negativeIonMonitoringComponent",
pageId:"f8fc08f96eb44f1b95987311053906d7",
pageCode:"negativeIonMonitoring", 
 },
},
tComponentx0x8: {
defaultStyle: {
            default: {"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""},
            
            },
 default: { 
 
name:"groundWaterComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/groundWater",
componentName:"groundWaterComponent",
pageId:"0c801e2ba2f946658f884f7cc713ddcb",
pageCode:"groundWater", 
 },
},
tComponentx0x9: {
defaultStyle: {
            default: {"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""},
            
            },
 default: { 
 
name:"questionlistPetitionComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"800px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/questionlistPetition",
componentName:"questionlistPetitionComponent",
pageId:"5410bd3d33b345989c357d20fbf52136",
pageCode:"questionlistPetition", 
 },
},
tComponentx0x10: {
defaultStyle: {
            default: {"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"799px","animationName":""},
            
            },
 default: { 
 
name:"questionListComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"799px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/questionList",
componentName:"questionListComponent",
pageId:"67fd22ee33a04f999e61ebb7f4f19f14",
pageCode:"questionList", 
 },
},
tComponentx0x11: {
defaultStyle: {
            default: {"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"799px","animationName":""},
            
            },
 default: { 
 
name:"airStationListComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"799px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/airStationList",
componentName:"airStationListComponent",
pageId:"ea45a8db45c94ac580afc4d12a9018bd",
pageCode:"airStationList", 
 },
},
tComponentx0x12: {
defaultStyle: {
            default: {"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"799px"},
            
            },
 default: { 
 
name:"cockpitBittomComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"980px","height":"186px","margin":"0 auto","position":"unset","left":"470px","top":"799px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/cockpitBittom",
componentName:"cockpitBittomComponent",
pageId:"73171150c9d146c09bc817619d21457e",
pageCode:"cockpitBittom", 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"30px","height":"30px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"0px Solid var(--t-rect-border-color)","borderLeft":"0px Solid var(--t-rect-border-color)","borderBottom":"0px Solid var(--t-rect-border-color)","borderRight":"0px Solid var(--t-rect-border-color)","position":"unset","left":"470px","top":"684px","background":"url(assets/images/2025-12-18/afd7b9307b7340128aece63fba44b20c.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","cursor":"pointer","borderDirection":"all"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"0px Solid var(--t-rect-border-color)","borderLeft":"0px Solid var(--t-rect-border-color)","borderBottom":"0px Solid var(--t-rect-border-color)","borderRight":"0px Solid var(--t-rect-border-color)","position":"unset","left":"470px","top":"684px","background":"url(assets/images/2025-12-18/afd7b9307b7340128aece63fba44b20c.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","cursor":"pointer","borderDirection":"all"},"active":{"background":"var(--t-brand8)"},"hover":{"background":"url(assets/images/2025-12-18/2bd493d52aad4372b1cc27a1f825f0ab.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tButtonx0x14: {
defaultStyle: {
            default: {"width":"68px","height":"28px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--business-btn-default)","fontSize":"12px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":"","position":"unset","left":"1365px","top":"113px","marginLeft":"0px"},
            
            },
 default: { 
 
label:"远程调度",
round:false,
plain:false,
disabled:false,
type:"primary",
size:"medium",
'native-type':"button",
cStyle:{"wrapper":{"default":{"width":"68px","height":"28px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--business-btn-default)","fontSize":"12px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":"","position":"unset","left":"1365px","top":"113px","marginLeft":"0px"},"hover":{"background":"var(--business-btn-active)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"active":{"background":"var(--business-btn-active)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"focus":{"background":"var(--business-btn-active)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"text":{"default":{"textAlign":"center"}}}, 
 },
},
tButtonx0x15: {
defaultStyle: {
            default: {"width":"68px","height":"28px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--business-btn-default)","fontSize":"12px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":"","position":"unset","left":"1365px","top":"153px","marginLeft":"0px"},
            
            },
 default: { 
 
label:"执行反馈",
round:false,
plain:false,
disabled:false,
type:"primary",
size:"medium",
'native-type':"button",
cStyle:{"wrapper":{"default":{"width":"68px","height":"28px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--business-btn-default)","fontSize":"12px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":"","position":"unset","left":"1365px","top":"153px","marginLeft":"0px"},"hover":{"background":"var(--business-btn-active)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"active":{"background":"var(--business-btn-active)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"focus":{"background":"var(--business-btn-active)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"text":{"default":{"textAlign":"center"}}}, 
 },
},
tIframex0x16: {
defaultStyle: {
            default: {"width":"1000px","height":"910px","position":"unset","left":"460px","top":"102px","zIndex":1000,"backgroundColor":"rgba(23, 62, 228, 0)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomRightRadius":"16px","borderBottomLeftRadius":"16px","overflow":"hidden"},
            
            },
 default: { 
 
src:"",
srcdoc:"",
scrolling:"no",
cStyle:{"wrapper":{"default":{"width":"1000px","height":"910px","position":"unset","left":"460px","top":"102px","zIndex":1000,"backgroundColor":"rgba(23, 62, 228, 0)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomRightRadius":"16px","borderBottomLeftRadius":"16px","overflow":"hidden"}}}, 
 },
},
tIframex0x17: {
defaultStyle: {
            default: {"width":"1600px","height":"912px","position":"unset","left":"170px","top":"142px","zIndex":1000,"backgroundColor":"rgba(23, 62, 228, 0)","animationName":"","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomRightRadius":"16px","borderBottomLeftRadius":"16px","overflow":"hidden"},
            
            },
 default: { 
 
src:"",
srcdoc:"",
scrolling:"no",
cStyle:{"wrapper":{"default":{"width":"1600px","height":"912px","position":"unset","left":"170px","top":"142px","zIndex":1000,"backgroundColor":"rgba(23, 62, 228, 0)","animationName":"","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomRightRadius":"16px","borderBottomLeftRadius":"16px","overflow":"hidden"}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"37px","height":"35px","zIndex":1001,"justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"1719px","top":"134px","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"37px","height":"35px","zIndex":1001,"justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"1719px","top":"134px","cursor":"pointer"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tRectx0x19: {
defaultStyle: {
            default: {"zIndex":1001,"width":"156px","height":"43px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"1305px","top":"96px","cursor":"pointer","animationName":"","background":"rgba(140, 15, 15, 0)","fillType":"color"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"zIndex":1001,"width":"156px","height":"43px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"1305px","top":"96px","cursor":"pointer","animationName":"","background":"rgba(140, 15, 15, 0)","fillType":"color"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tComponentx0x20: {
defaultStyle: {
            default: {"width":"1000px","height":"760px","margin":"0 auto","top":"224px","left":"460px","position":"unset","backgroundColor":"","pointerEvents":"none"},
            
            },
 default: { 
 
name:"",
loading:true,
cStyle:{"wrapper":{"default":{"width":"1000px","height":"760px","margin":"0 auto","top":"224px","left":"460px","position":"unset","backgroundColor":"","pointerEvents":"none"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/",
componentName:"",
pageId:"",
pageCode:"", 
 },
},
tComponentx0x22: {
defaultStyle: {
            default: {"width":"330px","height":"30px","margin":"0 auto","position":"unset","left":"1107px","top":"191px"},
            
            },
 default: { 
 
name:"zrstzpFilterComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"330px","height":"30px","margin":"0 auto","position":"unset","left":"1107px","top":"191px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/zrstzpFilter",
componentName:"zrstzpFilterComponent",
pageId:"5b5c509533524eefb879cbbd9a8c56d0",
pageCode:"zrstzpFilter", 
 },
},
tImageBasex0x25: {
defaultStyle: {
            default: {"width":"30px","height":"30px","position":"unset","left":"470px","top":"646px","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
src:"assets/images/2026-03-27/b981f9686bc84087902d6d4aa853ad12.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","position":"unset","left":"470px","top":"646px","animationName":"","cursor":"pointer"}}}, 
 },
},
tRectx0x26: {
defaultStyle: {
            default: {"width":"30px","height":"30px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","backgroundImage":"url(assets/images/2026-03-27/070b30b505fa48dfb42de0630215998b.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","left":"470px","top":"646px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","backgroundImage":"url(assets/images/2026-03-27/070b30b505fa48dfb42de0630215998b.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","left":"470px","top":"646px"},"active":{"background":"var(--t-brand8)"},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","cursor":"pointer"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
});
const clearTime = () => {
// 点击除驾驶舱外的都关闭轮播清除定时器
clearInterval(global.intervalId);
};
const setloop = () => {

// global.isLoop = true;
global.currentIndex = 0;
// 当前时间
let curTime = '';

// 定义函数用于更新变量状态
function updateSelection() {
    // 将当前索引对应的变量设为 true，其余设为 false
    switch (global.currentIndex) {
        case 0:
            global.isSelectedBg = 0;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: global.cityTime, // 时间
                },
            });
            curTime = global.cityTime;
            break;
        case 1:
            global.isSelectedBg = 1;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: global.cityTime, // 时间
                },
            });
            curTime = global.cityTime;
            break;
        case 2:
            global.isSelectedBg = 2;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: global.waterTime, // 时间
                },
            });
            curTime = global.waterTime;
            break;
        case 3:
            global.isSelectedBg = 3;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: global.waterTime, // 时间
                },
            });
            curTime = global.waterTime;
            break;
        case 4:
            global.isSelectedBg = 4;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: global.offshoreTime, // 时间
                },
            });
            curTime = global.offshoreTime;
            break;
        case 5:
            global.isSelectedBg = 5;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: '', // 时间
                },
            });
            curTime = '';
            break;
        case 6:
            global.isSelectedBg = 6;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: '', // 时间
                },
            });
            curTime = '';
            break;
        case 7:
            global.isSelectedBg = 7;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: '', // 时间
                },
            });
            curTime = '';
            break;
        case 8:
            global.isSelectedBg = 8;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: '', // 时间
                },
            });
            curTime = '';
            break;
        case 9:
            global.isSelectedBg = 9;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: '', // 时间
                },
            });
            curTime = '';
            break;
        case 10:
            global.isSelectedBg = 10;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: '', // 时间
                },
            });
            curTime = '';
            break;
        case 11:
            global.isSelectedBg = 11;
            rootData.rootSocket.emit('message', {
                room: global.socketRoom, // 房间号
                type: 'changeMonitorTime', // 消息名称
                data: {
                    time: '', // 时间
                },
            });
            curTime = '';
            break;
    }
    // 打印当前状态，方便调试
    rootData.rootSocket.emit('message', {
        room: global.socketRoom, // 房间号
        type: 'changeIndicator', // 消息名称
        data: {
            indicator: global.currentIndex + 1,
        },
    });
    // 更新索引
    global.currentIndex = (global.currentIndex + 1) % 12;
    global.mapChangeAllStatusParams = {
        time: curTime,
        indicator: global.currentIndex,
    };
}
// 初始调用一次更新函数
updateSelection();
// 每隔 30 秒调用一次更新函数
// global.intervalId = '';
// if (global.isLoop) {
//     global.intervalId = setInterval(updateSelection, 30 * 1000);
// } else {
//     clearInterval(global.intervalId);
// }



};
const setMsgTwo = () => {
let theme = '';
if (global.theme === '蓝色主题') {
    theme = 'blue';
} else if (global.theme === 'PC浅色版') {
    theme = 'pc-light'
} else {
    theme = 'green';
}
// rootData.rootSocket.emit('message', {
//     room: global.socketRoom, // 房间号
//     type: 'mapChangeAllStatus', // 消息名称
//     data: {
//         indicator: global.currentIndex, // 指标
//         time: global.cityTime, // 时间
//         REGION_NAME: global.REGION_NAME, // 行政区名称，非必须
//         REGION_CODE: global.REGION_CODE, // 行政区编码
//         theme: theme,
//         // 不改变原有参数的基础上添加参数
//         ...global.mapChangeAllStatusParams,
//     },
// });
};
const setMsgThree = () => {
let theme = '';
if (global.theme === '蓝色主题') {
    theme = 'blue';
} else if (global.theme === 'PC浅色版') {
    theme = 'pc-light'
} else {
    theme = 'green';
}
// rootData.rootSocket.emit('message', {
//     room: global.socketRoom, // 房间号
//     type: 'threeJSMapChangeAllStatus', // 消息名称
//     data: {
//         indicator: global.currentIndex, // 指标
//         time: global.cityTime, // 时间
//         REGION_NAME: global.REGION_NAME, // 行政区名称，非必须
//         REGION_CODE: global.REGION_CODE, // 行政区编码
//         theme: theme,
//         // 默认驾驶舱（如果默认选中菜单改了，需要同步改）
//         mapType: 'jsc', // 当前专题类型，驾驶舱： jsc  生态云：fjsty
//     },
// });
};
const openAgentPage = (url) => {
console.log(url, '打开智能体对应的页面')
if (url) {
  winow.open(url);
}
};
const watchRegionCode = () => {
watch(() => global.REGION_CODE, () => {
  // 选中市州、区县时，发送二维场景信息
  const regionLevelText = getRegionLevel(global.REGION_CODE);
  if (regionLevelText === 'province') {
    state.isSendAppAR = false;
  }
  if ((regionLevelText === 'city' || regionLevelText === 'county') && !state.isSendAppAR) {
    rootData.rootSocket.emit('message', {
      room: global.socketRoom, // 房间号
      type: 'setAppAR', // 消息名称
      data: [
        {
          resCode: 'air',
          resName: '大气',
          opType: 'add',
          appURL: state.appURL,
        }
      ]
    });
    state.isSendAppAR = true;
  }
});
};
const createDialog = (headerComName,contentComName,maxWidth,maxHeight,minWidth,minHeight,isScalse,title) => {
// // const {headerComName,contentComName,maxWidth,maxHeight,minWidth,minHeight,isScalse,title} = data;
// // 接收弹窗ID？如果有ID就会替换当前窗口 如果没有就是新建
// // 接收是否显示蒙版？如果有就不能点击下方内容  如果没有就是可以点击其他地方
// console.log('创建弹窗了')
// const dialog = mountDynamicComponent(
//   {
//     componentName: 'TDialog',
//     // mountTo: document.getElementById('t-l-c-root'),
//     mountTo: document.querySelector('#t-l-c-root'),
//     // 弹窗组件的参数  样式、属性等提前定义好，然后在页面配置中拷贝过来
//     props: {
//       mountTo: '#t-l-c-root',
//       "dialogVisible": true,
//       "title": title || '',
//       "minimizedTitle": title || '',
//       "dialogMinimized": false,
//       "dialogMaximized": true,
//       "contentComName": contentComName,
//       "headerComName": headerComName,
//       "cancelText": "111",
//       "confirmText": "确认",
//       "isContentScale": false,
//       "maxPosition": {
//         "width": maxWidth || "1600px",
//         "height": maxHeight || "997px",
//         "left": `calc(50% - ${Number(maxWidth?.replace('px', '')) / 2 || '800'}px)`,
//         "top": `calc(50% - ${Number(maxHeight?.replace('px', '')) / 2 || '458'}px)`,
//         // "--text-size-14": "18px",
//         "--scalc": '1.5'
//       },
//       "minPosition": {
//         "width": minWidth || "500px",
//         "height": minHeight || "300px",
//         "left": `calc(50% - ${Number(minWidth?.replace('px', '')) / 2 || '250'}px)`,
//         "top": `calc(50% - ${Number(minHeight?.replace('px', '')) / 2 || '150'}px)`,
//         "--text-size-14": "14px",
//         "--scalc": '1'
//       },
//       "minimizedHeaderStyle": {
//         "width": "100%",
//         "display": "flex",
//         "align-items": "center"
//       },

//       "cStyle": {
//         "wrapper": {
//           "default": {
//             "backgroundColor": "var(--business-dialog-bg)",
//             "width": "800px",
//             "height": "0px",
//             // "boxShadow": "0px 4px 25px 0px #275B2A",
//             "overFlow": "hidden",
//             "borderTopLeftRadius": "16px",
//             "borderTopRightRadius": "16px",
//             "borderBottomLeftRadius": "16px",
//             "borderBottomRightRadius": "16px",
//             "overflow": "hidden",
//             "borderLeft": "1px solid var(--business-show-bg60)",
//             "borderTop": "1px solid var(--business-show-bg60)",
//             "borderRight": "1px solid var(--business-show-bg60)",
//             "borderBottom": "1px solid var(--business-show-bg60)",
//             "animationName": "",
//             "left": "200px",
//             "top": "200px",
//             "zIndex": 9999,
//             "position": "unset"
//           }
//         },
//         "mask": {
//           "default": {
//             "backgroundColor": "transparent",
//             "pointerEvents": "all"
//           }
//         },
//         "header": {
//           "default": {
//             "backgroundColor": "var(--business-show-bg30)",
//             "width": "100%",
//             "display": "flex",
//             "justifyContent": "space-between",
//             "paddingLeft": "24px",
//             "paddingTop": "0",
//             "paddingRight": "24px",
//             "paddingBottom": "0",
//             "height": "47px",
//             "borderBottom": "1px solid var(--business-show-bg60)"
//           }
//         },
//         "footer": {
//           "default": {
//             "display": "none"
//           }
//         },
//         "title": {
//           "default": {
//             "height": "26px",
//             "fontFamily": "思源",
//             "fontSize": "18px",
//             "color": "rgb(255, 255, 255)",
//             "background": "unset",
//             "backgroundClip": "unset",
//             "lineHeight": "16px",
//             "letterSpacing": "0px",
//             "textAlign": "center",
//             "backgroundImage": "url(assets/images/2025-12-02/996e4cffb01f4c4ab284b6ec97ae2354.svg)",
//             "-webkit-mask-image": "",
//             "backgroundRepeat": "no-repeat",
//             "-webkit-mask-repeat": "",
//             "-webkit-mask-size": "",
//             "-webkit-mask-position": "",
//             "paddingLeft": "32px",
//             "position": "relative",
//             "lineHeight": "20px",
//             "display": "flex",
//             "alignItems": "center",
//             "justifyContent": "flex-start",
//             "pointer-events": "none",
//           }
//         },
//         "minimizedTitle": {
//           "default": {
//             "height": "26px",
//             "fontFamily": "思源",
//             "fontSize": "18px",
//             "color": "rgb(255, 255, 255)",
//             "background": "unset",
//             "backgroundClip": "unset",
//             "lineHeight": "16px",
//             "letterSpacing": "0px",
//             "textAlign": "center",
//             "backgroundImage": "url(assets/images/2025-12-02/996e4cffb01f4c4ab284b6ec97ae2354.svg)",
//             "-webkit-mask-image": "",
//             "backgroundRepeat": "no-repeat",
//             "-webkit-mask-repeat": "",
//             "backgroundSize": "26px 26px",
//             "-webkit-mask-size": "",
//             "backgroundPosition": "0% 50%",
//             "-webkit-mask-position": "",
//             "paddingLeft": "32px",
//             "position": "relative",
//             "lineHeight": "20px",
//             "display": "flex",
//             "alignItems": "center",
//             "justifyContent": "flex-start",
//             "pointer-events": "none",
//           }
//         },
//         "closeButton": {
//           "default": {
//             "color": "rgba(255, 255, 255, 1)",
//             "backgroundColor": "var(--business-show-bg30)",
//             "borderLeft": "1px solid var(--business-btn-default)",
//             "borderTop": "1px solid var(--business-btn-default)",
//             "borderRight": "1px solid var(--business-btn-default)",
//             "borderBottom": "1px solid var(--business-btn-default)",
//             "borderTopLeftRadius": "4px",
//             "borderTopRightRadius": "4px",
//             "borderBottomLeftRadius": "4px",
//             "borderBottomRightRadius": "4px",
//             "marginLeft": "8px",
//             "cursor": "pointer",
//             "width": "24px",
//             "height": "24px",
//             "backgroundImage": "url(assets/images/2024-03-19/f565d9cc0f934108b703c5d280aea0fa.svg)",
//             "backgroundRepeat": "no-repeat",
//             "backgroundSize": "auto",
//             "backgroundPosition": "50% 50%",
//             "fontSize": "0px"
//           },
//           "hover": {
//             "borderLeft": "1px solid var(--business-theme)",
//             "borderTop": "1px solid var(--business-theme)",
//             "borderRight": "1px solid var(--business-theme)",
//             "borderBottom": "1px solid var(--business-theme)",
//             "borderTopLeftRadius": "4px",
//             "borderTopRightRadius": "4px",
//             "borderBottomLeftRadius": "4px",
//             "borderBottomRightRadius": "4px",
//           }
//         },
//         "minButton": {
//           "default": {
//             display: "none",
//             "color": "rgba(255, 255, 255, 1)",
//             "backgroundColor": "var(--business-show-bg30)",
//             "borderLeft": "1px solid var(--business-btn-default)",
//             "borderTop": "1px solid var(--business-btn-default)",
//             "borderRight": "1px solid var(--business-btn-default)",
//             "borderBottom": "1px solid var(--business-btn-default)",
//             "borderTopLeftRadius": "4px",
//             "borderTopRightRadius": "4px",
//             "borderBottomLeftRadius": "4px",
//             "borderBottomRightRadius": "4px",
//             "cursor": "pointer",
//             "width": "24px",
//             "height": "24px",
//             "backgroundImage": "url(assets/images/2025-05-14/6223de110e0f4d4bb6398681dabecc9d.svg)",
//             "backgroundRepeat": "no-repeat",
//             "backgroundSize": "auto",
//             "backgroundPosition": "50% 50%",
//             "fontSize": "0px"
//           },
//           "hover": {
//             "borderLeft": "1px solid var(--business-theme)",
//             "borderTop": "1px solid var(--business-theme)",
//             "borderRight": "1px solid var(--business-theme)",
//             "borderBottom": "1px solid var(--business-theme)",
//             "borderTopLeftRadius": "4px",
//             "borderTopRightRadius": "4px",
//             "borderBottomLeftRadius": "4px",
//             "borderBottomRightRadius": "4px",
//           }
//         },
//         "maxButton": {
//           "default": {
//             display: "none",
//             "color": "rgba(255, 255, 255, 1)",
//             "backgroundColor": "var(--business-show-bg30)",
//             "borderLeft": "1px solid var(--business-btn-default)",
//             "borderTop": "1px solid var(--business-btn-default)",
//             "borderRight": "1px solid var(--business-btn-default)",
//             "borderBottom": "1px solid var(--business-btn-default)",
//             "borderTopLeftRadius": "4px",
//             "borderTopRightRadius": "4px",
//             "borderBottomLeftRadius": "4px",
//             "borderBottomRightRadius": "4px",
//             "cursor": "pointer",
//             "width": "24px",
//             "height": "24px",
//             "backgroundImage": "url(assets/images/2025-05-14/a330780194a5454982c8c1d04f890304.svg)",
//             "backgroundRepeat": "no-repeat",
//             "backgroundSize": "auto",
//             "backgroundPosition": "50% 50%",
//             "fontSize": "0px"
//           },
//           "hover": {
//             "borderLeft": "1px solid var(--business-theme)",
//             "borderTop": "1px solid var(--business-theme)",
//             "borderRight": "1px solid var(--business-theme)",
//             "borderBottom": "1px solid var(--business-theme)",
//             "borderTopLeftRadius": "4px",
//             "borderTopRightRadius": "4px",
//             "borderBottomLeftRadius": "4px",
//             "borderBottomRightRadius": "4px",
//           }
//         },
//         "content": {
//           "default": {
//             "overflow": "auto",
//             "position": "relative",
//             "padding": "0",
//             "height": "auto",
//             // "max-height": "500px",
//             "display": "flex",
//             "flexDirection": "row",
//             "alignItems": "center",
//             "justifyContent": "center"
//           }
//         },
//         "headerCustomContainer": {
//           "default": {
//             "position": "relative",
//             "pointerEvents": "none"
//           }
//         },
//         "buttonControls": {
//           "default": {
//             "position": "relative"
//           }
//         },
//         "minimizedTitle": {
//            "default": {
//             "height": "26px",
//             "fontFamily": "思源",
//             "fontSize": "18px",
//             "color": "rgb(255, 255, 255)",
//             "background": "unset",
//             "backgroundClip": "unset",
//             "lineHeight": "16px",
//             "letterSpacing": "0px",
//             "textAlign": "center",
//             "backgroundImage": "url(assets/images/2025-12-02/996e4cffb01f4c4ab284b6ec97ae2354.svg)",
//             "-webkit-mask-image": "",
//             "backgroundRepeat": "no-repeat",
//             "-webkit-mask-repeat": "",
//             "-webkit-mask-size": "",
//             "-webkit-mask-position": "",
//             "paddingLeft": "32px",
//             "position": "relative",
//             "lineHeight": "20px",
//             "display": "flex",
//             "alignItems": "center",
//             "justifyContent": "flex-start",
//             "pointer-events": "none",
//           }
//         }
//       },
//     },
//   },
//   /* 关闭弹窗的回调 参数是组件的ID */
//   (comId) => {
//     // 这里执行关闭弹窗后的操作
//     console.log(comId)

//     // 清除地图涟漪效果
//     rootData.rootSocket.emit(
//       'message',  // 固定的消息名称，不能修改
//       {
//         room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
//         type: 'clearGoToPoint',  // 消息类型名称
//       }
//     );
//   }
// );

// // 全局存储弹窗实例 用于关闭弹窗使用
// global.dialogInstance = dialog;
};
const closeDialog = () => {
/* 关闭弹窗 */
if (global.dialogInstance) {
  global.dialogInstance.close();
}

};
const onFeatureClick = (feature,layerId) => {
// debugger
console.log(feature, layerId, 'test01');
console.log(global.dashboardGlobalVariables.selectedIndicatorIndex, global.dashboardGlobalVariables.activeTopic, '02');
/* 若是小流域的自动站，则不做跳转到一张图的操作 */
// if (feature?.properties?.CODE_WQDATASOURCETYPE === 'smallWater') {
//   return;
// }
const baseUrl = '/lego-generated-apps/lego_file/app/src/18547eef59454bff840ff42ee0d03b78_6/index.html?{query}#/root'
// 跳转携带的参数
let params = {};
const layerMap = {
  '行政区-air': {
    pageCode: 'air',
    menuId: '14867d5c-dad5-4b04-821f-21f11644eee7'
  },
  '行政区-water-1&2': {
    showDialog: true,
    showDialogSize: 'small',
    pageCode: 'water',
    menuId: 'cef0bf1d-0f04-4c1d-bb9d-d773a8fd724a',
    hideMap: 'true',
    dialogType: '水环境-评价结果',
    monitorTime: global.dashboardGlobalVariables.waterTime
  },
  '行政区-water-3': {
    pageCode: 'water',
    menuId: 'ae03c23f-b550-4e93-966c-2cd7856d67fd'
  },
  // 信访
  '行政区-complaints': {
    pageCode: 'petition',
    menuId: ''
  },
  '空气站': {
    pageCode: 'air',
    menuId: '14867d5c-dad5-4b04-821f-21f11644eee7'
  },
  '业务图层-water-1': {
    pageCode: 'water',
    menuId: 'fdba2188-dcdb-495a-98f8-ee783e9ead90'
  },
  // 饮用水
  '业务图层-water-2': {
    pageCode: 'water',
    menuId: '42373558-b6b0-466e-b5ee-95a2194a9f54'
  },
  '业务图层-water-3': {
    pageCode: 'water',
    menuId: 'ae03c23f-b550-4e93-966c-2cd7856d67fd'
  },
  '水自动站': {
    pageCode: 'water',
    menuId: 'ad1dddaf-8dff-4bfe-bdda-2e205599137f'
  },
  '问题清单': {
    pageCode: 'petition',
    menuId: '8feb6f86-5c2b-404f-b86a-65fc7d15bddf'
  }
}

const { activeTopic } = global.dashboardGlobalVariables;

if (layerId === '行政区') {
  if (global.dashboardGlobalVariables.activeTopic === 'water' && [1, 2].includes(global.dashboardGlobalVariables.selectedIndicatorIndex)) {
    params = {
      ...layerMap['行政区-water-1&2'],
    };
  } else if (global.dashboardGlobalVariables.activeTopic === 'water' && global.dashboardGlobalVariables.selectedIndicatorIndex === 3) {
    params = {
      ...layerMap['行政区-water-3'],
    };
  } else if (activeTopic === 'supervision') {
    // 督查督办  现在督查督办也会跳转到信访
    params = {
      ...layerMap['行政区-complaints'],
    };

  } else if (activeTopic === 'complaints') {
    // 信访
    params = {
      ...layerMap['行政区-complaints'],
    };

  } else if (global.dashboardGlobalVariables.activeTopic === 'air') {
    global.dialogParams = { ...feature.properties };
    global.dialogName = 'airOverviewPopComponent';
    console.log(global.dialogParams, '大气区域弹窗');
  } else {
    params = {
      ...layerMap['行政区-air'],
    };
  }
  params = {
    ...params,
    pointValue: feature?.properties?.XZQDM,
    regionName: feature?.properties?.XZQMC,
    switchType: 'openDialog'
  };
  // 查询参数
  // const searchParams = new URLSearchParams(params).toString();
  // // 跳转链接
  // const url = searchParams ? `${baseUrl.replace('{query}', searchParams)}` : baseUrl.replace('{query}', '');
  // window.open(url, '_blank');
} else if (layerId === '业务图层') {
  if (global.dashboardGlobalVariables.activeTopic === 'water' || global.dashboardGlobalVariables.activeTopic === 'WuYiShanNationalParkWaterQualityRatio') {
    /* 水环境的专题 */
    if (global.dashboardGlobalVariables.selectedIndicatorIndex === 1 || global.dashboardGlobalVariables.selectedIndicatorIndex === 35) {
      /* 地表水 */
      params = {
        ...layerMap['业务图层-water-1'],
        hideMap: 'true',
        monitorTime: feature?.geometry?.time,
        dialogType: '地表水',
        showDialog: true,
        showDialogSize: 'large',
      };
      console.log(params, 'test001');
    } else if (global.dashboardGlobalVariables.selectedIndicatorIndex === 2) {
      /* 饮用水 */
      params = {
        ...layerMap['业务图层-water-2'],
        region: feature?.properties?.MANAGER_TYPE_CODE,
        monitortime: feature?.properties?.MONITORTIME,
        hideMap: 'true',
        monitorTime: feature?.properties?.MONITORTIME,
        dialogType: '饮用水',
        showDialog: true,
        showDialogSize: 'large',
      };
      console.log(params, '002');
    }
    else if (global.dashboardGlobalVariables.selectedIndicatorIndex === 3) {
      /* CWQI */
      params = {
        ...layerMap['业务图层-water-3'],
      };

    } else if (global.dashboardGlobalVariables.selectedIndicatorIndex === 33) {
      // 巡河交水
      params = {
        ...layerMap['业务图层-water-2'],
        region: feature?.properties?.MANAGER_TYPE_CODE,
        monitortime: feature?.properties?.MONITORTIME,
        hideMap: 'true',
        monitorTime: feature?.properties?.MONITORTIME,
        dialogType: '巡河交水',
        showDialog: true,
        showDialogSize: 'large',
      };
      console.log(params, '003');
    }
    params = {
      ...params,
      pointValue: JSON.stringify({
        pointCode: feature?.properties?.POINT_CODE,
      }),
      switchType: 'openDialog'
    };
    console.log(params, '004');
  } else if (global.dashboardGlobalVariables.activeTopic === 'air') {
    params = {
      ...layerMap['行政区-air'],
      pointValue: feature?.properties?.POINT_CODE,
      switchType: 'regionChange'
    };
  } else if (global.dashboardGlobalVariables.activeTopic === 'complaints' && global.dashboardGlobalVariables.selectedIndicatorIndex === 16) {
    global.dashboardGlobalVariables.dailyComplaint.complaintListItemName = feature.properties.enter_name;
    global.dashboardGlobalVariables.dailyComplaint.startTime = '';
    global.dashboardGlobalVariables.dailyComplaint.endTime = '';
    rootData.rootSocket.emit(
      'message',  // 固定的消息名称，不能修改
      {
        room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
        type: 'createDialog',  // 消息类型名称
        data: {
          data: {
            headerComName: "",
            contentComName: "repeatObjDetailsPopComponent",
            maxWidth: "1600px",
            maxHeight: "930px",
            minWidth: "1000px",
            minHeight: "500px",
            isScalse: false,
            title: "重复投诉对象详情"
          }
        }
      }
    );
  }
} else if (layerId === '空气站') {
  /* 空气站 */
  params = {
    ...layerMap['空气站'],
    pointValue: JSON.stringify({
      pointCode: feature?.properties?.POINT_CODE,
      pointType: feature?.properties?.POINT_TYPE,
    }),
    switchType: 'openDialog',
    hideMap: 'true',
    monitorTime: feature?.geometry?.time,
    pointInfo: JSON.stringify({ ...feature?.properties, ...{ pointType: feature?.properties?.POINT_TYPE } }),
    roomId: global.socketRoom,
    dialogType: '空气站',
    showDialog: true,
    showDialogSize: 'large',
  };
} else if (layerId === '水自动站') {
  params = {
    ...layerMap['水自动站'],
    pointValue: JSON.stringify({
      pointCode: feature?.properties?.POINT_CODE,
    }),
    switchType: 'openDialog',
    hideMap: 'true',
    pointInfo: JSON.stringify({ ...feature?.properties, ...{ MONITORTIME: feature?.geometr?.time, dialogType: 'autoHour' } }),
    monitorTime: feature?.geometry?.time,
    roomId: global.socketRoom,
    dialogType: '水自动站',
    showDialog: true,
    showDialogSize: 'large',
  };
} else if (layerId === '问题清单') {
  params = {
    ...layerMap['问题清单'],
    pointValue: feature?.properties?.PKID,
    switchType: 'openDialog',
    hideMap: 'true',
    monitorTime: feature?.geometry?.time,
    pointInfo: JSON.stringify({ ...feature?.properties, ...{ MONITORTIME: feature?.geometr?.time } }),
    roomId: global.socketRoom,
    // dialogType: '问题清单',
  };
}
// 查询参数
const searchParams = decodeURIComponent(new URLSearchParams(params).toString());
// 跳转链接
const url = searchParams ? `${baseUrl.replace(/{query}/g, searchParams)}` : baseUrl.replace('{query}', '');

// console.log(searchParams, baseUrl, url, 'test004');
if (params?.showDialog && params?.showDialogSize) {
  if (params?.showDialogSize === 'large') {
    state.dialogUrlSmall = '';
    state.dialogUrlLarge = url;
  }
  if (params?.showDialogSize === 'small') {
    state.dialogUrlSmall = url;
    state.dialogUrlLarge = '';
  }
}

if (!params?.showDialog) {
  state.dialogUrlSmall = '';
  state.dialogUrlLarge = '';
}

// window.open(url, '_blank');
console.log(url, '03');


};
const executionFeedback = () => {
rootData.rootSocket.emit(
    'message',  // 固定的消息名称，不能修改
    {
      room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
      type: 'createDialog',  // 消息类型名称
      data: {
        data: {
          headerComName: "",
          contentComName: "executionFeedbackComponent",
          maxWidth: "1400px",
          maxHeight: "860px",
          minWidth: "1000px",
          minHeight: "860px",
          isScalse: false,
          title: "执行反馈"
        }
      }
    }
  );
};
const watchSetPop = () => {

watch(
  () => global.dashboardGlobalVariables.selectedIndicatorIndex,
  () => {
    switch (global.dashboardGlobalVariables.selectedIndicatorIndex) {
      case 8:
        state.isPop = false;
        global.supervisorPopParams = {
          type: 'centerThird' // 第三轮中央
        }
        global.supervisorPopName = 'superviseIssuesStatisticsComponent';
        nextTick(() => {
          state.isPop = true;
        })
        break;
      case 11:
        state.isPop = false;
        global.supervisorPopParams = {
          type: 'provinceSecond' //第二轮省
        }
        global.supervisorPopName = 'superviseIssuesStatisticsComponent';
        nextTick(() => {
          state.isPop = true;
        })
        break;
      // case 13:
      //   global.supervisorPopName = 'physicalExamCenterPopComponent';
      //   global.supervisorPopParams = {};
      //   state.isPop = true;
      //   break;
      case 14:
        global.supervisorPopName = 'threeInquirySuesPopComponent';
        global.supervisorPopParams = {};
        state.isPop = true;
        break;
      case 15:
        // case 16:
        global.supervisorPopName = 'round2SDPetitionPopupComponent';
        global.supervisorPopParams = {};
        state.isPop = true;
        break;
      default:

        global.supervisorPopName = '';
        global.supervisorPopParams = {};
        state.isPop = false;
        break;
    }
  },
  // 3. 配置项：深度监听 + 立即执行
  {
    deep: true, // 开启深度监听（针对对象/数组类型的 activeTopic）
    immediate: true // 首次加载时立即执行回调
  }
);

};
const openSwdyxDialog = () => {
rootData.rootSocket.emit(
    'message',  // 固定的消息名称，不能修改
    {
      room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
      type: 'createDialog',  // 消息类型名称
      data: {
        data: {
          headerComName: "",
          contentComName: "zrstProtectAnimalComponent",
          maxWidth: "1600px",
          maxHeight: "950px",
          minWidth: "1000px",
          minHeight: "860px",
          isScalse: false,
          title: "国家重点保护物种"
        }
      }
    }
  );
};
const openFylzndDialog = () => {
rootData.rootSocket.emit(
    'message',  // 固定的消息名称，不能修改
    {
      room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
      type: 'createDialog',  // 消息类型名称
      data: {
        data: {
          headerComName: "",
          contentComName: "wysgjgyFylzndContentComponent",
          maxWidth: "1600px",
          maxHeight: "950px",
          minWidth: "1000px",
          minHeight: "860px",
          isScalse: false,
          title: "空气负氧离子监测点",
        }
      }
    }
  );
};
const openYgDialog = () => {
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'createDialog',  // 消息类型名称
    data: {
      data: {
        headerComName: "",
        contentComName: "remotePopComponent",
        maxWidth: "1600px",
        maxHeight: "930px",
        minWidth: "1000px",
        minHeight: "500px",
        isScalse: false,
        title: "遥感平台"
      }
    }
  }
);
};
const handleLayerVisible = () => {
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'setSpecialVisibility',  // 消息类型名称
    data: {                   // 消息内容，对象格式
      'visible': state.ishideLayer,
    }
  }
);
state.ishideLayer = !state.ishideLayer 
};
const onclick1766043549549 = () => {
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "goHome", // 消息名称
data: {}, // 发送的数据
});
};
const onclick1768560182664_0_0 = () => {
// 执行自定义方法
openWX();
};
const onclick1768638559724_0_0 = () => {
// 执行自定义方法
executionFeedback();
};
const onclick1768559858794 = () => {
// 设置变量值
state.dialogUrlLarge = '';
};
const onclick1768645790010_0_0 = () => {
// 设置变量值
state.dialogUrlSmall = '';
};
const onclick1772009667496_0_0 = () => {
// 执行自定义方法
openSwdyxDialog();
};
const onclick1772096918139_0_0 = () => {
// 执行自定义方法
openFylzndDialog();
};
const onclick1772774336438_0_0 = () => {
// 执行自定义方法
openYgDialog();
};
const onclick1774421412516 = () => {
// 执行自定义方法
handleLayerVisible();
};
const onclick1774581462398 = () => {
// 执行自定义方法
handleLayerVisible();
};let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-cockpitAll', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
setloop();
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'bottomMenuButtonText',
                    value:'概览',
                    data: {
                      bottomMenuButtonText: '概览'
                    },
                  });
/* 接收socket.io消息 */
const onSocketChange83f9df3014d14decadfd = function (data) {
if(data.type === "mapLoaded"){
try{
// 执行自定义方法
setMsgTwo();
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChange83f9df3014d14decadfd);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChange83f9df3014d14decadfd);
});
/* 接收socket.io消息 */
const onSocketChange5017fd23960d49c38cbc = function (data) {
if(data.type === "threeJSMapLoaded"){
try{
// 执行自定义方法
setMsgThree();
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChange5017fd23960d49c38cbc);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChange5017fd23960d49c38cbc);
});
/* 接收socket.io消息 */
const onSocketChangeb0ce0257346f4e82b75a = function (data) {
if(data.type === "changeRegionCodeFromMap"){
try{
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'REGION_CODE',
                    value:data.data.REGION_CODE,
                    data: {
                      REGION_CODE: data.data.REGION_CODE
                    },
                  });
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChangeb0ce0257346f4e82b75a);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChangeb0ce0257346f4e82b75a);
});
/* 接收socket.io消息 */
const onSocketChangebfcd7add8bd441a6b7da = function (data) {
if(data.type === "lxz_open_external_page"){
try{
// 执行自定义方法
openAgentPage(data.data);
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChangebfcd7add8bd441a6b7da);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChangebfcd7add8bd441a6b7da);
});
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "changeRegion", // 消息名称
data: {"REGION_NAME":global.REGION_NAME,"REGION_CODE":global.REGION_CODE}, // 发送的数据
});
// 执行自定义方法
watchRegionCode();
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'bottomMenuExpandState',
                    value:false,
                    data: {
                      bottomMenuExpandState: false
                    },
                  });
/* 接收socket.io消息 */
const onSocketChange466e7f2933c8417f9e07 = function (data) {
if(data.type === "featureClicked"){
try{
// 执行自定义方法
onFeatureClick(data.data.feature,data.data.layerId);
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChange466e7f2933c8417f9e07);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChange466e7f2933c8417f9e07);
});
/* 接收socket.io消息 */
const onSocketChangeffc4ab88bd3449a58307 = function (data) {
if(data.type === "createDialog"){
try{
// 执行自定义方法
createDialog(data.data.headerName,data.data.contentName,data.data.maxWidth,data.data.maxHeight,data.data.minWidth,data.data.minHeight,data.data.isScalse,data.data.title);
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChangeffc4ab88bd3449a58307);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChangeffc4ab88bd3449a58307);
});
/* 接收socket.io消息 */
const onSocketChange872d431e62ed4f75b8f1 = function (data) {
if(data.type === "closeDialog"){
try{
// 执行自定义方法
closeDialog();
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChange872d431e62ed4f75b8f1);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChange872d431e62ed4f75b8f1);
});
/* 接收socket.io消息 */
const onSocketChange73737d6992ad4e75903e = function (data) {
if(data.type === "closeCenterScreenDialog"){
try{
// 设置变量值
state.dialogUrl = '';
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChange73737d6992ad4e75903e);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChange73737d6992ad4e75903e);
});
// 执行自定义方法
watchSetPop();
/* 接收socket.io消息 */
const onSocketChangef0794a8b3d4b465abdae = function (data) {
if(data.type === "changeIndicator"){
try{
// 设置变量值
state.ishideLayer = false;
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChangef0794a8b3d4b465abdae);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChangef0794a8b3d4b465abdae);
});
onUnmounted(() => {
// 页面离开时的操作
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
// 执行自定义方法
clearTime();
// 设置变量值
state.isPop = false;
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'supervisorPopName',
                    value:'',
                    data: {
                      supervisorPopName: ''
                    },
                  });
});
onMounted(() => {
setPageScale('t-l-c-cockpitAll', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
 const tComponentx0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0.default, componentState.tComponentx0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tComponentx0x3ComputedData = computed(() => _.merge({}, componentState.tComponentx0x3.default, componentState.tComponentx0x3?.[state.screenSize]));

 const tComponentx0x4ComputedData = computed(() => _.merge({}, componentState.tComponentx0x4.default, componentState.tComponentx0x4?.[state.screenSize]));

 const tComponentx0x6ComputedData = computed(() => _.merge({}, componentState.tComponentx0x6.default, componentState.tComponentx0x6?.[state.screenSize]));

 const tComponentx0x7ComputedData = computed(() => _.merge({}, componentState.tComponentx0x7.default, componentState.tComponentx0x7?.[state.screenSize]));

 const tComponentx0x8ComputedData = computed(() => _.merge({}, componentState.tComponentx0x8.default, componentState.tComponentx0x8?.[state.screenSize]));

 const tComponentx0x9ComputedData = computed(() => _.merge({}, componentState.tComponentx0x9.default, componentState.tComponentx0x9?.[state.screenSize]));

 const tComponentx0x10ComputedData = computed(() => _.merge({}, componentState.tComponentx0x10.default, componentState.tComponentx0x10?.[state.screenSize]));

 const tComponentx0x11ComputedData = computed(() => _.merge({}, componentState.tComponentx0x11.default, componentState.tComponentx0x11?.[state.screenSize]));

 const tComponentx0x12ComputedData = computed(() => _.merge({}, componentState.tComponentx0x12.default, componentState.tComponentx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tButtonx0x14ComputedData = computed(() => _.merge({}, componentState.tButtonx0x14.default, componentState.tButtonx0x14?.[state.screenSize]));

 const tButtonx0x15ComputedData = computed(() => _.merge({}, componentState.tButtonx0x15.default, componentState.tButtonx0x15?.[state.screenSize]));

 const tIframex0x16ComputedData = computed(() => _.merge({}, componentState.tIframex0x16.default, componentState.tIframex0x16?.[state.screenSize]));

 const tIframex0x17ComputedData = computed(() => _.merge({}, componentState.tIframex0x17.default, componentState.tIframex0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tRectx0x19ComputedData = computed(() => _.merge({}, componentState.tRectx0x19.default, componentState.tRectx0x19?.[state.screenSize]));

 const tComponentx0x20ComputedData = computed(() => _.merge({}, componentState.tComponentx0x20.default, componentState.tComponentx0x20?.[state.screenSize]));

 const tComponentx0x22ComputedData = computed(() => _.merge({}, componentState.tComponentx0x22.default, componentState.tComponentx0x22?.[state.screenSize]));

 const tImageBasex0x25ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x25.default, componentState.tImageBasex0x25?.[state.screenSize]));

 const tRectx0x26ComputedData = computed(() => _.merge({}, componentState.tRectx0x26.default, componentState.tRectx0x26?.[state.screenSize]));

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
tComponentx0x0ComputedData,
tRectx0x1ComputedData,
tRectx0x2ComputedData,
tComponentx0x3ComputedData,
tComponentx0x4ComputedData,
tComponentx0x6ComputedData,
tComponentx0x7ComputedData,
tComponentx0x8ComputedData,
tComponentx0x9ComputedData,
tComponentx0x10ComputedData,
tComponentx0x11ComputedData,
tComponentx0x12ComputedData,
tRectx0x13ComputedData,
tButtonx0x14ComputedData,
tButtonx0x15ComputedData,
tIframex0x16ComputedData,
tIframex0x17ComputedData,
tRectx0x18ComputedData,
tRectx0x19ComputedData,
tComponentx0x20ComputedData,
tComponentx0x22ComputedData,
tImageBasex0x25ComputedData,
tRectx0x26ComputedData,
onclick1766043549549,
onclick1768560182664_0_0,
onclick1768638559724_0_0,
onclick1768559858794,
onclick1768645790010_0_0,
onclick1774421412516,
onclick1774581462398,
};
},
};
