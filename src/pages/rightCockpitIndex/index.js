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
`<div id="t-l-c-rightCockpitIndex" class="t-l-c-rightCockpitIndex" >` +
`<t-row v-if="global.dashboardGlobalVariables.pageNumber === '2'" id="t-row-fd72.259370929" class="rightCockpitIndex-t-row-0-0"  :c-style="tRowx0x0ComputedData.cStyle" :gutter="tRowx0x0ComputedData.gutter" :justify="tRowx0x0ComputedData.justify" :align="tRowx0x0ComputedData.align">` +
`<t-col id="t-col-1560.7290aa933" class="rightCockpitIndex-t-col-0-0-0"  :span="tColx0x0x0ComputedData.span" :offset="tColx0x0x0ComputedData.offset" :push="tColx0x0x0ComputedData.push" :pull="tColx0x0x0ComputedData.pull" :c-style="tColx0x0x0ComputedData.cStyle">` +
`<t-component id="t-component-7d17.931f303a2" class="rightCockpitIndex-t-component-0-0-0-0"  :name="tComponentx0x0x0x0ComputedData.name" :c-style="tComponentx0x0x0x0ComputedData.cStyle" :src="tComponentx0x0x0x0ComputedData.src" :component-name="tComponentx0x0x0x0ComputedData.componentName" :page-id="tComponentx0x0x0x0ComputedData.pageId" :page-code="tComponentx0x0x0x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`<t-col id="t-col-937a.c70ec723e" class="rightCockpitIndex-t-col-0-0-1"  :span="tColx0x0x1ComputedData.span" :offset="tColx0x0x1ComputedData.offset" :push="tColx0x0x1ComputedData.push" :pull="tColx0x0x1ComputedData.pull" :c-style="tColx0x0x1ComputedData.cStyle">` +
`<t-component id="t-component-322a.fab8445e" class="rightCockpitIndex-t-component-0-0-1-0"  :name="tComponentx0x0x1x0ComputedData.name" :c-style="tComponentx0x0x1x0ComputedData.cStyle" :src="tComponentx0x0x1x0ComputedData.src" :component-name="tComponentx0x0x1x0ComputedData.componentName" :page-id="tComponentx0x0x1x0ComputedData.pageId" :page-code="tComponentx0x0x1x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`</t-row>` +
`<t-row v-if="global.dashboardGlobalVariables.pageNumber === '1'" id="t-row-b83e.e94205c1" class="rightCockpitIndex-t-row-0-1"  :c-style="tRowx0x1ComputedData.cStyle" :gutter="tRowx0x1ComputedData.gutter" :justify="tRowx0x1ComputedData.justify" :align="tRowx0x1ComputedData.align">` +
`<t-col id="t-col-f417.75cce62b" class="rightCockpitIndex-t-col-0-1-0"  :span="tColx0x1x0ComputedData.span" :offset="tColx0x1x0ComputedData.offset" :push="tColx0x1x0ComputedData.push" :pull="tColx0x1x0ComputedData.pull" :c-style="tColx0x1x0ComputedData.cStyle">` +
`<t-component id="t-component-3c29.bd092f12b" class="rightCockpitIndex-t-component-0-1-0-0"  :name="replaceCssVariables(filterData(state.upComName, componentPropBindingMap?.['t-component-3c29.bd092f12b']['name'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :c-style="tComponentx0x1x0x0ComputedData.cStyle" :src="tComponentx0x1x0x0ComputedData.src" :component-name="replaceCssVariables(filterData(state.upComName, componentPropBindingMap?.['t-component-3c29.bd092f12b']['componentName'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :page-id="tComponentx0x1x0x0ComputedData.pageId" :page-code="tComponentx0x1x0x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`<t-col id="t-col-56ef.e8bc3989c" class="rightCockpitIndex-t-col-0-1-1"  :span="tColx0x1x1ComputedData.span" :offset="tColx0x1x1ComputedData.offset" :push="tColx0x1x1ComputedData.push" :pull="tColx0x1x1ComputedData.pull" :c-style="tColx0x1x1ComputedData.cStyle">` +
`<t-component id="t-component-b49a.756daea2a" class="rightCockpitIndex-t-component-0-1-1-0"  :name="tComponentx0x1x1x0ComputedData.name" :c-style="tComponentx0x1x1x0ComputedData.cStyle" :src="tComponentx0x1x1x0ComputedData.src" :component-name="tComponentx0x1x1x0ComputedData.componentName" :page-id="tComponentx0x1x1x0ComputedData.pageId" :page-code="tComponentx0x1x1x0ComputedData.pageCode">` +
`</t-component>` +
`</t-col>` +
`</t-row>` +
`<t-rect v-if="global.dashboardGlobalVariables.pageNumber === '2'" id="t-rect-bb7f.2ad62210c" class="rightCockpitIndex-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle" @click="onclick1763624322101">` +
`</t-rect>` +
`<t-rect v-if="global.dashboardGlobalVariables.pageNumber === '1'" id="t-rect-ed3e.ade7533c4" class="rightCockpitIndex-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle" @click="onclick1763624348270">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-row-fd72.259370929":{"attributeName":"tRowx0x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-1560.7290aa933":{"attributeName":"tColx0x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-7d17.931f303a2":{"attributeName":"tComponentx0x0x0x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-col-937a.c70ec723e":{"attributeName":"tColx0x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-322a.fab8445e":{"attributeName":"tComponentx0x0x1x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-row-b83e.e94205c1":{"attributeName":"tRowx0x1","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-f417.75cce62b":{"attributeName":"tColx0x1x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-3c29.bd092f12b":{"attributeName":"tComponentx0x1x0x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-col-56ef.e8bc3989c":{"attributeName":"tColx0x1x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-b49a.756daea2a":{"attributeName":"tComponentx0x1x1x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-rect-bb7f.2ad62210c":{"attributeName":"tRectx0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-ed3e.ade7533c4":{"attributeName":"tRectx0x3","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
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
   pageNumber: 1,
   upComName: "performanceTrackingSimpleComponent",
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
            default: {"width":"420px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"0px","top":"0px","animationName":"","max-height":"1000px","overflow-y":"auto"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"420px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"0px","top":"0px","animationName":"","max-height":"1000px","overflow-y":"auto"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","paddingTop":"10px","flexDirection":"column","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","paddingTop":"10px","flexDirection":"column","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tComponentx0x0x0x0: {
defaultStyle: {
            default: {"width":"400px","height":"289px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"10px","top":"638px","position":"unset","marginTop":"10px","animationName":""},
            
            },
 default: { 
 
name:"soilNnvironmentComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"289px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"10px","top":"638px","position":"unset","marginTop":"10px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/soilNnvironment",
componentName:"soilNnvironmentComponent",
pageId:"394fdfa3082a4f0297a7af402dd6057f",
pageCode:"soilNnvironment", 
 },
},
tColx0x0x1: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tComponentx0x0x1x0: {
defaultStyle: {
            default: {"width":"400px","height":"540px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"10px","top":"10px","animationName":""},
            
            },
 default: { 
 
name:"remotePatformComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"540px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"10px","top":"10px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/remotePatform",
componentName:"remotePatformComponent",
pageId:"1eb1bc97afa9442593891a1cb256afda",
pageCode:"remotePatform", 
 },
},
tRowx0x1: {
defaultStyle: {
            default: {"width":"420px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"2px","top":"0px","max-height":"870px","overflow-y":"auto"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"420px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"2px","top":"0px","max-height":"870px","overflow-y":"auto"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x1x0: {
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
tComponentx0x1x0x0: {
defaultStyle: {
            default: {"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"0px","top":"0px"},
            
            },
 default: { 
 
name:"performanceTrackingSimpleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"0px","top":"0px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/performanceTrackingSimple",
componentName:"performanceTrackingSimpleComponent",
pageId:"50c2e2995d054a47b392b138fb9fd6dd",
pageCode:"performanceTracking", 
 },
},
tColx0x1x1: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingTop":"0px","flexDirection":"column"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingTop":"0px","flexDirection":"column"}}}, 
 },
},
tComponentx0x1x1x0: {
defaultStyle: {
            default: {"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"0px","top":"628px","position":"unset","marginTop":"10px"},
            
            },
 default: { 
 
name:"publicComplaintsComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"auto","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","left":"0px","top":"628px","position":"unset","marginTop":"10px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/publicComplaints",
componentName:"publicComplaintsComponent",
pageId:"61ba95dcd2f94a35806541a444108966",
pageCode:"publicComplaints", 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"400px","height":"27px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/e5f84fd09224489a9513eb58b6103f10.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","animationName":"","left":"-1px","top":"885px","cursor":"pointer","position":"unset"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"27px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/e5f84fd09224489a9513eb58b6103f10.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","animationName":"","left":"-1px","top":"885px","cursor":"pointer","position":"unset"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"400px","height":"27px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/8b41b1678b674a958f21bfcec8ae66e1.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","cursor":"pointer","left":"-1px","top":"885px","position":"unset"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"27px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2025-11-20/8b41b1678b674a958f21bfcec8ae66e1.png)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","cursor":"pointer","left":"-1px","top":"885px","position":"unset"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
});
const handleClickZrst = (type,index) => {
// global.isLoop = false;
// global.isSelectedBg = index;
// global.currentIndex = index + 1;

// // 全局变量中驾驶舱专题变量中记录了选择的指标索引 从1开始
// global.dashboardGlobalVariables.selectedIndicatorIndex = index;
// // 全局变量中驾驶舱专题变量中记录了当前的模块 用于地图下方弹窗显示使用naturalEcology 
// global.dashboardGlobalVariables.activeTopic = type;

// console.log('点击自然生态11', global.dashboardGlobalVariables.selectedIndicatorIndex, global.dashboardGlobalVariables.activeTopic);

// // 添加指标图层
// rootData.rootSocket.emit('message', {
//   room: global.socketRoom, // 房间号
//   type: 'changeIndicator', // 消息名称
//   data: {
//     indicator: index,
//     time: state.monitorTime,
//   },
// });

// // 修改监测时间 重新添加图层
// rootData.rootSocket.emit('message', {
//   room: global.socketRoom, // 房间号
//   type: 'changeMonitorTime', // 消息名称
//   data: {
//     time: state.monitorTime,
//   },
// });

// // 显示图层
// rootData.rootSocket.emit(
//   'message',  // 固定的消息名称，不能修改
//   {
//     room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
//     type: 'setProblemVisibility',  // 消息类型名称
//     data: {                   // 消息内容，对象格式
//       visible: true,
//     }
//   }
// );

// // 隐藏问题清单中打开的图层
// rootData.rootSocket.emit(
//   'message',  // 固定的消息名称，不能修改
//   {
//     room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
//     type: 'setProblemStatus',  // 消息类型名称
//     data: {                   // 消息内容，对象格式
//       visible: false,
//     }
//   }
// );

// // 改变全局参数
// // global.mapChangeAllStatusParams = {
// //   time: global.cityTime,
// //   indicator: index + 1,
// // };

// if (global.intervalId) {
//   clearInterval(global.intervalId);
// }

// setTimeout(() => {
//   // 全局变量中驾驶舱专题变量中记录了选择的指标索引 从1开始
//   global.dashboardGlobalVariables.selectedIndicatorIndex = index;
//   // 全局变量中驾驶舱专题变量中记录了当前的模块 用于地图下方弹窗显示使用naturalEcology 
//   global.dashboardGlobalVariables.activeTopic = type;
// }, 1000);
};
const handleClickShj = (index) => {
global.isLoop = false;
global.isSelectedBg = index;
global.currentIndex = index + 1;

// 全局变量中驾驶舱专题变量中记录了选择的指标索引 从1开始
global.dashboardGlobalVariables.selectedIndicatorIndex = index;
// 全局变量中驾驶舱专题变量中记录了当前的模块 用于地图下方弹窗显示使用
global.dashboardGlobalVariables.activeTopic = 'water';
// 传递的时间
let time = state.monitorTime
// 点击的是饮用水源
if (index === 2) {
  time = state.drinkWaterState.time
}

const activeSelectedArr = global.leftWaterGlobalVariables.controlLevelSelected ? global.leftWaterGlobalVariables.controlLevelSelected.split(',') : [];
const activeItem = global.leftWaterGlobalVariables.controlLevelList.filter(item => activeSelectedArr.includes(item.value));


rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeIndicator', // 消息名称
  data: {
    indicator: index,
    time,
    selectedControllevel: activeItem
  },
});

rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeMonitorTime', // 消息名称
  data: {
    time, // 时间
  },
});

// 显示图层
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'setProblemVisibility',  // 消息类型名称
    data: {                   // 消息内容，对象格式
      visible: true,
    }
  }
);

