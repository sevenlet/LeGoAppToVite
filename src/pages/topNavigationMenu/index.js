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

import { TRect, TSelect, TText } from '@ths/design';
export default {components: {
  TRect,
  TSelect,
  TText,
},


template: 
`<div id="t-l-c-topNavigationMenu" class="t-l-c-topNavigationMenu" >` +
`<t-rect id="t-rect-a457.a8776e7da" class="topNavigationMenu-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-1af8.a1bf81cb3" class="topNavigationMenu-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-28f6.c85ab84ed" class="topNavigationMenu-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle" @click="onclick1739188670246">` +
`</t-rect>` +
`<t-rect id="t-rect-6cef.cc565eca6" class="topNavigationMenu-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle" @click="onclick1739188490598">` +
`</t-rect>` +
`<t-rect id="t-rect-5af7.662ad432b" class="topNavigationMenu-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle" @click="onclick1739186772784">` +
`</t-rect>` +
`<t-rect id="t-rect-1a2d.297a0dbe3" class="topNavigationMenu-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle" @click="onclick1739188508748">` +
`</t-rect>` +
`<t-rect id="t-rect-deb0.48571bfce" class="topNavigationMenu-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle" @click="onclick1739186747432">` +
`</t-rect>` +
`<t-select id="t-select-f2ba.08ecc7a45" class="topNavigationMenu-t-select-0-7"  :active-value="tSelectx0x7ComputedData.activeValue" :options="tSelectx0x7ComputedData.options" :alias="tSelectx0x7ComputedData.alias" :multiple="tSelectx0x7ComputedData.multiple" :placeholder="tSelectx0x7ComputedData.placeholder" :clearable="tSelectx0x7ComputedData.clearable" :disabled="tSelectx0x7ComputedData.disabled" :name="tSelectx0x7ComputedData.name" :autocomplete="tSelectx0x7ComputedData.autocomplete" :filterable="tSelectx0x7ComputedData.filterable" :no-match-text="tSelectx0x7ComputedData.no-match-text" :no-data-text="tSelectx0x7ComputedData.no-data-text" :c-style="tSelectx0x7ComputedData.cStyle">` +
`</t-select>` +
`<t-rect id="t-rect-778c.653f1468" class="topNavigationMenu-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle" @click="onclick1739188688994">` +
`</t-rect>` +
`<t-rect id="t-rect-5847.b3ad79ea7" class="topNavigationMenu-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-cefb.041373eea" class="topNavigationMenu-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="tRectx0x10ComputedData.label" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-7448.9731644d5" class="topNavigationMenu-t-text-0-11"  :label="tTextx0x11ComputedData.label" :editable="tTextx0x11ComputedData.editable" :c-style="tTextx0x11ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-b77b.7ca5576e9" class="topNavigationMenu-t-text-0-12"  :label="tTextx0x12ComputedData.label" :editable="tTextx0x12ComputedData.editable" :c-style="tTextx0x12ComputedData.cStyle" @click="onclick1739518080765">` +
`</t-text>` +
`<t-text id="t-text-3c2d.a1e85c10a" class="topNavigationMenu-t-text-0-13"  :label="tTextx0x13ComputedData.label" :editable="tTextx0x13ComputedData.editable" :c-style="tTextx0x13ComputedData.cStyle" @click="onclick1768212684292_0_0">` +
`</t-text>` +
`<t-rect id="t-rect-b4b1.bb1c2ac1f" class="topNavigationMenu-t-rect-0-14"  :tip="tRectx0x14ComputedData.tip" :label="tRectx0x14ComputedData.label" :active="tRectx0x14ComputedData.active" :c-style="tRectx0x14ComputedData.cStyle" @click="onclick1739514752460_0_0">` +
`</t-rect>` +
`<t-rect id="t-rect-7a3b.59994e7cb" class="topNavigationMenu-t-rect-0-15"  :tip="tRectx0x15ComputedData.tip" :label="tRectx0x15ComputedData.label" :active="tRectx0x15ComputedData.active" :c-style="tRectx0x15ComputedData.cStyle" @click="onclick1739186013079">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-rect-a457.a8776e7da":{"attributeName":"tRectx0x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-1af8.a1bf81cb3":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-28f6.c85ab84ed":{"attributeName":"tRectx0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-6cef.cc565eca6":{"attributeName":"tRectx0x3","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-5af7.662ad432b":{"attributeName":"tRectx0x4","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-1a2d.297a0dbe3":{"attributeName":"tRectx0x5","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-deb0.48571bfce":{"attributeName":"tRectx0x6","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-select-f2ba.08ecc7a45":{"attributeName":"tSelectx0x7","activeValue":{"filters":[]},"options":{"filters":[]},"alias":{"filters":[]},"multiple":{"filters":[]},"placeholder":{"filters":[]},"clearable":{"filters":[]},"disabled":{"filters":[]},"name":{"filters":[]},"autocomplete":{"filters":[]},"filterable":{"filters":[]},"no-match-text":{"filters":[]},"no-data-text":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-778c.653f1468":{"attributeName":"tRectx0x8","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-5847.b3ad79ea7":{"attributeName":"tRectx0x9","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-cefb.041373eea":{"attributeName":"tRectx0x10","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-7448.9731644d5":{"attributeName":"tTextx0x11","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-b77b.7ca5576e9":{"attributeName":"tTextx0x12","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3c2d.a1e85c10a":{"attributeName":"tTextx0x13","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-b4b1.bb1c2ac1f":{"attributeName":"tRectx0x14","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-7a3b.59994e7cb":{"attributeName":"tRectx0x15","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-circle-103f.b70333ea8":{"attributeName":"tCirclex0x16"},"t-circle-9621.0badeb6cd":{"attributeName":"tCirclex0x17"},"t-circle-0c7f.bce16261b":{"attributeName":"tCirclex0x18"}};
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
   activateItem: "jsc",
   jscActiveState: true,
   yycjActiveState: false,
   sjkjActiveState: false,
   gztActiveState: false,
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
            default: {"width":"1920px","height":"140px","position":"unset","left":"-2px","top":"0px","backgroundImage":"var(--t-line)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1920px","height":"140px","position":"unset","left":"-2px","top":"0px","backgroundImage":"var(--t-line)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"100% 100%","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","pointerEvents":"none"}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"1920px","height":"100px","left":"0px","top":"0px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","backgroundImage":"var(--t-header-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1920px","height":"100px","left":"0px","top":"0px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","backgroundImage":"var(--t-header-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","pointerEvents":"none"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-workbench-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"19px","left":"1370px","position":"unset","animationName":"","cursor":"pointer","display":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-workbench-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"19px","left":"1370px","position":"unset","animationName":"","cursor":"pointer","display":"none"}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-data-space-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"1172px","position":"unset","animationName":"","cursor":"pointer","display":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-data-space-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"1172px","position":"unset","animationName":"","cursor":"pointer","display":"none"}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-application-scenarios-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"532px","position":"unset","animationName":"","cursor":"pointer","display":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-application-scenarios-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"532px","position":"unset","animationName":"","cursor":"pointer","display":"none"}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-data-space-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"1172px","position":"unset","animationName":"","transition":".4s","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-data-space-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"1172px","position":"unset","animationName":"","transition":".4s","cursor":"pointer"},"hover":{"backgroundImage":"var(--t-header-menu-data-space-hover)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-application-scenarios-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"532px","position":"unset","animationName":"","transition":".4s","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"218px","height":"59px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-application-scenarios-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"42px","left":"532px","position":"unset","animationName":"","transition":".4s","cursor":"pointer"},"hover":{"backgroundImage":"var(--t-header-menu-application-scenarios-hover)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tSelectx0x7: {
defaultStyle: {
            default: {"width":"82px","height":"28px","fontSize":"14px","color":"var(--business-white)","backgroundColor":"rgba(26, 27, 31, 0)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"6px","borderTopRightRadius":"6px","borderBottomLeftRadius":"6px","borderBottomRightRadius":"6px","paddingLeft":"10px","paddingRight":"0px","position":"unset","left":"-116px","top":"146.79998779296875px","animationName":""},
            
            },
 default: { 
 
activeValue:"",
options:[{"value":"选项1","label":"污染防治","disabled":false},{"value":"选项2","label":"攻坚战","disabled":false},{"value":"选项3","label":"污染攻坚","disabled":false},{"value":"选项4","label":"污染攻坚","disabled":false},{"value":"选项5","label":"治攻坚战","disabled":false}],
alias:{"label":"label","value":"value","disabled":"disabled"},
multiple:false,
placeholder:"请选择",
clearable:false,
disabled:false,
name:"",
autocomplete:"off",
filterable:false,
'no-match-text':"无匹配数据",
'no-data-text':"无数据",
cStyle:{"wrapper":{"default":{"width":"82px","height":"28px","fontSize":"14px","color":"var(--business-white)","backgroundColor":"rgba(26, 27, 31, 0)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"6px","borderTopRightRadius":"6px","borderBottomLeftRadius":"6px","borderBottomRightRadius":"6px","paddingLeft":"10px","paddingRight":"0px","position":"unset","left":"-116px","top":"146.79998779296875px","animationName":""}},"placeholder":{"default":{"color":"#fff"}},"arrow":{"default":{"color":"rgba(183, 99, 99, 0)","backgroundImage":"var(--t-select-arrow)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"6px 4px","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","marginLeft":"0px","right":"0","position":"relative","left":"7px"}},"dropdownArrow":{"default":{"backgroundColor":"rgba(69, 87, 163, 0)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}},"dropdownWrapper":{"default":{"backgroundColor":"var(--business-select-drop-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"6px","borderTopRightRadius":"6px","borderBottomLeftRadius":"6px","borderBottomRightRadius":"6px","width":"82px","paddingLeft":"6px","paddingRight":"6px","top":"36px !important","left":"0 !important"}},"dropdownItem":{"default":{"fontSize":"14px","color":"rgba(255, 255, 255, 0.9)","height":"28px","lineHeight":"28px","width":"120px","marginBottom":"4px","paddingLeft":"8px","paddingRight":"8px"},"hover":{"color":"#fff","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"active":{"color":"var(--business-text-hover)","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"disabledWrapper":{"default":{"borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-workbench-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"19px","left":"1370px","position":"unset","animationName":"","transition":".4s","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-workbench-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"19px","left":"1370px","position":"unset","animationName":"","transition":".4s","cursor":"pointer"},"hover":{"backgroundImage":"var(--t-header-menu-workbench-hover)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"457px","height":"1069px","position":"unset","left":"2096px","top":"38px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-right-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"457px","height":"1069px","position":"unset","left":"2096px","top":"38px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-right-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""}}}, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"457px","height":"1069px","position":"unset","left":"-527px","top":"25px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-left-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"457px","height":"1069px","position":"unset","left":"-527px","top":"25px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-left-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none"}}}, 
 },
},
tTextx0x11: {
defaultStyle: {
            default: {"width":"460px","height":"43px","color":"var(--t-header-title-color)","fontSize":"32px","top":"8px","left":"733px","fontFamily":"优设标题黑","position":"unset","lineHeight":"38px","letterSpacing":"1px"},
            
            },
 default: { 
 
label:"南平市生态环境体检“1+N”平台",
editable:false,
cStyle:{"wrapper":{"default":{"width":"460px","height":"43px","color":"var(--t-header-title-color)","fontSize":"32px","top":"8px","left":"733px","fontFamily":"优设标题黑","position":"unset","lineHeight":"38px","letterSpacing":"1px"}}}, 
 },
},
tTextx0x12: {
defaultStyle: {
            default: {"width":"492px","height":"43px","color":"rgba(255, 255, 255, 1)","fontSize":"32px","top":"8px","left":"718px","fontFamily":"优设标题黑","position":"unset","animationName":"","cursor":"pointer","lineHeight":"38px","paddingLeft":"0px","paddingRight":"0px","letterSpacing":"1px","textAlign":"center"},
            
            },
 default: { 
 
label:"南平市生态环境体检“1+N”平台",
editable:false,
cStyle:{"wrapper":{"default":{"width":"492px","height":"43px","color":"rgba(255, 255, 255, 1)","fontSize":"32px","top":"8px","left":"718px","fontFamily":"优设标题黑","position":"unset","animationName":"","cursor":"pointer","lineHeight":"38px","paddingLeft":"0px","paddingRight":"0px","letterSpacing":"1px","textAlign":"center"}}}, 
 },
},
tTextx0x13: {
defaultStyle: {
            default: {"width":"167px","height":"19px","color":"rgba(255, 255, 255, 1)","fontSize":"28px","top":"47px","left":"865px","fontFamily":"优设标题黑","position":"unset","animationName":"","cursor":"pointer","lineHeight":"14px","paddingLeft":"0px","paddingRight":"0px","letterSpacing":"1px","textAlign":"center"},
            
            },
 default: { 
 
label:"（演示版）",
editable:false,
cStyle:{"wrapper":{"default":{"width":"167px","height":"19px","color":"rgba(255, 255, 255, 1)","fontSize":"28px","top":"47px","left":"865px","fontFamily":"优设标题黑","position":"unset","animationName":"","cursor":"pointer","lineHeight":"14px","paddingLeft":"0px","paddingRight":"0px","letterSpacing":"1px","textAlign":"center"}}}, 
 },
},
tRectx0x14: {
defaultStyle: {
            default: {"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-cockpit-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"20px","left":"378px","position":"unset","transition":".4s","cursor":"pointer","animationName":"","display":"block"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-cockpit-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"20px","left":"378px","position":"unset","transition":".4s","cursor":"pointer","animationName":"","display":"block"},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":""}}}, 
 },
},
tRectx0x15: {
defaultStyle: {
            default: {"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-cockpit-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"20px","left":"378px","position":"unset","transition":".4s","cursor":"pointer","display":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"172px","height":"62px","borderLeft":"0px none rgba(23,62,228,0)","borderTop":"0px none rgba(23,62,228,0)","borderRight":"0px none rgba(23,62,228,0)","borderBottom":"0px none rgba(23,62,228,0)","backgroundImage":"var(--t-header-menu-cockpit-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","top":"20px","left":"378px","position":"unset","transition":".4s","cursor":"pointer","display":"none"},"hover":{"backgroundImage":"var(--t-header-menu-cockpit-hover)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
});
const clickItem = (value) => {
const stateMap = {
  fjsty: 'ecologicalCloudAllComponent',
  // jsc: 'cockpitAllNewComponent',
  jsc: 'cockpitAllComponent',
  yycj: 'applicationSceneIndexComponent',
  sjkj: 'dataSpaceAllComponent',
  gzt: 'gztActiveStateComponent',
  // gzt: 'gztActiveStateDevelopingComponent'
};
global.contentComponent = stateMap[value];

// 行政区code、name置为默认值
global.REGION_CODE = global.DEFAULT_REGION_CODE;
global.REGION_NAME = global.DEFAULT_REGION_NAME;

rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeCommonParams', // 消息名称
  data: {
    selected: 'REGION_CODE',
    REGION_CODE: global.REGION_CODE
  },
});
};
const changeThemes = (themeName) => {
const body = document.getElementsByTagName('body')[0];
body.setAttribute('class', themeName || 'theme1');
global.theme = themeName;
global.activeTheme = themeName;
localStorage.setItem('color',global.theme);
console.log(themeName,'##############');
};
const setIndex = () => {
localStorage.setItem('color','绿色主题');
};
const sendMsgThree = () => {
// 点击驾驶舱专题发送消息
const theme = global.theme === '蓝色主题' ? 'blue' : 'green';
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'threeJSMapChangeAllStatus', // 消息名称
  data: {
    indicator: global.currentIndex, // 指标
    time: global.cityTime, // 时间
    REGION_NAME: global.REGION_NAME, // 行政区名称，非必须
    REGION_CODE: global.REGION_CODE, // 行政区编码
    theme: theme,
    // 默认驾驶舱（如果默认选中菜单改了，需要同步改）
    mapType: 'jsc', // 当前专题类型，驾驶舱： jsc  生态云：fjsty
  },
});
};
const setMenu = () => {
const getQueryString = (proName) => {
  // 首先尝试从URL查询参数中获取
  const regSearch = new RegExp('(^|&)' + proName + '=([^&]*)(&|$)');
  const rSearch = window.location.search.substring(1).match(regSearch);
  if (rSearch != null) return decodeURI(rSearch[2]);

  // 如果查询参数中没有找到，则从hash部分获取
  const hashParams = window.location.hash.split('?')[1];
  if (hashParams) {
    const regHash = new RegExp('(^|&)' + proName + '=([^&]*)(&|$)');
    const rHash = hashParams.match(regHash);
    if (rHash != null) return decodeURI(rHash[2]);
  }

  return null;
}

let menu = getQueryString("cockpitMenu");

const stateMap = {
  fjsty: onclick1739518080765,
  yycj: onclick1739186747432,
  sjkj: onclick1739188508748,
  gzt: onclick1739188688994,
};

console.log(menu);
if (menu) {
  clickItem(menu);
  setTimeout(() => {
    stateMap[menu]();
  })
}



watch(() => global.contentComponent, () => {
  console.log(global.contentComponent);
})
};
const onclick1739188670246 = () => {
// 执行自定义方法
clickItem("gzt");
};
const onclick1739188490598 = () => {
// 执行自定义方法
clickItem("sjkj");
};
const onclick1739186772784 = () => {
// 执行自定义方法
clickItem("yycj");
};
const onclick1739188508748 = () => {
// 执行自定义方法
clickItem("sjkj");

// 隐藏元素并加动画
runAnimation('t-rect-1a2d.297a0dbe3', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-6cef.cc565eca6').style.display = 'block';
runAnimation('t-rect-6cef.cc565eca6', [""]);

// 显示元素并加动画
document.getElementById('t-rect-deb0.48571bfce').style.display = 'block';
runAnimation('t-rect-deb0.48571bfce', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-5af7.662ad432b', [""], 'none');

// 隐藏元素并加动画
runAnimation('t-rect-28f6.c85ab84ed', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-778c.653f1468').style.display = 'block';
runAnimation('t-rect-778c.653f1468', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-b4b1.bb1c2ac1f', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-7a3b.59994e7cb').style.display = 'block';
runAnimation('t-rect-7a3b.59994e7cb', [""]);
};
const onclick1739186747432 = () => {
// 执行自定义方法
clickItem("yycj");

// 隐藏元素并加动画
runAnimation('t-rect-deb0.48571bfce', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-5af7.662ad432b').style.display = 'block';
runAnimation('t-rect-5af7.662ad432b', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-6cef.cc565eca6', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-1a2d.297a0dbe3').style.display = 'block';
runAnimation('t-rect-1a2d.297a0dbe3', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-28f6.c85ab84ed', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-778c.653f1468').style.display = 'block';
runAnimation('t-rect-778c.653f1468', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-b4b1.bb1c2ac1f', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-7a3b.59994e7cb').style.display = 'block';
runAnimation('t-rect-7a3b.59994e7cb', [""]);
};
const onclick1739188688994 = () => {
// 执行自定义方法
clickItem("gzt");

// 隐藏元素并加动画
runAnimation('t-rect-778c.653f1468', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-28f6.c85ab84ed').style.display = 'block';
runAnimation('t-rect-28f6.c85ab84ed', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-5af7.662ad432b', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-deb0.48571bfce').style.display = 'block';
runAnimation('t-rect-deb0.48571bfce', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-6cef.cc565eca6', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-1a2d.297a0dbe3').style.display = 'block';
runAnimation('t-rect-1a2d.297a0dbe3', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-b4b1.bb1c2ac1f', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-7a3b.59994e7cb').style.display = 'block';
runAnimation('t-rect-7a3b.59994e7cb', [""]);
};
const onclick1739518080765 = () => {
// 执行自定义方法
clickItem("fjsty");

// 显示元素并加动画
document.getElementById('t-rect-7a3b.59994e7cb').style.display = 'block';
runAnimation('t-rect-7a3b.59994e7cb', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-b4b1.bb1c2ac1f', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-deb0.48571bfce').style.display = 'block';
runAnimation('t-rect-deb0.48571bfce', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-5af7.662ad432b', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-1a2d.297a0dbe3').style.display = 'block';
runAnimation('t-rect-1a2d.297a0dbe3', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-6cef.cc565eca6', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-778c.653f1468').style.display = 'block';
runAnimation('t-rect-778c.653f1468', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-28f6.c85ab84ed', [""], 'none');
};
const onclick1739514752460_0_0 = () => {
};
const onclick1739186013079 = () => {

// 隐藏元素并加动画
runAnimation('t-rect-7a3b.59994e7cb', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-b4b1.bb1c2ac1f').style.display = 'block';
runAnimation('t-rect-b4b1.bb1c2ac1f', [""]);

// 显示元素并加动画
document.getElementById('t-rect-deb0.48571bfce').style.display = 'block';
runAnimation('t-rect-deb0.48571bfce', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-5af7.662ad432b', [""], 'none');

// 隐藏元素并加动画
runAnimation('t-rect-6cef.cc565eca6', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-1a2d.297a0dbe3').style.display = 'block';
runAnimation('t-rect-1a2d.297a0dbe3', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-28f6.c85ab84ed', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-778c.653f1468').style.display = 'block';
runAnimation('t-rect-778c.653f1468', [""]);
// 执行自定义方法
clickItem("jsc");
// 执行自定义方法
sendMsgThree();
};
const onclick1739525345794 = () => {
// 执行自定义方法
changeThemes("绿色主题");
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "changeTheme", // 消息名称
data: {"theme":"green"}, // 发送的数据
});
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "setTheme", // 消息名称
data: {"skinName":"","skinCode":"green"}, // 发送的数据
});
};
const onclick1753262805905_0_0 = () => {
// 执行自定义方法
changeThemes("PC浅色版");
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "changeTheme", // 消息名称
data: {"theme":"pc-light"}, // 发送的数据
});
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "setTheme", // 消息名称
data: {"skinName":"","skinCode":"pc-light"}, // 发送的数据
});
};
const onclick1739525363400 = () => {
// 执行自定义方法
changeThemes("蓝色主题");
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "changeTheme", // 消息名称
data: {"theme":"blue"}, // 发送的数据
});
/* 发送socket消息 */
rootData.rootSocket.emit('message', {
room: global.socketRoom, // 房间号
type: "setTheme", // 消息名称
data: {"skinName":"","skinCode":"green"}, // 发送的数据
});
};
const onclick1768212684292_0_0 = () => {
// 执行自定义方法
clickItem("fjsty");

// 显示元素并加动画
document.getElementById('t-rect-7a3b.59994e7cb').style.display = 'block';
runAnimation('t-rect-7a3b.59994e7cb', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-b4b1.bb1c2ac1f', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-deb0.48571bfce').style.display = 'block';
runAnimation('t-rect-deb0.48571bfce', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-5af7.662ad432b', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-1a2d.297a0dbe3').style.display = 'block';
runAnimation('t-rect-1a2d.297a0dbe3', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-6cef.cc565eca6', [""], 'none');

// 显示元素并加动画
document.getElementById('t-rect-778c.653f1468').style.display = 'block';
runAnimation('t-rect-778c.653f1468', [""]);

// 隐藏元素并加动画
runAnimation('t-rect-28f6.c85ab84ed', [""], 'none');
};let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-topNavigationMenu', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
setIndex();
// 执行自定义方法
setMenu();
onMounted(() => {
setPageScale('t-l-c-topNavigationMenu', global.appScaleMode, 'normal');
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

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tSelectx0x7ComputedData = computed(() => _.merge({}, componentState.tSelectx0x7.default, componentState.tSelectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tTextx0x11ComputedData = computed(() => _.merge({}, componentState.tTextx0x11.default, componentState.tTextx0x11?.[state.screenSize]));

 const tTextx0x12ComputedData = computed(() => _.merge({}, componentState.tTextx0x12.default, componentState.tTextx0x12?.[state.screenSize]));

 const tTextx0x13ComputedData = computed(() => _.merge({}, componentState.tTextx0x13.default, componentState.tTextx0x13?.[state.screenSize]));

 const tRectx0x14ComputedData = computed(() => _.merge({}, componentState.tRectx0x14.default, componentState.tRectx0x14?.[state.screenSize]));

 const tRectx0x15ComputedData = computed(() => _.merge({}, componentState.tRectx0x15.default, componentState.tRectx0x15?.[state.screenSize]));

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
tRectx0x5ComputedData,
tRectx0x6ComputedData,
tSelectx0x7ComputedData,
tRectx0x8ComputedData,
tRectx0x9ComputedData,
tRectx0x10ComputedData,
tTextx0x11ComputedData,
tTextx0x12ComputedData,
tTextx0x13ComputedData,
tRectx0x14ComputedData,
tRectx0x15ComputedData,
onclick1739188670246,
onclick1739188490598,
onclick1739186772784,
onclick1739188508748,
onclick1739186747432,
onclick1739188688994,
onclick1739518080765,
onclick1768212684292_0_0,
onclick1739514752460_0_0,
onclick1739186013079,
};
},
};
