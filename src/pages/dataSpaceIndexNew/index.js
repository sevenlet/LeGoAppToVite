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

import { LoopVideo, TIframe, TLine, TRect, TRollingNumber, TRow, TText } from '@ths/design';
export default {
  components: { LoopVideo,TLoopVideo:LoopVideo, TIframe, TLine, TRect, TRollingNumber, TRow, TText },
template: 
`<div id="t-l-c-dataSpaceIndexNew" class="t-l-c-dataSpaceIndexNew" >` +
`<t-rect id="t-rect-c2d5.77e352889" class="dataSpaceIndexNew-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-1c5d.3d0d86d29" class="dataSpaceIndexNew-t-text-0-1"  :label="tTextx0x1ComputedData.label" :editable="tTextx0x1ComputedData.editable" :c-style="tTextx0x1ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-9126.6aa5db27" class="dataSpaceIndexNew-t-text-0-2"  :label="tTextx0x2ComputedData.label" :editable="tTextx0x2ComputedData.editable" :c-style="tTextx0x2ComputedData.cStyle">` +
`</t-text>` +
`<t-line id="t-line-8a5b.499568ac6" class="dataSpaceIndexNew-t-line-0-3"  :c-style="tLinex0x3ComputedData.cStyle">` +
`</t-line>` +
`<t-loop-video id="t-loop-video-3b28.bd30e9d4" class="dataSpaceIndexNew-t-loop-video-0-4"  :c-style="tLoopVideox0x4ComputedData.cStyle" :video-src="tLoopVideox0x4ComputedData.videoSrc" :mix-blend-mode="tLoopVideox0x4ComputedData.mixBlendMode">` +
`</t-loop-video>` +
`<t-rect id="t-rect-3403.82ab0139" class="dataSpaceIndexNew-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f570.d4d51a26" class="dataSpaceIndexNew-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-36ec.c31c53d62" class="dataSpaceIndexNew-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-iframe id="t-iframe-d9f4.8bd28d954" class="dataSpaceIndexNew-t-iframe-0-11"  :src="tIframex0x11ComputedData.src" :srcdoc="tIframex0x11ComputedData.srcdoc" :scrolling="tIframex0x11ComputedData.scrolling" :c-style="tIframex0x11ComputedData.cStyle">` +
`</t-iframe>` +
`<t-rect id="t-rect-40ed.930e22ec7" class="dataSpaceIndexNew-t-rect-0-12"  :tip="tRectx0x12ComputedData.tip" :label="tRectx0x12ComputedData.label" :active="tRectx0x12ComputedData.active" :c-style="tRectx0x12ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-be24.7ccf5c648" class="dataSpaceIndexNew-t-row-0-13"  :c-style="tRowx0x13ComputedData.cStyle" :gutter="tRowx0x13ComputedData.gutter" :justify="tRowx0x13ComputedData.justify" :align="tRowx0x13ComputedData.align">` +
`<t-text id="t-text-0f14.b9e3ba52d" class="dataSpaceIndexNew-t-text-0-13-0"  :label="tTextx0x13x0ComputedData.label" :editable="tTextx0x13x0ComputedData.editable" :c-style="tTextx0x13x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-8d42.bc78e4439" class="dataSpaceIndexNew-t-rolling-number-0-13-1"  :number="replaceCssVariables(state.allData.SJCC, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x13x1ComputedData.prefix" :suffix="tRollingNumberx0x13x1ComputedData.suffix" :animation-duration="tRollingNumberx0x13x1ComputedData.animationDuration" :c-style="tRollingNumberx0x13x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-3ad6.bf7101f7c" class="dataSpaceIndexNew-t-row-0-14"  :c-style="tRowx0x14ComputedData.cStyle" :gutter="tRowx0x14ComputedData.gutter" :justify="tRowx0x14ComputedData.justify" :align="tRowx0x14ComputedData.align">` +
`<t-text id="t-text-9f67.a651e7fd3" class="dataSpaceIndexNew-t-text-0-14-0"  :label="tTextx0x14x0ComputedData.label" :editable="tTextx0x14x0ComputedData.editable" :c-style="tTextx0x14x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-6378.cd8d930ca" class="dataSpaceIndexNew-t-rolling-number-0-14-1"  :number="replaceCssVariables(state.allData.SJZY, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x14x1ComputedData.prefix" :suffix="tRollingNumberx0x14x1ComputedData.suffix" :animation-duration="tRollingNumberx0x14x1ComputedData.animationDuration" :c-style="tRollingNumberx0x14x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-c21b.867c09276" class="dataSpaceIndexNew-t-row-0-15"  :c-style="tRowx0x15ComputedData.cStyle" :gutter="tRowx0x15ComputedData.gutter" :justify="tRowx0x15ComputedData.justify" :align="tRowx0x15ComputedData.align">` +
`<t-text id="t-text-9e55.627e6cf21" class="dataSpaceIndexNew-t-text-0-15-0"  :label="tTextx0x15x0ComputedData.label" :editable="tTextx0x15x0ComputedData.editable" :c-style="tTextx0x15x0ComputedData.cStyle">` +
`</t-text>` +
`<t-rolling-number id="t-rolling-number-74b9.0c51ef8ca" class="dataSpaceIndexNew-t-rolling-number-0-15-1"  :number="replaceCssVariables(state.allData.SJB, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x15x1ComputedData.prefix" :suffix="tRollingNumberx0x15x1ComputedData.suffix" :animation-duration="tRollingNumberx0x15x1ComputedData.animationDuration" :c-style="tRollingNumberx0x15x1ComputedData.cStyle" :min-length="tRollingNumberx0x15x1ComputedData.minLength">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-row id="t-row-b772.94bb3d1ff" class="dataSpaceIndexNew-t-row-0-16"  :c-style="tRowx0x16ComputedData.cStyle" :gutter="tRowx0x16ComputedData.gutter" :justify="tRowx0x16ComputedData.justify" :align="tRowx0x16ComputedData.align">` +
`<t-rolling-number id="t-rolling-number-231a.b80a9caa3" class="dataSpaceIndexNew-t-rolling-number-0-16-0"  :number="replaceCssVariables(state.allData.SJZL, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x16x0ComputedData.prefix" :suffix="tRollingNumberx0x16x0ComputedData.suffix" :animation-duration="tRollingNumberx0x16x0ComputedData.animationDuration" :c-style="tRollingNumberx0x16x0ComputedData.cStyle">` +
`</t-rolling-number>` +
`</t-row>` +
`<t-text id="t-text-2069.93365b05d" class="dataSpaceIndexNew-t-text-0-17"  :label="tTextx0x17ComputedData.label" :editable="tTextx0x17ComputedData.editable" :c-style="tTextx0x17ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-9054.6850c6a64" class="dataSpaceIndexNew-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle">` +
`</t-rect>` +
`<t-rolling-number id="t-rolling-number-f6de.e88dc697a" class="dataSpaceIndexNew-t-rolling-number-0-19"  :number="replaceCssVariables(state.allData.DATA_DAY_ADD, global?.theme || global?.activeTheme || '默认主题')" :prefix="tRollingNumberx0x19ComputedData.prefix" :suffix="tRollingNumberx0x19ComputedData.suffix" :animation-duration="tRollingNumberx0x19ComputedData.animationDuration" :c-style="tRollingNumberx0x19ComputedData.cStyle">` +
`</t-rolling-number>` +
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
   allData: {"SJZL":0,"SJCC":0,"SJZY":0,"SJB":0,"SJHJ_HJGLDX":0,"SJHJ_HJYWZT":0,"SJHJ_HJBQ":0,"SJHJ_HJZB":0,"SJHJ_DW_HJYWZT":0,"SJHJ_GGDM":0,"SJHJ_RULE":0,"SJHJ_KJZY":0,"DATA_DAY_ADD":0},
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
            default: {"width":"431.70440421616735px","height":"30.835000610351564px","position":"unset","left":"237.03673055349304px","top":"34.320339360512975px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-data-text-head)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"432px 32px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"431.70440421616735px","height":"30.835000610351564px","position":"unset","left":"237.03673055349304px","top":"34.320339360512975px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-data-text-head)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"432px 32px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""}}}, 
 },
},
tTextx0x1: {
defaultStyle: {
            default: {"width":"110.92168231049844px","height":"30.706668090820312px","color":"var(--t-text)","position":"unset","left":"398.03202592729747px","top":"23.296704126783652px","fontSize":"30px","lineHeight":"32px","fontFamily":"优设标题黑","animationName":""},
            
            },
 default: { 
 
label:"数据融合",
editable:false,
cStyle:{"wrapper":{"default":{"width":"110.92168231049844px","height":"30.706668090820312px","color":"var(--t-text)","position":"unset","left":"398.03202592729747px","top":"23.296704126783652px","fontSize":"30px","lineHeight":"32px","fontFamily":"优设标题黑","animationName":""}}}, 
 },
},
tTextx0x2: {
defaultStyle: {
            default: {"width":"141px","height":"44px","color":"var(--sjyy-text)","textAlign":"left","position":"unset","left":"162px","top":"72px","fontSize":"24px","animationName":"","lineHeight":"44px","fontWeight":"400","marginRight":"16px","letterSpacing":"2px"},
            
            },
 default: { 
 
label:"数据总量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"141px","height":"44px","color":"var(--sjyy-text)","textAlign":"left","position":"unset","left":"162px","top":"72px","fontSize":"24px","animationName":"","lineHeight":"44px","fontWeight":"400","marginRight":"16px","letterSpacing":"2px"}}}, 
 },
},
tLinex0x3: {
defaultStyle: {
            default: {"width":"1px","height":"104px","position":"unset","left":"590px","top":"84px","backgroundColor":"#216166","opacity":"90% !important"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"1px","height":"104px","position":"unset","left":"590px","top":"84px","backgroundColor":"#216166","opacity":"90% !important"}}}, 
 },
},
tLoopVideox0x4: {
defaultStyle: {
            default: {"width":"254px","height":"225px","position":"unset","left":"330px","top":"440px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"254px","height":"225px","position":"unset","left":"330px","top":"440px"}}},
videoSrc:"http://192.168.0.202:7777/video/%E4%B8%8A%E5%8D%87%E6%95%B0%E6%8D%AE%E6%B5%81.webm",
mixBlendMode:"normal", 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"660px","height":"210px","position":"unset","left":"123px","top":"436px","backgroundImage":"var(--t-data-rotate-index-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"660px","height":"210px","position":"unset","left":"123px","top":"436px","backgroundImage":"var(--t-data-rotate-index-base)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"326px","height":"268px","backgroundImage":"var(--t-data-cloud)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"292px","top":"250px","zIndex":1,"pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"326px","height":"268px","backgroundImage":"var(--t-data-cloud)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"292px","top":"250px","zIndex":1,"pointerEvents":"none"}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"99px","height":"54px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","color":"#FFFFFF","fontFamily":"方正综艺","fontSize":"24px","textShadow":"0px 0px 10px var(--t-text-shadow-color)","position":"unset","left":"401px","top":"376px","zIndex":2},
            
            },
 default: { 
 
tip:false,
label:"生态环境数据专区",
active:false,
cStyle:{"wrapper":{"default":{"width":"99px","height":"54px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","color":"#FFFFFF","fontFamily":"方正综艺","fontSize":"24px","textShadow":"0px 0px 10px var(--t-text-shadow-color)","position":"unset","left":"401px","top":"376px","zIndex":2}}}, 
 },
},
tIframex0x11: {
defaultStyle: {
            default: {"width":"740px","height":"260px","position":"unset","left":"85px","top":"336px","backgroundColor":"rgba(26, 27, 31, 0)","animationName":""},
            
            },
 default: { 
 
src:"",
srcdoc:"",
scrolling:"no",
cStyle:{"wrapper":{"default":{"width":"740px","height":"260px","position":"unset","left":"85px","top":"336px","backgroundColor":"rgba(26, 27, 31, 0)","animationName":""}}}, 
 },
},
tRectx0x12: {
defaultStyle: {
            default: {"width":"829px","height":"166px","position":"unset","left":"50px","top":"110px","backgroundImage":"var(--t-content-head-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"829px","height":"166px","position":"unset","left":"50px","top":"110px","backgroundImage":"var(--t-content-head-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"contain","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRowx0x13: {
defaultStyle: {
            default: {"width":"210px","height":"35px","position":"unset","left":"120px","top":"199px","letterSpacing":"0px","animationName":"","fontWeight":"600","display":"flex","paddingLeft":"0px","paddingRight":"10px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderTopLeftRadius":"20px","borderTopRightRadius":"20px","borderBottomLeftRadius":"20px","borderBottomRightRadius":"20px","alignItems":"center","backgroundColor":"var(--t-select-fill-bg)"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"210px","height":"35px","position":"unset","left":"120px","top":"199px","letterSpacing":"0px","animationName":"","fontWeight":"600","display":"flex","paddingLeft":"0px","paddingRight":"10px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderTopLeftRadius":"20px","borderTopRightRadius":"20px","borderBottomLeftRadius":"20px","borderBottomRightRadius":"20px","alignItems":"center","backgroundColor":"var(--t-select-fill-bg)"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x13x0: {
defaultStyle: {
            default: {"width":"auto","height":"18px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"500","animationName":"","left":"-228px","top":"611px","marginRight":"16px","position":"unset","fontSize":"16px","letterSpacing":"1px","textAlign":"left","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"},
            
            },
 default: { 
 
label:"数据存储",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"18px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"500","animationName":"","left":"-228px","top":"611px","marginRight":"16px","position":"unset","fontSize":"16px","letterSpacing":"1px","textAlign":"left","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}}, 
 },
},
tRollingNumberx0x13x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"30px","position":"unset","left":"-383px","top":"427px","animationName":"","fontFamily":"优设标题黑","textAlign":"center","display":"flex","marginLeft":"0px","marginRight":"0px","justifyContent":"space-between","paddingRight":"0px","paddingLeft":"0px","alignItems":"flex-end"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"TB",
animationDuration:2,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"30px","position":"unset","left":"-383px","top":"427px","animationName":"","fontFamily":"优设标题黑","textAlign":"center","display":"flex","marginLeft":"0px","marginRight":"0px","justifyContent":"space-between","paddingRight":"0px","paddingLeft":"0px","alignItems":"flex-end"}},"separator":{"default":{"height":"29px","fontFamily":"DIN-bold","color":"var(--t-text)","fontSize":"24px","width":"auto"}},"number":{"default":{"width":"8px","height":"29px","margin":"0 6px","borderRadius":"6px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","opacity":"100% !important","color":"var(--t-text)","backgroundColor":"rgba(23, 62, 228, 0)","fontFamily":"DIN-bold","fontSize":"24px","textAlign":"right","lineHeight":"34px","fontWeight":"600","paddingLeft":"0px","marginLeft":"0px","right":"0","position":"static"}},"suffix":{"default":{"fontSize":"16px","color":"var(--t-color-text-green)","fontFamily":"微软雅黑","marginLeft":"0px","display":"flex","lineHeight":"22px","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"nowrap","fontWeight":"400","height":"26px"}},"prefix":{"default":{"fontSize":"16px","fontFamily":"微软雅黑","color":"#C5EEEA","marginRight":"0px","display":"flex"}}}, 
 },
},
tRowx0x14: {
defaultStyle: {
            default: {"width":"210px","height":"35px","position":"unset","left":"360px","top":"199px","letterSpacing":"0px","animationName":"","fontWeight":"600","display":"flex","paddingLeft":"12px","paddingRight":"12px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderTopLeftRadius":"20px","borderTopRightRadius":"20px","borderBottomLeftRadius":"20px","borderBottomRightRadius":"20px","alignItems":"center","backgroundColor":"var(--t-select-fill-bg)"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"210px","height":"35px","position":"unset","left":"360px","top":"199px","letterSpacing":"0px","animationName":"","fontWeight":"600","display":"flex","paddingLeft":"12px","paddingRight":"12px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderTopLeftRadius":"20px","borderTopRightRadius":"20px","borderBottomLeftRadius":"20px","borderBottomRightRadius":"20px","alignItems":"center","backgroundColor":"var(--t-select-fill-bg)"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x14x0: {
defaultStyle: {
            default: {"width":"auto","height":"18px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"500","animationName":"","left":"-38px","top":"619px","marginRight":"16px","position":"unset","fontSize":"16px","letterSpacing":"1px","textAlign":"left","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"},
            
            },
 default: { 
 
label:"数据目录",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"18px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"500","animationName":"","left":"-38px","top":"619px","marginRight":"16px","position":"unset","fontSize":"16px","letterSpacing":"1px","textAlign":"left","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}}, 
 },
},
tRollingNumberx0x14x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"30px","position":"unset","left":"-193px","top":"435px","animationName":"","fontFamily":"优设标题黑","textAlign":"center","display":"flex","marginLeft":"0px","marginRight":"0px","justifyContent":"space-between","paddingRight":"0px","paddingLeft":"0px","alignItems":"flex-end"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"项",
animationDuration:2,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"30px","position":"unset","left":"-193px","top":"435px","animationName":"","fontFamily":"优设标题黑","textAlign":"center","display":"flex","marginLeft":"0px","marginRight":"0px","justifyContent":"space-between","paddingRight":"0px","paddingLeft":"0px","alignItems":"flex-end"}},"separator":{"default":{"height":"29px","fontFamily":"DIN-bold","color":"var(--t-text)","fontSize":"24px","width":"auto"}},"number":{"default":{"width":"8px","height":"29px","margin":"0 6px","borderRadius":"6px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","opacity":"100% !important","color":"var(--t-text)","backgroundColor":"rgba(23, 62, 228, 0)","fontFamily":"DIN-bold","fontSize":"24px","textAlign":"right","lineHeight":"34px","fontWeight":"600","paddingLeft":"0px","marginLeft":"0px","right":"0","position":"static"}},"suffix":{"default":{"fontSize":"16px","color":"var(--t-color-text-green)","fontFamily":"微软雅黑","marginLeft":"0px","display":"flex","lineHeight":"22px","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"nowrap","fontWeight":"400","height":"26px"}},"prefix":{"default":{"fontSize":"16px","fontFamily":"微软雅黑","color":"#C5EEEA","marginRight":"0px","display":"flex"}}}, 
 },
},
tRowx0x15: {
defaultStyle: {
            default: {"width":"210px","height":"35px","position":"unset","left":"600px","top":"199px","letterSpacing":"0px","animationName":"","fontWeight":"600","display":"flex","paddingLeft":"12px","paddingRight":"12px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderTopLeftRadius":"20px","borderTopRightRadius":"20px","borderBottomLeftRadius":"20px","borderBottomRightRadius":"20px","alignItems":"center","backgroundColor":"var(--t-select-fill-bg)"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"210px","height":"35px","position":"unset","left":"600px","top":"199px","letterSpacing":"0px","animationName":"","fontWeight":"600","display":"flex","paddingLeft":"12px","paddingRight":"12px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderTopLeftRadius":"20px","borderTopRightRadius":"20px","borderBottomLeftRadius":"20px","borderBottomRightRadius":"20px","alignItems":"center","backgroundColor":"var(--t-select-fill-bg)"}}},
gutter:0,
justify:"center",
align:"middle", 
 },
},
tTextx0x15x0: {
defaultStyle: {
            default: {"width":"auto","height":"18px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"500","animationName":"","left":"152px","top":"622px","marginRight":"16px","position":"unset","fontSize":"16px","letterSpacing":"1px","textAlign":"left","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"},
            
            },
 default: { 
 
label:"数据集",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"18px","color":"var(--sjyy-text)","fontFamily":"微软雅黑","fontWeight":"500","animationName":"","left":"152px","top":"622px","marginRight":"16px","position":"unset","fontSize":"16px","letterSpacing":"1px","textAlign":"left","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}}, 
 },
},
tRollingNumberx0x15x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"30px","position":"unset","left":"-3px","top":"438px","animationName":"","fontFamily":"优设标题黑","textAlign":"center","display":"flex","marginLeft":"0px","marginRight":"0px","justifyContent":"space-between","paddingRight":"0px","paddingLeft":"0px","alignItems":"flex-end"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"个",
animationDuration:2,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"30px","position":"unset","left":"-3px","top":"438px","animationName":"","fontFamily":"优设标题黑","textAlign":"center","display":"flex","marginLeft":"0px","marginRight":"0px","justifyContent":"space-between","paddingRight":"0px","paddingLeft":"0px","alignItems":"flex-end"}},"separator":{"default":{"height":"29px","fontFamily":"DIN-bold","color":"var(--t-text)","fontSize":"24px","width":"auto"}},"number":{"default":{"width":"8px","height":"29px","margin":"0 6px","borderRadius":"6px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","opacity":"100% !important","color":"var(--t-text)","backgroundColor":"rgba(23, 62, 228, 0)","fontFamily":"DIN-bold","fontSize":"24px","textAlign":"right","lineHeight":"34px","fontWeight":"600","paddingLeft":"0px","marginLeft":"0px","right":"0","position":"static"}},"suffix":{"default":{"fontSize":"16px","color":"var(--t-color-text-green)","fontFamily":"微软雅黑","marginLeft":"0px","display":"flex","lineHeight":"22px","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"nowrap","fontWeight":"400","height":"26px"}},"prefix":{"default":{"fontSize":"16px","fontFamily":"微软雅黑","color":"#C5EEEA","marginRight":"0px","display":"flex"}}},
minLength:0, 
 },
},
tRowx0x16: {
defaultStyle: {
            default: {"width":"387px","height":"66px","position":"unset","left":"166px","top":"121px","letterSpacing":"0px","animationName":"","fontWeight":"600"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"387px","height":"66px","position":"unset","left":"166px","top":"121px","letterSpacing":"0px","animationName":"","fontWeight":"600"}}},
gutter:0,
justify:"start",
align:"bottom", 
 },
},
tRollingNumberx0x16x0: {
defaultStyle: {
            default: {"overflow":"hidden","width":"404px","height":"64px","position":"unset","left":"252px","top":"74px","animationName":"","color":"rgba(255, 255, 255, 1)","letterSpacing":"0px","display":"flex","justify-content":"center","align-items":"center"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"亿条",
animationDuration:2,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"404px","height":"64px","position":"unset","left":"252px","top":"74px","animationName":"","color":"rgba(255, 255, 255, 1)","letterSpacing":"0px","display":"flex","justify-content":"center","align-items":"center"}},"separator":{"default":{"height":"68px","fontFamily":"DIN-black","color":"var(--t-text)","fontSize":"56px","lineHeight":"68px","letterSpacing":"5px"}},"number":{"default":{"width":"auto","height":"64px","margin":"0 6px","borderRadius":"6px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","opacity":"100% !important","color":"var(--t-text)","backgroundColor":"rgba(23, 228, 61, 0)","fontFamily":"DIN-black","fontSize":"56px","letterSpacing":"normal","marginLeft":"0px","marginRight":"0px","textOverflow":"auto"}},"suffix":{"default":{"fontSize":"24px","color":"var(--t-color-text-green)","lineHeight":"20px","height":"4px","fontWeight":"400"}},"prefix":{"default":{"fontSize":"24px"}}}, 
 },
},
tTextx0x17: {
defaultStyle: {
            default: {"width":"82px","height":"42px","color":"var(--t-text)","textAlign":"left","position":"unset","left":"653px","top":"98px","fontSize":"18px","animationName":"","lineHeight":"44px","fontWeight":"400","marginRight":"16px","letterSpacing":"2px"},
            
            },
 default: { 
 
label:"日新增",
editable:false,
cStyle:{"wrapper":{"default":{"width":"82px","height":"42px","color":"var(--t-text)","textAlign":"left","position":"unset","left":"653px","top":"98px","fontSize":"18px","animationName":"","lineHeight":"44px","fontWeight":"400","marginRight":"16px","letterSpacing":"2px"}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"20px","height":"22px","position":"unset","left":"720px","top":"109px","backgroundImage":"var(--sjyy-arrow)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"20px","height":"22px","position":"unset","left":"720px","top":"109px","backgroundImage":"var(--sjyy-arrow)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRollingNumberx0x19: {
defaultStyle: {
            default: {"overflow":"hidden","width":"180px","height":"57px","position":"unset","left":"648px","top":"129px","animationName":"","color":"rgba(255, 255, 255, 1)","letterSpacing":"normal"},
            
            },
 default: { 
 
number:0,
prefix:"",
suffix:"万条",
animationDuration:2,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"180px","height":"57px","position":"unset","left":"648px","top":"129px","animationName":"","color":"rgba(255, 255, 255, 1)","letterSpacing":"normal"}},"separator":{"default":{"height":"auto","fontFamily":"DIN-black","color":"var(--t-text)","fontSize":"36px","lineHeight":"60px","width":"8px"}},"number":{"default":{"width":"20px","height":"64px","margin":"0 6px","borderRadius":"6px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","opacity":"100% !important","color":"var(--t-text)","backgroundColor":"rgba(23, 228, 61, 0)","fontFamily":"DIN-black","fontSize":"36px","letterSpacing":"normal","marginLeft":"0px","marginRight":"0px","textOverflow":"auto"}},"suffix":{"default":{"fontSize":"16px","color":"var(--t-color-text-green)","lineHeight":"24px","height":"14px"}},"prefix":{"default":{"fontSize":"24px"}}}, 
 },
},
});
const openPop = (componentName) => {
rootData.rootEmit(
  'rootData:change',
  {
    key: 'showPopComponent',
    value: `${componentName}Component`,
    data: {
      showPopComponent: `${componentName}Component`
    },
  });

rootData.rootEmit(
  'rootData:change',
  {
    key: 'showPop',
    value: true,
    data: {
      showPop: true
    },
  });
};
const recentMessage = () => {
rootData.rootOn('rootSocket:change', (data) => {
  console.log('收到消息了', data);
  if (data.type === 'dataSpaceItemClick') {
    // 显示lego里的弹框
    console.log('收到消息了', data);
    let names = ["环境管理对象", "公共代码"];
    let names2 = ["环境业务主题", "环境业务专题", "环境标签", "环境指标"];
    let type = ['DW', 'ADS', 'TAG', 'IDATA'];
    if (names.includes(data.data.name)) {
      openPop("sourceControlPop");
    } else if (names2.includes(data.data.name)) {
      const index = names2.indexOf(data.data.name);
      global.indicatorType = index !== -1 && index < type.length ? type[index] : 'DW';
      openPop("indicatorStructurePop");
    }
  }
});
};
// 接口函数
const getDayAdd = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"2ee736063db07ca556e448b526b0651b","MONITORTIME":""},}).then((res) => {
     // 成功的操作
     if (res?.data?.data) {
  const data = res.data.data;
  state.allData['DATA_DAY_ADD'] = data['DATA_DAY_ADD'] || 0;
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
getDayAdd();
// 接口函数
const getAllData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"5f4a17b194df087c1c04e5b1355e95e1","MONITORTIME":""},}).then((res) => {
     // 成功的操作
     if (res?.data?.data) {
  const data = res.data.data;
  for (let key in state.allData) {
    // 日增量是单独的接口获取
    if (data.hasOwnProperty(key) && key !== 'DATA_DAY_ADD') {
      state.allData[key] = data[key] || 0;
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
                            setPageScale('t-l-c-dataSpaceIndexNew', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
recentMessage();
onMounted(() => {
setPageScale('t-l-c-dataSpaceIndexNew', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tRectx0x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x0.default, componentState.tRectx0x0?.[state.screenSize]));

 const tTextx0x1ComputedData = computed(() => _.merge({}, componentState.tTextx0x1.default, componentState.tTextx0x1?.[state.screenSize]));

 const tTextx0x2ComputedData = computed(() => _.merge({}, componentState.tTextx0x2.default, componentState.tTextx0x2?.[state.screenSize]));

 const tLinex0x3ComputedData = computed(() => _.merge({}, componentState.tLinex0x3.default, componentState.tLinex0x3?.[state.screenSize]));

 const tLoopVideox0x4ComputedData = computed(() => _.merge({}, componentState.tLoopVideox0x4.default, componentState.tLoopVideox0x4?.[state.screenSize]));

 const tRectx0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x5.default, componentState.tRectx0x5?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tIframex0x11ComputedData = computed(() => _.merge({}, componentState.tIframex0x11.default, componentState.tIframex0x11?.[state.screenSize]));

 const tRectx0x12ComputedData = computed(() => _.merge({}, componentState.tRectx0x12.default, componentState.tRectx0x12?.[state.screenSize]));

 const tRowx0x13ComputedData = computed(() => _.merge({}, componentState.tRowx0x13.default, componentState.tRowx0x13?.[state.screenSize]));

 const tTextx0x13x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x13x0.default, componentState.tTextx0x13x0?.[state.screenSize]));

 const tRollingNumberx0x13x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x13x1.default, componentState.tRollingNumberx0x13x1?.[state.screenSize]));

 const tRowx0x14ComputedData = computed(() => _.merge({}, componentState.tRowx0x14.default, componentState.tRowx0x14?.[state.screenSize]));

 const tTextx0x14x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x14x0.default, componentState.tTextx0x14x0?.[state.screenSize]));

 const tRollingNumberx0x14x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x14x1.default, componentState.tRollingNumberx0x14x1?.[state.screenSize]));

 const tRowx0x15ComputedData = computed(() => _.merge({}, componentState.tRowx0x15.default, componentState.tRowx0x15?.[state.screenSize]));

 const tTextx0x15x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x15x0.default, componentState.tTextx0x15x0?.[state.screenSize]));

 const tRollingNumberx0x15x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x15x1.default, componentState.tRollingNumberx0x15x1?.[state.screenSize]));

 const tRowx0x16ComputedData = computed(() => _.merge({}, componentState.tRowx0x16.default, componentState.tRowx0x16?.[state.screenSize]));

 const tRollingNumberx0x16x0ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x16x0.default, componentState.tRollingNumberx0x16x0?.[state.screenSize]));

 const tTextx0x17ComputedData = computed(() => _.merge({}, componentState.tTextx0x17.default, componentState.tTextx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tRollingNumberx0x19ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x19.default, componentState.tRollingNumberx0x19?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tRectx0x0ComputedData,
tTextx0x1ComputedData,
tTextx0x2ComputedData,
tLinex0x3ComputedData,
tLoopVideox0x4ComputedData,
tRectx0x5ComputedData,
tRectx0x7ComputedData,
tRectx0x9ComputedData,
tIframex0x11ComputedData,
tRectx0x12ComputedData,
tRowx0x13ComputedData,
tTextx0x13x0ComputedData,
tRollingNumberx0x13x1ComputedData,
tRowx0x14ComputedData,
tTextx0x14x0ComputedData,
tRollingNumberx0x14x1ComputedData,
tRowx0x15ComputedData,
tTextx0x15x0ComputedData,
tRollingNumberx0x15x1ComputedData,
tRowx0x16ComputedData,
tRollingNumberx0x16x0ComputedData,
tTextx0x17ComputedData,
tRectx0x18ComputedData,
tRollingNumberx0x19ComputedData,
};
},
};
