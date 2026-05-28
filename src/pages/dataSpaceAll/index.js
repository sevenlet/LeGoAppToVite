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
`<div id="t-l-c-dataSpaceAll" class="t-l-c-dataSpaceAll" >` +
`<t-rect id="t-rect-7b90.bcf56ee0a" class="dataSpaceAll-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-a7b4.7268370cb" class="dataSpaceAll-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-cad6.8dac5df63" class="dataSpaceAll-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-component id="t-component-a35e.5e9cc820a" class="dataSpaceAll-t-component-0-3"  :name="tComponentx0x3ComputedData.name" :c-style="tComponentx0x3ComputedData.cStyle" :src="tComponentx0x3ComputedData.src" :component-name="tComponentx0x3ComputedData.componentName">` +
`</t-component>` +
`<t-component id="t-component-b21a.74793cd37" class="dataSpaceAll-t-component-0-4"  :name="tComponentx0x4ComputedData.name" :c-style="tComponentx0x4ComputedData.cStyle" :src="tComponentx0x4ComputedData.src" :component-name="tComponentx0x4ComputedData.componentName">` +
`</t-component>` +
`<t-component id="t-component-a230.d0a99af16" class="dataSpaceAll-t-component-0-5"  :name="tComponentx0x5ComputedData.name" :c-style="tComponentx0x5ComputedData.cStyle" :src="tComponentx0x5ComputedData.src" :component-name="tComponentx0x5ComputedData.componentName">` +
`</t-component>` +
`<t-text-common id="t-text-common-89a1.d6b56f904" class="dataSpaceAll-t-text-common-0-6"  :label="tTextCommonx0x6ComputedData.label" :editable="tTextCommonx0x6ComputedData.editable" :c-style="tTextCommonx0x6ComputedData.cStyle" @click="onclick1755574067862">` +
`</t-text-common>` +
`<t-rect v-if="state.showBrainPanel === true" id="t-rect-6078.126d13f6e" class="dataSpaceAll-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.showBrainPanel === false" id="t-rect-acd7.6d62920f" class="dataSpaceAll-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.showBrainPanel === true" id="t-rect-ae40.6ddb9d129" class="dataSpaceAll-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common v-if="state.showBrainPanel === true" id="t-text-common-282a.307971f42" class="dataSpaceAll-t-text-common-0-10"  :label="tTextCommonx0x10ComputedData.label" :editable="tTextCommonx0x10ComputedData.editable" :c-style="tTextCommonx0x10ComputedData.cStyle" @click="onclick1755574433937">` +
`</t-text-common>` +
`<t-text-common v-if="state.showBrainPanel === true" id="t-text-common-d7c8.300aba8b1" class="dataSpaceAll-t-text-common-0-11"  :label="tTextCommonx0x11ComputedData.label" :editable="tTextCommonx0x11ComputedData.editable" :c-style="tTextCommonx0x11ComputedData.cStyle" @click="onclick1755574418366">` +
`</t-text-common>` +
`<t-text-common v-if="state.showBrainPanel === true" id="t-text-common-21a0.5a1bd944e" class="dataSpaceAll-t-text-common-0-12"  :label="tTextCommonx0x12ComputedData.label" :editable="tTextCommonx0x12ComputedData.editable" :c-style="tTextCommonx0x12ComputedData.cStyle" @click="onclick1755574335640">` +
`</t-text-common>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-rect-7b90.bcf56ee0a":{"attributeName":"tRectx0x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-a7b4.7268370cb":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-cad6.8dac5df63":{"attributeName":"tRectx0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-component-a35e.5e9cc820a":{"attributeName":"tComponentx0x3","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-component-b21a.74793cd37":{"attributeName":"tComponentx0x4","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-component-a230.d0a99af16":{"attributeName":"tComponentx0x5","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-text-common-89a1.d6b56f904":{"attributeName":"tTextCommonx0x6","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-6078.126d13f6e":{"attributeName":"tRectx0x7","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-acd7.6d62920f":{"attributeName":"tRectx0x8","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-ae40.6ddb9d129":{"attributeName":"tRectx0x9","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-282a.307971f42":{"attributeName":"tTextCommonx0x10","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-d7c8.300aba8b1":{"attributeName":"tTextCommonx0x11","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-21a0.5a1bd944e":{"attributeName":"tTextCommonx0x12","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}}};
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
   guan: "/department-sharing-platform-base/#/iframe?menuUrl=http://10.158.15.58:7777/dsm-micro-app/%23/dsmlayout/model-design-list?INSTANCE_AUDIT=INSTANCE%26MODEL_TYPE=READONLY%26treeRootID=08ebec5d58ba44c98b2667f05568cf8c",
   yong: "/department-sharing-platform-base/#/iframe?menuUrl=http://10.158.15.58:7777/ou/ou/main-ou",
   cha: "/department-sharing-platform-base/#/homelayout/home",
   showBrainPanel: false,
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
            default: {"width":"1920px","height":"1080px","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-data-all-bg-new)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1920px","height":"1080px","left":"0px","top":"0px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-data-all-bg-new)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"457px","height":"1069px","position":"unset","left":"0px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-left-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"457px","height":"1069px","position":"unset","left":"0px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-left-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"457px","height":"1069px","position":"unset","left":"1460px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-right-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"457px","height":"1069px","position":"unset","left":"1460px","top":"5px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundImage":"var(--t-right-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","pointerEvents":"none","animationName":""}}}, 
 },
},
tComponentx0x3: {
defaultStyle: {
            default: {"width":"432px","height":"908px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"30px","top":"86px","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(10deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationName":"customf96bc53a86538","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"normal"},
            
            },
 default: { 
 
name:"dataSpaceLeftIndexComponent",
cStyle:{"wrapper":{"default":{"width":"432px","height":"908px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"30px","top":"86px","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(10deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      ","animationName":"customf96bc53a86538","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"normal"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/dataSpaceLeftIndex",
componentName:"dataSpaceLeftIndexComponent", 
 },
},
tComponentx0x4: {
defaultStyle: {
            default: {"width":"432px","height":"908px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"1460px","top":"86px","animationName":"custom274b9268df633","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"reverse","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(-10deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
name:"dataSpaceRightIndexComponent",
cStyle:{"wrapper":{"default":{"width":"432px","height":"908px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"1460px","top":"86px","animationName":"custom274b9268df633","animationDuration":"1s","animationTimingFunction":"linear","animationDelay":"0s","animationIterationCount":"1","animationDirection":"reverse","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(-10deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(0deg) skewY(0deg)\n      "}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/dataSpaceRightIndex",
componentName:"dataSpaceRightIndexComponent", 
 },
},
tComponentx0x5: {
defaultStyle: {
            default: {"width":"907px","height":"810px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"506.5px","top":"120px"},
            
            },
 default: { 
 
name:"dataSpaceIndexNewComponent",
cStyle:{"wrapper":{"default":{"width":"907px","height":"810px","margin":"0 auto","backgroundColor":"rgba(0,0,0,0)","position":"unset","left":"506.5px","top":"120px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/dataSpaceIndexNew",
componentName:"dataSpaceIndexNewComponent", 
 },
},
tTextCommonx0x6: {
defaultStyle: {
            default: {"width":"140px","height":"30px","color":"var(--t-text)","left":"1745px","top":"44px","fontFamily":"优设标题黑","fontSize":"30px","lineHeight":"30px","cursor":"pointer"},
            
            },
 default: { 
 
label:"赋能大脑",
editable:false,
cStyle:{"wrapper":{"default":{"width":"140px","height":"30px","color":"var(--t-text)","left":"1745px","top":"44px","fontFamily":"优设标题黑","fontSize":"30px","lineHeight":"30px","cursor":"pointer"}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"38px","height":"28px","position":"unset","left":"1850px","top":"48px","backgroundImage":"","-webkit-mask-image":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-13/c3836e23400d4aeb814c01e024e93f11.png)","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"38px 28px","-webkit-mask-size":"cover","backgroundPosition":"50% 50%","-webkit-mask-position":"","backgroundColor":"var(--t-qyxz-text-color)","cursor":"pointer","pointerEvents":"none","animationName":"","transform":"rotateZ(180deg)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"38px","height":"28px","position":"unset","left":"1850px","top":"48px","backgroundImage":"","-webkit-mask-image":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-13/c3836e23400d4aeb814c01e024e93f11.png)","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"38px 28px","-webkit-mask-size":"cover","backgroundPosition":"50% 50%","-webkit-mask-position":"","backgroundColor":"var(--t-qyxz-text-color)","cursor":"pointer","pointerEvents":"none","animationName":"","transform":"rotateZ(180deg)"}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"38px","height":"28px","position":"unset","left":"1850px","top":"43px","backgroundImage":"","-webkit-mask-image":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-13/c3836e23400d4aeb814c01e024e93f11.png)","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"38px 28px","-webkit-mask-size":"cover","backgroundPosition":"50% 50%","-webkit-mask-position":"","backgroundColor":"var(--t-qyxz-text-color)","cursor":"pointer","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"38px","height":"28px","position":"unset","left":"1850px","top":"43px","backgroundImage":"","-webkit-mask-image":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-13/c3836e23400d4aeb814c01e024e93f11.png)","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"38px 28px","-webkit-mask-size":"cover","backgroundPosition":"50% 50%","-webkit-mask-position":"","backgroundColor":"var(--t-qyxz-text-color)","cursor":"pointer","pointerEvents":"none"}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"110px","height":"134px","position":"unset","left":"1748px","top":"82px","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderTopLeftRadius":"8px","borderTopRightRadius":"8px","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"110px","height":"134px","position":"unset","left":"1748px","top":"82px","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","borderTopLeftRadius":"8px","borderTopRightRadius":"8px","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px"}},"dropdownItem":{"hover":{"borderTopLeftRadius":"8px","borderTopRightRadius":"8px","borderBottomLeftRadius":"8px","borderBottomRightRadius":"8px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","backgroundColor":"var(--t-select-fill-bg)"}}}, 
 },
},
tTextCommonx0x10: {
defaultStyle: {
            default: {"width":"110px","height":"32px","color":"var(--t-text)","fontSize":"18px","textAlign":"center","position":"unset","left":"1748px","top":"93px","lineHeight":"32px"},
            
            },
 default: { 
 
label:"我要管",
editable:false,
cStyle:{"wrapper":{"default":{"width":"110px","height":"32px","color":"var(--t-text)","fontSize":"18px","textAlign":"center","position":"unset","left":"1748px","top":"93px","lineHeight":"32px"},"hover":{"color":"var(--business-text-hover)","cursor":"pointer"}}}, 
 },
},
tTextCommonx0x11: {
defaultStyle: {
            default: {"width":"110px","height":"32px","color":"var(--t-text)","fontSize":"18px","textAlign":"center","position":"unset","left":"1748px","top":"134px","animationName":"","lineHeight":"32px"},
            
            },
 default: { 
 
label:"我要用",
editable:false,
cStyle:{"wrapper":{"default":{"width":"110px","height":"32px","color":"var(--t-text)","fontSize":"18px","textAlign":"center","position":"unset","left":"1748px","top":"134px","animationName":"","lineHeight":"32px"},"hover":{"color":"var(--business-text-hover)","cursor":"pointer"}}}, 
 },
},
tTextCommonx0x12: {
defaultStyle: {
            default: {"width":"110px","height":"32px","color":"var(--t-text)","fontSize":"18px","textAlign":"center","position":"unset","left":"1748px","top":"174px","animationName":"","lineHeight":"32px"},
            
            },
 default: { 
 
label:"我要查",
editable:false,
cStyle:{"wrapper":{"default":{"width":"110px","height":"32px","color":"var(--t-text)","fontSize":"18px","textAlign":"center","position":"unset","left":"1748px","top":"174px","animationName":"","lineHeight":"32px"},"hover":{"color":"var(--business-text-hover)","cursor":"pointer"}}}, 
 },
},
});
const loopPop = () => {
const data = ['dataConvergencePopComponent', 'allBusinessPopComponent', 'instrumentedDiaPopComponent', 'allApplicationPopComponent', 'fullDirectionalServicePopComponent', 'realTimePopComponent'];

global.showPop = false;
// global.isLoop = true;
let currentIndex = 0;
// 定义函数用于更新变量状态
function updateSelection() {
    global.showPop = true;
    // 将当前索引对应的变量设为 true，其余设为 false
    switch (currentIndex) {
        case 0:
            global.showPopComponent = data[0];
            break;
        case 1:
            global.showPopComponent = data[1];
            break;
        case 2:
            global.showPopComponent = data[2];
            break;
        case 3:
            global.showPopComponent = data[3];
            break;
        case 4:
            global.showPopComponent = data[4];
            break;
        case 5:
            global.showPopComponent = data[5];
            break;

    }
    //弹窗显示10s后关闭
    setTimeout(function(){
       global.showPopComponent = null;
    },15*1000)
    // 更新索引
    currentIndex = (currentIndex + 1) % 6;
    console.log(currentIndex, '当前索引');
}
// 初始调用一次更新函数
// updateSelection();
// 每隔 30 秒调用一次更新函数
global.loopId = '';
if (global.isSetLoop) {
    global.loopId = setInterval(updateSelection, 30 * 1000);
} else {
    clearInterval(global.loopId);
}
};
const getToTime = () => {
// 创建一个新的Date对象，它默认包含当前的日期和时间
const currentDate = new Date();

// 获取年份（注意：getFullYear()返回的是四位数的年份）
const year = currentDate.getFullYear();

// 获取月份（注意：getMonth()返回的月份是从0开始的，所以1月是0，12月是11）
const month = currentDate.getMonth() + 1; // 加1以得到正确的月份数字

// 获取日期（即几号）
const day = currentDate.getDate();

// 如果你想要以特定的格式输出日期，比如YYYY-MM-DD，你可以这样做：
global.toDayTime = '截至' + year + '-' +
  (month < 10 ? '0' + month : month) + '-' +
  (day < 10 ? '0' + day : day);
global.toMonthTime = year + '-' +
  (month < 10 ? '0' + month : month) + '-' +
  (day < 10 ? '0' + day : day);

};
const clearLoop = () => {
if (global.loopId) {
  clearInterval(global.loopId);
}
};
const initBrainUrl = () => {

state.guan = `/department-sharing-platform-base/#/iframe?menuUrl=${global.brainBaseUrl}/dsm-micro-app/%23/dsmlayout/model-design-list?INSTANCE_AUDIT=INSTANCE%26MODEL_TYPE=READONLY%26treeRootID=08ebec5d58ba44c98b2667f05568cf8c`
state.yong = `/department-sharing-platform-base/#/iframe?menuUrl=${global.brainBaseUrl}/ou/ou/main-ou`
state.cha = `/department-sharing-platform-base/#/homelayout/home`


