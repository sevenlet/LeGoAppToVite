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

import { TComponent, TRect, TTextCommon } from '@ths/design';
export default {components: {
  TComponent,
  TRect,
  TTextCommon,
},


template: 
`<div id="t-l-c-gztLeftMyTodo" class="t-l-c-gztLeftMyTodo" >` +
`<t-rect id="t-rect-3812.3b546680f" class="gztLeftMyTodo-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-component id="t-component-3a8f.56736b8c9" class="gztLeftMyTodo-t-component-0-1"  :name="tComponentx0x1ComputedData.name" :loading="tComponentx0x1ComputedData.loading" :c-style="tComponentx0x1ComputedData.cStyle" :src="tComponentx0x1ComputedData.src" :component-name="tComponentx0x1ComputedData.componentName" :page-id="tComponentx0x1ComputedData.pageId" :page-code="tComponentx0x1ComputedData.pageCode">` +
`</t-component>` +
`<t-text-common id="t-text-common-736d.9b8bb1b1a" class="gztLeftMyTodo-t-text-common-0-2"  :label="tTextCommonx0x2ComputedData.label" :editable="tTextCommonx0x2ComputedData.editable" :c-style="tTextCommonx0x2ComputedData.cStyle" @click="onclick1755166139087">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-a001.422ec353" class="gztLeftMyTodo-t-text-common-0-3"  :label="tTextCommonx0x3ComputedData.label" :editable="tTextCommonx0x3ComputedData.editable" :c-style="tTextCommonx0x3ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-8889.546b2c486" class="gztLeftMyTodo-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-d8e3.3216e9cac" class="gztLeftMyTodo-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-2d21.180117702" class="gztLeftMyTodo-t-text-common-0-7"  :label="tTextCommonx0x7ComputedData.label" :editable="tTextCommonx0x7ComputedData.editable" :c-style="tTextCommonx0x7ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-2144.881752d38" class="gztLeftMyTodo-t-text-common-0-8"  :label="replaceCssVariables(filterData(state.num1, componentPropBindingMap?.['t-text-common-2144.881752d38']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x8ComputedData.editable" :c-style="tTextCommonx0x8ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-afe4.0ac4e3ec2" class="gztLeftMyTodo-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-2cd5.792a8f51a" class="gztLeftMyTodo-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="tRectx0x10ComputedData.label" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-f42e.dcee3fdd2" class="gztLeftMyTodo-t-text-common-0-11"  :label="tTextCommonx0x11ComputedData.label" :editable="tTextCommonx0x11ComputedData.editable" :c-style="tTextCommonx0x11ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-7f1e.b54fcaf99" class="gztLeftMyTodo-t-text-common-0-12"  :label="replaceCssVariables(filterData(state.num2, componentPropBindingMap?.['t-text-common-7f1e.b54fcaf99']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x12ComputedData.editable" :c-style="tTextCommonx0x12ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-2b9e.afc4f5389" class="gztLeftMyTodo-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-024f.1abb0b9a1" class="gztLeftMyTodo-t-rect-0-14"  :tip="tRectx0x14ComputedData.tip" :label="tRectx0x14ComputedData.label" :active="tRectx0x14ComputedData.active" :c-style="tRectx0x14ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-1e9d.b66e982ff" class="gztLeftMyTodo-t-text-common-0-15"  :label="tTextCommonx0x15ComputedData.label" :editable="tTextCommonx0x15ComputedData.editable" :c-style="tTextCommonx0x15ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-3230.605dc585c" class="gztLeftMyTodo-t-text-common-0-16"  :label="replaceCssVariables(filterData(state.num3, componentPropBindingMap?.['t-text-common-3230.605dc585c']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x16ComputedData.editable" :c-style="tTextCommonx0x16ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-bb83.c7ee5a02" class="gztLeftMyTodo-t-rect-0-17"  :tip="tRectx0x17ComputedData.tip" :label="tRectx0x17ComputedData.label" :active="tRectx0x17ComputedData.active" :c-style="tRectx0x17ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-670d.1a4e407bc" class="gztLeftMyTodo-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-26e8.93f4cc401" class="gztLeftMyTodo-t-text-common-0-19"  :label="tTextCommonx0x19ComputedData.label" :editable="tTextCommonx0x19ComputedData.editable" :c-style="tTextCommonx0x19ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-14bb.f6aabcbfd" class="gztLeftMyTodo-t-text-common-0-20"  :label="replaceCssVariables(filterData(state.num4, componentPropBindingMap?.['t-text-common-14bb.f6aabcbfd']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x20ComputedData.editable" :c-style="tTextCommonx0x20ComputedData.cStyle">` +
`</t-text-common>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-rect-3812.3b546680f":{"attributeName":"tRectx0x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-component-3a8f.56736b8c9":{"attributeName":"tComponentx0x1","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-common-736d.9b8bb1b1a":{"attributeName":"tTextCommonx0x2","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-a001.422ec353":{"attributeName":"tTextCommonx0x3","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-821f.700aec3b3":{"attributeName":"tTextCommonx0x4"},"t-rect-8889.546b2c486":{"attributeName":"tRectx0x5","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-d8e3.3216e9cac":{"attributeName":"tRectx0x6","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-2d21.180117702":{"attributeName":"tTextCommonx0x7","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-2144.881752d38":{"attributeName":"tTextCommonx0x8","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-afe4.0ac4e3ec2":{"attributeName":"tRectx0x9","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-2cd5.792a8f51a":{"attributeName":"tRectx0x10","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-f42e.dcee3fdd2":{"attributeName":"tTextCommonx0x11","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-7f1e.b54fcaf99":{"attributeName":"tTextCommonx0x12","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-2b9e.afc4f5389":{"attributeName":"tRectx0x13","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-024f.1abb0b9a1":{"attributeName":"tRectx0x14","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-1e9d.b66e982ff":{"attributeName":"tTextCommonx0x15","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-3230.605dc585c":{"attributeName":"tTextCommonx0x16","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-bb83.c7ee5a02":{"attributeName":"tRectx0x17","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-670d.1a4e407bc":{"attributeName":"tRectx0x18","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-26e8.93f4cc401":{"attributeName":"tTextCommonx0x19","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-14bb.f6aabcbfd":{"attributeName":"tTextCommonx0x20","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}}};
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
   num4: "38",
   num3: "26",
   num2: "15",
   num1: "14",
   total: "( 共18条 )",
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
            default: {"width":"682px","height":"165px","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundColor":"var(--gzt-card-bgc)","borderTopLeftRadius":"12px","borderTopRightRadius":"12px","borderBottomLeftRadius":"12px","borderBottomRightRadius":"12px","box-shadow":"0px 4px 10px 0px rgba(19, 50, 137, 0.3)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"682px","height":"165px","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundColor":"var(--gzt-card-bgc)","borderTopLeftRadius":"12px","borderTopRightRadius":"12px","borderBottomLeftRadius":"12px","borderBottomRightRadius":"12px","box-shadow":"0px 4px 10px 0px rgba(19, 50, 137, 0.3)"}}}, 
 },
},
tComponentx0x1: {
defaultStyle: {
            default: {"width":"682px","height":"50px","margin":"0 auto","left":"0px","top":"0px"},
            
            },
 default: { 
 
name:"secondTitleLongComponent",
loading:false,
cStyle:{"wrapper":{"default":{"width":"682px","height":"50px","margin":"0 auto","left":"0px","top":"0px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/secondTitleLong",
componentName:"secondTitleLongComponent",
pageId:"f104322ad10c457fa84bf5a6ae0b5de0",
pageCode:"secondTitleLong", 
 },
},
tTextCommonx0x2: {
defaultStyle: {
            default: {"width":"86px","height":"19px","color":"var(--business-theme-light)","position":"unset","left":"574px","top":"21px","fontSize":"14px","textAlign":"right","cursor":"pointer","background":"unset","backgroundClip":"unset"},
            
            },
 default: { 
 
label:"查看更多>>",
editable:false,
cStyle:{"wrapper":{"default":{"width":"86px","height":"19px","color":"var(--business-theme-light)","position":"unset","left":"574px","top":"21px","fontSize":"14px","textAlign":"right","cursor":"pointer","background":"unset","backgroundClip":"unset"}}}, 
 },
},
tTextCommonx0x3: {
defaultStyle: {
            default: {"width":"200px","height":"24px","color":"var(--skin-font-color)","top":"15px","left":"52px","position":"unset","fontSize":"24px","fontWeight":"700"},
            
            },
 default: { 
 
label:"我的待办",
editable:false,
cStyle:{"wrapper":{"default":{"width":"200px","height":"24px","color":"var(--skin-font-color)","top":"15px","left":"52px","position":"unset","fontSize":"24px","fontWeight":"700"}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"25px","top":"69px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"25px","top":"69px"}}}, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/f45b87f2cfa743e5ad58e24b546ff209.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"35px","top":"83px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/f45b87f2cfa743e5ad58e24b546ff209.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"35px","top":"83px"}}}, 
 },
},
tTextCommonx0x7: {
defaultStyle: {
            default: {"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"83px","position":"unset"},
            
            },
 default: { 
 
label:"预发起",
editable:false,
cStyle:{"wrapper":{"default":{"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"83px","position":"unset"}}}, 
 },
},
tTextCommonx0x8: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#A347E1","fontSize":"24px","position":"unset","left":"83px","top":"98px","fontWeight":"700"},
            
            },
 default: { 
 
label:"14",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#A347E1","fontSize":"24px","position":"unset","left":"83px","top":"98px","fontWeight":"700"}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"185.66666666666666px","top":"69px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"185.66666666666666px","top":"69px","animationName":""}}}, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/4d9cffc862c242d7a9c34bcb3a742677.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"195.66666666666666px","top":"83px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/4d9cffc862c242d7a9c34bcb3a742677.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"195.66666666666666px","top":"83px","animationName":""}}}, 
 },
},
tTextCommonx0x11: {
defaultStyle: {
            default: {"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"243.66666666666666px","position":"unset","animationName":""},
            
            },
 default: { 
 
label:"待填报",
editable:false,
cStyle:{"wrapper":{"default":{"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"243.66666666666666px","position":"unset","animationName":""}}}, 
 },
},
tTextCommonx0x12: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#FFB32A","fontSize":"24px","position":"unset","left":"243.66666666666666px","top":"98px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"15",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#FFB32A","fontSize":"24px","position":"unset","left":"243.66666666666666px","top":"98px","fontWeight":"700","animationName":""}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"346.3333333333333px","top":"69px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"346.3333333333333px","top":"69px","animationName":""}}}, 
 },
},
tRectx0x14: {
defaultStyle: {
            default: {"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/831136066eec4ace8a8fe740ab5a05bc.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"356.3333333333333px","top":"83px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/831136066eec4ace8a8fe740ab5a05bc.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"356.3333333333333px","top":"83px","animationName":""}}}, 
 },
},
tTextCommonx0x15: {
defaultStyle: {
            default: {"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"404.3333333333333px","position":"unset","animationName":""},
            
            },
 default: { 
 
label:"已下发",
editable:false,
cStyle:{"wrapper":{"default":{"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"404.3333333333333px","position":"unset","animationName":""}}}, 
 },
},
tTextCommonx0x16: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#0099EB","fontSize":"24px","position":"unset","left":"404.3333333333333px","top":"98px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"26",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#0099EB","fontSize":"24px","position":"unset","left":"404.3333333333333px","top":"98px","fontWeight":"700","animationName":""}}}, 
 },
},
tRectx0x17: {
defaultStyle: {
            default: {"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"507px","top":"69px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"151px","height":"60px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--gzt-db-bgc)","position":"unset","left":"507px","top":"69px","animationName":""}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/9f3efb0707374f54bfe83e93970037fc.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"517px","top":"83px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"32px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/9f3efb0707374f54bfe83e93970037fc.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"517px","top":"83px","animationName":""}}}, 
 },
},
tTextCommonx0x19: {
defaultStyle: {
            default: {"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"565px","position":"unset","animationName":""},
            
            },
 default: { 
 
label:"已完成",
editable:false,
cStyle:{"wrapper":{"default":{"width":"63px","height":"19px","color":"var(--skin-font-color-90)","fontSize":"16px","top":"78px","left":"565px","position":"unset","animationName":""}}}, 
 },
},
tTextCommonx0x20: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#00B05B","fontSize":"24px","position":"unset","left":"565px","top":"98px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"38",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#00B05B","fontSize":"24px","position":"unset","left":"565px","top":"98px","fontWeight":"700","animationName":""}}}, 
 },
},
});
const showMore = () => {
};
const onclick1755166139087 = () => {
// 执行自定义方法
showMore();
};let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-gztLeftMyTodo', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-gztLeftMyTodo', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tRectx0x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x0.default, componentState.tRectx0x0?.[state.screenSize]));

 const tComponentx0x1ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1.default, componentState.tComponentx0x1?.[state.screenSize]));

 const tTextCommonx0x2ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x2.default, componentState.tTextCommonx0x2?.[state.screenSize]));

 const tTextCommonx0x3ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x3.default, componentState.tTextCommonx0x3?.[state.screenSize]));

 const tRectx0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x5.default, componentState.tRectx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tTextCommonx0x7ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x7.default, componentState.tTextCommonx0x7?.[state.screenSize]));

 const tTextCommonx0x8ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x8.default, componentState.tTextCommonx0x8?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tTextCommonx0x11ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x11.default, componentState.tTextCommonx0x11?.[state.screenSize]));

 const tTextCommonx0x12ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x12.default, componentState.tTextCommonx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tRectx0x14ComputedData = computed(() => _.merge({}, componentState.tRectx0x14.default, componentState.tRectx0x14?.[state.screenSize]));

 const tTextCommonx0x15ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x15.default, componentState.tTextCommonx0x15?.[state.screenSize]));

 const tTextCommonx0x16ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x16.default, componentState.tTextCommonx0x16?.[state.screenSize]));

 const tRectx0x17ComputedData = computed(() => _.merge({}, componentState.tRectx0x17.default, componentState.tRectx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tTextCommonx0x19ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x19.default, componentState.tTextCommonx0x19?.[state.screenSize]));

 const tTextCommonx0x20ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x20.default, componentState.tTextCommonx0x20?.[state.screenSize]));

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
tComponentx0x1ComputedData,
tTextCommonx0x2ComputedData,
tTextCommonx0x3ComputedData,
tRectx0x5ComputedData,
tRectx0x6ComputedData,
tTextCommonx0x7ComputedData,
tTextCommonx0x8ComputedData,
tRectx0x9ComputedData,
tRectx0x10ComputedData,
tTextCommonx0x11ComputedData,
tTextCommonx0x12ComputedData,
tRectx0x13ComputedData,
tRectx0x14ComputedData,
tTextCommonx0x15ComputedData,
tTextCommonx0x16ComputedData,
tRectx0x17ComputedData,
tRectx0x18ComputedData,
tTextCommonx0x19ComputedData,
tTextCommonx0x20ComputedData,
onclick1755166139087,
};
},
};
