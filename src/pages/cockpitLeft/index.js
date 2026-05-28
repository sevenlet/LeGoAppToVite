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

import { TComponent, THighLightText, TRect, TTextCommon } from '@ths/design';
export default {components: {
  TComponent,
  THighLightText,
  TRect,
  TTextCommon,
},


template: 
`<div id="t-l-c-cockpitLeft" class="t-l-c-cockpitLeft" >` +
`<t-high-light-text id="t-high-light-text-5bc0.f3c937299" class="cockpitLeft-t-high-light-text-0-0"  :fragment-list="tHighLightTextx0x0ComputedData.fragmentList" :styles="tHighLightTextx0x0ComputedData.styles" :c-style="tHighLightTextx0x0ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-rect id="t-rect-b0a3.3a62e268c" class="cockpitLeft-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-6e45.d696ed47d" class="cockpitLeft-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-1b12.622b9f152" class="cockpitLeft-t-text-common-0-3"  :label="tTextCommonx0x3ComputedData.label" :editable="tTextCommonx0x3ComputedData.editable" :c-style="tTextCommonx0x3ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-a449.5a8282253" class="cockpitLeft-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-high-light-text id="t-high-light-text-6ac9.67fcbb23f" class="cockpitLeft-t-high-light-text-0-5"  :fragment-list="tHighLightTextx0x5ComputedData.fragmentList" :styles="tHighLightTextx0x5ComputedData.styles" :c-style="tHighLightTextx0x5ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-30b2.039648cec" class="cockpitLeft-t-text-common-0-6"  :label="tTextCommonx0x6ComputedData.label" :editable="tTextCommonx0x6ComputedData.editable" :c-style="tTextCommonx0x6ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-7f91.d77c9cccc" class="cockpitLeft-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-high-light-text id="t-high-light-text-41aa.426139a7b" class="cockpitLeft-t-high-light-text-0-8"  :fragment-list="tHighLightTextx0x8ComputedData.fragmentList" :styles="tHighLightTextx0x8ComputedData.styles" :c-style="tHighLightTextx0x8ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-962e.173d708f5" class="cockpitLeft-t-text-common-0-9"  :label="tTextCommonx0x9ComputedData.label" :editable="tTextCommonx0x9ComputedData.editable" :c-style="tTextCommonx0x9ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-daef.3679861c2" class="cockpitLeft-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="tRectx0x10ComputedData.label" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-0ac4.6c204930d" class="cockpitLeft-t-rect-0-11"  :tip="tRectx0x11ComputedData.tip" :label="tRectx0x11ComputedData.label" :active="tRectx0x11ComputedData.active" :c-style="tRectx0x11ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4b28.63325adb" class="cockpitLeft-t-rect-0-12"  :tip="tRectx0x12ComputedData.tip" :label="tRectx0x12ComputedData.label" :active="tRectx0x12ComputedData.active" :c-style="tRectx0x12ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-d45b.df160f28a" class="cockpitLeft-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-high-light-text id="t-high-light-text-e203.7a7c33502" class="cockpitLeft-t-high-light-text-0-14"  :fragment-list="tHighLightTextx0x14ComputedData.fragmentList" :styles="tHighLightTextx0x14ComputedData.styles" :c-style="tHighLightTextx0x14ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-7823.377998452" class="cockpitLeft-t-text-common-0-15"  :label="tTextCommonx0x15ComputedData.label" :editable="tTextCommonx0x15ComputedData.editable" :c-style="tTextCommonx0x15ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-a439.8b1b54604" class="cockpitLeft-t-rect-0-16"  :tip="tRectx0x16ComputedData.tip" :label="tRectx0x16ComputedData.label" :active="tRectx0x16ComputedData.active" :c-style="tRectx0x16ComputedData.cStyle">` +
`</t-rect>` +
`<t-high-light-text id="t-high-light-text-a8af.b920362af" class="cockpitLeft-t-high-light-text-0-17"  :fragment-list="tHighLightTextx0x17ComputedData.fragmentList" :styles="tHighLightTextx0x17ComputedData.styles" :c-style="tHighLightTextx0x17ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-3d2d.0bf61cd3" class="cockpitLeft-t-text-common-0-18"  :label="tTextCommonx0x18ComputedData.label" :editable="tTextCommonx0x18ComputedData.editable" :c-style="tTextCommonx0x18ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-89db.ad647b3e2" class="cockpitLeft-t-rect-0-19"  :tip="tRectx0x19ComputedData.tip" :label="tRectx0x19ComputedData.label" :active="tRectx0x19ComputedData.active" :c-style="tRectx0x19ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-5380.eac33df1" class="cockpitLeft-t-text-common-0-20"  :label="tTextCommonx0x20ComputedData.label" :editable="tTextCommonx0x20ComputedData.editable" :c-style="tTextCommonx0x20ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-fcb2.2f7ab802" class="cockpitLeft-t-rect-0-21"  :tip="tRectx0x21ComputedData.tip" :label="tRectx0x21ComputedData.label" :active="tRectx0x21ComputedData.active" :c-style="tRectx0x21ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-ee58.949c3e8bc" class="cockpitLeft-t-rect-0-22"  :tip="tRectx0x22ComputedData.tip" :label="tRectx0x22ComputedData.label" :active="tRectx0x22ComputedData.active" :c-style="tRectx0x22ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-846e.f740d24f4" class="cockpitLeft-t-rect-0-23"  :tip="tRectx0x23ComputedData.tip" :label="tRectx0x23ComputedData.label" :active="tRectx0x23ComputedData.active" :c-style="tRectx0x23ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-da22.700637a9b" class="cockpitLeft-t-rect-0-24"  :tip="tRectx0x24ComputedData.tip" :label="tRectx0x24ComputedData.label" :active="tRectx0x24ComputedData.active" :c-style="tRectx0x24ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-47c0.208acbcac" class="cockpitLeft-t-text-common-0-25"  :label="tTextCommonx0x25ComputedData.label" :editable="tTextCommonx0x25ComputedData.editable" :c-style="tTextCommonx0x25ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-1f63.74b801a97" class="cockpitLeft-t-text-common-0-26"  :label="tTextCommonx0x26ComputedData.label" :editable="tTextCommonx0x26ComputedData.editable" :c-style="tTextCommonx0x26ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-19da.09eb46458" class="cockpitLeft-t-rect-0-27"  :tip="tRectx0x27ComputedData.tip" :label="tRectx0x27ComputedData.label" :active="tRectx0x27ComputedData.active" :c-style="tRectx0x27ComputedData.cStyle">` +
`</t-rect>` +
`<t-component id="t-component-00b0.26f75933e" class="cockpitLeft-t-component-0-28"  :name="tComponentx0x28ComputedData.name" :loading="tComponentx0x28ComputedData.loading" :c-style="tComponentx0x28ComputedData.cStyle" :src="tComponentx0x28ComputedData.src" :component-name="tComponentx0x28ComputedData.componentName" :page-id="tComponentx0x28ComputedData.pageId" :page-code="tComponentx0x28ComputedData.pageCode">` +
`</t-component>` +
`<t-component id="t-component-5039.1bb8498e6" class="cockpitLeft-t-component-0-29"  :name="tComponentx0x29ComputedData.name" :loading="tComponentx0x29ComputedData.loading" :c-style="tComponentx0x29ComputedData.cStyle" :src="tComponentx0x29ComputedData.src" :component-name="tComponentx0x29ComputedData.componentName" :page-id="tComponentx0x29ComputedData.pageId" :page-code="tComponentx0x29ComputedData.pageCode">` +
`</t-component>` +
`<t-component id="t-component-4a64.d17087fd5" class="cockpitLeft-t-component-0-30"  :name="tComponentx0x30ComputedData.name" :loading="tComponentx0x30ComputedData.loading" :c-style="tComponentx0x30ComputedData.cStyle" :src="tComponentx0x30ComputedData.src" :component-name="tComponentx0x30ComputedData.componentName" :page-id="tComponentx0x30ComputedData.pageId" :page-code="tComponentx0x30ComputedData.pageCode">` +
`</t-component>` +
`<t-high-light-text id="t-high-light-text-9a85.f35025a3" class="cockpitLeft-t-high-light-text-0-31"  :fragment-list="tHighLightTextx0x31ComputedData.fragmentList" :styles="tHighLightTextx0x31ComputedData.styles" :c-style="tHighLightTextx0x31ComputedData.cStyle">` +
`</t-high-light-text>` +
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
tHighLightTextx0x0: {
defaultStyle: {
            default: {"width":"102px","height":"20px","position":"unset","left":"199px","top":"212px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"2.9","styleName":"style1"},{"text":" %","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"rgba(255, 255, 255, 0.7)"}}],
cStyle:{"wrapper":{"default":{"width":"102px","height":"20px","position":"unset","left":"199px","top":"212px","textAlign":"center","animationName":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"590px","height":"860px","left":"0px","top":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 100%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"860px","left":"0px","top":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 100%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"276px","height":"238px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-tran)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"35px","top":"95px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"276px","height":"238px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-tran)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"35px","top":"95px"}}}, 
 },
},
tTextCommonx0x3: {
defaultStyle: {
            default: {"width":"102px","height":"19px","color":"var(--skin-font-color)","left":"199px","top":"195px","textAlign":"center","fontSize":"18px","animationName":"","position":"unset"},
            
            },
 default: { 
 
label:"占全国能耗",
editable:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"19px","color":"var(--skin-font-color)","left":"199px","top":"195px","textAlign":"center","fontSize":"18px","animationName":"","position":"unset"}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"102px","height":"54px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-ty-2)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"199px","top":"186px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"54px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-ty-2)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"199px","top":"186px","animationName":""}}}, 
 },
},
tHighLightTextx0x5: {
defaultStyle: {
            default: {"width":"102px","height":"20px","position":"unset","left":"25px","top":"259px","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"3","styleName":"style1"},{"text":" %","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--jsc-number-orange)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"rgba(255, 255, 255, 0.7)"}}],