// 改变全局参数
// global.mapChangeAllStatusParams = {
//   time: global.cityTime,
//   indicator: index + 1,
// };

if (global.intervalId) {
  clearInterval(global.intervalId);
}
};
const onclick1763624322101 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'dashboardGlobalVariables.pageNumber',
                    value:'1',
                    data: {
                      dashboardGlobalVariables:{pageNumber: '1'}
                    },
                  });
};
const onclick1763624348270 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'dashboardGlobalVariables.pageNumber',
                    value:'2',
                    data: {
                      dashboardGlobalVariables:{pageNumber: '2'}
                    },
                  });
};let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-rightCockpitIndex', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-rightCockpitIndex', global.appScaleMode, 'normal');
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

 const tRowx0x1ComputedData = computed(() => _.merge({}, componentState.tRowx0x1.default, componentState.tRowx0x1?.[state.screenSize]));

 const tColx0x1x0ComputedData = computed(() => _.merge({}, componentState.tColx0x1x0.default, componentState.tColx0x1x0?.[state.screenSize]));

 const tComponentx0x1x0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1x0x0.default, componentState.tComponentx0x1x0x0?.[state.screenSize]));

 const tColx0x1x1ComputedData = computed(() => _.merge({}, componentState.tColx0x1x1.default, componentState.tColx0x1x1?.[state.screenSize]));

 const tComponentx0x1x1x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1x1x0.default, componentState.tComponentx0x1x1x0?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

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
tRowx0x1ComputedData,
tColx0x1x0ComputedData,
tComponentx0x1x0x0ComputedData,
tColx0x1x1ComputedData,
tComponentx0x1x1x0ComputedData,
tRectx0x2ComputedData,
tRectx0x3ComputedData,
onclick1763624322101,
onclick1763624348270,
};
},
};
