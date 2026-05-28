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

import { TCol, TComponent, TRect, TRow } from '@ths/design';
export default {components: {
  TCol,
  TComponent,
  TRect,
  TRow,
},


template: 
`<div id="t-l-c-leftCockpitIndex" class="t-l-c-leftCockpitIndex" >` +
`<t-row v-if="global.dashboardGlobalVariables.pageNumber === '1'" id="t-row-d5a3.23f93872c" class="leftCockpitIndex-t-row-0-0"  :c-style="tRowx0x0ComputedData.cStyle" :gutter="tRowx0x0ComputedData.gutter" :justify="tRowx0x0ComputedData.justify" :align="tRowx0x0ComputedData.align">` +
`<t-col id="t-col-e8da.2fc26b7aa" class="leftCockpitIndex-t-col-0-0-0"  :span="tColx0x0x0ComputedData.span" :offset="tColx0x0x0ComputedData.offset" :push="tColx0x0x0ComputedData.push" :pull="tColx0x0x0ComputedData.pull" :c-style="tColx0x0x0ComputedData.cStyle">` +
`<t-component id="t-component-9928.efc8d74c2" class="leftCockpitIndex-t-component-0-0-0-0"  :name="tComponentx0x0x0x0ComputedData.name" :c-style="tComponentx0x0x0x0ComputedData.cStyle" :src="tComponentx0x0x0x0ComputedData.src" :component-name="tComponentx0x0x0x0ComputedData.componentName" :page-id="tComponentx0x0x0x0ComputedData.pageId" :page-code="tComponentx0x0x0x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`<t-col v-if="state.showMore === true" id="t-col-cef0.692d8c5c4" class="leftCockpitIndex-t-col-0-0-1"  :span="tColx0x0x1ComputedData.span" :offset="tColx0x0x1ComputedData.offset" :push="tColx0x0x1ComputedData.push" :pull="tColx0x0x1ComputedData.pull" :c-style="tColx0x0x1ComputedData.cStyle">` +
`<t-component id="t-component-d77b.4bd7f2f6e" class="leftCockpitIndex-t-component-0-0-1-0"  :name="tComponentx0x0x1x0ComputedData.name" :loading="tComponentx0x0x1x0ComputedData.loading" :c-style="tComponentx0x0x1x0ComputedData.cStyle" :src="tComponentx0x0x1x0ComputedData.src" :component-name="tComponentx0x0x1x0ComputedData.componentName" :page-id="tComponentx0x0x1x0ComputedData.pageId" :page-code="tComponentx0x0x1x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`<t-col id="t-col-4fca.90ac837d4" class="leftCockpitIndex-t-col-0-0-2"  :span="tColx0x0x2ComputedData.span" :offset="tColx0x0x2ComputedData.offset" :push="tColx0x0x2ComputedData.push" :pull="tColx0x0x2ComputedData.pull" :c-style="tColx0x0x2ComputedData.cStyle">` +
`<t-rect v-if="state.showMore === false" id="t-rect-e81a.cce156b7a" class="leftCockpitIndex-t-rect-0-0-2-0"  :tip="tRectx0x0x2x0ComputedData.tip" :label="tRectx0x0x2x0ComputedData.label" :active="tRectx0x0x2x0ComputedData.active" :c-style="tRectx0x0x2x0ComputedData.cStyle" @click="onclick1765522359786">` +
`</t-rect>` +
`<t-rect v-if="state.showMore === true" id="t-rect-e76c.d48179b64" class="leftCockpitIndex-t-rect-0-0-2-1"  :tip="tRectx0x0x2x1ComputedData.tip" :label="tRectx0x0x2x1ComputedData.label" :active="tRectx0x0x2x1ComputedData.active" :c-style="tRectx0x0x2x1ComputedData.cStyle" @click="onclick1765522374371">` +
`</t-rect>` +
`</t-col>` +
`<t-col id="t-col-595b.8403764f2" class="leftCockpitIndex-t-col-0-0-3"  :span="tColx0x0x3ComputedData.span" :offset="tColx0x0x3ComputedData.offset" :push="tColx0x0x3ComputedData.push" :pull="tColx0x0x3ComputedData.pull" :c-style="tColx0x0x3ComputedData.cStyle">` +
`<t-component id="t-component-b49a.756daea2a" class="leftCockpitIndex-t-component-0-0-3-0"  :name="tComponentx0x0x3x0ComputedData.name" :c-style="tComponentx0x0x3x0ComputedData.cStyle" :src="tComponentx0x0x3x0ComputedData.src" :component-name="tComponentx0x0x3x0ComputedData.componentName" :page-id="tComponentx0x0x3x0ComputedData.pageId" :page-code="tComponentx0x0x3x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`</t-row>` +
`<t-row v-if="global.dashboardGlobalVariables.pageNumber === '2'" id="t-row-a55b.5c53c88b3" class="leftCockpitIndex-t-row-0-1"  :c-style="tRowx0x1ComputedData.cStyle" :gutter="tRowx0x1ComputedData.gutter" :justify="tRowx0x1ComputedData.justify" :align="tRowx0x1ComputedData.align">` +
`<t-col id="t-col-6796.9a1107dd2" class="leftCockpitIndex-t-col-0-1-0"  :span="tColx0x1x0ComputedData.span" :offset="tColx0x1x0ComputedData.offset" :push="tColx0x1x0ComputedData.push" :pull="tColx0x1x0ComputedData.pull" :c-style="tColx0x1x0ComputedData.cStyle">` +
`<t-component id="t-component-7321.135daaf63" class="leftCockpitIndex-t-component-0-1-0-0"  :name="tComponentx0x1x0x0ComputedData.name" :c-style="tComponentx0x1x0x0ComputedData.cStyle" :src="tComponentx0x1x0x0ComputedData.src" :component-name="tComponentx0x1x0x0ComputedData.componentName" :page-id="tComponentx0x1x0x0ComputedData.pageId" :page-code="tComponentx0x1x0x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`<t-col id="t-col-10f6.12bdbd42a" class="leftCockpitIndex-t-col-0-1-1"  :span="tColx0x1x1ComputedData.span" :offset="tColx0x1x1ComputedData.offset" :push="tColx0x1x1ComputedData.push" :pull="tColx0x1x1ComputedData.pull" :c-style="tColx0x1x1ComputedData.cStyle">` +
`<t-component id="t-component-b668.18d3efbb4" class="leftCockpitIndex-t-component-0-1-1-0"  :name="tComponentx0x1x1x0ComputedData.name" :c-style="tComponentx0x1x1x0ComputedData.cStyle" :src="tComponentx0x1x1x0ComputedData.src" :component-name="tComponentx0x1x1x0ComputedData.componentName" :page-id="tComponentx0x1x1x0ComputedData.pageId" :page-code="tComponentx0x1x1x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`</t-row>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-row-d5a3.23f93872c":{"attributeName":"tRowx0x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-e8da.2fc26b7aa":{"attributeName":"tColx0x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-9928.efc8d74c2":{"attributeName":"tComponentx0x0x0x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-col-cef0.692d8c5c4":{"attributeName":"tColx0x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-d77b.4bd7f2f6e":{"attributeName":"tComponentx0x0x1x0","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-col-4fca.90ac837d4":{"attributeName":"tColx0x0x2","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-e81a.cce156b7a":{"attributeName":"tRectx0x0x2x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-e76c.d48179b64":{"attributeName":"tRectx0x0x2x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-col-595b.8403764f2":{"attributeName":"tColx0x0x3","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-b49a.756daea2a":{"attributeName":"tComponentx0x0x3x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-row-a55b.5c53c88b3":{"attributeName":"tRowx0x1","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-6796.9a1107dd2":{"attributeName":"tColx0x1x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-7321.135daaf63":{"attributeName":"tComponentx0x1x0x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-col-10f6.12bdbd42a":{"attributeName":"tColx0x1x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-b668.18d3efbb4":{"attributeName":"tComponentx0x1x1x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}}};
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
   isShow: true,
   showMore: false,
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
tRowx0x0: {
defaultStyle: {
            default: {"width":"410px","height":"928px","display":"flex","justifyContent":"center","alignItems":"center","left":"0px","top":"0px","overflow-y":"auto","overflow-x":"hidden"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"410px","height":"928px","display":"flex","justifyContent":"center","alignItems":"center","left":"0px","top":"0px","overflow-y":"auto","overflow-x":"hidden"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tComponentx0x0x0x0: {
defaultStyle: {
            default: {"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"10px","top":"10px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","overflow":"visible","max-width":"none","animationName":""},
            
            },
 default: { 
 
name:"leftWaterComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"10px","top":"10px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","overflow":"visible","max-width":"none","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/leftWater",
componentName:"leftWaterComponent",
pageId:"5a86432cf28e4634a7df643583aab06f_7",
pageCode:"leftWater", 
 },
},
tColx0x0x1: {
defaultStyle: {
            default: {"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tComponentx0x0x1x0: {
defaultStyle: {
            default: {"width":"400px","height":"225px","margin":"0 auto","position":"unset","left":"11px","top":"420px","animationName":""},
            
            },
 default: { 
 
name:"aquaticEcologicalStatusComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"400px","height":"225px","margin":"0 auto","position":"unset","left":"11px","top":"420px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/aquaticEcologicalStatus",
componentName:"aquaticEcologicalStatusComponent",
pageId:"d7476673dd5b430490fb3b8cb6dd70db",
pageCode:"aquaticEcologicalStatus", 
 },
},
tColx0x0x2: {
defaultStyle: {
            default: {"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingTop":"0px","animationName":"","left":"10px","top":"10px","paddingBottom":"3px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingTop":"0px","animationName":"","left":"10px","top":"10px","paddingBottom":"3px"}}}, 
 },
},
tRectx0x0x2x0: {
defaultStyle: {
            default: {"width":"88px","height":"18px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/1c3ba18fe54944c2892ecf2d82285289.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","animationName":"","left":"-145px","top":"845px","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"88px","height":"18px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/1c3ba18fe54944c2892ecf2d82285289.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","animationName":"","left":"-145px","top":"845px","cursor":"pointer"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tRectx0x0x2x1: {
defaultStyle: {
            default: {"width":"88px","height":"18px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/d856365290b847c09d02ba3b1ed76a27.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","animationName":"","left":"-135px","top":"855px","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"88px","height":"18px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/d856365290b847c09d02ba3b1ed76a27.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","animationName":"","left":"-135px","top":"855px","cursor":"pointer"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tColx0x0x3: {
defaultStyle: {
            default: {"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column"}}}, 
 },
},
tComponentx0x0x3x0: {
defaultStyle: {
            default: {"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"0px","top":"412px","position":"unset","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"},
            
            },
 default: { 
 
name:"leftAirComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"0px","top":"412px","position":"unset","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/leftAir",
componentName:"leftAirComponent",
pageId:"4da84316f044464897fae9cfab431ba5",
pageCode:"leftAir", 
 },
},
tRowx0x1: {
defaultStyle: {
            default: {"width":"410px","height":"928px","display":"flex","justifyContent":"center","alignItems":"center","left":"0px","top":"0px","overflow-y":"auto","overflow-x":"hidden","animationName":"","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"410px","height":"928px","display":"flex","justifyContent":"center","alignItems":"center","left":"0px","top":"0px","overflow-y":"auto","overflow-x":"hidden","animationName":"","position":"unset"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x1x0: {
defaultStyle: {
            default: {"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column","animationName":"","left":"20px","top":"20px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column","animationName":"","left":"20px","top":"20px"}}}, 
 },
},
tComponentx0x1x0x0: {
defaultStyle: {
            default: {"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"20px","top":"20px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","overflow":"visible","max-width":"none","animationName":""},
            
            },
 default: { 
 
name:"naturalEcologyComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"20px","top":"20px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","overflow":"visible","max-width":"none","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/naturalEcology",
componentName:"naturalEcologyComponent",
pageId:"4044e682bbd64ba7a79f6f704c98c354",
pageCode:"naturalEcology", 
 },
},
tColx0x1x1: {
defaultStyle: {
            default: {"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tComponentx0x1x1x0: {
defaultStyle: {
            default: {"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"10px","top":"422px","position":"unset","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
name:"wysgjgyComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"10px","top":"422px","position":"unset","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/wysgjgy",
componentName:"wysgjgyComponent",
pageId:"63d157f44dcf4f88a91dc6c542074881",
pageCode:"wysgjgy", 
 },
},
});
const watchSelect = () => {
watch(
  // 1. 监听的数据源（函数返回要监听的值）
  () => global.isSelectedBg,
  // 2. 监听触发的回调函数
  (newVal, oldVal) => {
    console.log('activeTopic 发生变化:', newVal, global.isSelectedBg, global.currentIndex);
    console.log('变化前的值:', oldVal); // 首次执行时 oldVal 为 undefined
    if (global.isSelectedBg === 4 || global.isSelectedBg === 5 || global.isSelectedBg === 6 || global.isSelectedBg === 7) {
      state.isShow = false;
      setTimeout(() => {
        state.isShow = true;
      }, 100)
    }
  },
  // 3. 配置项：深度监听 + 立即执行
  {
    deep: true, // 开启深度监听（针对对象/数组类型的 activeTopic）
    immediate: true // 首次加载时立即执行回调
  }
);  
};
const onclick1765522359786 = () => {
// 设置变量值
state.showMore = true;
};
const onclick1765522374371 = () => {
// 设置变量值
state.showMore = false;
};let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-leftCockpitIndex', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-leftCockpitIndex', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tRowx0x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0.default, componentState.tRowx0x0?.[state.screenSize]));

 const tColx0x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x0.default, componentState.tColx0x0x0?.[state.screenSize]));

 const tComponentx0x0x0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0x0x0.default, componentState.tComponentx0x0x0x0?.[state.screenSize]));

 const tColx0x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x1.default, componentState.tColx0x0x1?.[state.screenSize]));

 const tComponentx0x0x1x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0x1x0.default, componentState.tComponentx0x0x1x0?.[state.screenSize]));

 const tColx0x0x2ComputedData = computed(() => _.merge({}, componentState.tColx0x0x2.default, componentState.tColx0x0x2?.[state.screenSize]));

 const tRectx0x0x2x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x0x2x0.default, componentState.tRectx0x0x2x0?.[state.screenSize]));

 const tRectx0x0x2x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x0x2x1.default, componentState.tRectx0x0x2x1?.[state.screenSize]));

 const tColx0x0x3ComputedData = computed(() => _.merge({}, componentState.tColx0x0x3.default, componentState.tColx0x0x3?.[state.screenSize]));

 const tComponentx0x0x3x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0x3x0.default, componentState.tComponentx0x0x3x0?.[state.screenSize]));

 const tRowx0x1ComputedData = computed(() => _.merge({}, componentState.tRowx0x1.default, componentState.tRowx0x1?.[state.screenSize]));

 const tColx0x1x0ComputedData = computed(() => _.merge({}, componentState.tColx0x1x0.default, componentState.tColx0x1x0?.[state.screenSize]));

 const tComponentx0x1x0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1x0x0.default, componentState.tComponentx0x1x0x0?.[state.screenSize]));

 const tColx0x1x1ComputedData = computed(() => _.merge({}, componentState.tColx0x1x1.default, componentState.tColx0x1x1?.[state.screenSize]));

 const tComponentx0x1x1x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1x1x0.default, componentState.tComponentx0x1x1x0?.[state.screenSize]));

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
tRowx0x0ComputedData,
tColx0x0x0ComputedData,
tComponentx0x0x0x0ComputedData,
tColx0x0x1ComputedData,
tComponentx0x0x1x0ComputedData,
tColx0x0x2ComputedData,
tRectx0x0x2x0ComputedData,
tRectx0x0x2x1ComputedData,
tColx0x0x3ComputedData,
tComponentx0x0x3x0ComputedData,
tRowx0x1ComputedData,
tColx0x1x0ComputedData,
tComponentx0x1x0x0ComputedData,
tColx0x1x1ComputedData,
tComponentx0x1x1x0ComputedData,
onclick1765522359786,
onclick1765522374371,
};
},
};
