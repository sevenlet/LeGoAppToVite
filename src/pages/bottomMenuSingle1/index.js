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

import { TRect, TTabs } from '@ths/design';
export default {components: {
  TRect,
  TTabs,
},


template: 
`<div id="t-l-c-bottomMenuSingle1" class="t-l-c-bottomMenuSingle1" >` +
`<t-rect id="t-rect-9d12.1d1d2a0b2" class="bottomMenuSingle-t-rect-0-0"  :tip="componentState.tRectx0x0.tip" label="" :active="componentState.tRectx0x0.active" :c-style="componentState.tRectx0x0.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data14.isActive === false" id="t-rect-5b90.ae677e9ba" class="bottomMenuSingle-t-rect-0-1"  :tip="componentState.tRectx0x1.tip" :label="state.menuList.data14.text" :active="componentState.tRectx0x1.active" :c-style="componentState.tRectx0x1.cStyle" @click="onclick1739261028622">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data14.isActive === true" id="t-rect-5b24.ddcf6fa67" class="bottomMenuSingle-t-rect-0-2"  :tip="componentState.tRectx0x2.tip" :label="state.menuList.data14.text" :active="componentState.tRectx0x2.active" :c-style="componentState.tRectx0x2.cStyle" @click="onclick1739261048933">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data12.isActive === false" id="t-rect-b43e.4b6a54464" class="bottomMenuSingle-t-rect-0-3"  :tip="componentState.tRectx0x3.tip" :label="state.menuList.data12.text" :active="componentState.tRectx0x3.active" :c-style="componentState.tRectx0x3.cStyle" @click="onclick1739261084073">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data12.isActive === true" id="t-rect-957a.589b0a9ad" class="bottomMenuSingle-t-rect-0-4"  :tip="componentState.tRectx0x4.tip" :label="state.menuList.data12.text" :active="componentState.tRectx0x4.active" :c-style="componentState.tRectx0x4.cStyle" @click="onclick1739261099702">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data10.isActive === false" id="t-rect-998c.73e9741f6" class="bottomMenuSingle-t-rect-0-5"  :tip="componentState.tRectx0x5.tip" :label="state.menuList.data10.text" :active="componentState.tRectx0x5.active" :c-style="componentState.tRectx0x5.cStyle" @mouseenter="onmouseenter1739255926351" @mouseleave="onmouseleave1739255988115" @click="onclick1739261419314">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data10.isActive === true" id="t-rect-156d.961e5f97c" class="bottomMenuSingle-t-rect-0-6"  :tip="componentState.tRectx0x6.tip" :label="state.menuList.data10.text" :active="componentState.tRectx0x6.active" :c-style="componentState.tRectx0x6.cStyle" @mouseenter="onmouseenter1739261276226_0_0" @mouseleave="onmouseleave1739261276226_0_1" @click="onclick1739261434278">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data8.isActive === false" id="t-rect-96b8.c8e706c24" class="bottomMenuSingle-t-rect-0-7"  :tip="componentState.tRectx0x7.tip" :label="state.menuList.data8.text" :active="componentState.tRectx0x7.active" :c-style="componentState.tRectx0x7.cStyle" @click="onclick1739261552087">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data8.isActive === true" id="t-rect-4db7.9ba6bdb7f" class="bottomMenuSingle-t-rect-0-8"  :tip="componentState.tRectx0x8.tip" :label="state.menuList.data8.text" :active="componentState.tRectx0x8.active" :c-style="componentState.tRectx0x8.cStyle" @click="onclick1739261566403">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data6.isActive === false" id="t-rect-ddf0.76a91d001" class="bottomMenuSingle-t-rect-0-9"  :tip="componentState.tRectx0x9.tip" :label="state.menuList.data6.text" :active="componentState.tRectx0x9.active" :c-style="componentState.tRectx0x9.cStyle" @click="onclick1739261663457">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data6.isActive === true" id="t-rect-b98e.ed2ce2f7d" class="bottomMenuSingle-t-rect-0-10"  :tip="componentState.tRectx0x10.tip" :label="state.menuList.data6.text" :active="componentState.tRectx0x10.active" :c-style="componentState.tRectx0x10.cStyle" @click="onclick1739261683646_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data4.isActive === false" id="t-rect-d7f9.fd771a718" class="bottomMenuSingle-t-rect-0-11"  :tip="componentState.tRectx0x11.tip" :label="state.menuList.data4.text" :active="componentState.tRectx0x11.active" :c-style="componentState.tRectx0x11.cStyle" @click="onclick1739261819696">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data4.isActive === true" id="t-rect-e2d7.6249b5ba" class="bottomMenuSingle-t-rect-0-12"  :tip="componentState.tRectx0x12.tip" :label="state.menuList.data4.text" :active="componentState.tRectx0x12.active" :c-style="componentState.tRectx0x12.cStyle" @click="onclick1739261847660_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data2.isActive === false" id="t-rect-0474.9d1b391a5" class="bottomMenuSingle-t-rect-0-13"  :tip="componentState.tRectx0x13.tip" :label="state.menuList.data2.text" :active="componentState.tRectx0x13.active" :c-style="componentState.tRectx0x13.cStyle" @click="onclick1739261999845">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data2.isActive === true" id="t-rect-cab2.a1c2e4463" class="bottomMenuSingle-t-rect-0-14"  :tip="componentState.tRectx0x14.tip" :label="state.menuList.data2.text" :active="componentState.tRectx0x14.active" :c-style="componentState.tRectx0x14.cStyle" @click="onclick1739262016032_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data1.isActive === false" id="t-rect-78b4.bd0244839" class="bottomMenuSingle-t-rect-0-15"  :tip="componentState.tRectx0x15.tip" :label="state.menuList.data1.text" :active="componentState.tRectx0x15.active" :c-style="componentState.tRectx0x15.cStyle" @mouseenter="onmouseenter1739259612225" @mouseleave="onmouseleave1739259627281" @click="onclick1739262533653">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data1.isActive === true" id="t-rect-e437.bd1b02eff" class="bottomMenuSingle-t-rect-0-16"  :tip="componentState.tRectx0x16.tip" :label="state.menuList.data1.text" :active="componentState.tRectx0x16.active" :c-style="componentState.tRectx0x16.cStyle" @mouseenter="onmouseenter1739262547826_0_0" @mouseleave="onmouseleave1739262547826_0_1" @click="onclick1739262547826_0_2">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data3.isActive === false" id="t-rect-6211.6dfc93282" class="bottomMenuSingle-t-rect-0-17"  :tip="componentState.tRectx0x17.tip" :label="state.menuList.data3.text" :active="componentState.tRectx0x17.active" :c-style="componentState.tRectx0x17.cStyle" @click="onclick1739263448982">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data3.isActive === true" id="t-rect-6942.b8aece9c8" class="bottomMenuSingle-t-rect-0-18"  :tip="componentState.tRectx0x18.tip" :label="state.menuList.data3.text" :active="componentState.tRectx0x18.active" :c-style="componentState.tRectx0x18.cStyle" @click="onclick1739263462065">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data5.isActive === false" id="t-rect-81c3.de9cb3b55" class="bottomMenuSingle-t-rect-0-19"  :tip="componentState.tRectx0x19.tip" :label="state.menuList.data5.text" :active="componentState.tRectx0x19.active" :c-style="componentState.tRectx0x19.cStyle" @click="onclick1739263577686">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data5.isActive === true" id="t-rect-2e2f.51651f2b6" class="bottomMenuSingle-t-rect-0-20"  :tip="componentState.tRectx0x20.tip" :label="state.menuList.data5.text" :active="componentState.tRectx0x20.active" :c-style="componentState.tRectx0x20.cStyle" @click="onclick1739263586641_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data7.isActive === false" id="t-rect-aeff.61bc4ed09" class="bottomMenuSingle-t-rect-0-21"  :tip="componentState.tRectx0x21.tip" :label="state.menuList.data7.text" :active="componentState.tRectx0x21.active" :c-style="componentState.tRectx0x21.cStyle" @click="onclick1739263716948">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data7.isActive === true" id="t-rect-e7ae.e2e17ae41" class="bottomMenuSingle-t-rect-0-22"  :tip="componentState.tRectx0x22.tip" :label="state.menuList.data7.text" :active="componentState.tRectx0x22.active" :c-style="componentState.tRectx0x22.cStyle" @click="onclick1739263733129_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data9.isActive === false" id="t-rect-3e0e.9f01b42b1" class="bottomMenuSingle-t-rect-0-23"  :tip="componentState.tRectx0x23.tip" :label="state.menuList.data9.text" :active="componentState.tRectx0x23.active" :c-style="componentState.tRectx0x23.cStyle" @click="onclick1739264874414">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data9.isActive === true" id="t-rect-b009.5b80a1572" class="bottomMenuSingle-t-rect-0-24"  :tip="componentState.tRectx0x24.tip" :label="state.menuList.data9.text" :active="componentState.tRectx0x24.active" :c-style="componentState.tRectx0x24.cStyle" @click="onclick1739264887369_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data11.isActive === false" id="t-rect-024d.166932bd" class="bottomMenuSingle-t-rect-0-25"  :tip="componentState.tRectx0x25.tip" :label="state.menuList.data11.text" :active="componentState.tRectx0x25.active" :c-style="componentState.tRectx0x25.cStyle" @click="onclick1739265027340">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data11.isActive === true" id="t-rect-66b7.3792ac907" class="bottomMenuSingle-t-rect-0-26"  :tip="componentState.tRectx0x26.tip" :label="state.menuList.data11.text" :active="componentState.tRectx0x26.active" :c-style="componentState.tRectx0x26.cStyle" @click="onclick1739265043843_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data13.isActive === false" id="t-rect-8675.0c6d968be" class="bottomMenuSingle-t-rect-0-27"  :tip="componentState.tRectx0x27.tip" :label="state.menuList.data13.text" :active="componentState.tRectx0x27.active" :c-style="componentState.tRectx0x27.cStyle" @click="onclick1739265152122">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data13.isActive === true" id="t-rect-7757.1d8fa4457" class="bottomMenuSingle-t-rect-0-28"  :tip="componentState.tRectx0x28.tip" :label="state.menuList.data13.text" :active="componentState.tRectx0x28.active" :c-style="componentState.tRectx0x28.cStyle" @click="onclick1739265167394_0_0">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data15.isActive === false" id="t-rect-0466.791830d0b" class="bottomMenuSingle-t-rect-0-29"  :tip="componentState.tRectx0x29.tip" :label="state.menuList.data15.text" :active="componentState.tRectx0x29.active" :c-style="componentState.tRectx0x29.cStyle" @click="onclick1739265424400">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data15.isActive === true" id="t-rect-a7de.3d5cb9e2f" class="bottomMenuSingle-t-rect-0-30"  :tip="componentState.tRectx0x30.tip" :label="state.menuList.data15.text" :active="componentState.tRectx0x30.active" :c-style="componentState.tRectx0x30.cStyle" @click="onclick1739265445540_0_0">` +
`</t-rect>` +
`<t-tabs v-if="state.menuList.data10.dropdownState === true" id="t-tabs-27e3.253974f63" class="bottomMenuSingle-t-tabs-0-31"  :data="state.shjMenuList" active-tab="work" tab-position-extend="right" :stretch="componentState.tTabsx0x31.stretch" :c-style="componentState.tTabsx0x31.cStyle" @mouseleave="onmouseleave1739256007098" @mouseenter="onmouseenter1739256047060">` +
`</t-tabs>` +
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
shjDropdownState: false,
hyfsDropdownState: false,
glActive: true,
dqhjActive: false,
shjActive: false,
trhjActive: false,
hyhjActive: false,
gfjgActive: false,
zrstActive: false,
hyfsActive: false,
yjglActive: false,
jxzfActive: false,
xftsActive: false,
lyxcActive: false,
flfgActive: false,
dcdbActive: false,
ghhpActive: false,
shjMenuList: [{"label":"地表水","name":"dbs"},{"label":"饮用水源地","name":"yysyd"},{"label":"水功能区","name":"sgnq"},{"label":"黑臭水体","name":"hcst"},{"label":"实时监测","name":"ssjc"},{"label":"环境专题","name":"hjzt"}],
menuList: {"data1":{"text":"核与辐射","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data2":{"text":"自然生态","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data3":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data4":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data5":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data6":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data7":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data8":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data9":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data10":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data11":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data12":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data13":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data14":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data15":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false},"data16":{"text":"","defaultImg":"","activeImg":"","dropdownState":false,"subMenu":[],"isActive":false}},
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
defaultStyle: {"width":"1919px","height":"139px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"0px","top":"-6px","backgroundImage":"var(--t-bottom-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 100%","-webkit-mask-position":"","pointerEvents":"none"},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"1919px","height":"139px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"0px","top":"-6px","backgroundImage":"var(--t-bottom-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 100%","-webkit-mask-position":"","pointerEvents":"none"}}},
},
tRectx0x1: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"44px","top":"-13px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer"},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"44px","top":"-13px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer"},"hover":{"backgroundImage":"var(--t-bottom-menu-gl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x2: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"44px","top":"-13px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","box-shadow":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"44px","top":"-13px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","box-shadow":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x3: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-17px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-17px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-dqhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x4: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-17px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-17px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x5: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-shj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x6: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x7: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"423px","top":"-24px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"423px","top":"-24px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-trhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x8: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"423px","top":"-24px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"423px","top":"-24px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x9: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"542px","top":"-33px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"542px","top":"-33px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-hyhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x10: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"542px","top":"-33px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"542px","top":"-33px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x11: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"667px","top":"-35px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"667px","top":"-35px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-gfjg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x12: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"667px","top":"-35px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"667px","top":"-35px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x13: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-zrst-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x14: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x15: {
defaultStyle: {"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"919px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"919px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-heyf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x16: {
defaultStyle: {"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"919px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"919px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x17: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1044px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1044px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-yjgl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x18: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1044px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1044px","top":"-38px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x19: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1171px","top":"-34px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1171px","top":"-34px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x20: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1171px","top":"-34px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1171px","top":"-34px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x21: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1293px","top":"-28px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1293px","top":"-28px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-xfts-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x22: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1293px","top":"-28px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1293px","top":"-28px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x23: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1421px","top":"-25px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1421px","top":"-25px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-lyxc-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x24: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1421px","top":"-25px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1421px","top":"-25px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x25: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-fzfg-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1541px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-fzfg-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1541px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-fzfg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x26: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-fzfg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1541px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-fzfg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1541px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-fzfg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x27: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1667px","top":"-14px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1667px","top":"-14px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-jdkb-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x28: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1667px","top":"-14px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1667px","top":"-14px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tRectx0x29: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1792px","top":"-8px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1792px","top":"-8px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-ghhp-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}},
},
tRectx0x30: {
defaultStyle: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1792px","top":"-8px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
tip:false,
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1792px","top":"-8px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}},
},
tTabsx0x31: {
defaultStyle: {"width":"144px","height":"228px","left":"263px","top":"-223px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)"},
data:[{"label":"地表水","name":"dbs"},{"label":"饮用水源地","name":"yysyd"},{"label":"水功能区","name":"sgnq"},{"label":"黑臭水体","name":"hcst"},{"label":"实时监测","name":"ssjc"},{"label":"环境专题","name":"hjzt"}],
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"263px","top":"-223px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)"}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}},
},
});
const clickItem = (value) => {
Object.keys(state.menuList).forEach(key =>{
  state.menuList[key].isActive = false
})
state.menuList[value].isActive = true

// const stateMap = {
//   gl: 'glActive',
//   dqhj: 'dqhjActive',
//   shj: 'shjActive',
//   trhj: 'trhjActive',
//   hyhj: 'hyhjActive',
//   gfjg: 'gfjgActive',
//   zrst: 'zrstActive',
//   hyfs: 'hyfsActive',
//   yjgl: 'yjglActive',
//   jxzf: 'jxzfActive',
//   xfts: 'xftsActive',
//   lyxc: 'lyxcActive',
//   flfg: 'flfgActive',
//   dcdb: 'dcdbActive',
//   ghhp: 'ghhpActive'
// };

// // 重置所有状态
// Object.keys(stateMap).forEach(key => {
//   state[menuList][stateMap[key]] = false;
// });

// // 设置当前状态
// if (stateMap[value]) {
//   state[stateMap[value]] = true;
// }
};
const setIcon = () => {
const menuData = []
Object.keys(state.menuList).forEach(key => {
   menuData.push(state.menuList[key])
})
console.log(menuData)
const dom = document.querySelector(`.${global.activeTheme}`);
const menuList = [ 
  'heyf','zrst','yjgl', 'gfjg',
  'jxzf','hyhj','xfts','trhj',
  'lyxc','shj','fzfg','dqhj',
   'jdkb', 'gl','ghhp'
  ]

menuList.forEach((item,index) =>{
  dom.style.setProperty(`--t-bottom-menu-${item}-default`, `url(${menuData[index].defaultImg})`)
  dom.style.setProperty(`--t-bottom-menu-${item}-active`, `url(${menuData[index].activeImg})`)
})
};
const onclick1739261028622 = () => {
// 执行自定义方法
clickItem("data14");
};
const onclick1739261048933 = () => {
// 执行自定义方法
clickItem("data14");
};
const onclick1739261084073 = () => {
// 执行自定义方法
clickItem("data12");
};
const onclick1739261099702 = () => {
// 执行自定义方法
clickItem("data12");
};
const onmouseenter1739255926351 = () => {
// 设置变量值
state.menuList.data10.dropdownState = true;
};
const onmouseleave1739255988115 = () => {
// 设置变量值
state.menuList.data10.dropdownState = false;
};
const onclick1739261419314 = () => {
// 执行自定义方法
clickItem("data10");
};
const onmouseenter1739261276226_0_0 = () => {
// 设置变量值
state.menuList.data10.dropdownState = true;
};
const onmouseleave1739261276226_0_1 = () => {
// 设置变量值
state.shjDropdownState = false;
};
const onclick1739261434278 = () => {
// 执行自定义方法
clickItem("data10");
};
const onclick1739261552087 = () => {
// 执行自定义方法
clickItem("data8");
};
const onclick1739261566403 = () => {
// 执行自定义方法
clickItem("data8");
};
const onclick1739261663457 = () => {
// 执行自定义方法
clickItem("data6");
};
const onclick1739261683646_0_0 = () => {
// 执行自定义方法
clickItem("data6");
};
const onclick1739261819696 = () => {
// 执行自定义方法
clickItem("data4");
};
const onclick1739261847660_0_0 = () => {
// 执行自定义方法
clickItem("data4");
};
const onclick1739261999845 = () => {
// 执行自定义方法
clickItem("data2");
};
const onclick1739262016032_0_0 = () => {
// 执行自定义方法
clickItem("data2");
};
const onmouseenter1739259612225 = () => {
// 设置变量值
state.menuList.data1.dropdownState = true;
};
const onmouseleave1739259627281 = () => {
// 设置变量值
state.menuList.data1.dropdownState = false;
};
const onclick1739262533653 = () => {
// 执行自定义方法
clickItem("data1");
};
const onmouseenter1739262547826_0_0 = () => {
// 设置变量值
state.menuList.data1.dropdownState = true;
};
const onmouseleave1739262547826_0_1 = () => {
// 设置变量值
state.menuList.data1.dropdownState = false;
};
const onclick1739262547826_0_2 = () => {
// 执行自定义方法
clickItem("data1");
};
const onclick1739263448982 = () => {
// 执行自定义方法
clickItem("data3");
};
const onclick1739263462065 = () => {
// 执行自定义方法
clickItem("data3");
};
const onclick1739263577686 = () => {
// 执行自定义方法
clickItem("data5");
};
const onclick1739263586641_0_0 = () => {
// 执行自定义方法
clickItem("data5");
};
const onclick1739263716948 = () => {
// 执行自定义方法
clickItem("data7");
};
const onclick1739263733129_0_0 = () => {
// 执行自定义方法
clickItem("data7");
};
const onclick1739264874414 = () => {
// 执行自定义方法
clickItem("data9");
};
const onclick1739264887369_0_0 = () => {
// 执行自定义方法
clickItem("data9");
};
const onclick1739265027340 = () => {
// 执行自定义方法
clickItem("data11");
};
const onclick1739265043843_0_0 = () => {
// 执行自定义方法
clickItem("data11");
};
const onclick1739265152122 = () => {
// 执行自定义方法
clickItem("data13");
};
const onclick1739265167394_0_0 = () => {
// 执行自定义方法
clickItem("data13");
};
const onclick1739265424400 = () => {
// 执行自定义方法
clickItem("data15");
};
const onclick1739265445540_0_0 = () => {
// 执行自定义方法
clickItem("data15");
};
const onmouseleave1739256007098 = () => {
// 设置变量值
state.menuList.data10.dropdownState = false;
};
const onmouseenter1739256047060 = () => {
// 设置变量值
state.menuList.data10.dropdownState = true;
};
// 接口函数
const getMenuList = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"dee50f8ea76eaf13dc5750b740ad44ff","sss":"FJSTY.OVERVIEW"},}).then((res) => {
     // 成功的操作
     if(res.data.length){
  const arr = res.data.filter(item => item.PARENT === '1a0c3796-f8ba-410c-9d4b-c643a9b606d8').map(item =>{
    return{
      text:item.RES_NAME,
      defaultImg:item.EXT1,
      activeImg: item.EXT2,
      sort: item.SORT,
      isActive:false,
      dropdownState:false,
      subMenu: res.data.filter(i => i.PARENT === item.RES_ID).map(a => {
        return{
          label: a.RES_NAME,
          value: a.RES_ID
        }
      })
    }
  })
  Object.keys(state.menuList).forEach((key,index) => {
    if(index < arr.length){
      state.menuList[key] = arr[index] || {}
    }else{
      state.menuList[key] = {
        text:'',
      defaultImg:'',
      activeImg: '',
      sort: '',
      isActive:false,
       dropdownState:false,
      subMenu: []
      }
    }
    state.menuList[key] = arr[index] || {}
  })
}
setIcon()
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 初始请求，调取接口
getMenuList();
onMounted(() => {
setPageScale('t-l-c-bottomMenuSingle1', global.appScaleMode, 'normal');
window.onresize = () => {
setPageScale('t-l-c-bottomMenuSingle1', global.appScaleMode, 'normal');
};
});
// 页面离开时的操作
onUnmounted(() => {
});
return {
global,
state,
componentState,
onclick1739261028622,
onclick1739261048933,
onclick1739261084073,
onclick1739261099702,
onmouseenter1739255926351,
onmouseleave1739255988115,
onclick1739261419314,
onmouseenter1739261276226_0_0,
onmouseleave1739261276226_0_1,
onclick1739261434278,
onclick1739261552087,
onclick1739261566403,
onclick1739261663457,
onclick1739261683646_0_0,
onclick1739261819696,
onclick1739261847660_0_0,
onclick1739261999845,
onclick1739262016032_0_0,
onmouseenter1739259612225,
onmouseleave1739259627281,
onclick1739262533653,
onmouseenter1739262547826_0_0,
onmouseleave1739262547826_0_1,
onclick1739262547826_0_2,
onclick1739263448982,
onclick1739263462065,
onclick1739263577686,
onclick1739263586641_0_0,
onclick1739263716948,
onclick1739263733129_0_0,
onclick1739264874414,
onclick1739264887369_0_0,
onclick1739265027340,
onclick1739265043843_0_0,
onclick1739265152122,
onclick1739265167394_0_0,
onclick1739265424400,
onclick1739265445540_0_0,
onmouseleave1739256007098,
onmouseenter1739256047060,
};
},
};
