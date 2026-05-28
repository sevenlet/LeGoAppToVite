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

import { THighLightText, TRect, TTextCommon } from '@ths/design';
export default {components: {
  THighLightText,
  TRect,
  TTextCommon,
},


template: 
`<div id="t-l-c-businessEnvironment" class="t-l-c-businessEnvironment" >` +
`<t-rect id="t-rect-07b8.68839b79d" class="businessEnvironment-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f201.04a1362" class="businessEnvironment-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c0fe.ef08aefdf" class="businessEnvironment-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c2c5.44e977887" class="businessEnvironment-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-fc75.f4e3b40c8" class="businessEnvironment-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7339.9da1667a2" class="businessEnvironment-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-aa2d.521a338c6" class="businessEnvironment-t-text-common-0-6"  :label="tTextCommonx0x6ComputedData.label" :editable="tTextCommonx0x6ComputedData.editable" :c-style="tTextCommonx0x6ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-530f.d773ad53c" class="businessEnvironment-t-high-light-text-0-7"  :fragment-list="tHighLightTextx0x7ComputedData.fragmentList" :styles="tHighLightTextx0x7ComputedData.styles" :c-style="tHighLightTextx0x7ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-8e33.39141848a" class="businessEnvironment-t-high-light-text-0-8"  :fragment-list="tHighLightTextx0x8ComputedData.fragmentList" :styles="tHighLightTextx0x8ComputedData.styles" :c-style="tHighLightTextx0x8ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-1ec0.9aa01ad7f" class="businessEnvironment-t-high-light-text-0-9"  :fragment-list="tHighLightTextx0x9ComputedData.fragmentList" :styles="tHighLightTextx0x9ComputedData.styles" :c-style="tHighLightTextx0x9ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-ef51.611c4c082" class="businessEnvironment-t-high-light-text-0-10"  :fragment-list="tHighLightTextx0x10ComputedData.fragmentList" :styles="tHighLightTextx0x10ComputedData.styles" :c-style="tHighLightTextx0x10ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-2292.c17e9e788" class="businessEnvironment-t-high-light-text-0-11"  :fragment-list="tHighLightTextx0x11ComputedData.fragmentList" :styles="tHighLightTextx0x11ComputedData.styles" :c-style="tHighLightTextx0x11ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-5652.86b4820a" class="businessEnvironment-t-high-light-text-0-12"  :fragment-list="tHighLightTextx0x12ComputedData.fragmentList" :styles="tHighLightTextx0x12ComputedData.styles" :c-style="tHighLightTextx0x12ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-ece7.e08d818fc" class="businessEnvironment-t-high-light-text-0-13"  :fragment-list="tHighLightTextx0x13ComputedData.fragmentList" :styles="tHighLightTextx0x13ComputedData.styles" :c-style="tHighLightTextx0x13ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-0905.53c6ad43" class="businessEnvironment-t-text-common-0-14"  :label="tTextCommonx0x14ComputedData.label" :editable="tTextCommonx0x14ComputedData.editable" :c-style="tTextCommonx0x14ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-5bd0.2a3c5b6d" class="businessEnvironment-t-text-common-0-15"  :label="tTextCommonx0x15ComputedData.label" :editable="tTextCommonx0x15ComputedData.editable" :c-style="tTextCommonx0x15ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-43b3.05a681dce" class="businessEnvironment-t-text-common-0-16"  :label="tTextCommonx0x16ComputedData.label" :editable="tTextCommonx0x16ComputedData.editable" :c-style="tTextCommonx0x16ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-6641.d3b9e9d1c" class="businessEnvironment-t-text-common-0-17"  :label="tTextCommonx0x17ComputedData.label" :editable="tTextCommonx0x17ComputedData.editable" :c-style="tTextCommonx0x17ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-c8c4.bc84c595f" class="businessEnvironment-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-a78f.d1480ee3" class="businessEnvironment-t-rect-0-19"  :tip="tRectx0x19ComputedData.tip" :label="tRectx0x19ComputedData.label" :active="tRectx0x19ComputedData.active" :c-style="tRectx0x19ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-efa0.ff65a69d9" class="businessEnvironment-t-rect-0-20"  :tip="tRectx0x20ComputedData.tip" :label="tRectx0x20ComputedData.label" :active="tRectx0x20ComputedData.active" :c-style="tRectx0x20ComputedData.cStyle">` +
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
            default: {"width":"557px","height":"152px","top":"48px","left":"0px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","border-image":"var(--jsc-card-border)","background":"var(--jsc-card-bgc)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-right-card1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"557px","height":"152px","top":"48px","left":"0px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","border-image":"var(--jsc-card-border)","background":"var(--jsc-card-bgc)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-right-card1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset"}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"285px","top":"126px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"285px","top":"126px","animationName":""}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"285px","top":"51px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"285px","top":"51px","animationName":""}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"12px","top":"51px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"12px","top":"51px"}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"12px","top":"124px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"64px","backgroundImage":"var(--jsc-zb-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"12px","top":"124px","animationName":""}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"557px","height":"30px","left":"0px","top":"7px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"557px","height":"30px","left":"0px","top":"7px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"}}}, 
 },
},
tTextCommonx0x6: {
defaultStyle: {
            default: {"width":"200px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"28px","top":"4px","fontSize":"20px","fontFamily":"方正综艺","letterSpacing":"2px"},
            
            },
 default: { 
 
label:"企业营商",
editable:false,
cStyle:{"wrapper":{"default":{"width":"200px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"28px","top":"4px","fontSize":"20px","fontFamily":"方正综艺","letterSpacing":"2px"}}}, 
 },
},
tHighLightTextx0x7: {
defaultStyle: {
            default: {"width":"261px","height":"20px","position":"unset","left":"284px","top":"154px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"规范第三方机构","styleName":"style3"},{"text":" 100+","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-green)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"261px","height":"20px","position":"unset","left":"284px","top":"154px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x8: {
defaultStyle: {
            default: {"width":"120px","height":"20px","position":"unset","left":"294px","top":"79px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"帮扶企业","styleName":"style3"},{"text":" 1365","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-green)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","position":"unset","left":"294px","top":"79px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x9: {
defaultStyle: {
            default: {"width":"120px","height":"20px","position":"unset","left":"425px","top":"79px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"融资金额","styleName":"style3"},{"text":" 69","styleName":"style2"},{"text":" 亿","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-green)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","position":"unset","left":"425px","top":"79px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x10: {
defaultStyle: {
            default: {"width":"120px","height":"20px","position":"unset","left":"21px","top":"79px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"计划评价","styleName":"style3"},{"text":" 3247","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-green)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","position":"unset","left":"21px","top":"79px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x11: {
defaultStyle: {
            default: {"width":"120px","height":"20px","position":"unset","left":"152px","top":"79px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"已评价","styleName":"style3"},{"text":" 1752","styleName":"style2"},{"text":" 家","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-green)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","position":"unset","left":"152px","top":"79px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x12: {
defaultStyle: {
            default: {"width":"120px","height":"20px","position":"unset","left":"21px","top":"152px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"管控单元","styleName":"style3"},{"text":" 2514","styleName":"style2"},{"text":" 个","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-green)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","position":"unset","left":"21px","top":"152px","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x13: {
defaultStyle: {
            default: {"width":"120px","height":"20px","position":"unset","left":"152px","top":"152px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"生成报告","styleName":"style3"},{"text":" 5.2","styleName":"style2"},{"text":" 万","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-green)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14PX","fontWeight":400,"color":"var(--skin-font-color)"}}],
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","position":"unset","left":"152px","top":"152px","textAlign":"center","animationName":""}}}, 
 },
},
tTextCommonx0x14: {
defaultStyle: {
            default: {"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"284px","top":"132px","animationName":""},
            
            },
 default: { 
 
label:"E检码",
editable:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"284px","top":"132px","animationName":""}}}, 
 },
},
tTextCommonx0x15: {
defaultStyle: {
            default: {"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"11px","top":"57px"},
            
            },
 default: { 
 
label:"环境信用评价",
editable:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"11px","top":"57px"}}}, 
 },
},
tTextCommonx0x16: {
defaultStyle: {
            default: {"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"284px","top":"57px","animationName":""},
            
            },
 default: { 
 
label:"绿色金融评价",
editable:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"284px","top":"57px","animationName":""}}}, 
 },
},
tTextCommonx0x17: {
defaultStyle: {
            default: {"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"11px","top":"130px","animationName":""},
            
            },
 default: { 
 
label:"分区管控",
editable:false,
cStyle:{"wrapper":{"default":{"width":"261px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"11px","top":"130px","animationName":""}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"1px","height":"18px","position":"unset","left":"150px","top":"156px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":"rgba(255, 255, 255, 0.5);","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"18px","position":"unset","left":"150px","top":"156px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":"rgba(255, 255, 255, 0.5);","animationName":""}}}, 
 },
},
tRectx0x19: {
defaultStyle: {
            default: {"width":"1px","height":"18px","position":"unset","left":"150px","top":"83px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":"rgba(255, 255, 255, 0.5);"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"18px","position":"unset","left":"150px","top":"83px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":"rgba(255, 255, 255, 0.5);"}}}, 
 },
},
tRectx0x20: {
defaultStyle: {
            default: {"width":"1px","height":"18px","position":"unset","left":"423px","top":"83px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":"rgba(255, 255, 255, 0.5);","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"18px","position":"unset","left":"423px","top":"83px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":"rgba(255, 255, 255, 0.5);","animationName":""}}}, 
 },
},
});
 function handleWindowResize() {
                            setPageScale('t-l-c-businessEnvironment', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-businessEnvironment', global.appScaleMode, 'normal');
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

 const tTextCommonx0x6ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6.default, componentState.tTextCommonx0x6?.[state.screenSize]));

 const tHighLightTextx0x7ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x7.default, componentState.tHighLightTextx0x7?.[state.screenSize]));

 const tHighLightTextx0x8ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x8.default, componentState.tHighLightTextx0x8?.[state.screenSize]));

 const tHighLightTextx0x9ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x9.default, componentState.tHighLightTextx0x9?.[state.screenSize]));

 const tHighLightTextx0x10ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x10.default, componentState.tHighLightTextx0x10?.[state.screenSize]));

 const tHighLightTextx0x11ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x11.default, componentState.tHighLightTextx0x11?.[state.screenSize]));

 const tHighLightTextx0x12ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x12.default, componentState.tHighLightTextx0x12?.[state.screenSize]));

 const tHighLightTextx0x13ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x13.default, componentState.tHighLightTextx0x13?.[state.screenSize]));

 const tTextCommonx0x14ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x14.default, componentState.tTextCommonx0x14?.[state.screenSize]));

 const tTextCommonx0x15ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x15.default, componentState.tTextCommonx0x15?.[state.screenSize]));

 const tTextCommonx0x16ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x16.default, componentState.tTextCommonx0x16?.[state.screenSize]));

 const tTextCommonx0x17ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x17.default, componentState.tTextCommonx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tRectx0x19ComputedData = computed(() => _.merge({}, componentState.tRectx0x19.default, componentState.tRectx0x19?.[state.screenSize]));

 const tRectx0x20ComputedData = computed(() => _.merge({}, componentState.tRectx0x20.default, componentState.tRectx0x20?.[state.screenSize]));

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
tTextCommonx0x6ComputedData,
tHighLightTextx0x7ComputedData,
tHighLightTextx0x8ComputedData,
tHighLightTextx0x9ComputedData,
tHighLightTextx0x10ComputedData,
tHighLightTextx0x11ComputedData,
tHighLightTextx0x12ComputedData,
tHighLightTextx0x13ComputedData,
tTextCommonx0x14ComputedData,
tTextCommonx0x15ComputedData,
tTextCommonx0x16ComputedData,
tTextCommonx0x17ComputedData,
tRectx0x18ComputedData,
tRectx0x19ComputedData,
tRectx0x20ComputedData,
};
},
};
