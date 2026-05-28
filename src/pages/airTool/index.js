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

import { TImageBase, TRect, TText } from '@ths/design';
export default {components: {
  TImageBase,
  TRect,
  TText,
},


template: 
`<div id="t-l-c-airTool" class="t-l-c-airTool" >` +
`<t-rect id="t-rect-45af.01032752f" class="airTool-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f3ba.93cf9e9cd" class="airTool-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base id="t-image-base-92aa.488dda203" class="airTool-t-image-base-0-2"  :src="tImageBasex0x2ComputedData.src" :fit="tImageBasex0x2ComputedData.fit" :c-style="tImageBasex0x2ComputedData.cStyle" @click="onclick1743409464277">` +
`</t-image-base>` +
`<t-text id="t-text-1516.e6d52d7f7" class="airTool-t-text-0-3"  :label="tTextx0x3ComputedData.label" :editable="tTextx0x3ComputedData.editable" :c-style="tTextx0x3ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-2c12.d3a33fc31" class="airTool-t-text-0-4"  :label="tTextx0x4ComputedData.label" :editable="tTextx0x4ComputedData.editable" :c-style="tTextx0x4ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-e008.c9cd44427" class="airTool-t-text-0-5"  :label="tTextx0x5ComputedData.label" :editable="tTextx0x5ComputedData.editable" :c-style="tTextx0x5ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-984c.6f6a220f6" class="airTool-t-text-0-6"  :label="tTextx0x6ComputedData.label" :editable="tTextx0x6ComputedData.editable" :c-style="tTextx0x6ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-5bde.850813ac3" class="airTool-t-text-0-7"  :label="tTextx0x7ComputedData.label" :editable="tTextx0x7ComputedData.editable" :c-style="tTextx0x7ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-392d.966a8f4f6" class="airTool-t-text-0-8"  :label="tTextx0x8ComputedData.label" :editable="tTextx0x8ComputedData.editable" :c-style="tTextx0x8ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-16a1.b56e4d49" class="airTool-t-text-0-9"  :label="tTextx0x9ComputedData.label" :editable="tTextx0x9ComputedData.editable" :c-style="tTextx0x9ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-0bb7.44bc3e505" class="airTool-t-text-0-10"  :label="tTextx0x10ComputedData.label" :editable="tTextx0x10ComputedData.editable" :c-style="tTextx0x10ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-abdd.34e5eb83f" class="airTool-t-text-0-11"  :label="tTextx0x11ComputedData.label" :editable="tTextx0x11ComputedData.editable" :c-style="tTextx0x11ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-aeed.7db10eeed" class="airTool-t-text-0-12"  :label="tTextx0x12ComputedData.label" :editable="tTextx0x12ComputedData.editable" :c-style="tTextx0x12ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-0961.fbea645ff" class="airTool-t-text-0-13"  :label="tTextx0x13ComputedData.label" :editable="tTextx0x13ComputedData.editable" :c-style="tTextx0x13ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-990a.7185aae03" class="airTool-t-text-0-14"  :label="tTextx0x14ComputedData.label" :editable="tTextx0x14ComputedData.editable" :c-style="tTextx0x14ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-a771.587e67d8d" class="airTool-t-text-0-15"  :label="global.toolName" :editable="tTextx0x15ComputedData.editable" :c-style="tTextx0x15ComputedData.cStyle">` +
`</t-text>` +
`<t-image-base id="t-image-base-8d27.06004c651" class="airTool-t-image-base-0-16"  :src="tImageBasex0x16ComputedData.src" :fit="tImageBasex0x16ComputedData.fit" :c-style="tImageBasex0x16ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-27e7.7e59010af" class="airTool-t-image-base-0-17"  :src="tImageBasex0x17ComputedData.src" :fit="tImageBasex0x17ComputedData.fit" :c-style="tImageBasex0x17ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-28b5.e5d64edcd" class="airTool-t-image-base-0-18"  :src="tImageBasex0x18ComputedData.src" :fit="tImageBasex0x18ComputedData.fit" :c-style="tImageBasex0x18ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-f475.44667ac9f" class="airTool-t-image-base-0-19"  :src="tImageBasex0x19ComputedData.src" :fit="tImageBasex0x19ComputedData.fit" :c-style="tImageBasex0x19ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-0338.36dd94b22" class="airTool-t-image-base-0-20"  :src="tImageBasex0x20ComputedData.src" :fit="tImageBasex0x20ComputedData.fit" :c-style="tImageBasex0x20ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-42b4.378ee15dd" class="airTool-t-image-base-0-21"  :src="tImageBasex0x21ComputedData.src" :fit="tImageBasex0x21ComputedData.fit" :c-style="tImageBasex0x21ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-8cac.2e6184d7a" class="airTool-t-image-base-0-22"  :src="tImageBasex0x22ComputedData.src" :fit="tImageBasex0x22ComputedData.fit" :c-style="tImageBasex0x22ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-c90e.b04feffff" class="airTool-t-image-base-0-23"  :src="tImageBasex0x23ComputedData.src" :fit="tImageBasex0x23ComputedData.fit" :c-style="tImageBasex0x23ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-e447.37adb20e7" class="airTool-t-image-base-0-24"  :src="tImageBasex0x24ComputedData.src" :fit="tImageBasex0x24ComputedData.fit" :c-style="tImageBasex0x24ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-29cd.906d589a3" class="airTool-t-image-base-0-25"  :src="tImageBasex0x25ComputedData.src" :fit="tImageBasex0x25ComputedData.fit" :c-style="tImageBasex0x25ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-a0e5.3adadff7a" class="airTool-t-image-base-0-26"  :src="tImageBasex0x26ComputedData.src" :fit="tImageBasex0x26ComputedData.fit" :c-style="tImageBasex0x26ComputedData.cStyle">` +
`</t-image-base>` +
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
   isTool: true,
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
            default: {"width":"270px","height":"333px","position":"unset","left":"0px","top":"0px","borderTopLeftRadius":"16px !important","borderTopRightRadius":"16px !important","borderBottomLeftRadius":"16px","borderBottomRightRadius":"16px","borderLeft":"1px solid var(--t-tool-border-small)","borderTop":"1px solid var(--t-tool-border-small)","borderRight":"1px solid var(--t-tool-border-small)","borderBottom":"1px solid var(--t-tool-border-small)","backgroundColor":"var(--t-tool-small-bg)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"270px","height":"333px","position":"unset","left":"0px","top":"0px","borderTopLeftRadius":"16px !important","borderTopRightRadius":"16px !important","borderBottomLeftRadius":"16px","borderBottomRightRadius":"16px","borderLeft":"1px solid var(--t-tool-border-small)","borderTop":"1px solid var(--t-tool-border-small)","borderRight":"1px solid var(--t-tool-border-small)","borderBottom":"1px solid var(--t-tool-border-small)","backgroundColor":"var(--t-tool-small-bg)"}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"270px","height":"40px","borderLeft":"0px none","borderTop":"0px none","borderRight":"0px none","borderBottom":"1px solid var(--t-tool-border-small)","borderImage":"var(--t-tool-fgx) 0 0 1 0","position":"unset","left":"0px","top":"0px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"270px","height":"40px","borderLeft":"0px none","borderTop":"0px none","borderRight":"0px none","borderBottom":"1px solid var(--t-tool-border-small)","borderImage":"var(--t-tool-fgx) 0 0 1 0","position":"unset","left":"0px","top":"0px"}}}, 
 },
},
tImageBasex0x2: {
defaultStyle: {
            default: {"width":"20px","height":"20px","position":"unset","left":"236px","top":"10px","animationName":"","cursor":"pointer"},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-03-31/0176f3574d5c43fb9b0405556b7aac7a.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"20px","height":"20px","position":"unset","left":"236px","top":"10px","animationName":"","cursor":"pointer"}}}, 
 },
},
tTextx0x3: {
defaultStyle: {
            default: {"width":"32px","height":"16px","color":"#fff","fontSize":"16px","lineHeight":"16px","position":"unset","left":"16px","top":"12px"},
            
            },
 default: { 
 
label:"图例",
editable:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"16px","color":"#fff","fontSize":"16px","lineHeight":"16px","position":"unset","left":"16px","top":"12px"}}}, 
 },
},
tTextx0x4: {
defaultStyle: {
            default: {"width":"32px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"78px","animationName":""},
            
            },
 default: { 
 
label:"国控",
editable:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"78px","animationName":""}}}, 
 },
},
tTextx0x5: {
defaultStyle: {
            default: {"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"78px","animationName":""},
            
            },
 default: { 
 
label:"省控",
editable:false,
cStyle:{"wrapper":{"default":{"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"78px","animationName":""}}}, 
 },
},
tTextx0x6: {
defaultStyle: {
            default: {"width":"32px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"50px","top":"142px","animationName":""},
            
            },
 default: { 
 
label:"优",
editable:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"50px","top":"142px","animationName":""}}}, 
 },
},
tTextx0x7: {
defaultStyle: {
            default: {"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"142px","animationName":""},
            
            },
 default: { 
 
label:"良",
editable:false,
cStyle:{"wrapper":{"default":{"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"142px","animationName":""}}}, 
 },
},
tTextx0x8: {
defaultStyle: {
            default: {"width":"32px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"110px","animationName":""},
            
            },
 default: { 
 
label:"市控",
editable:false,
cStyle:{"wrapper":{"default":{"width":"32px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"110px","animationName":""}}}, 
 },
},
tTextx0x9: {
defaultStyle: {
            default: {"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"109px","animationName":""},
            
            },
 default: { 
 
label:"微站",
editable:false,
cStyle:{"wrapper":{"default":{"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"109px","animationName":""}}}, 
 },
},
tTextx0x10: {
defaultStyle: {
            default: {"width":"62px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"174px","animationName":""},
            
            },
 default: { 
 
label:"轻度污染",
editable:false,
cStyle:{"wrapper":{"default":{"width":"62px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"174px","animationName":""}}}, 
 },
},
tTextx0x11: {
defaultStyle: {
            default: {"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"174px","animationName":""},
            
            },
 default: { 
 
label:"中度污染",
editable:false,
cStyle:{"wrapper":{"default":{"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"174px","animationName":""}}}, 
 },
},
tTextx0x12: {
defaultStyle: {
            default: {"width":"62px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"50px","top":"239px","animationName":""},
            
            },
 default: { 
 
label:"无数据",
editable:false,
cStyle:{"wrapper":{"default":{"width":"62px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"50px","top":"239px","animationName":""}}}, 
 },
},
tTextx0x13: {
defaultStyle: {
            default: {"width":"62px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"207px","animationName":""},
            
            },
 default: { 
 
label:"重度污染",
editable:false,
cStyle:{"wrapper":{"default":{"width":"62px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"49px","top":"207px","animationName":""}}}, 
 },
},
tTextx0x14: {
defaultStyle: {
            default: {"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"206px","animationName":""},
            
            },
 default: { 
 
label:"严重污染",
editable:false,
cStyle:{"wrapper":{"default":{"width":"64px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","position":"unset","left":"148px","top":"206px","animationName":""}}}, 
 },
},
tTextx0x15: {
defaultStyle: {
            default: {"width":"238px","height":"16px","color":"#00FFFF","fontSize":"14px","lineHeight":"16px","position":"unset","left":"18px","top":"50px","animationName":""},
            
            },
 default: { 
 
label:"大气监测站",
editable:false,
cStyle:{"wrapper":{"default":{"width":"238px","height":"16px","color":"#00FFFF","fontSize":"14px","lineHeight":"16px","position":"unset","left":"18px","top":"50px","animationName":""}}}, 
 },
},
tImageBasex0x16: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"18px","top":"72px"},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/cfbed053fe5b4f0b86cd396403fedaa6.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"18px","top":"72px"}}}, 
 },
},
tImageBasex0x17: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"116px","top":"72px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/554391eab6b04f1a9e1df5241a4015ab.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"116px","top":"72px","animationName":""}}}, 
 },
},
tImageBasex0x18: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"19px","top":"136px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/554391eab6b04f1a9e1df5241a4015ab.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"19px","top":"136px","animationName":""}}}, 
 },
},
tImageBasex0x19: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"18px","top":"104px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/8986c8a9600f4599985128f597921496.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"18px","top":"104px","animationName":""}}}, 
 },
},
tImageBasex0x20: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"116px","top":"103px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/6c220657d7714c08b921f70b8148b1b3.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"116px","top":"103px","animationName":""}}}, 
 },
},
tImageBasex0x21: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"116px","top":"136px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/7387f1008c6b4fbb826881a4d84994a6.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"116px","top":"136px","animationName":""}}}, 
 },
},
tImageBasex0x22: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"18px","top":"168px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/2e2072ce62064c58a50029c62fc74d73.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"18px","top":"168px","animationName":""}}}, 
 },
},
tImageBasex0x23: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"116px","top":"168px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/25f614f53cd0409aa57aade83be79a1c.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"116px","top":"168px","animationName":""}}}, 
 },
},
tImageBasex0x24: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"19px","top":"233px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/620a6733c5424f7c9f276b8c17c14b6f.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"19px","top":"233px","animationName":""}}}, 
 },
},
tImageBasex0x25: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"18px","top":"201px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/e50bccdb00c943a38ebf030d598aa881.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"18px","top":"201px","animationName":""}}}, 
 },
},
tImageBasex0x26: {
defaultStyle: {
            default: {"width":"26px","height":"26px","position":"unset","left":"116px","top":"200px","animationName":""},
            
            },
 default: { 
 
src:"http://192.168.0.202:7777/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-04-01/7d99968b36024c47be4cc4f4e493b2a8.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"26px","height":"26px","position":"unset","left":"116px","top":"200px","animationName":""}}}, 
 },
},
});
const onclick1743409464277 = () => {
// 设置全局变量值
rootData.rootEmit(
                  'rootData:change',
                  {
                    key:'isTool',
                    value:true,
                    data: {
                      isTool: true
                    },
                  });
};
 function handleWindowResize() {
                            setPageScale('t-l-c-airTool', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-airTool', global.appScaleMode, 'normal');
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

 const tImageBasex0x2ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x2.default, componentState.tImageBasex0x2?.[state.screenSize]));

 const tTextx0x3ComputedData = computed(() => _.merge({}, componentState.tTextx0x3.default, componentState.tTextx0x3?.[state.screenSize]));

 const tTextx0x4ComputedData = computed(() => _.merge({}, componentState.tTextx0x4.default, componentState.tTextx0x4?.[state.screenSize]));

 const tTextx0x5ComputedData = computed(() => _.merge({}, componentState.tTextx0x5.default, componentState.tTextx0x5?.[state.screenSize]));

 const tTextx0x6ComputedData = computed(() => _.merge({}, componentState.tTextx0x6.default, componentState.tTextx0x6?.[state.screenSize]));

 const tTextx0x7ComputedData = computed(() => _.merge({}, componentState.tTextx0x7.default, componentState.tTextx0x7?.[state.screenSize]));

 const tTextx0x8ComputedData = computed(() => _.merge({}, componentState.tTextx0x8.default, componentState.tTextx0x8?.[state.screenSize]));

 const tTextx0x9ComputedData = computed(() => _.merge({}, componentState.tTextx0x9.default, componentState.tTextx0x9?.[state.screenSize]));

 const tTextx0x10ComputedData = computed(() => _.merge({}, componentState.tTextx0x10.default, componentState.tTextx0x10?.[state.screenSize]));

 const tTextx0x11ComputedData = computed(() => _.merge({}, componentState.tTextx0x11.default, componentState.tTextx0x11?.[state.screenSize]));

 const tTextx0x12ComputedData = computed(() => _.merge({}, componentState.tTextx0x12.default, componentState.tTextx0x12?.[state.screenSize]));

 const tTextx0x13ComputedData = computed(() => _.merge({}, componentState.tTextx0x13.default, componentState.tTextx0x13?.[state.screenSize]));

 const tTextx0x14ComputedData = computed(() => _.merge({}, componentState.tTextx0x14.default, componentState.tTextx0x14?.[state.screenSize]));

 const tTextx0x15ComputedData = computed(() => _.merge({}, componentState.tTextx0x15.default, componentState.tTextx0x15?.[state.screenSize]));

 const tImageBasex0x16ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x16.default, componentState.tImageBasex0x16?.[state.screenSize]));

 const tImageBasex0x17ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x17.default, componentState.tImageBasex0x17?.[state.screenSize]));

 const tImageBasex0x18ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x18.default, componentState.tImageBasex0x18?.[state.screenSize]));

 const tImageBasex0x19ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x19.default, componentState.tImageBasex0x19?.[state.screenSize]));

 const tImageBasex0x20ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x20.default, componentState.tImageBasex0x20?.[state.screenSize]));

 const tImageBasex0x21ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x21.default, componentState.tImageBasex0x21?.[state.screenSize]));

 const tImageBasex0x22ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x22.default, componentState.tImageBasex0x22?.[state.screenSize]));

 const tImageBasex0x23ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x23.default, componentState.tImageBasex0x23?.[state.screenSize]));

 const tImageBasex0x24ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x24.default, componentState.tImageBasex0x24?.[state.screenSize]));

 const tImageBasex0x25ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x25.default, componentState.tImageBasex0x25?.[state.screenSize]));

 const tImageBasex0x26ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x26.default, componentState.tImageBasex0x26?.[state.screenSize]));

return {
global,
state,
componentState,
tRectx0x0ComputedData,
tRectx0x1ComputedData,
tImageBasex0x2ComputedData,
tTextx0x3ComputedData,
tTextx0x4ComputedData,
tTextx0x5ComputedData,
tTextx0x6ComputedData,
tTextx0x7ComputedData,
tTextx0x8ComputedData,
tTextx0x9ComputedData,
tTextx0x10ComputedData,
tTextx0x11ComputedData,
tTextx0x12ComputedData,
tTextx0x13ComputedData,
tTextx0x14ComputedData,
tTextx0x15ComputedData,
tImageBasex0x16ComputedData,
tImageBasex0x17ComputedData,
tImageBasex0x18ComputedData,
tImageBasex0x19ComputedData,
tImageBasex0x20ComputedData,
tImageBasex0x21ComputedData,
tImageBasex0x22ComputedData,
tImageBasex0x23ComputedData,
tImageBasex0x24ComputedData,
tImageBasex0x25ComputedData,
tImageBasex0x26ComputedData,
onclick1743409464277,
};
},
};
