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
`<div id="t-l-c-gztLeftNotice" class="t-l-c-gztLeftNotice" >` +
`<t-text-common id="t-text-common-3f90.e848a84f4" class="gztLeftNotice-t-text-common-0-0"  :label="replaceCssVariables(filterData(state.time5, componentPropBindingMap?.['t-text-common-3f90.e848a84f4']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x0ComputedData.editable" :c-style="tTextCommonx0x0ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-3812.3b546680f" class="gztLeftNotice-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-component id="t-component-f130.b567b44a8" class="gztLeftNotice-t-component-0-2"  :name="tComponentx0x2ComputedData.name" :loading="tComponentx0x2ComputedData.loading" :c-style="tComponentx0x2ComputedData.cStyle" :src="tComponentx0x2ComputedData.src" :component-name="tComponentx0x2ComputedData.componentName" :page-id="tComponentx0x2ComputedData.pageId" :page-code="tComponentx0x2ComputedData.pageCode">` +
`</t-component>` +
`<t-text-common id="t-text-common-34b8.3bef05081" class="gztLeftNotice-t-text-common-0-3"  :label="replaceCssVariables(filterData(state.text5, componentPropBindingMap?.['t-text-common-34b8.3bef05081']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x3ComputedData.editable" :c-style="tTextCommonx0x3ComputedData.cStyle" :show-title="tTextCommonx0x3ComputedData.showTitle" @click="onclick1760439195800">` +
`</t-text-common>` +
`<t-rect v-if="state.text5 !== ''" id="t-rect-2f7c.f9ed173f" class="gztLeftNotice-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-07dd.ca1988548" class="gztLeftNotice-t-text-common-0-5"  :label="replaceCssVariables(filterData(state.time4, componentPropBindingMap?.['t-text-common-07dd.ca1988548']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x5ComputedData.editable" :c-style="tTextCommonx0x5ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-dd95.8f65e4f0c" class="gztLeftNotice-t-text-common-0-6"  :label="replaceCssVariables(filterData(state.text4, componentPropBindingMap?.['t-text-common-dd95.8f65e4f0c']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x6ComputedData.editable" :c-style="tTextCommonx0x6ComputedData.cStyle" :show-title="tTextCommonx0x6ComputedData.showTitle" @click="onclick1760439185845">` +
`</t-text-common>` +
`<t-rect v-if="state.text4 !== ''" id="t-rect-d68c.6af962d4e" class="gztLeftNotice-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-12e5.4878eefd7" class="gztLeftNotice-t-text-common-0-8"  :label="replaceCssVariables(filterData(state.time3, componentPropBindingMap?.['t-text-common-12e5.4878eefd7']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x8ComputedData.editable" :c-style="tTextCommonx0x8ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-1b40.07c66cdcc" class="gztLeftNotice-t-text-common-0-9"  :label="replaceCssVariables(filterData(state.text3, componentPropBindingMap?.['t-text-common-1b40.07c66cdcc']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x9ComputedData.editable" :c-style="tTextCommonx0x9ComputedData.cStyle" :show-title="tTextCommonx0x9ComputedData.showTitle" @click="onclick1760439169032">` +
`</t-text-common>` +
`<t-rect v-if="state.text3 !== ''" id="t-rect-35d2.264bebc12" class="gztLeftNotice-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="tRectx0x10ComputedData.label" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-15b3.908a48b51" class="gztLeftNotice-t-text-common-0-11"  :label="replaceCssVariables(filterData(state.time2, componentPropBindingMap?.['t-text-common-15b3.908a48b51']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x11ComputedData.editable" :c-style="tTextCommonx0x11ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-cb77.da04c396" class="gztLeftNotice-t-text-common-0-12"  :label="replaceCssVariables(filterData(state.text2, componentPropBindingMap?.['t-text-common-cb77.da04c396']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x12ComputedData.editable" :c-style="tTextCommonx0x12ComputedData.cStyle" :show-title="tTextCommonx0x12ComputedData.showTitle" @click="onclick1760439155295">` +
`</t-text-common>` +
`<t-rect v-if="state.text2 !== ''" id="t-rect-9be0.387c87552" class="gztLeftNotice-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-5757.a7c8634f8" class="gztLeftNotice-t-text-common-0-14"  :label="replaceCssVariables(filterData(state.time1, componentPropBindingMap?.['t-text-common-5757.a7c8634f8']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x14ComputedData.editable" :c-style="tTextCommonx0x14ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-6566.9363ce752" class="gztLeftNotice-t-text-common-0-15"  :label="replaceCssVariables(filterData(state.text1, componentPropBindingMap?.['t-text-common-6566.9363ce752']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x15ComputedData.editable" :c-style="tTextCommonx0x15ComputedData.cStyle" :show-title="tTextCommonx0x15ComputedData.showTitle" @click="onclick1760438770740">` +
`</t-text-common>` +
`<t-rect v-if="state.text1 !== ''" id="t-rect-8990.92eea6b3e" class="gztLeftNotice-t-rect-0-16"  :tip="tRectx0x16ComputedData.tip" :label="tRectx0x16ComputedData.label" :active="tRectx0x16ComputedData.active" :c-style="tRectx0x16ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-736d.9b8bb1b1a" class="gztLeftNotice-t-text-common-0-17"  :label="tTextCommonx0x17ComputedData.label" :editable="tTextCommonx0x17ComputedData.editable" :c-style="tTextCommonx0x17ComputedData.cStyle" @click="onclick1755076835314">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-a001.422ec353" class="gztLeftNotice-t-text-common-0-18"  :label="tTextCommonx0x18ComputedData.label" :editable="tTextCommonx0x18ComputedData.editable" :c-style="tTextCommonx0x18ComputedData.cStyle">` +
`</t-text-common>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-text-common-3f90.e848a84f4":{"attributeName":"tTextCommonx0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-3812.3b546680f":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-component-f130.b567b44a8":{"attributeName":"tComponentx0x2","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-common-34b8.3bef05081":{"attributeName":"tTextCommonx0x3","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]},"showTitle":{"filters":[]}},"t-rect-2f7c.f9ed173f":{"attributeName":"tRectx0x4","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-07dd.ca1988548":{"attributeName":"tTextCommonx0x5","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-dd95.8f65e4f0c":{"attributeName":"tTextCommonx0x6","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]},"showTitle":{"filters":[]}},"t-rect-d68c.6af962d4e":{"attributeName":"tRectx0x7","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-12e5.4878eefd7":{"attributeName":"tTextCommonx0x8","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-1b40.07c66cdcc":{"attributeName":"tTextCommonx0x9","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]},"showTitle":{"filters":[]}},"t-rect-35d2.264bebc12":{"attributeName":"tRectx0x10","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-15b3.908a48b51":{"attributeName":"tTextCommonx0x11","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-cb77.da04c396":{"attributeName":"tTextCommonx0x12","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]},"showTitle":{"filters":[]}},"t-rect-9be0.387c87552":{"attributeName":"tRectx0x13","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-5757.a7c8634f8":{"attributeName":"tTextCommonx0x14","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-6566.9363ce752":{"attributeName":"tTextCommonx0x15","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]},"showTitle":{"filters":[]}},"t-rect-8990.92eea6b3e":{"attributeName":"tRectx0x16","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-736d.9b8bb1b1a":{"attributeName":"tTextCommonx0x17","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-a001.422ec353":{"attributeName":"tTextCommonx0x18","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}}};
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
   messageData: [],
   time5: "",
   time4: "",
   time3: "",
   time2: "",
   time1: "",
   text5: "",
   text4: "",
   text3: "",
   text2: "",
   text1: "",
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
tTextCommonx0x0: {
defaultStyle: {
            default: {"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"242px","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"242px","fontSize":"14px","animationName":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"682px","height":"283px","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundColor":"var(--gzt-card-bgc)","borderTopLeftRadius":"12px","borderTopRightRadius":"12px","borderBottomLeftRadius":"12px","borderBottomRightRadius":"12px","box-shadow":"0px 4px 10px 0px rgba(19, 50, 137, 0.3)","position":"unset"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"682px","height":"283px","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundColor":"var(--gzt-card-bgc)","borderTopLeftRadius":"12px","borderTopRightRadius":"12px","borderBottomLeftRadius":"12px","borderBottomRightRadius":"12px","box-shadow":"0px 4px 10px 0px rgba(19, 50, 137, 0.3)","position":"unset"}}}, 
 },
},
tComponentx0x2: {
defaultStyle: {
            default: {"width":"682px","height":"50px","margin":"0 auto","left":"0px","top":"0px","position":"unset"},
            
            },
 default: { 
 
name:"secondTitleLongComponent",
loading:false,
cStyle:{"wrapper":{"default":{"width":"682px","height":"50px","margin":"0 auto","left":"0px","top":"0px","position":"unset"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/secondTitleLong",
componentName:"secondTitleLongComponent",
pageId:"f104322ad10c457fa84bf5a6ae0b5de0",
pageCode:"secondTitleLong", 
 },
},
tTextCommonx0x3: {
defaultStyle: {
            default: {"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"239px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"239px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"}}},
showTitle:true, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"12px","height":"12px","position":"unset","left":"25px","top":"242px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"12px","height":"12px","position":"unset","left":"25px","top":"242px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""}}}, 
 },
},
tTextCommonx0x5: {
defaultStyle: {
            default: {"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"200px","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"200px","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x6: {
defaultStyle: {
            default: {"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"197px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"197px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"}}},
showTitle:true, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"12px","height":"12px","position":"unset","left":"25px","top":"200px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"12px","height":"12px","position":"unset","left":"25px","top":"200px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""}}}, 
 },
},
tTextCommonx0x8: {
defaultStyle: {
            default: {"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"157px","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"157px","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x9: {
defaultStyle: {
            default: {"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"154px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"154px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"}}},
showTitle:true, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"12px","height":"12px","position":"unset","left":"25px","top":"157px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"12px","height":"12px","position":"unset","left":"25px","top":"157px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""}}}, 
 },
},
tTextCommonx0x11: {
defaultStyle: {
            default: {"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"115px","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"115px","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x12: {
defaultStyle: {
            default: {"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"112px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"112px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","animationName":"","cursor":"pointer"}}},
showTitle:true, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"12px","height":"12px","position":"unset","left":"25px","top":"115px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"12px","height":"12px","position":"unset","left":"25px","top":"115px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":""}}}, 
 },
},
tTextCommonx0x14: {
defaultStyle: {
            default: {"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"72px","fontSize":"14px"},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"14px","color":"var(--skin-font-color-80)","position":"unset","left":"583px","top":"72px","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x15: {
defaultStyle: {
            default: {"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"69px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","cursor":"pointer"},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"500px","height":"19px","color":"var(--skin-font-color)","position":"unset","left":"46px","top":"69px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"16px","cursor":"pointer"}}},
showTitle:true, 
 },
},
tRectx0x16: {
defaultStyle: {
            default: {"width":"12px","height":"12px","position":"unset","left":"25px","top":"72px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"12px","height":"12px","position":"unset","left":"25px","top":"72px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-08-13/08ff2682ebf14d9db08ff42087a1bc71.png)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""}}}, 
 },
},
tTextCommonx0x17: {
defaultStyle: {
            default: {"width":"86px","height":"19px","color":"var(--business-theme-light)","position":"unset","left":"572px","top":"22px","fontSize":"14px","textAlign":"right","cursor":"pointer","background":"unset","backgroundClip":"unset"},
            
            },
 default: { 
 
label:"查看更多>>",
editable:false,
cStyle:{"wrapper":{"default":{"width":"86px","height":"19px","color":"var(--business-theme-light)","position":"unset","left":"572px","top":"22px","fontSize":"14px","textAlign":"right","cursor":"pointer","background":"unset","backgroundClip":"unset"}}}, 
 },
},
tTextCommonx0x18: {
defaultStyle: {
            default: {"width":"200px","height":"24px","color":"var(--skin-font-color)","top":"15px","left":"52px","position":"unset","fontSize":"24px","fontWeight":"700"},
            
            },
 default: { 
 
label:"通知公告",
editable:false,
cStyle:{"wrapper":{"default":{"width":"200px","height":"24px","color":"var(--skin-font-color)","top":"15px","left":"52px","position":"unset","fontSize":"24px","fontWeight":"700"}}}, 
 },
},
});
const showMore = () => {
// let url = `${global.moreNews}/sysweb/portal/index.htl?pkid=4fe5a000-0348-47d8-9ab7-ad3ba75fe667&catalogcode=public`;

// let user = localStorage.getItem('lastUserId');

// if (user === 'admin') {
//   url = url + '&admin=1';
// }

// window.open(url);

global.dialogName = 'gztLeftMessagesDialogComponent'
};
const showDetail = (index) => {
let metadataid = state.messageData[index].METADATAID;
let url = `${global.brainBaseUrl}/sysweb/portal/index.htl?pkid=588b54b1-ec2e-4a2f-8666-ca907a2239f1&metadataid=${metadataid}&catalogcode=public`;
window.open(url);
};
const onSocket = () => {
rootData.rootOn('rootSocket:change', (data) =>{
    if (data.type === 'refreshNoticeList') {
      apiRegistry.getMessage.request();
    }
});
};
const onclick1755076835314 = () => {
// 执行自定义方法
showMore();
};
const onclick1760438770740 = () => {
// 执行自定义方法
showDetail(0);
};
const onclick1760439155295 = () => {
// 执行自定义方法
showDetail(1);
};
const onclick1760439169032 = () => {
// 执行自定义方法
showDetail(2);
};
const onclick1760439185845 = () => {
// 执行自定义方法
showDetail(3);
};
const onclick1760439195800 = () => {
// 执行自定义方法
showDetail(4);
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getMessage: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: true, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"random":"11","pageSize":"5","pageNum":"1","interfaceId":"320af2922a0cd934d214010004c9e163"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"random":"11","pageSize":"5","pageNum":"1","interfaceId":"320af2922a0cd934d214010004c9e163"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"random":"11","pageSize":"5","pageNum":"1","interfaceId":"320af2922a0cd934d214010004c9e163"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getMessage'] = res.data;
                
     console.log(res);
if (res.data && res.data.data && res.data.data.length) {

  state.messageData = res.data?.data;
  for (let i = 0; i < 4; i++) {
    const index = i + 1;
    state[`text${index}`] = res.data?.data[i]?.NTITLE || '';
    state[`time${index}`] = res.data?.data[i]?.PUB_TIME?.slice(0, 10) || '';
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
 function handleWindowResize() {
                            setPageScale('t-l-c-gztLeftNotice', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
onSocket();
onMounted(() => {
setPageScale('t-l-c-gztLeftNotice', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tTextCommonx0x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x0.default, componentState.tTextCommonx0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tComponentx0x2ComputedData = computed(() => _.merge({}, componentState.tComponentx0x2.default, componentState.tComponentx0x2?.[state.screenSize]));

 const tTextCommonx0x3ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x3.default, componentState.tTextCommonx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tTextCommonx0x5ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x5.default, componentState.tTextCommonx0x5?.[state.screenSize]));

 const tTextCommonx0x6ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6.default, componentState.tTextCommonx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tTextCommonx0x8ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x8.default, componentState.tTextCommonx0x8?.[state.screenSize]));

 const tTextCommonx0x9ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x9.default, componentState.tTextCommonx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tTextCommonx0x11ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x11.default, componentState.tTextCommonx0x11?.[state.screenSize]));

 const tTextCommonx0x12ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x12.default, componentState.tTextCommonx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tTextCommonx0x14ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x14.default, componentState.tTextCommonx0x14?.[state.screenSize]));

 const tTextCommonx0x15ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x15.default, componentState.tTextCommonx0x15?.[state.screenSize]));

 const tRectx0x16ComputedData = computed(() => _.merge({}, componentState.tRectx0x16.default, componentState.tRectx0x16?.[state.screenSize]));

 const tTextCommonx0x17ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x17.default, componentState.tTextCommonx0x17?.[state.screenSize]));

 const tTextCommonx0x18ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x18.default, componentState.tTextCommonx0x18?.[state.screenSize]));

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
tTextCommonx0x0ComputedData,
tRectx0x1ComputedData,
tComponentx0x2ComputedData,
tTextCommonx0x3ComputedData,
tRectx0x4ComputedData,
tTextCommonx0x5ComputedData,
tTextCommonx0x6ComputedData,
tRectx0x7ComputedData,
tTextCommonx0x8ComputedData,
tTextCommonx0x9ComputedData,
tRectx0x10ComputedData,
tTextCommonx0x11ComputedData,
tTextCommonx0x12ComputedData,
tRectx0x13ComputedData,
tTextCommonx0x14ComputedData,
tTextCommonx0x15ComputedData,
tRectx0x16ComputedData,
tTextCommonx0x17ComputedData,
tTextCommonx0x18ComputedData,
onclick1760439195800,
onclick1760439185845,
onclick1760439169032,
onclick1760439155295,
onclick1760438770740,
onclick1755076835314,
};
},
};
