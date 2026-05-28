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

import { TCircle, TRect, TSwiperBase } from '@ths/design';
export default {components: {
  TCircle,
  TRect,
  TSwiperBase,
},


template: 
`<div id="t-l-c-gztRightSpbj" class="t-l-c-gztRightSpbj" >` +
`<t-swiper-base id="t-swiper-base-0581.13a4c044e" class="gztRightSpbj-t-swiper-base-0-0"  :c-style="tSwiperBasex0x0ComputedData.cStyle" :data="replaceCssVariables(filterData(state.photoList, componentPropBindingMap?.['t-swiper-base-0581.13a4c044e']['data'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :series-setting="tSwiperBasex0x0ComputedData.seriesSetting">` +
`</t-swiper-base>` +
`<t-rect id="t-rect-942e.021d89739" class="gztRightSpbj-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4c8a.97692d911" class="gztRightSpbj-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4939.acba00897" class="gztRightSpbj-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-28ee.8756cf36e" class="gztRightSpbj-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-2e9f.958bbe1d6" class="gztRightSpbj-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="replaceCssVariables(filterData(state.baseInfo.DEVICE_NAME, componentPropBindingMap?.['t-rect-2e9f.958bbe1d6']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-28b2.21296ab63" class="gztRightSpbj-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="replaceCssVariables(filterData(state.baseInfo.REGION_NAME, componentPropBindingMap?.['t-rect-28b2.21296ab63']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-fd99.387fc2911" class="gztRightSpbj-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="replaceCssVariables(filterData(state.baseInfo.ALARM_TIME, componentPropBindingMap?.['t-rect-fd99.387fc2911']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-0e86.a3279d932" class="gztRightSpbj-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="replaceCssVariables(filterData(state.baseInfo.ALARMNAME, componentPropBindingMap?.['t-rect-0e86.a3279d932']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle">` +
`</t-rect>` +
`<t-circle id="t-circle-6f59.bdbd2ad61" class="gztRightSpbj-t-circle-0-9"  :tip="tCirclex0x9ComputedData.tip" :label="tCirclex0x9ComputedData.label" :active="tCirclex0x9ComputedData.active" :c-style="tCirclex0x9ComputedData.cStyle" @click="onclick1774516055810">` +
`</t-circle>` +
`<t-circle id="t-circle-224d.8918b83e1" class="gztRightSpbj-t-circle-0-10"  :tip="tCirclex0x10ComputedData.tip" :label="tCirclex0x10ComputedData.label" :active="tCirclex0x10ComputedData.active" :c-style="tCirclex0x10ComputedData.cStyle" @click="onclick1774516042890">` +
`</t-circle>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-swiper-base-0581.13a4c044e":{"attributeName":"tSwiperBasex0x0","cStyle":{"filters":[]},"data":{"filters":[]},"seriesSetting":{"filters":[]}},"t-rect-942e.021d89739":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-4c8a.97692d911":{"attributeName":"tRectx0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-4939.acba00897":{"attributeName":"tRectx0x3","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-28ee.8756cf36e":{"attributeName":"tRectx0x4","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-2e9f.958bbe1d6":{"attributeName":"tRectx0x5","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-28b2.21296ab63":{"attributeName":"tRectx0x6","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-fd99.387fc2911":{"attributeName":"tRectx0x7","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-0e86.a3279d932":{"attributeName":"tRectx0x8","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-circle-6f59.bdbd2ad61":{"attributeName":"tCirclex0x9","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-circle-224d.8918b83e1":{"attributeName":"tCirclex0x10","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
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
   photoList: [],
   index: 0,
   listData: [],
   endTime: "",
   startTime: "",
   baseInfo: {"DEVICE_NAME":"-","ALARM_TIME":"-","ALARMNAME":"-","REGION_NAME":"-"},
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
tSwiperBasex0x0: {
defaultStyle: {
            default: {"width":"484px","height":"269px","position":"unset","left":"41px","top":"30px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"484px","height":"269px","position":"unset","left":"41px","top":"30px"}},"itemWrapper":{"default":{"height":"100%"}},"toggleButton":{"default":{"display":"block"}}},
data:[],
seriesSetting:{"interval":3000,"data":{"nameKey":"","dataKey":"filePath"}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"30px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px"},
            
            },
 default: { 
 
tip:false,
label:"报警设备名称",
active:false,
cStyle:{"wrapper":{"default":{"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"30px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"var(--t-text-rh-color)","background":"unset","backgroundClip":"unset","textAlign":"right","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"98px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"所属区域",
active:false,
cStyle:{"wrapper":{"default":{"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"98px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"var(--t-text-rh-color)","background":"unset","backgroundClip":"unset","textAlign":"right","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"166px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"报警时间\n",
active:false,
cStyle:{"wrapper":{"default":{"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"166px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"var(--t-text-rh-color)","background":"unset","backgroundClip":"unset","textAlign":"right","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"235px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"报警类型\n",
active:false,
cStyle:{"wrapper":{"default":{"width":"170px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"529px","top":"235px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"16px","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"var(--t-text-rh-color)","background":"unset","backgroundClip":"unset","textAlign":"right","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"30px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},
            
            },
 default: { 
 
tip:false,
label:"-",
active:false,
cStyle:{"wrapper":{"default":{"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"30px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"left","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"98px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},
            
            },
 default: { 
 
tip:false,
label:"-",
active:false,
cStyle:{"wrapper":{"default":{"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"98px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"left","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"166px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},
            
            },
 default: { 
 
tip:false,
label:"-",
active:false,
cStyle:{"wrapper":{"default":{"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"166px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"left","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"235px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},
            
            },
 default: { 
 
tip:false,
label:"-",
active:false,
cStyle:{"wrapper":{"default":{"width":"415px","height":"66px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"703px","top":"235px","backgroundColor":"var(--business-show-bg10)","textAlign":"right","marginRight":"0px","paddingRight":"unset","animationName":"","paddingLeft":"15px"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"left","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}},"toggleButton":{"default":{"borderLeft":"1px solid rgb(23,62,228)","borderTop":"1px solid rgb(23,62,228)","borderRight":"1px solid rgb(23,62,228)","borderBottom":"1px solid rgb(23,62,228)","backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tCirclex0x9: {
defaultStyle: {
            default: {"width":"36px","height":"36px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-circle-border-color)","borderLeft":"1px Solid var(--t-circle-border-color)","borderBottom":"1px Solid var(--t-circle-border-color)","borderRight":"1px Solid var(--t-circle-border-color)","borderTopLeftRadius":"50%","borderTopRightRadius":"50%","borderBottomRightRadius":"50%","borderBottomLeftRadius":"50%","background":"var(--yybj-right-title-bg)","fillType":"color","position":"unset","left":"1121px","top":"145px","backgroundImage":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"36px","height":"36px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-circle-border-color)","borderLeft":"1px Solid var(--t-circle-border-color)","borderBottom":"1px Solid var(--t-circle-border-color)","borderRight":"1px Solid var(--t-circle-border-color)","borderTopLeftRadius":"50%","borderTopRightRadius":"50%","borderBottomRightRadius":"50%","borderBottomLeftRadius":"50%","background":"var(--yybj-right-title-bg)","fillType":"color","position":"unset","left":"1121px","top":"145px","backgroundImage":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","cursor":"pointer"},"active":{"background":"var(--t-brand8)","fillType":"color"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tCirclex0x10: {
defaultStyle: {
            default: {"width":"36px","height":"36px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-circle-border-color)","borderLeft":"1px Solid var(--t-circle-border-color)","borderBottom":"1px Solid var(--t-circle-border-color)","borderRight":"1px Solid var(--t-circle-border-color)","borderTopLeftRadius":"50%","borderTopRightRadius":"50%","borderBottomRightRadius":"50%","borderBottomLeftRadius":"50%","background":"var(--yybj-right-title-bg)","fillType":"color","position":"unset","left":"2px","top":"145px","backgroundImage":"url(assets/images/2022-11-01/f24af02be87642d7b403b4876d7829d8.svg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"36px","height":"36px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-circle-border-color)","borderLeft":"1px Solid var(--t-circle-border-color)","borderBottom":"1px Solid var(--t-circle-border-color)","borderRight":"1px Solid var(--t-circle-border-color)","borderTopLeftRadius":"50%","borderTopRightRadius":"50%","borderBottomRightRadius":"50%","borderBottomLeftRadius":"50%","background":"var(--yybj-right-title-bg)","fillType":"color","position":"unset","left":"2px","top":"145px","backgroundImage":"url(assets/images/2022-11-01/f24af02be87642d7b403b4876d7829d8.svg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","animationName":"","cursor":"pointer"},"active":{"background":"var(--t-brand8)","fillType":"color"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
});
const handleSwitch = (type) => {
const len = state.listData.length;
if (len === 0) return; // 防止除以0或空数组错误

if (type === 'pre') {
  // (当前索引 - 1 + 总长度) % 总长度
  state.index = (state.index - 1 + len) % len;
} else if (type === 'next') {
  // (当前索引 + 1) % 总长度
  state.index = (state.index + 1) % len;
}
// 获取基本信息
state.baseInfo = state.listData[state.index]
Object.keys(state.baseInfo).forEach(key => {
  if (state.baseInfo[key] === '') {
    state.baseInfo[key] = '-'
  }
})
// 获取图片列表
getPhotoList(state.listData[state.index]?.ALARMID);
};
const getPhotoList = (ALARMID) => {
axios
  .get(
    "http://192.168.24.106:10157/waterevaluate/api/components/file/list",
    {
      params: {
        subBusinessKey: "SPJK",
        businessKey: ALARMID,
        pageNum: 1,
        pageSize: 1,
      },
    },
  )
  .then((response) => {
    const photos =
      response.data.code === 200 ? response.data.data || [] : [];
    // 更新对应项的 photoList
    state.photoList = photos;
  })
  .catch((error) => {
    state.photoList = []
    console.error("Failed to load photos for", error);
  })
};
const watchChangeTime = () => {
watch([() => global.workBenchGlobalVariables.airVideoAlarm.startTime,
() => global.workBenchGlobalVariables.airVideoAlarm.endTime], ([startTime, endTime]) => {
  if (startTime && endTime) {
    apiRegistry.getListData.request();
  }
},{immediate:true})
};
const onclick1774516055810 = () => {
// 执行自定义方法
handleSwitch("next");
};
const onclick1774516042890 = () => {
// 执行自定义方法
handleSwitch("pre");
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getListData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"pageSize":100001,"pageNum":1,"END_TIME":"global.workBenchGlobalVariables.airVideoAlarm.endTime","START_TIME":"global.workBenchGlobalVariables.airVideoAlarm.startTime","interfaceId":"1d97c9b047dcbb57dd27af91ce16271e"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"pageSize":100001,"pageNum":1,"END_TIME":global.workBenchGlobalVariables.airVideoAlarm.endTime,"START_TIME":global.workBenchGlobalVariables.airVideoAlarm.startTime,"interfaceId":"1d97c9b047dcbb57dd27af91ce16271e"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"pageSize":100001,"pageNum":1,"END_TIME":global.workBenchGlobalVariables.airVideoAlarm.endTime,"START_TIME":global.workBenchGlobalVariables.airVideoAlarm.startTime,"interfaceId":"1d97c9b047dcbb57dd27af91ce16271e"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getListData'] = res.data;
                
     if(res?.data?.data.length){
  const {data} = res?.data
  state.listData = data
  // 获取基本信息
  state.baseInfo = state.listData[0]
  Object.keys(state.baseInfo).forEach(key =>{
    if(state.baseInfo[key] === ''){
      state.baseInfo[key] = '-'
    }
  })
  // 获取图片列表
  getPhotoList(state.baseInfo?.ALARMID); 
}else{
  state.listData = []
  state.photoList = []
  state.baseInfo = {
    DEVICE_NAME: '-',
    ALARM_TIME:'-',
    ALARMNAME:'-',
    REGION_NAME:'-'
  }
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
// 监听变量，调取接口
watch(() => [global.workBenchGlobalVariables.airVideoAlarm.endTime,global.workBenchGlobalVariables.airVideoAlarm.startTime], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getListData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-gztRightSpbj', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
watchChangeTime();
onMounted(() => {
setPageScale('t-l-c-gztRightSpbj', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tSwiperBasex0x0ComputedData = computed(() => _.merge({}, componentState.tSwiperBasex0x0.default, componentState.tSwiperBasex0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tRectx0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x5.default, componentState.tRectx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tCirclex0x9ComputedData = computed(() => _.merge({}, componentState.tCirclex0x9.default, componentState.tCirclex0x9?.[state.screenSize]));

 const tCirclex0x10ComputedData = computed(() => _.merge({}, componentState.tCirclex0x10.default, componentState.tCirclex0x10?.[state.screenSize]));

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
tSwiperBasex0x0ComputedData,
tRectx0x1ComputedData,
tRectx0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tRectx0x5ComputedData,
tRectx0x6ComputedData,
tRectx0x7ComputedData,
tRectx0x8ComputedData,
tCirclex0x9ComputedData,
tCirclex0x10ComputedData,
onclick1774516055810,
onclick1774516042890,
};
},
};
