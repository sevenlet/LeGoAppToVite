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
`<div id="t-l-c-economicDevelopment" class="t-l-c-economicDevelopment" >` +
`<t-rect id="t-rect-07b8.68839b79d" class="economicDevelopment-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7339.9da1667a2" class="economicDevelopment-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-9365.fc59e725a" class="economicDevelopment-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-d343.8479641d8" class="economicDevelopment-t-text-common-0-3"  :label="tTextCommonx0x3ComputedData.label" :editable="tTextCommonx0x3ComputedData.editable" :c-style="tTextCommonx0x3ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-0b1e.f2f4532aa" class="economicDevelopment-t-high-light-text-0-4"  :fragment-list="tHighLightTextx0x4ComputedData.fragmentList" :styles="tHighLightTextx0x4ComputedData.styles" :c-style="tHighLightTextx0x4ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-rect id="t-rect-4ce2.77297edb1" class="economicDevelopment-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-5644.f2999e75a" class="economicDevelopment-t-text-common-0-6"  :label="tTextCommonx0x6ComputedData.label" :editable="tTextCommonx0x6ComputedData.editable" :c-style="tTextCommonx0x6ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-22c8.5c9cbef66" class="economicDevelopment-t-high-light-text-0-7"  :fragment-list="tHighLightTextx0x7ComputedData.fragmentList" :styles="tHighLightTextx0x7ComputedData.styles" :c-style="tHighLightTextx0x7ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-b6fc.6c255be96" class="economicDevelopment-t-text-common-0-8"  :label="tTextCommonx0x8ComputedData.label" :editable="tTextCommonx0x8ComputedData.editable" :c-style="tTextCommonx0x8ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-6a4c.2debeb41c" class="economicDevelopment-t-high-light-text-0-9"  :fragment-list="tHighLightTextx0x9ComputedData.fragmentList" :styles="tHighLightTextx0x9ComputedData.styles" :c-style="tHighLightTextx0x9ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-rect id="t-rect-6826.1d692c65c" class="economicDevelopment-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="tRectx0x10ComputedData.label" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-b95b.8b766375b" class="economicDevelopment-t-text-common-0-11"  :label="tTextCommonx0x11ComputedData.label" :editable="tTextCommonx0x11ComputedData.editable" :c-style="tTextCommonx0x11ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-c268.a4262ab55" class="economicDevelopment-t-high-light-text-0-12"  :fragment-list="tHighLightTextx0x12ComputedData.fragmentList" :styles="tHighLightTextx0x12ComputedData.styles" :c-style="tHighLightTextx0x12ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-rect id="t-rect-5792.d85943954" class="economicDevelopment-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-ad94.5870dcddc" class="economicDevelopment-t-text-common-0-14"  :label="tTextCommonx0x14ComputedData.label" :editable="tTextCommonx0x14ComputedData.editable" :c-style="tTextCommonx0x14ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-eefb.1229fbde5" class="economicDevelopment-t-high-light-text-0-15"  :fragment-list="tHighLightTextx0x15ComputedData.fragmentList" :styles="tHighLightTextx0x15ComputedData.styles" :c-style="tHighLightTextx0x15ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-aa2d.521a338c6" class="economicDevelopment-t-text-common-0-16"  :label="tTextCommonx0x16ComputedData.label" :editable="tTextCommonx0x16ComputedData.editable" :c-style="tTextCommonx0x16ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-b8d4.6bcaf3608" class="economicDevelopment-t-high-light-text-0-17"  :fragment-list="tHighLightTextx0x17ComputedData.fragmentList" :styles="tHighLightTextx0x17ComputedData.styles" :c-style="tHighLightTextx0x17ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-5bd0.2a3c5b6d" class="economicDevelopment-t-text-common-0-18"  :label="tTextCommonx0x18ComputedData.label" :editable="tTextCommonx0x18ComputedData.editable" :c-style="tTextCommonx0x18ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-c30f.19984a4ea" class="economicDevelopment-t-text-common-0-19"  :label="tTextCommonx0x19ComputedData.label" :editable="tTextCommonx0x19ComputedData.editable" :c-style="tTextCommonx0x19ComputedData.cStyle">` +
`</t-text-common>` +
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
            default: {"width":"557px","height":"124px","top":"46px","left":"0px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","border-image":"var(--jsc-card-border)","background":"var(--jsc-card-bgc)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-jjfz-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"557px","height":"124px","top":"46px","left":"0px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","border-image":"var(--jsc-card-border)","background":"var(--jsc-card-bgc)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-jjfz-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x1: {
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
tRectx0x2: {
defaultStyle: {
            default: {"width":"2px","height":"38px","position":"unset","left":"180px","top":"50px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"2px","height":"38px","position":"unset","left":"180px","top":"50px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"}}}, 
 },
},
tTextCommonx0x3: {
defaultStyle: {
            default: {"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"217px","top":"48px","animationName":""},
            
            },
 default: { 
 
label:"全国累计同比增长",
editable:false,
cStyle:{"wrapper":{"default":{"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"217px","top":"48px","animationName":""}}}, 
 },
},
tHighLightTextx0x4: {
defaultStyle: {
            default: {"width":"140px","height":"20px","position":"unset","left":"217px","top":"71px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"5.0","styleName":"style2"},{"text":" %","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}}],
cStyle:{"wrapper":{"default":{"width":"140px","height":"20px","position":"unset","left":"217px","top":"71px","textAlign":"center","animationName":""}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"2px","height":"38px","position":"unset","left":"377px","top":"50px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"2px","height":"38px","position":"unset","left":"377px","top":"50px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextCommonx0x6: {
defaultStyle: {
            default: {"width":"150px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"395px","top":"48px","animationName":""},
            
            },
 default: { 
 
label:"福建省累计同比增长",
editable:false,
cStyle:{"wrapper":{"default":{"width":"150px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"395px","top":"48px","animationName":""}}}, 
 },
},
tHighLightTextx0x7: {
defaultStyle: {
            default: {"width":"140px","height":"20px","position":"unset","left":"403px","top":"71px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"5.5","styleName":"style2"},{"text":" %","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}}],
cStyle:{"wrapper":{"default":{"width":"140px","height":"20px","position":"unset","left":"403px","top":"71px","textAlign":"center","animationName":""}}}, 
 },
},
tTextCommonx0x8: {
defaultStyle: {
            default: {"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"20px","top":"106px","animationName":""},
            
            },
 default: { 
 
label:"第一产业增加值",
editable:false,
cStyle:{"wrapper":{"default":{"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"20px","top":"106px","animationName":""}}}, 
 },
},
tHighLightTextx0x9: {
defaultStyle: {
            default: {"width":"140px","height":"20px","position":"unset","left":"20px","top":"129px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"3287.67","styleName":"style2"},{"text":" 亿元","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}}],
cStyle:{"wrapper":{"default":{"width":"140px","height":"20px","position":"unset","left":"20px","top":"129px","textAlign":"center","animationName":""}}}, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"2px","height":"38px","position":"unset","left":"180px","top":"108px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"2px","height":"38px","position":"unset","left":"180px","top":"108px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextCommonx0x11: {
defaultStyle: {
            default: {"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"217px","top":"106px","animationName":""},
            
            },
 default: { 
 
label:"第二产业增加值",
editable:false,
cStyle:{"wrapper":{"default":{"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"217px","top":"106px","animationName":""}}}, 
 },
},
tHighLightTextx0x12: {
defaultStyle: {
            default: {"width":"140px","height":"20px","position":"unset","left":"217px","top":"129px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"24713.16","styleName":"style2"},{"text":" 亿元","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}}],
cStyle:{"wrapper":{"default":{"width":"140px","height":"20px","position":"unset","left":"217px","top":"129px","textAlign":"center","animationName":""}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"2px","height":"38px","position":"unset","left":"377px","top":"108px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"2px","height":"38px","position":"unset","left":"377px","top":"108px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextCommonx0x14: {
defaultStyle: {
            default: {"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"403px","top":"106px","animationName":""},
            
            },
 default: { 
 
label:"第三产业增加值",
editable:false,
cStyle:{"wrapper":{"default":{"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"403px","top":"106px","animationName":""}}}, 
 },
},
tHighLightTextx0x15: {
defaultStyle: {
            default: {"width":"140px","height":"20px","position":"unset","left":"403px","top":"129px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"29760.19","styleName":"style2"},{"text":" 亿元","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}}],
cStyle:{"wrapper":{"default":{"width":"140px","height":"20px","position":"unset","left":"403px","top":"129px","textAlign":"center","animationName":""}}}, 
 },
},
tTextCommonx0x16: {
defaultStyle: {
            default: {"width":"200px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"28px","top":"4px","fontSize":"20px","fontFamily":"方正综艺","letterSpacing":"2px"},
            
            },
 default: { 
 
label:"经济发展",
editable:false,
cStyle:{"wrapper":{"default":{"width":"200px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"28px","top":"4px","fontSize":"20px","fontFamily":"方正综艺","letterSpacing":"2px"}}}, 
 },
},
tHighLightTextx0x17: {
defaultStyle: {
            default: {"width":"140px","height":"20px","position":"unset","left":"20px","top":"71px","textAlign":"center"},
            
            },
 default: { 
 
fragmentList:[{"text":"54355.10","styleName":"style2"},{"text":" 亿元","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-color)"}}],
cStyle:{"wrapper":{"default":{"width":"140px","height":"20px","position":"unset","left":"20px","top":"71px","textAlign":"center"}}}, 
 },
},
tTextCommonx0x18: {
defaultStyle: {
            default: {"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"20px","top":"48px"},
            
            },
 default: { 
 
label:"福建省生产总值",
editable:false,
cStyle:{"wrapper":{"default":{"width":"140px","height":"19px","color":"var(--skin-font-color-90)","textAlign":"center","fontSize":"16px","fontWeight":"700","position":"unset","left":"20px","top":"48px"}}}, 
 },
},
tTextCommonx0x19: {
defaultStyle: {
            default: {"width":"150px","height":"19px","color":"var(--skin-font-color-80)","position":"unset","left":"400px","top":"16px","textAlign":"right","fontSize":"14px"},
            
            },
 default: { 
 
label:"截至2024年",
editable:false,
cStyle:{"wrapper":{"default":{"width":"150px","height":"19px","color":"var(--skin-font-color-80)","position":"unset","left":"400px","top":"16px","textAlign":"right","fontSize":"14px"}}}, 
 },
},
});
 function handleWindowResize() {
                            setPageScale('t-l-c-economicDevelopment', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-economicDevelopment', global.appScaleMode, 'normal');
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

 const tTextCommonx0x3ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x3.default, componentState.tTextCommonx0x3?.[state.screenSize]));

 const tHighLightTextx0x4ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x4.default, componentState.tHighLightTextx0x4?.[state.screenSize]));

 const tRectx0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x5.default, componentState.tRectx0x5?.[state.screenSize]));

 const tTextCommonx0x6ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6.default, componentState.tTextCommonx0x6?.[state.screenSize]));

 const tHighLightTextx0x7ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x7.default, componentState.tHighLightTextx0x7?.[state.screenSize]));

 const tTextCommonx0x8ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x8.default, componentState.tTextCommonx0x8?.[state.screenSize]));

 const tHighLightTextx0x9ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x9.default, componentState.tHighLightTextx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tTextCommonx0x11ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x11.default, componentState.tTextCommonx0x11?.[state.screenSize]));

 const tHighLightTextx0x12ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x12.default, componentState.tHighLightTextx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tTextCommonx0x14ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x14.default, componentState.tTextCommonx0x14?.[state.screenSize]));

 const tHighLightTextx0x15ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x15.default, componentState.tHighLightTextx0x15?.[state.screenSize]));

 const tTextCommonx0x16ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x16.default, componentState.tTextCommonx0x16?.[state.screenSize]));

 const tHighLightTextx0x17ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x17.default, componentState.tHighLightTextx0x17?.[state.screenSize]));

 const tTextCommonx0x18ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x18.default, componentState.tTextCommonx0x18?.[state.screenSize]));

 const tTextCommonx0x19ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x19.default, componentState.tTextCommonx0x19?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tRectx0x0ComputedData,
tRectx0x1ComputedData,
tRectx0x2ComputedData,
tTextCommonx0x3ComputedData,
tHighLightTextx0x4ComputedData,
tRectx0x5ComputedData,
tTextCommonx0x6ComputedData,
tHighLightTextx0x7ComputedData,
tTextCommonx0x8ComputedData,
tHighLightTextx0x9ComputedData,
tRectx0x10ComputedData,
tTextCommonx0x11ComputedData,
tHighLightTextx0x12ComputedData,
tRectx0x13ComputedData,
tTextCommonx0x14ComputedData,
tHighLightTextx0x15ComputedData,
tTextCommonx0x16ComputedData,
tHighLightTextx0x17ComputedData,
tTextCommonx0x18ComputedData,
tTextCommonx0x19ComputedData,
};
},
};
