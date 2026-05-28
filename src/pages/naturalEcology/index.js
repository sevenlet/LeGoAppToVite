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

import { TCol, TComponent, TImageBase, TLine, TRect, TRow, TText, TTextCommon, TextUnit } from '@ths/design';
export default {components: {
  TCol,
  TComponent,
  TImageBase,
  TLine,
  TRect,
  TRow,
  TText,
  TTextCommon,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-naturalEcology" class="t-l-c-naturalEcology" >` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 17" id="t-image-base-13e3.050f6b2e9" class="naturalEcology-t-image-base-0-0"  :src="tImageBasex0x0ComputedData.src" :fit="tImageBasex0x0ComputedData.fit" :c-style="tImageBasex0x0ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 17" id="t-image-base-ce23.6a0a92d36" class="naturalEcology-t-image-base-0-1"  :src="tImageBasex0x1ComputedData.src" :fit="tImageBasex0x1ComputedData.fit" :c-style="tImageBasex0x1ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 18" id="t-image-base-5a75.b270b2b2a" class="naturalEcology-t-image-base-0-2"  :src="tImageBasex0x2ComputedData.src" :fit="tImageBasex0x2ComputedData.fit" :c-style="tImageBasex0x2ComputedData.cStyle">` +
`</t-image-base>` +
`<t-rect id="t-rect-842f.7eaba605" class="naturalEcology-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7d00.0c5876bac" class="naturalEcology-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-8abd.ce7d92502" class="naturalEcology-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="tRectx0x5ComputedData.label" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-97e1.7e5a0e5f3" class="naturalEcology-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4d1d.7d757847a" class="naturalEcology-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-line id="t-line-e2a4.3dfff106a" class="naturalEcology-t-line-0-8"  :c-style="tLinex0x8ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-ac95.5db3a0492" class="naturalEcology-t-line-0-9"  :c-style="tLinex0x9ComputedData.cStyle">` +
`</t-line>` +
`<t-line id="t-line-5c61.e79688c5" class="naturalEcology-t-line-0-10"  :c-style="tLinex0x10ComputedData.cStyle">` +
`</t-line>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 18" id="t-image-base-3fd4.14e3caa74" class="naturalEcology-t-image-base-0-11"  :src="tImageBasex0x11ComputedData.src" :fit="tImageBasex0x11ComputedData.fit" :c-style="tImageBasex0x11ComputedData.cStyle">` +
`</t-image-base>` +
`<t-text id="t-text-c92b.0ab4d4149" class="naturalEcology-t-text-0-12"  :label="tTextx0x12ComputedData.label" :editable="tTextx0x12ComputedData.editable" :c-style="tTextx0x12ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-3335.c8ef4d594" class="naturalEcology-t-text-0-13"  :label="tTextx0x13ComputedData.label" :editable="tTextx0x13ComputedData.editable" :c-style="tTextx0x13ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-67f5.9b2215fc7" class="naturalEcology-t-text-0-14"  :label="tTextx0x14ComputedData.label" :editable="tTextx0x14ComputedData.editable" :c-style="tTextx0x14ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-ef31.78bfadccb" class="naturalEcology-t-text-0-15"  :label="tTextx0x15ComputedData.label" :editable="tTextx0x15ComputedData.editable" :c-style="tTextx0x15ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-cbd6.5de520472" class="naturalEcology-t-text-0-16"  :label="tTextx0x16ComputedData.label" :editable="tTextx0x16ComputedData.editable" :c-style="tTextx0x16ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-39bf.6af5df668" class="naturalEcology-t-text-0-17"  :label="tTextx0x17ComputedData.label" :editable="tTextx0x17ComputedData.editable" :c-style="tTextx0x17ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-c151.53b375152" class="naturalEcology-t-text-0-18"  :label="tTextx0x18ComputedData.label" :editable="tTextx0x18ComputedData.editable" :c-style="tTextx0x18ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-af07.5f470a649" class="naturalEcology-t-text-0-19"  :label="tTextx0x19ComputedData.label" :editable="tTextx0x19ComputedData.editable" :c-style="tTextx0x19ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-8474.d960ed2b2" class="naturalEcology-t-rect-0-20"  :tip="tRectx0x20ComputedData.tip" :label="tRectx0x20ComputedData.label" :active="tRectx0x20ComputedData.active" :c-style="tRectx0x20ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-4245.af65bef67" class="naturalEcology-t-rect-0-21"  :tip="tRectx0x21ComputedData.tip" :label="tRectx0x21ComputedData.label" :active="tRectx0x21ComputedData.active" :c-style="tRectx0x21ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-4a87.4d196cb02" class="naturalEcology-t-text-0-22"  :label="tTextx0x22ComputedData.label" :editable="tTextx0x22ComputedData.editable" :c-style="tTextx0x22ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-a8ce.ef401812a" class="naturalEcology-t-text-0-23"  :label="tTextx0x23ComputedData.label" :editable="tTextx0x23ComputedData.editable" :c-style="tTextx0x23ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-e5d7.4a0f3d32b" class="naturalEcology-t-text-unit-0-24"  :c-style="tTextUnitx0x24ComputedData.cStyle" :content="replaceCssVariables(filterData(state.EQInfoData.eqi, componentPropBindingMap?.['t-text-unit-e5d7.4a0f3d32b']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x24ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x24ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-e232.b4da092be" class="naturalEcology-t-text-unit-0-25"  :c-style="tTextUnitx0x25ComputedData.cStyle" :content="replaceCssVariables(filterData(state.dblObj.sjdbl, componentPropBindingMap?.['t-text-unit-e232.b4da092be']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x25ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x25ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-9686.a166ab767" class="naturalEcology-t-text-unit-0-26"  :c-style="tTextUnitx0x26ComputedData.cStyle" :content="replaceCssVariables(filterData(state.EQInfoData.stzl_type, componentPropBindingMap?.['t-text-unit-9686.a166ab767']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x26ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x26ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-690d.db6bad56c" class="naturalEcology-t-text-unit-0-27"  :c-style="tTextUnitx0x27ComputedData.cStyle" :content="replaceCssVariables(filterData(state.dblObj.ydbqx, componentPropBindingMap?.['t-text-unit-690d.db6bad56c']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x27ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x27ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-f7fc.3575227d7" class="naturalEcology-t-text-unit-0-28"  :c-style="tTextUnitx0x28ComputedData.cStyle" :content="replaceCssVariables(filterData(state.EQInfoData.leqi, componentPropBindingMap?.['t-text-unit-f7fc.3575227d7']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x28ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x28ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-62a6.b63467586" class="naturalEcology-t-text-unit-0-29"  :c-style="tTextUnitx0x29ComputedData.cStyle" :content="replaceCssVariables(filterData(state.dblObj.wdbqx, componentPropBindingMap?.['t-text-unit-62a6.b63467586']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x29ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x29ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-component id="t-component-6838.8435f0913" class="naturalEcology-t-component-0-30"  :name="tComponentx0x30ComputedData.name" :c-style="tComponentx0x30ComputedData.cStyle" :src="tComponentx0x30ComputedData.src" :component-name="tComponentx0x30ComputedData.componentName">` +
`</t-component>` +
`<t-text id="t-text-3d2b.5d9f75be8" class="naturalEcology-t-text-0-31"  :label="replaceCssVariables(filterData(state.EQMonitorTime, componentPropBindingMap?.['t-text-3d2b.5d9f75be8']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x31ComputedData.editable" :c-style="tTextx0x31ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-ee50.61674fa4e" class="naturalEcology-t-text-0-32"  :label="replaceCssVariables(filterData(state.twoMountainsMonitorTime, componentPropBindingMap?.['t-text-ee50.61674fa4e']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x32ComputedData.editable" :c-style="tTextx0x32ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-4fe2.4435e36e3" class="naturalEcology-t-text-0-33"  :label="tTextx0x33ComputedData.label" :editable="tTextx0x33ComputedData.editable" :c-style="tTextx0x33ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-346c.c1d1b0b39" class="naturalEcology-t-text-0-34"  :label="tTextx0x34ComputedData.label" :editable="tTextx0x34ComputedData.editable" :c-style="tTextx0x34ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-f3aa.b702c72fc" class="naturalEcology-t-text-0-35"  :label="tTextx0x35ComputedData.label" :editable="tTextx0x35ComputedData.editable" :c-style="tTextx0x35ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-023e.588344e39" class="naturalEcology-t-rect-0-36"  :tip="tRectx0x36ComputedData.tip" :label="tRectx0x36ComputedData.label" :active="tRectx0x36ComputedData.active" :c-style="tRectx0x36ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-380c.4db07eea" class="naturalEcology-t-rect-0-37"  :tip="tRectx0x37ComputedData.tip" :label="tRectx0x37ComputedData.label" :active="tRectx0x37ComputedData.active" :c-style="tRectx0x37ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-d6da.a070243b" class="naturalEcology-t-rect-0-38"  :tip="tRectx0x38ComputedData.tip" :label="tRectx0x38ComputedData.label" :active="tRectx0x38ComputedData.active" :c-style="tRectx0x38ComputedData.cStyle" @click="onclick1764903996795">` +
`</t-rect>` +
`<t-row id="t-row-339e.93f4aafca" class="naturalEcology-t-row-0-39"  :c-style="tRowx0x39ComputedData.cStyle" :gutter="tRowx0x39ComputedData.gutter" :justify="tRowx0x39ComputedData.justify" :align="tRowx0x39ComputedData.align">` +
`<t-col id="t-col-d687.ab8666c28" class="naturalEcology-t-col-0-39-0"  :span="tColx0x39x0ComputedData.span" :offset="tColx0x39x0ComputedData.offset" :push="tColx0x39x0ComputedData.push" :pull="tColx0x39x0ComputedData.pull" :c-style="tColx0x39x0ComputedData.cStyle">` +
`<t-text-common id="t-text-common-ceb1.3a418ca52" class="naturalEcology-t-text-common-0-39-0-0"  :label="tTextCommonx0x39x0x0ComputedData.label" :editable="tTextCommonx0x39x0x0ComputedData.editable" :c-style="tTextCommonx0x39x0x0ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-9eaf.e449e038c" class="naturalEcology-t-text-common-0-39-0-1"  :label="replaceCssVariables(filterData(state.ECDInfoData.meetsStandard, componentPropBindingMap?.['t-text-common-9eaf.e449e038c']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x39x0x1ComputedData.editable" :c-style="tTextCommonx0x39x0x1ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-1746.b8b2f3319" class="naturalEcology-t-text-common-0-39-0-2"  :label="tTextCommonx0x39x0x2ComputedData.label" :editable="tTextCommonx0x39x0x2ComputedData.editable" :c-style="tTextCommonx0x39x0x2ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-f5f7.685224f58" class="naturalEcology-t-text-common-0-39-0-3"  :label="replaceCssVariables(filterData(state.ECDInfoData.doesNotMeetStandard, componentPropBindingMap?.['t-text-common-f5f7.685224f58']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x39x0x3ComputedData.editable" :c-style="tTextCommonx0x39x0x3ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-6654.d6063a121" class="naturalEcology-t-text-common-0-39-0-4"  :label="tTextCommonx0x39x0x4ComputedData.label" :editable="tTextCommonx0x39x0x4ComputedData.editable" :c-style="tTextCommonx0x39x0x4ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`</t-row>` +
`<t-row id="t-row-8339.d527ed3bc" class="naturalEcology-t-row-0-40"  :c-style="tRowx0x40ComputedData.cStyle" :gutter="tRowx0x40ComputedData.gutter" :justify="tRowx0x40ComputedData.justify" :align="tRowx0x40ComputedData.align">` +
`<t-col id="t-col-4916.1af274dac" class="naturalEcology-t-col-0-40-0"  :span="tColx0x40x0ComputedData.span" :offset="tColx0x40x0ComputedData.offset" :push="tColx0x40x0ComputedData.push" :pull="tColx0x40x0ComputedData.pull" :c-style="tColx0x40x0ComputedData.cStyle">` +
`<t-text-common id="t-text-common-4cd5.ed0df48fc" class="naturalEcology-t-text-common-0-40-0-0"  :label="tTextCommonx0x40x0x0ComputedData.label" :editable="tTextCommonx0x40x0x0ComputedData.editable" :c-style="tTextCommonx0x40x0x0ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-a42f.6143d928a" class="naturalEcology-t-text-common-0-40-0-1"  :label="replaceCssVariables(filterData(state.twoMountainsInfo.total, componentPropBindingMap?.['t-text-common-a42f.6143d928a']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextCommonx0x40x0x1ComputedData.editable" :c-style="tTextCommonx0x40x0x1ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-7311.8137d6f26" class="naturalEcology-t-text-common-0-40-0-2"  :label="tTextCommonx0x40x0x2ComputedData.label" :editable="tTextCommonx0x40x0x2ComputedData.editable" :c-style="tTextCommonx0x40x0x2ComputedData.cStyle">` +
`</t-text-common>` +
`</t-col>` +
`</t-row>` +
`<t-rect id="t-rect-b3a6.b5d57f78e" class="naturalEcology-t-rect-0-41"  :tip="tRectx0x41ComputedData.tip" :label="tRectx0x41ComputedData.label" :active="tRectx0x41ComputedData.active" :c-style="tRectx0x41ComputedData.cStyle" @click="onclick1764904014077_0_0">` +
`</t-rect>` +
`<t-rect id="t-rect-1229.e8f3ffcc" class="naturalEcology-t-rect-0-42"  :tip="tRectx0x42ComputedData.tip" :label="tRectx0x42ComputedData.label" :active="tRectx0x42ComputedData.active" :c-style="tRectx0x42ComputedData.cStyle" @click="onclick1765508878022_0_0">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-image-base-13e3.050f6b2e9":{"attributeName":"tImageBasex0x0","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-ce23.6a0a92d36":{"attributeName":"tImageBasex0x1","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-5a75.b270b2b2a":{"attributeName":"tImageBasex0x2","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-842f.7eaba605":{"attributeName":"tRectx0x3","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-7d00.0c5876bac":{"attributeName":"tRectx0x4","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-8abd.ce7d92502":{"attributeName":"tRectx0x5","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-97e1.7e5a0e5f3":{"attributeName":"tRectx0x6","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-4d1d.7d757847a":{"attributeName":"tRectx0x7","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-line-e2a4.3dfff106a":{"attributeName":"tLinex0x8","cStyle":{"filters":[]}},"t-line-ac95.5db3a0492":{"attributeName":"tLinex0x9","cStyle":{"filters":[]}},"t-line-5c61.e79688c5":{"attributeName":"tLinex0x10","cStyle":{"filters":[]}},"t-image-base-3fd4.14e3caa74":{"attributeName":"tImageBasex0x11","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-c92b.0ab4d4149":{"attributeName":"tTextx0x12","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3335.c8ef4d594":{"attributeName":"tTextx0x13","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-67f5.9b2215fc7":{"attributeName":"tTextx0x14","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-ef31.78bfadccb":{"attributeName":"tTextx0x15","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-cbd6.5de520472":{"attributeName":"tTextx0x16","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-39bf.6af5df668":{"attributeName":"tTextx0x17","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-c151.53b375152":{"attributeName":"tTextx0x18","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-af07.5f470a649":{"attributeName":"tTextx0x19","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-8474.d960ed2b2":{"attributeName":"tRectx0x20","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-4245.af65bef67":{"attributeName":"tRectx0x21","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-4a87.4d196cb02":{"attributeName":"tTextx0x22","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-a8ce.ef401812a":{"attributeName":"tTextx0x23","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-e5d7.4a0f3d32b":{"attributeName":"tTextUnitx0x24","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-e232.b4da092be":{"attributeName":"tTextUnitx0x25","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-9686.a166ab767":{"attributeName":"tTextUnitx0x26","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-690d.db6bad56c":{"attributeName":"tTextUnitx0x27","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-f7fc.3575227d7":{"attributeName":"tTextUnitx0x28","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-62a6.b63467586":{"attributeName":"tTextUnitx0x29","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-component-6838.8435f0913":{"attributeName":"tComponentx0x30","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-text-3d2b.5d9f75be8":{"attributeName":"tTextx0x31","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-ee50.61674fa4e":{"attributeName":"tTextx0x32","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-4fe2.4435e36e3":{"attributeName":"tTextx0x33","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-346c.c1d1b0b39":{"attributeName":"tTextx0x34","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-f3aa.b702c72fc":{"attributeName":"tTextx0x35","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-023e.588344e39":{"attributeName":"tRectx0x36","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-380c.4db07eea":{"attributeName":"tRectx0x37","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-d6da.a070243b":{"attributeName":"tRectx0x38","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-row-339e.93f4aafca":{"attributeName":"tRowx0x39","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-d687.ab8666c28":{"attributeName":"tColx0x39x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-ceb1.3a418ca52":{"attributeName":"tTextCommonx0x39x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-9eaf.e449e038c":{"attributeName":"tTextCommonx0x39x0x1","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-1746.b8b2f3319":{"attributeName":"tTextCommonx0x39x0x2","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-f5f7.685224f58":{"attributeName":"tTextCommonx0x39x0x3","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-6654.d6063a121":{"attributeName":"tTextCommonx0x39x0x4","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-row-8339.d527ed3bc":{"attributeName":"tRowx0x40","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-4916.1af274dac":{"attributeName":"tColx0x40x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-4cd5.ed0df48fc":{"attributeName":"tTextCommonx0x40x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-a42f.6143d928a":{"attributeName":"tTextCommonx0x40x0x1","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-7311.8137d6f26":{"attributeName":"tTextCommonx0x40x0x2","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-b3a6.b5d57f78e":{"attributeName":"tRectx0x41","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-1229.e8f3ffcc":{"attributeName":"tRectx0x42","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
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
   dblObj: {"sjdbl":"100","ydbqx":"9","wdbqx":"1"},
   twoMountainsInfo: {"total":"--"},
   twoMountainsMonitorTime: "--",
   ECDInfoData: {"meetsStandard":"--","doesNotMeetStandard":"--"},
   ECDMonitorTime: "--",
   EQMonitorTime: "--",
   EQInfoData: {"eqi":"--","stzl_type":"--","leqi":"--","stzl_wt":"轻度下降"},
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
tImageBasex0x0: {
defaultStyle: {
            default: {"width":"400px","height":"112px","position":"unset","left":"1px","top":"60px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 112px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"112px","position":"unset","left":"1px","top":"60px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 112px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tImageBasex0x1: {
defaultStyle: {
            default: {"width":"400px","height":"112px","position":"unset","left":"1px","top":"58px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 112px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"112px","position":"unset","left":"1px","top":"58px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 112px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x2: {
defaultStyle: {
            default: {"width":"400px","height":"112px","position":"unset","left":"1px","top":"183px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"112px","position":"unset","left":"1px","top":"183px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"245px","top":"107px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"245px","top":"107px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"245px","top":"227px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"245px","top":"227px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"611px","top":"227px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"611px","top":"227px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"135px","top":"106px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"135px","top":"106px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"135px","top":"226px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"135px","top":"226px","position":"unset","animationName":""}}}, 
 },
},
tLinex0x8: {
defaultStyle: {
            default: {"width":"368px","height":"1px","position":"unset","left":"443px","top":"140px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"368px","height":"1px","position":"unset","left":"443px","top":"140px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tLinex0x9: {
defaultStyle: {
            default: {"width":"368px","height":"1px","position":"unset","left":"21px","top":"133px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"368px","height":"1px","position":"unset","left":"21px","top":"133px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tLinex0x10: {
defaultStyle: {
            default: {"width":"368px","height":"1px","position":"unset","left":"21px","top":"253px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"368px","height":"1px","position":"unset","left":"21px","top":"253px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x11: {
defaultStyle: {
            default: {"width":"400px","height":"112px","position":"unset","left":"1px","top":"183px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"112px","position":"unset","left":"1px","top":"183px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x12: {
defaultStyle: {
            default: {"width":"140px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"438px","top":"218px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"生态文明建设示范区",
editable:false,
cStyle:{"wrapper":{"default":{"width":"140px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"438px","top":"218px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x13: {
defaultStyle: {
            default: {"width":"173px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"621px","top":"218px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"“两山”实践创新基地",
editable:false,
cStyle:{"wrapper":{"default":{"width":"173px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"621px","top":"218px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x14: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"110px","animationName":""},
            
            },
 default: { 
 
label:"现状",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"110px","animationName":""}}}, 
 },
},
tTextx0x15: {
defaultStyle: {
            default: {"width":"88px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"230px","animationName":""},
            
            },
 default: { 
 
label:"市级达标率",
editable:false,
cStyle:{"wrapper":{"default":{"width":"88px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"230px","animationName":""}}}, 
 },
},
tTextx0x16: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"290px","top":"110px","animationName":""},
            
            },
 default: { 
 
label:"滑动EQI",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"290px","top":"110px","animationName":""}}}, 
 },
},
tTextx0x17: {
defaultStyle: {
            default: {"width":"74px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"290px","top":"230px","animationName":""},
            
            },
 default: { 
 
label:"未达标区县",
editable:false,
cStyle:{"wrapper":{"default":{"width":"74px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"290px","top":"230px","animationName":""}}}, 
 },
},
tTextx0x18: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"163px","top":"110px","animationName":""},
            
            },
 default: { 
 
label:"生态质量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"163px","top":"110px","animationName":""}}}, 
 },
},
tTextx0x19: {
defaultStyle: {
            default: {"width":"72px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"163px","top":"230px","animationName":""},
            
            },
 default: { 
 
label:"已达标区县",
editable:false,
cStyle:{"wrapper":{"default":{"width":"72px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"163px","top":"230px","animationName":""}}}, 
 },
},
tRectx0x20: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"18px","top":"66px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"18px","top":"66px","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x21: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"194px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"194px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x22: {
defaultStyle: {
            default: {"width":"210px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"74px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"生态质量指数(EQI)",
editable:false,
cStyle:{"wrapper":{"default":{"width":"210px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"74px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x23: {
defaultStyle: {
            default: {"width":"258px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"201px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"生态文明示范建设年度评估",
editable:false,
cStyle:{"wrapper":{"default":{"width":"258px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"201px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tTextUnitx0x24: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"19px","top":"130px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"19px","top":"130px","position":"unset"}},"text":{"default":{"fontSize":"30px","lineHeight":"30px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"76.56",
unit:"",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x25: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"19px","top":"250px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"19px","top":"250px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-aqi-green)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"100",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x26: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"154px","top":"128px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"154px","top":"128px","position":"unset"}},"text":{"default":{"fontSize":"24px","lineHeight":"26px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"unset","width":"auto","height":"","filterOld":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"一类",
unit:"",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x27: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"154px","top":"253px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"154px","top":"253px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-aqi-green)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"unset","width":"auto","height":"","filterOld":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"9",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x28: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"284px","top":"133px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"284px","top":"133px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"unset","width":"auto","height":"","filterOld":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"76.4",
unit:"",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x29: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"284px","top":"253px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"284px","top":"253px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--sjyy-theme)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"unset","width":"auto","height":"","filterOld":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"1",
unit:"个",
showOverflowTooltip:true, 
 },
},
tComponentx0x30: {
defaultStyle: {
            default: {"width":"400px","height":"50px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"3px","top":"0px","animationName":""},
            
            },
 default: { 
 
name:"cockpitTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"50px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"3px","top":"0px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/cockpitTitle",
componentName:"cockpitTitleComponent", 
 },
},
tTextx0x31: {
defaultStyle: {
            default: {"width":"78px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"315px","top":"76px","animationName":""},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"78px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"315px","top":"76px","animationName":""}}}, 
 },
},
tTextx0x32: {
defaultStyle: {
            default: {"width":"78px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"315px","top":"203px","animationName":""},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"78px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"315px","top":"203px","animationName":""}}}, 
 },
},
tTextx0x33: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"285px","top":"76px","animationName":""},
            
            },
 default: { 
 
label:"截至",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"285px","top":"76px","animationName":""}}}, 
 },
},
tTextx0x34: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"285px","top":"203px","animationName":""},
            
            },
 default: { 
 
label:"截至",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"285px","top":"203px","animationName":""}}}, 
 },
},
tTextx0x35: {
defaultStyle: {
            default: {"width":"156px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"55px","top":"17px","fontStyle":"italic","letterSpacing":"1px","animationName":""},
            
            },
 default: { 
 
label:"自然生态",
editable:false,
cStyle:{"wrapper":{"default":{"width":"156px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"55px","top":"17px","fontStyle":"italic","letterSpacing":"1px","animationName":""}}}, 
 },
},
tRectx0x36: {
defaultStyle: {
            default: {"width":"388px","height":"38px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","top":"7px","left":"9px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"388px","height":"38px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","top":"7px","left":"9px","position":"unset","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tRectx0x37: {
defaultStyle: {
            default: {"width":"25px","height":"34px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","position":"unset","left":"140px","top":"11px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"25px","height":"34px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","position":"unset","left":"140px","top":"11px","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tRectx0x38: {
defaultStyle: {
            default: {"width":"400px","height":"45px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"2px","top":"59px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"45px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"2px","top":"59px","cursor":"pointer","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tRowx0x39: {
defaultStyle: {
            default: {"width":"194px","height":"46px","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"419px","top":"228px","paddingTop":"11px","paddingBottom":"11px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"194px","height":"46px","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"419px","top":"228px","paddingTop":"11px","paddingBottom":"11px"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x39x0: {
defaultStyle: {
            default: {"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"}}}, 
 },
},
tTextCommonx0x39x0x0: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"608px","top":"328px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"已达标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"608px","top":"328px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tTextCommonx0x39x0x1: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"var(--t-num-color-green)","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"598px","top":"318px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"var(--t-num-color-green)","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"598px","top":"318px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tTextCommonx0x39x0x2: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"588px","top":"308px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"个，未达标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"588px","top":"308px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tTextCommonx0x39x0x3: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"var(--t-num-color-red)","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"578px","top":"298px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"var(--t-num-color-red)","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"578px","top":"298px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tTextCommonx0x39x0x4: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"568px","top":"288px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"个",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"568px","top":"288px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tRowx0x40: {
defaultStyle: {
            default: {"width":"194px","height":"46px","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"617px","top":"228px","paddingTop":"11px","paddingBottom":"11px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"194px","height":"46px","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"617px","top":"228px","paddingTop":"11px","paddingBottom":"11px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x40x0: {
defaultStyle: {
            default: {"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tTextCommonx0x40x0x0: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"618px","top":"338px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"已创县市",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"618px","top":"338px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tTextCommonx0x40x0x1: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"var(--t-num-color-green)","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"608px","top":"328px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"var(--t-num-color-green)","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"608px","top":"328px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tTextCommonx0x40x0x2: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"598px","top":"318px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"},
            
            },
 default: { 
 
label:"个",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"优设标题黑","fontWeight":"400","fontSize":"16px","lineHeight":"20px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"598px","top":"318px","background":"unset","backgroundClip":"unset","animationName":"","fontStyle":"normal"}}}, 
 },
},
tRectx0x41: {
defaultStyle: {
            default: {"width":"400px","height":"42px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"0px","top":"184px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"42px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"0px","top":"184px","cursor":"pointer","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tRectx0x42: {
defaultStyle: {
            default: {"width":"200px","height":"56px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"422px","top":"215px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"200px","height":"56px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"422px","top":"215px","cursor":"pointer","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
});
const handleSelectCard = (type,index) => {
global.isLoop = false;
global.isSelectedBg = index;
global.currentIndex = index + 1;

// 全局变量中驾驶舱专题变量中记录了选择的指标索引 从1开始
global.dashboardGlobalVariables.selectedIndicatorIndex = index;
// 全局变量中驾驶舱专题变量中记录了当前的模块 用于地图下方弹窗显示使用naturalEcology 
global.dashboardGlobalVariables.activeTopic = type;

// 添加指标图层
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeIndicator', // 消息名称
  data: {
    indicator: index,
    time: state.monitorTime,
  },
});

// 修改监测时间 重新添加图层
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeMonitorTime', // 消息名称
  data: {
    time: state.monitorTime,
  },
});

// 显示图层
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'setProblemVisibility',  // 消息类型名称
    data: {                   // 消息内容，对象格式
      visible: true,
    }
  }
);

// 隐藏问题清单中打开的图层
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'setProblemStatus',  // 消息类型名称
    data: {                   // 消息内容，对象格式
      visible: false,
    }
  }
);

// 改变全局参数
// global.mapChangeAllStatusParams = {
//   time: global.cityTime,
//   indicator: index + 1,
// };

if (global.intervalId) {
  clearInterval(global.intervalId);
}
};
const showListPopup = () => {
rootData.rootSocket.emit(
  'message',  // 固定的消息名称，不能修改
  {
    room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
    type: 'createDialog',  // 消息类型名称
    data: {                   // 消息内容，对象格式
      'contentName': 'naturalEcologyNoStandardComponent',
      'title': '生态文明建设示范区不达标清单',
      maxHeight:"640px",
      maxWidth:"1400px",
      minHeight: "640px",
      minWidth:"1400px",
    }
  }
);
};
const initData = () => {
const initPage = async () => {
  // 获取生态质量指数监测时间
  await apiRegistry.getEQMonitorTime.request();
};

initPage();
};
const onclick1764903996795 = () => {
// 执行自定义方法
handleSelectCard("negativeIonMonitoring",17);
};
const onclick1764904014077_0_0 = () => {
// 执行自定义方法
handleSelectCard("negativeIonMonitoring",18);
};
const onclick1765508878022_0_0 = () => {
// 执行自定义方法
showListPopup("negativeIonMonitoring",17);
// 执行自定义方法
handleSelectCard("negativeIonMonitoring",18);
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getTwoMountainsMonitorTime: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"region_path":"global.REGION_CODE","interfaceId":"3e0e9eac42585a3f486184592ac198c0"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"region_path":global.REGION_CODE,"interfaceId":"3e0e9eac42585a3f486184592ac198c0"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"region_path":global.REGION_CODE,"interfaceId":"3e0e9eac42585a3f486184592ac198c0"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getTwoMountainsMonitorTime'] = res.data;
                
     state.twoMountainsMonitorTime = res?.data?.data?.year_number || '--';

apiRegistry.getTwoMountainsInfo.request();;
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.twoMountainsMonitorTime = '--';
      reject(error);
    });
  });
},
              },
// 接口函数
 getTwoMountainsInfo: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"region_path":"global.REGION_CODE","interfaceId":"dc7b9c082cd91921a1f76d495f92150d","year_number":"state.twoMountainsMonitorTime"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"region_path":global.REGION_CODE,"interfaceId":"dc7b9c082cd91921a1f76d495f92150d","year_number":state.twoMountainsMonitorTime},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"region_path":global.REGION_CODE,"interfaceId":"dc7b9c082cd91921a1f76d495f92150d","year_number":state.twoMountainsMonitorTime});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getTwoMountainsInfo'] = res.data;
                
     if (res?.data?.data) {
  state.twoMountainsInfo = res?.data?.data;
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
},
              },
// 接口函数
 getEQMonitorTime: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"interfaceId":"3135eec48b4cf187015dfda375f1e913"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"3135eec48b4cf187015dfda375f1e913"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"interfaceId":"3135eec48b4cf187015dfda375f1e913"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getEQMonitorTime'] = res.data;
                
     state.EQMonitorTime = res?.data?.data[0]?.year_number || '--';

apiRegistry.getEQInfo.request();;
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.EQMonitorTime = '--';
      reject(error);
    });
  });
},
              },
// 接口函数
 getEQInfo: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"region_code":"global.REGION_CODE","interfaceId":"6b2b509542fb6536367cd19f097195fe","year_number":"state.EQMonitorTime"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"region_code":global.REGION_CODE,"interfaceId":"6b2b509542fb6536367cd19f097195fe","year_number":state.EQMonitorTime},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"region_code":global.REGION_CODE,"interfaceId":"6b2b509542fb6536367cd19f097195fe","year_number":state.EQMonitorTime});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getEQInfo'] = res.data;
                
     if (res?.data?.data?.length) {
  state.EQInfoData = res?.data?.data[0];
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
},
              },
// 接口函数
 getEcologicalCivilizationDevelopmentInfo: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"region_code":"global.REGION_CODE","interfaceId":"99304c1ce3177b703a45f2650a839c37","year_number":"state.EQMonitorTime"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"region_code":global.REGION_CODE,"interfaceId":"99304c1ce3177b703a45f2650a839c37","year_number":state.EQMonitorTime},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"region_code":global.REGION_CODE,"interfaceId":"99304c1ce3177b703a45f2650a839c37","year_number":state.EQMonitorTime});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getEcologicalCivilizationDevelopmentInfo'] = res.data;
                
     console.log(res.data)
if (res?.data?.data?.length) {

  res.data.data.forEach(item => {
    if (item.is_standard === '0') {
      state.ECDInfoData.doesNotMeetStandard = item.number;
    }
    if (item.is_standard === '1') {
      state.ECDInfoData.meetsStandard = item.number;
    }
  })

}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
},
              },
// 接口函数
 getEcologicalCivilizationDevelopmentInfoMonitorTime: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"is_standard":"","index_type":"","region_path":"global.REGION_CODE","interfaceId":"4ec24bca8f27a804e306dfa2e18380ef"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"is_standard":"","index_type":"","region_path":global.REGION_CODE,"interfaceId":"4ec24bca8f27a804e306dfa2e18380ef"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"is_standard":"","index_type":"","region_path":global.REGION_CODE,"interfaceId":"4ec24bca8f27a804e306dfa2e18380ef"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getEcologicalCivilizationDevelopmentInfoMonitorTime'] = res.data;
                
     state.ECDMonitorTime = res?.data?.data?.year_number || '--';

apiRegistry.getEcologicalCivilizationDevelopmentInfo.request();
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.ECDMonitorTime = '--';
      reject(error);
    });
  });
},
              },
};
 function handleWindowResize() {
                            setPageScale('t-l-c-naturalEcology', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-naturalEcology', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
// 执行自定义方法
handleSelectCard("negativeIonMonitoring",17);
});
// 执行自定义方法
initData();
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tImageBasex0x0ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x0.default, componentState.tImageBasex0x0?.[state.screenSize]));

 const tImageBasex0x1ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x1.default, componentState.tImageBasex0x1?.[state.screenSize]));

 const tImageBasex0x2ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x2.default, componentState.tImageBasex0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tRectx0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x5.default, componentState.tRectx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tLinex0x8ComputedData = computed(() => _.merge({}, componentState.tLinex0x8.default, componentState.tLinex0x8?.[state.screenSize]));

 const tLinex0x9ComputedData = computed(() => _.merge({}, componentState.tLinex0x9.default, componentState.tLinex0x9?.[state.screenSize]));

 const tLinex0x10ComputedData = computed(() => _.merge({}, componentState.tLinex0x10.default, componentState.tLinex0x10?.[state.screenSize]));

 const tImageBasex0x11ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x11.default, componentState.tImageBasex0x11?.[state.screenSize]));

 const tTextx0x12ComputedData = computed(() => _.merge({}, componentState.tTextx0x12.default, componentState.tTextx0x12?.[state.screenSize]));

 const tTextx0x13ComputedData = computed(() => _.merge({}, componentState.tTextx0x13.default, componentState.tTextx0x13?.[state.screenSize]));

 const tTextx0x14ComputedData = computed(() => _.merge({}, componentState.tTextx0x14.default, componentState.tTextx0x14?.[state.screenSize]));

 const tTextx0x15ComputedData = computed(() => _.merge({}, componentState.tTextx0x15.default, componentState.tTextx0x15?.[state.screenSize]));

 const tTextx0x16ComputedData = computed(() => _.merge({}, componentState.tTextx0x16.default, componentState.tTextx0x16?.[state.screenSize]));

 const tTextx0x17ComputedData = computed(() => _.merge({}, componentState.tTextx0x17.default, componentState.tTextx0x17?.[state.screenSize]));

 const tTextx0x18ComputedData = computed(() => _.merge({}, componentState.tTextx0x18.default, componentState.tTextx0x18?.[state.screenSize]));

 const tTextx0x19ComputedData = computed(() => _.merge({}, componentState.tTextx0x19.default, componentState.tTextx0x19?.[state.screenSize]));

 const tRectx0x20ComputedData = computed(() => _.merge({}, componentState.tRectx0x20.default, componentState.tRectx0x20?.[state.screenSize]));

 const tRectx0x21ComputedData = computed(() => _.merge({}, componentState.tRectx0x21.default, componentState.tRectx0x21?.[state.screenSize]));

 const tTextx0x22ComputedData = computed(() => _.merge({}, componentState.tTextx0x22.default, componentState.tTextx0x22?.[state.screenSize]));

 const tTextx0x23ComputedData = computed(() => _.merge({}, componentState.tTextx0x23.default, componentState.tTextx0x23?.[state.screenSize]));

 const tTextUnitx0x24ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x24.default, componentState.tTextUnitx0x24?.[state.screenSize]));

 const tTextUnitx0x25ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x25.default, componentState.tTextUnitx0x25?.[state.screenSize]));

 const tTextUnitx0x26ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x26.default, componentState.tTextUnitx0x26?.[state.screenSize]));

 const tTextUnitx0x27ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x27.default, componentState.tTextUnitx0x27?.[state.screenSize]));

 const tTextUnitx0x28ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x28.default, componentState.tTextUnitx0x28?.[state.screenSize]));

 const tTextUnitx0x29ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x29.default, componentState.tTextUnitx0x29?.[state.screenSize]));

 const tComponentx0x30ComputedData = computed(() => _.merge({}, componentState.tComponentx0x30.default, componentState.tComponentx0x30?.[state.screenSize]));

 const tTextx0x31ComputedData = computed(() => _.merge({}, componentState.tTextx0x31.default, componentState.tTextx0x31?.[state.screenSize]));

 const tTextx0x32ComputedData = computed(() => _.merge({}, componentState.tTextx0x32.default, componentState.tTextx0x32?.[state.screenSize]));

 const tTextx0x33ComputedData = computed(() => _.merge({}, componentState.tTextx0x33.default, componentState.tTextx0x33?.[state.screenSize]));

 const tTextx0x34ComputedData = computed(() => _.merge({}, componentState.tTextx0x34.default, componentState.tTextx0x34?.[state.screenSize]));

 const tTextx0x35ComputedData = computed(() => _.merge({}, componentState.tTextx0x35.default, componentState.tTextx0x35?.[state.screenSize]));

 const tRectx0x36ComputedData = computed(() => _.merge({}, componentState.tRectx0x36.default, componentState.tRectx0x36?.[state.screenSize]));

 const tRectx0x37ComputedData = computed(() => _.merge({}, componentState.tRectx0x37.default, componentState.tRectx0x37?.[state.screenSize]));

 const tRectx0x38ComputedData = computed(() => _.merge({}, componentState.tRectx0x38.default, componentState.tRectx0x38?.[state.screenSize]));

 const tRowx0x39ComputedData = computed(() => _.merge({}, componentState.tRowx0x39.default, componentState.tRowx0x39?.[state.screenSize]));

 const tColx0x39x0ComputedData = computed(() => _.merge({}, componentState.tColx0x39x0.default, componentState.tColx0x39x0?.[state.screenSize]));

 const tTextCommonx0x39x0x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x39x0x0.default, componentState.tTextCommonx0x39x0x0?.[state.screenSize]));

 const tTextCommonx0x39x0x1ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x39x0x1.default, componentState.tTextCommonx0x39x0x1?.[state.screenSize]));

 const tTextCommonx0x39x0x2ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x39x0x2.default, componentState.tTextCommonx0x39x0x2?.[state.screenSize]));

 const tTextCommonx0x39x0x3ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x39x0x3.default, componentState.tTextCommonx0x39x0x3?.[state.screenSize]));

 const tTextCommonx0x39x0x4ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x39x0x4.default, componentState.tTextCommonx0x39x0x4?.[state.screenSize]));

 const tRowx0x40ComputedData = computed(() => _.merge({}, componentState.tRowx0x40.default, componentState.tRowx0x40?.[state.screenSize]));

 const tColx0x40x0ComputedData = computed(() => _.merge({}, componentState.tColx0x40x0.default, componentState.tColx0x40x0?.[state.screenSize]));

 const tTextCommonx0x40x0x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x40x0x0.default, componentState.tTextCommonx0x40x0x0?.[state.screenSize]));

 const tTextCommonx0x40x0x1ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x40x0x1.default, componentState.tTextCommonx0x40x0x1?.[state.screenSize]));

 const tTextCommonx0x40x0x2ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x40x0x2.default, componentState.tTextCommonx0x40x0x2?.[state.screenSize]));

 const tRectx0x41ComputedData = computed(() => _.merge({}, componentState.tRectx0x41.default, componentState.tRectx0x41?.[state.screenSize]));

 const tRectx0x42ComputedData = computed(() => _.merge({}, componentState.tRectx0x42.default, componentState.tRectx0x42?.[state.screenSize]));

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
tImageBasex0x0ComputedData,
tImageBasex0x1ComputedData,
tImageBasex0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tRectx0x5ComputedData,
tRectx0x6ComputedData,
tRectx0x7ComputedData,
tLinex0x8ComputedData,
tLinex0x9ComputedData,
tLinex0x10ComputedData,
tImageBasex0x11ComputedData,
tTextx0x12ComputedData,
tTextx0x13ComputedData,
tTextx0x14ComputedData,
tTextx0x15ComputedData,
tTextx0x16ComputedData,
tTextx0x17ComputedData,
tTextx0x18ComputedData,
tTextx0x19ComputedData,
tRectx0x20ComputedData,
tRectx0x21ComputedData,
tTextx0x22ComputedData,
tTextx0x23ComputedData,
tTextUnitx0x24ComputedData,
tTextUnitx0x25ComputedData,
tTextUnitx0x26ComputedData,
tTextUnitx0x27ComputedData,
tTextUnitx0x28ComputedData,
tTextUnitx0x29ComputedData,
tComponentx0x30ComputedData,
tTextx0x31ComputedData,
tTextx0x32ComputedData,
tTextx0x33ComputedData,
tTextx0x34ComputedData,
tTextx0x35ComputedData,
tRectx0x36ComputedData,
tRectx0x37ComputedData,
tRectx0x38ComputedData,
tRowx0x39ComputedData,
tColx0x39x0ComputedData,
tTextCommonx0x39x0x0ComputedData,
tTextCommonx0x39x0x1ComputedData,
tTextCommonx0x39x0x2ComputedData,
tTextCommonx0x39x0x3ComputedData,
tTextCommonx0x39x0x4ComputedData,
tRowx0x40ComputedData,
tColx0x40x0ComputedData,
tTextCommonx0x40x0x0ComputedData,
tTextCommonx0x40x0x1ComputedData,
tTextCommonx0x40x0x2ComputedData,
tRectx0x41ComputedData,
tRectx0x42ComputedData,
onclick1764903996795,
onclick1764904014077_0_0,
onclick1765508878022_0_0,
};
},
};