state.cha = `${global.brainBaseUrl}${state.cha}`;
state.guan = `${global.brainBaseUrl}${state.guan}`;
state.yong = `${global.brainBaseUrl}${state.yong}`;

};
const handleBrain = () => {
state.showBrainPanel = !state.showBrainPanel;
};
const handleBrainSelect = (url) => {
window.open(url);

state.showBrainPanel = false;
};
const onclick1755574067862 = () => {
// 执行自定义方法
handleBrain();
};
const onclick1755574335640 = () => {
// 执行自定义方法
handleBrainSelect(state.cha);
};
const onclick1755574418366 = () => {
// 执行自定义方法
handleBrainSelect(state.yong);
};
const onclick1755574433937 = () => {
// 执行自定义方法
handleBrainSelect(state.guan);
};let apiRegistry = {}; 

 function handleWindowResize() {
                            setPageScale('t-l-c-dataSpaceAll', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
getToTime();
// 执行自定义方法
loopPop();
// 执行自定义方法
initBrainUrl();
onUnmounted(() => {
// 页面离开时的操作
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'isSetLoop',
                    value:false,
                    data: {
                      isSetLoop: false
                    },
                  });
// 执行自定义方法
clearLoop();
});
onMounted(() => {
setPageScale('t-l-c-dataSpaceAll', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
 const tRectx0x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x0.default, componentState.tRectx0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tComponentx0x3ComputedData = computed(() => _.merge({}, componentState.tComponentx0x3.default, componentState.tComponentx0x3?.[state.screenSize]));

 const tComponentx0x4ComputedData = computed(() => _.merge({}, componentState.tComponentx0x4.default, componentState.tComponentx0x4?.[state.screenSize]));

 const tComponentx0x5ComputedData = computed(() => _.merge({}, componentState.tComponentx0x5.default, componentState.tComponentx0x5?.[state.screenSize]));

 const tTextCommonx0x6ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x6.default, componentState.tTextCommonx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tTextCommonx0x10ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x10.default, componentState.tTextCommonx0x10?.[state.screenSize]));

 const tTextCommonx0x11ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x11.default, componentState.tTextCommonx0x11?.[state.screenSize]));

 const tTextCommonx0x12ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x12.default, componentState.tTextCommonx0x12?.[state.screenSize]));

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
tComponentx0x3ComputedData,
tComponentx0x4ComputedData,
tComponentx0x5ComputedData,
tTextCommonx0x6ComputedData,
tRectx0x7ComputedData,
tRectx0x8ComputedData,
tRectx0x9ComputedData,
tTextCommonx0x10ComputedData,
tTextCommonx0x11ComputedData,
tTextCommonx0x12ComputedData,
onclick1755574067862,
onclick1755574433937,
onclick1755574418366,
onclick1755574335640,
};
},
};