cStyle:{"wrapper":{"default":{"width":"102px","height":"20px","position":"unset","left":"25px","top":"259px","textAlign":"center","animationName":""}}}, 
 },
},
tTextCommonx0x6: {
defaultStyle: {
            default: {"width":"102px","height":"19px","color":"var(--skin-font-color)","left":"25px","top":"242px","textAlign":"center","fontSize":"18px","animationName":"","position":"unset"},
            
            },
 default: { 
 
label:"占全国人口",
editable:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"19px","color":"var(--skin-font-color)","left":"25px","top":"242px","textAlign":"center","fontSize":"18px","animationName":"","position":"unset"}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"102px","height":"54px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-ty-2)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"25px","top":"233px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"54px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-ty-2)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"25px","top":"233px","animationName":""}}}, 
 },
},
tHighLightTextx0x8: {
defaultStyle: {
            default: {"width":"102px","height":"20px","position":"unset","left":"48px","top":"169px","textAlign":"center"},
            
            },
 default: { 
 
fragmentList:[{"text":"1.3","styleName":"style1"},{"text":" %","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"20PX","fontWeight":400,"color":"var(--sjyy-theme)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"rgba(255, 255, 255, 0.7)"}}],
cStyle:{"wrapper":{"default":{"width":"102px","height":"20px","position":"unset","left":"48px","top":"169px","textAlign":"center"}}}, 
 },
},
tTextCommonx0x9: {
defaultStyle: {
            default: {"width":"102px","height":"19px","color":"var(--skin-font-color)","left":"48px","top":"152px","textAlign":"center","fontSize":"18px"},
            
            },
 default: { 
 
label:"占全国土地",
editable:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"19px","color":"var(--skin-font-color)","left":"48px","top":"152px","textAlign":"center","fontSize":"18px"}}}, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"366px","height":"60px","left":"2px","top":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","borderRadius":"0px 0px 10px 10px","background":"var(--jsc-card-bgc)","boxSizing":"border-box","borderImage":"var(--jsc-card-border)","backgroundImage":"var(--jsc-left-js-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"366px","height":"60px","left":"2px","top":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","borderRadius":"0px 0px 10px 10px","background":"var(--jsc-card-bgc)","boxSizing":"border-box","borderImage":"var(--jsc-card-border)","backgroundImage":"var(--jsc-left-js-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x11: {
defaultStyle: {
            default: {"width":"102px","height":"54px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-ty-1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"48px","top":"143px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"54px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-ty-1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"48px","top":"143px"}}}, 
 },
},
tRectx0x12: {
defaultStyle: {
            default: {"width":"90px","height":"35px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"296px","top":"241px","backgroundImage":"var(--jsc-arrow)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"90px","height":"35px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"296px","top":"241px","backgroundImage":"var(--jsc-arrow)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"90px","height":"35px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"296px","top":"146px","backgroundImage":"var(--jsc-arrow)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"90px","height":"35px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","position":"unset","left":"296px","top":"146px","backgroundImage":"var(--jsc-arrow)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tHighLightTextx0x14: {
defaultStyle: {
            default: {"width":"96px","height":"30px","left":"410px","top":"252px","position":"unset","animationName":""},
            
            },
 default: { 
 
fragmentList:[{"text":"全优","styleName":"style2"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"24PX","fontWeight":700,"color":"var(--jsc-number-green)"}}],
cStyle:{"wrapper":{"default":{"width":"96px","height":"30px","left":"410px","top":"252px","position":"unset","animationName":""}}}, 
 },
},
tTextCommonx0x15: {
defaultStyle: {
            default: {"width":"150px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"411px","top":"216px","fontSize":"16px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"水、大气、生态环境",
editable:false,
cStyle:{"wrapper":{"default":{"width":"150px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"411px","top":"216px","fontSize":"16px","fontWeight":"700","animationName":""}}}, 
 },
},
tRectx0x16: {
defaultStyle: {
            default: {"width":"172px","height":"30px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","left":"395px","top":"226px","backgroundImage":"var(--jsc-zs-1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"172px","height":"30px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","left":"395px","top":"226px","backgroundImage":"var(--jsc-zs-1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","animationName":""}}}, 
 },
},
tHighLightTextx0x17: {
defaultStyle: {
            default: {"width":"96px","height":"30px","left":"415px","top":"153px","position":"unset"},
            
            },
 default: { 
 
fragmentList:[{"text":"4.3","styleName":"style2"},{"text":" %","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style2","style":{"fontFamily":"DIN-bold","fontSize":"30PX","fontWeight":400,"color":"var(--jsc-number-orange)"}}],
cStyle:{"wrapper":{"default":{"width":"96px","height":"30px","left":"415px","top":"153px","position":"unset"}}}, 
 },
},
tTextCommonx0x18: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"411px","top":"120px","fontSize":"16px","fontWeight":"700"},
            
            },
 default: { 
 
label:"占全国GDP",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"411px","top":"120px","fontSize":"16px","fontWeight":"700"}}}, 
 },
},
tRectx0x19: {
defaultStyle: {
            default: {"width":"172px","height":"30px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","left":"395px","top":"130px","backgroundImage":"var(--jsc-zs-1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"172px","height":"30px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","left":"395px","top":"130px","backgroundImage":"var(--jsc-zs-1)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset"}}}, 
 },
},
tTextCommonx0x20: {
defaultStyle: {
            default: {"width":"318px","height":"52px","color":"var(--jsc-sj-color)","position":"unset","left":"24px","top":"56px","fontFamily":"优设标题黑","fontSize":"20px","textAlign":"center"},
            
            },
 default: { 
 
label:"树牢“绿色青山就是金山银山”理念， 厚植生态优先绿色发展亮丽底色",
editable:false,
cStyle:{"wrapper":{"default":{"width":"318px","height":"52px","color":"var(--jsc-sj-color)","position":"unset","left":"24px","top":"56px","fontFamily":"优设标题黑","fontSize":"20px","textAlign":"center"}}}, 
 },
},
tRectx0x21: {
defaultStyle: {
            default: {"width":"590px","height":"52px","position":"unset","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"52px","position":"unset","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x22: {
defaultStyle: {
            default: {"width":"590px","height":"52px","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"100% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"52px","left":"0px","top":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-2)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"100% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x23: {
defaultStyle: {
            default: {"width":"220px","height":"34px","left":"30px","top":"17px","backgroundImage":"var(--jsc-bgc-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"220px","height":"34px","left":"30px","top":"17px","backgroundImage":"var(--jsc-bgc-3)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"}}}, 
 },
},
tRectx0x24: {
defaultStyle: {
            default: {"width":"590px","height":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 11px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"-1px","top":"-1px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"590px","height":"52px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-4)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"11px 11px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"-1px","top":"-1px"}}}, 
 },
},
tTextCommonx0x25: {
defaultStyle: {
            default: {"width":"570px","height":"52px","color":"#ffffff","top":"0px","left":"20px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","lineHeight":"52px","fontSize":"30px","fontFamily":"优设标题黑"},
            
            },
 default: { 
 
label:"高质量发展与高水平保护",
editable:false,
cStyle:{"wrapper":{"default":{"width":"570px","height":"52px","color":"#ffffff","top":"0px","left":"20px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","lineHeight":"52px","fontSize":"30px","fontFamily":"优设标题黑"}}}, 
 },
},
tTextCommonx0x26: {
defaultStyle: {
            default: {"width":"120px","height":"20px","color":"var(--skin-font-color-80)","fontSize":"14px","textAlign":"right","position":"unset","left":"447px","top":"58px"},
            
            },
 default: { 
 
label:"截至2024年",
editable:false,
cStyle:{"wrapper":{"default":{"width":"120px","height":"20px","color":"var(--skin-font-color-80)","fontSize":"14px","textAlign":"right","position":"unset","left":"447px","top":"58px"}}}, 
 },
},
tRectx0x27: {
defaultStyle: {
            default: {"width":"127px","height":"20px","left":"442px","top":"10px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"127px","height":"20px","left":"442px","top":"10px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-bgc-5)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tComponentx0x28: {
defaultStyle: {
            default: {"width":"557px","height":"136px","margin":"0 auto","position":"unset","left":"16px","top":"751px","backgroundColor":"rgba(23, 62, 228, 0)"},
            
            },
 default: { 
 
name:"industrialOptimizationComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"557px","height":"136px","margin":"0 auto","position":"unset","left":"16px","top":"751px","backgroundColor":"rgba(23, 62, 228, 0)"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/[object Object]",
componentName:"industrialOptimizationComponent",
pageId:"a8c17fa15320429cbd2d0e89c1c551b3",
pageCode:"industrialOptimization", 
 },
},
tComponentx0x29: {
defaultStyle: {
            default: {"width":"557px","height":"170px","margin":"0 auto","position":"unset","left":"16px","top":"450px","backgroundColor":"rgba(23, 62, 228, 0)"},
            
            },
 default: { 
 
name:"economicDevelopmentComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"557px","height":"170px","margin":"0 auto","position":"unset","left":"16px","top":"450px","backgroundColor":"rgba(23, 62, 228, 0)"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/[object Object]",
componentName:"economicDevelopmentComponent",
pageId:"c4d3ea17be074098ac4bdd864e50658b",
pageCode:"economicDevelopment", 
 },
},
tComponentx0x30: {
defaultStyle: {
            default: {"width":"557px","height":"98px","margin":"0 auto","position":"unset","left":"16px","top":"636px","backgroundColor":"rgba(23, 62, 228, 0)"},
            
            },
 default: { 
 
name:"economicScaleComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"557px","height":"98px","margin":"0 auto","position":"unset","left":"16px","top":"636px","backgroundColor":"rgba(23, 62, 228, 0)"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/[object Object]",
componentName:"economicScaleComponent",
pageId:"f374582b4fcd4a77991e3c70f9803f60",
pageCode:"economicScale", 
 },
},
tHighLightTextx0x31: {
defaultStyle: {
            default: {"width":"553px","height":"106px","left":"18px","top":"330px","lineHeight":"24px","paddingLeft":"16px","paddingRight":"16px","borderRadius":"0px 0px 10px 10px","background":"var(--jsc-card-bgc)","boxSizing":"border-box","borderImage":"var(--jsc-card-border)","borderBottomLeftRadius":"10px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-text-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
fragmentList:[{"text":"污染防治攻坚战考核","styleName":"style1"},{"text":"连续 5 年获评优秀","styleName":"style2"},{"text":"，森林覆盖率","styleName":"style1"},{"text":"连续 46 年","styleName":"style2"},{"text":"保持全国首位。累计获评","styleName":"style1"},{"text":"44个","styleName":"style2"},{"text":"生态文明建设示范区、","styleName":"style1"},{"text":"9个","styleName":"style2"},{"text":"“绿水青山就是金山银山”实践创新基地、","styleName":"style1"},{"text":"5个","styleName":"style2"},{"text":"国家美丽河湖、","styleName":"style1"},{"text":"5个","styleName":"style2"},{"text":"国家美丽海湾，数量居全国前列。","styleName":"style1"}],
styles:[{"name":"style1","style":{"fontFamily":"微软雅黑","fontSize":"16PX","fontWeight":400,"color":"var(--skin-font-color)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"16PX","fontWeight":700,"color":"var(--jsc-number-green)"}}],
cStyle:{"wrapper":{"default":{"width":"553px","height":"106px","left":"18px","top":"330px","lineHeight":"24px","paddingLeft":"16px","paddingRight":"16px","borderRadius":"0px 0px 10px 10px","background":"var(--jsc-card-bgc)","boxSizing":"border-box","borderImage":"var(--jsc-card-border)","borderBottomLeftRadius":"10px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundImage":"var(--jsc-left-text-bgc)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
});
 function handleWindowResize() {
                            setPageScale('t-l-c-cockpitLeft', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-cockpitLeft', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tHighLightTextx0x0ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x0.default, componentState.tHighLightTextx0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tTextCommonx0x3ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x3.default, componentState.tTextCommonx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tHighLightTextx0x5ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x5.default, componentState.tHighLightTextx0x5?.[state.screenSize]));

 const tTextCommonx0x6ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6.default, componentState.tTextCommonx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tHighLightTextx0x8ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x8.default, componentState.tHighLightTextx0x8?.[state.screenSize]));

 const tTextCommonx0x9ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x9.default, componentState.tTextCommonx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tRectx0x11ComputedData = computed(() => _.merge({}, componentState.tRectx0x11.default, componentState.tRectx0x11?.[state.screenSize]));

 const tRectx0x12ComputedData = computed(() => _.merge({}, componentState.tRectx0x12.default, componentState.tRectx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tHighLightTextx0x14ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x14.default, componentState.tHighLightTextx0x14?.[state.screenSize]));

 const tTextCommonx0x15ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x15.default, componentState.tTextCommonx0x15?.[state.screenSize]));

 const tRectx0x16ComputedData = computed(() => _.merge({}, componentState.tRectx0x16.default, componentState.tRectx0x16?.[state.screenSize]));

 const tHighLightTextx0x17ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x17.default, componentState.tHighLightTextx0x17?.[state.screenSize]));

 const tTextCommonx0x18ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x18.default, componentState.tTextCommonx0x18?.[state.screenSize]));

 const tRectx0x19ComputedData = computed(() => _.merge({}, componentState.tRectx0x19.default, componentState.tRectx0x19?.[state.screenSize]));

 const tTextCommonx0x20ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x20.default, componentState.tTextCommonx0x20?.[state.screenSize]));

 const tRectx0x21ComputedData = computed(() => _.merge({}, componentState.tRectx0x21.default, componentState.tRectx0x21?.[state.screenSize]));

 const tRectx0x22ComputedData = computed(() => _.merge({}, componentState.tRectx0x22.default, componentState.tRectx0x22?.[state.screenSize]));

 const tRectx0x23ComputedData = computed(() => _.merge({}, componentState.tRectx0x23.default, componentState.tRectx0x23?.[state.screenSize]));

 const tRectx0x24ComputedData = computed(() => _.merge({}, componentState.tRectx0x24.default, componentState.tRectx0x24?.[state.screenSize]));

 const tTextCommonx0x25ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x25.default, componentState.tTextCommonx0x25?.[state.screenSize]));

 const tTextCommonx0x26ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x26.default, componentState.tTextCommonx0x26?.[state.screenSize]));

 const tRectx0x27ComputedData = computed(() => _.merge({}, componentState.tRectx0x27.default, componentState.tRectx0x27?.[state.screenSize]));

 const tComponentx0x28ComputedData = computed(() => _.merge({}, componentState.tComponentx0x28.default, componentState.tComponentx0x28?.[state.screenSize]));

 const tComponentx0x29ComputedData = computed(() => _.merge({}, componentState.tComponentx0x29.default, componentState.tComponentx0x29?.[state.screenSize]));

 const tComponentx0x30ComputedData = computed(() => _.merge({}, componentState.tComponentx0x30.default, componentState.tComponentx0x30?.[state.screenSize]));

 const tHighLightTextx0x31ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x31.default, componentState.tHighLightTextx0x31?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tHighLightTextx0x0ComputedData,
tRectx0x1ComputedData,
tRectx0x2ComputedData,
tTextCommonx0x3ComputedData,
tRectx0x4ComputedData,
tHighLightTextx0x5ComputedData,
tTextCommonx0x6ComputedData,
tRectx0x7ComputedData,
tHighLightTextx0x8ComputedData,
tTextCommonx0x9ComputedData,
tRectx0x10ComputedData,
tRectx0x11ComputedData,
tRectx0x12ComputedData,
tRectx0x13ComputedData,
tHighLightTextx0x14ComputedData,
tTextCommonx0x15ComputedData,
tRectx0x16ComputedData,
tHighLightTextx0x17ComputedData,
tTextCommonx0x18ComputedData,
tRectx0x19ComputedData,
tTextCommonx0x20ComputedData,
tRectx0x21ComputedData,
tRectx0x22ComputedData,
tRectx0x23ComputedData,
tRectx0x24ComputedData,
tTextCommonx0x25ComputedData,
tTextCommonx0x26ComputedData,
tRectx0x27ComputedData,
tComponentx0x28ComputedData,
tComponentx0x29ComputedData,
tComponentx0x30ComputedData,
tHighLightTextx0x31ComputedData,
};
},
};
