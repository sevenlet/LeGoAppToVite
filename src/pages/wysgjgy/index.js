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

import { TComponent, TImageBase, TLine, TRect, TSelect, TText, TTextCommon, TextUnit } from '@ths/design';
export default {components: {
  TComponent,
  TImageBase,
  TLine,
  TRect,
  TSelect,
  TText,
  TTextCommon,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-wysgjgy" class="t-l-c-wysgjgy" >` +
`<t-select id="t-select-b014.ff6cc6ca8" class="wysgjgy-t-select-0-0"  :active-value="tSelectx0x0ComputedData.activeValue" :options="replaceCssVariables(filterData(global.leftWaterGlobalVariables.controlLevelList, componentPropBindingMap?.['t-select-b014.ff6cc6ca8']['options'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :alias="tSelectx0x0ComputedData.alias" :multiple="tSelectx0x0ComputedData.multiple" :placeholder="tSelectx0x0ComputedData.placeholder" :clearable="tSelectx0x0ComputedData.clearable" :disabled="tSelectx0x0ComputedData.disabled" :collapse-tags="tSelectx0x0ComputedData.collapseTags" :name="tSelectx0x0ComputedData.name" :autocomplete="tSelectx0x0ComputedData.autocomplete" :filterable="tSelectx0x0ComputedData.filterable" :no-match-text="tSelectx0x0ComputedData.no-match-text" :no-data-text="tSelectx0x0ComputedData.no-data-text" :c-style="tSelectx0x0ComputedData.cStyle" :multiple-limit="tSelectx0x0ComputedData.multipleLimit" :data="tSelectx0x0ComputedData.data" @change="onchange1772162646268_0_0">` +
`</t-select>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 37" id="t-image-base-2474.b4f6e7302" class="wysgjgy-t-image-base-0-1"  :src="tImageBasex0x1ComputedData.src" :fit="tImageBasex0x1ComputedData.fit" :c-style="tImageBasex0x1ComputedData.cStyle">` +
`</t-image-base>` +
`<t-rect id="t-rect-6f23.d3c45bdda" class="wysgjgy-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-fe9d.e278b84ee" class="wysgjgy-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-5d97.16e2abfb8" class="wysgjgy-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 37" id="t-image-base-92fe.4787f97cc" class="wysgjgy-t-image-base-0-5"  :src="tImageBasex0x5ComputedData.src" :fit="tImageBasex0x5ComputedData.fit" :c-style="tImageBasex0x5ComputedData.cStyle">` +
`</t-image-base>` +
`<t-text id="t-text-3967.b80800c97" class="wysgjgy-t-text-0-6"  :label="tTextx0x6ComputedData.label" :editable="tTextx0x6ComputedData.editable" :c-style="tTextx0x6ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-61a9.108e9c484" class="wysgjgy-t-text-0-7"  :label="tTextx0x7ComputedData.label" :editable="tTextx0x7ComputedData.editable" :c-style="tTextx0x7ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-59b4.db8177939" class="wysgjgy-t-text-0-8"  :label="tTextx0x8ComputedData.label" :editable="tTextx0x8ComputedData.editable" :c-style="tTextx0x8ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-f0a1.29dca8175" class="wysgjgy-t-text-0-9"  :label="tTextx0x9ComputedData.label" :editable="tTextx0x9ComputedData.editable" :c-style="tTextx0x9ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-9fcc.54eb75146" class="wysgjgy-t-text-0-10"  :label="tTextx0x10ComputedData.label" :editable="tTextx0x10ComputedData.editable" :c-style="tTextx0x10ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-1586.00fcbf6b" class="wysgjgy-t-text-0-11"  :label="tTextx0x11ComputedData.label" :editable="tTextx0x11ComputedData.editable" :c-style="tTextx0x11ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-00b5.a56bf13ce" class="wysgjgy-t-text-unit-0-12"  :c-style="tTextUnitx0x12ComputedData.cStyle" :content="replaceCssVariables(filterData(state.liveObj.zxbwwz, componentPropBindingMap?.['t-text-unit-00b5.a56bf13ce']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x12ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x12ComputedData.showOverflowTooltip" @click="onclick1772012106073">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-63e0.2b598a7" class="wysgjgy-t-text-unit-0-13"  :c-style="tTextUnitx0x13ComputedData.cStyle" :content="replaceCssVariables(filterData(state.liveObj.tywz, componentPropBindingMap?.['t-text-unit-63e0.2b598a7']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x13ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x13ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-e480.167e6e69b" class="wysgjgy-t-text-unit-0-14"  :c-style="tTextUnitx0x14ComputedData.cStyle" :content="replaceCssVariables(filterData(state.liveObj.wlrqwz, componentPropBindingMap?.['t-text-unit-e480.167e6e69b']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x14ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x14ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-25d8.657b23dc" class="wysgjgy-t-text-unit-0-15"  :c-style="tTextUnitx0x15ComputedData.cStyle" :content="replaceCssVariables(filterData(state.liveObj.gjzdbh, componentPropBindingMap?.['t-text-unit-25d8.657b23dc']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x15ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x15ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-af52.ae9748dc4" class="wysgjgy-t-rect-0-16"  :tip="tRectx0x16ComputedData.tip" :label="tRectx0x16ComputedData.label" :active="tRectx0x16ComputedData.active" :c-style="tRectx0x16ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-7792.95dc3002e" class="wysgjgy-t-text-0-17"  :label="tTextx0x17ComputedData.label" :editable="tTextx0x17ComputedData.editable" :c-style="tTextx0x17ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-129d.9687cac69" class="wysgjgy-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle" @click="onclick1772012169801">` +
`</t-rect>` +
`<t-component id="t-component-6838.8435f0913" class="wysgjgy-t-component-0-19"  :name="tComponentx0x19ComputedData.name" :c-style="tComponentx0x19ComputedData.cStyle" :src="tComponentx0x19ComputedData.src" :component-name="tComponentx0x19ComputedData.componentName">` +
`</t-component>` +
`<t-text id="t-text-f3aa.b702c72fc" class="wysgjgy-t-text-0-20"  :label="tTextx0x20ComputedData.label" :editable="tTextx0x20ComputedData.editable" :c-style="tTextx0x20ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-023e.588344e39" class="wysgjgy-t-rect-0-21"  :tip="tRectx0x21ComputedData.tip" :label="tRectx0x21ComputedData.label" :active="tRectx0x21ComputedData.active" :c-style="tRectx0x21ComputedData.cStyle" @click="onclick1772009539184">` +
`</t-rect>` +
`<t-rect id="t-rect-380c.4db07eea" class="wysgjgy-t-rect-0-22"  :tip="tRectx0x22ComputedData.tip" :label="tRectx0x22ComputedData.label" :active="tRectx0x22ComputedData.active" :c-style="tRectx0x22ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 34" id="t-image-base-8bf0.4932654d6" class="wysgjgy-t-image-base-0-23"  :src="tImageBasex0x23ComputedData.src" :fit="tImageBasex0x23ComputedData.fit" :c-style="tImageBasex0x23ComputedData.cStyle">` +
`</t-image-base>` +
`<t-rect id="t-rect-c9fe.1992e3394" class="wysgjgy-t-rect-0-24"  :tip="tRectx0x24ComputedData.tip" :label="tRectx0x24ComputedData.label" :active="tRectx0x24ComputedData.active" :c-style="tRectx0x24ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c104.320bd1bc4" class="wysgjgy-t-rect-0-25"  :tip="tRectx0x25ComputedData.tip" :label="tRectx0x25ComputedData.label" :active="tRectx0x25ComputedData.active" :c-style="tRectx0x25ComputedData.cStyle">` +
`</t-rect>` +
`<t-line id="t-line-b181.ade71fb8e" class="wysgjgy-t-line-0-26"  :c-style="tLinex0x26ComputedData.cStyle">` +
`</t-line>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 34" id="t-image-base-29c5.a4a374598" class="wysgjgy-t-image-base-0-27"  :src="tImageBasex0x27ComputedData.src" :fit="tImageBasex0x27ComputedData.fit" :c-style="tImageBasex0x27ComputedData.cStyle">` +
`</t-image-base>` +
`<t-text id="t-text-b891.da41ab3e6" class="wysgjgy-t-text-0-28"  :label="tTextx0x28ComputedData.label" :editable="tTextx0x28ComputedData.editable" :c-style="tTextx0x28ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-2e65.277e62223" class="wysgjgy-t-text-0-29"  :label="tTextx0x29ComputedData.label" :editable="tTextx0x29ComputedData.editable" :c-style="tTextx0x29ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-8fd2.7181ac62a" class="wysgjgy-t-text-0-30"  :label="tTextx0x30ComputedData.label" :editable="tTextx0x30ComputedData.editable" :c-style="tTextx0x30ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-1df1.cf160af2b" class="wysgjgy-t-text-unit-0-31"  :c-style="tTextUnitx0x31ComputedData.cStyle" :content="replaceCssVariables(filterData(state.negativeOxygenObj.zuigaozhi, componentPropBindingMap?.['t-text-unit-1df1.cf160af2b']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x31ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x31ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-9d8d.895c32f1f" class="wysgjgy-t-text-unit-0-32"  :c-style="tTextUnitx0x32ComputedData.cStyle" :content="replaceCssVariables(filterData(state.negativeOxygenObj.junzhi, componentPropBindingMap?.['t-text-unit-9d8d.895c32f1f']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x32ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x32ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-1c38.fcd54a4c" class="wysgjgy-t-text-unit-0-33"  :c-style="tTextUnitx0x33ComputedData.cStyle" :content="replaceCssVariables(filterData(state.negativeOxygenObj.zuidizhi, componentPropBindingMap?.['t-text-unit-1c38.fcd54a4c']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x33ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x33ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-87b5.a20f9348c" class="wysgjgy-t-rect-0-34"  :tip="tRectx0x34ComputedData.tip" :label="tRectx0x34ComputedData.label" :active="tRectx0x34ComputedData.active" :c-style="tRectx0x34ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-94d8.d51dc1e6e" class="wysgjgy-t-text-0-35"  :label="tTextx0x35ComputedData.label" :editable="tTextx0x35ComputedData.editable" :c-style="tTextx0x35ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-ae8d.537bc05bf" class="wysgjgy-t-rect-0-36"  :tip="tRectx0x36ComputedData.tip" :label="tRectx0x36ComputedData.label" :active="tRectx0x36ComputedData.active" :c-style="tRectx0x36ComputedData.cStyle" @click="onclick1765505906524_10_0">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 36" id="t-image-base-2eb6.88cbfb7b6" class="wysgjgy-t-image-base-0-37"  :src="tImageBasex0x37ComputedData.src" :fit="tImageBasex0x37ComputedData.fit" :c-style="tImageBasex0x37ComputedData.cStyle">` +
`</t-image-base>` +
`<t-rect id="t-rect-c21f.111713054" class="wysgjgy-t-rect-0-38"  :tip="tRectx0x38ComputedData.tip" :label="tRectx0x38ComputedData.label" :active="tRectx0x38ComputedData.active" :c-style="tRectx0x38ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 36" id="t-image-base-cca2.15c8232dc" class="wysgjgy-t-image-base-0-40"  :src="tImageBasex0x40ComputedData.src" :fit="tImageBasex0x40ComputedData.fit" :c-style="tImageBasex0x40ComputedData.cStyle">` +
`</t-image-base>` +
`<t-text id="t-text-5eb3.f9e0da7e" class="wysgjgy-t-text-0-41"  :label="tTextx0x41ComputedData.label" :editable="tTextx0x41ComputedData.editable" :c-style="tTextx0x41ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-ff2a.d8d49e6ca" class="wysgjgy-t-text-0-42"  :label="tTextx0x42ComputedData.label" :editable="tTextx0x42ComputedData.editable" :c-style="tTextx0x42ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-e7c1.0da67b25a" class="wysgjgy-t-text-0-43"  :label="tTextx0x43ComputedData.label" :editable="tTextx0x43ComputedData.editable" :c-style="tTextx0x43ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-2965.641fea52e" class="wysgjgy-t-text-unit-0-44"  :c-style="tTextUnitx0x44ComputedData.cStyle" :content="replaceCssVariables(filterData(state.economicObj.sjdcwt, componentPropBindingMap?.['t-text-unit-2965.641fea52e']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x44ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x44ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-6a32.71b5bd1f2" class="wysgjgy-t-text-unit-0-45"  :c-style="tTextUnitx0x45ComputedData.cStyle" :content="replaceCssVariables(filterData(state.economicObj.tjwt, componentPropBindingMap?.['t-text-unit-6a32.71b5bd1f2']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x45ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x45ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-f294.199e7a815" class="wysgjgy-t-text-unit-0-46"  :c-style="tTextUnitx0x46ComputedData.cStyle" :content="replaceCssVariables(filterData(state.economicObj.zydcwt, componentPropBindingMap?.['t-text-unit-f294.199e7a815']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x46ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x46ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-907d.38f0513c2" class="wysgjgy-t-rect-0-47"  :tip="tRectx0x47ComputedData.tip" :label="tRectx0x47ComputedData.label" :active="tRectx0x47ComputedData.active" :c-style="tRectx0x47ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-a013.d0a6cc335" class="wysgjgy-t-text-0-48"  :label="tTextx0x48ComputedData.label" :editable="tTextx0x48ComputedData.editable" :c-style="tTextx0x48ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-bdbb.b09cfdd" class="wysgjgy-t-rect-0-49"  :tip="tRectx0x49ComputedData.tip" :label="tRectx0x49ComputedData.label" :active="tRectx0x49ComputedData.active" :c-style="tRectx0x49ComputedData.cStyle" @click="onclick1772012416160">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 35" id="t-image-base-65df.85cd04d5d" class="wysgjgy-t-image-base-0-50"  :src="tImageBasex0x50ComputedData.src" :fit="tImageBasex0x50ComputedData.fit" :c-style="tImageBasex0x50ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 35" id="t-image-base-bef4.b77431b82" class="wysgjgy-t-image-base-0-51"  :src="tImageBasex0x51ComputedData.src" :fit="tImageBasex0x51ComputedData.fit" :c-style="tImageBasex0x51ComputedData.cStyle" @click="onclick1772009925273">` +
`</t-image-base>` +
`<t-rect id="t-rect-36c1.3fdbd4c1b" class="wysgjgy-t-rect-0-52"  :tip="tRectx0x52ComputedData.tip" :label="tRectx0x52ComputedData.label" :active="tRectx0x52ComputedData.active" :c-style="tRectx0x52ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-584c.39a0f3ea3" class="wysgjgy-t-rect-0-53"  :tip="tRectx0x53ComputedData.tip" :label="tRectx0x53ComputedData.label" :active="tRectx0x53ComputedData.active" :c-style="tRectx0x53ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-9e12.2e658bd14" class="wysgjgy-t-text-0-54"  :label="tTextx0x54ComputedData.label" :editable="tTextx0x54ComputedData.editable" :c-style="tTextx0x54ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-96ca.4bf887f39" class="wysgjgy-t-text-0-55"  :label="tTextx0x55ComputedData.label" :editable="tTextx0x55ComputedData.editable" :c-style="tTextx0x55ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-7a2a.4ce5e45a6" class="wysgjgy-t-text-0-56"  :label="tTextx0x56ComputedData.label" :editable="tTextx0x56ComputedData.editable" :c-style="tTextx0x56ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-9ced.f0e01b032" class="wysgjgy-t-text-unit-0-57"  :c-style="tTextUnitx0x57ComputedData.cStyle" :content="replaceCssVariables(filterData(state.mainWaterObj.khmb, componentPropBindingMap?.['t-text-unit-9ced.f0e01b032']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x57ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x57ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-13cf.c50c36c0d" class="wysgjgy-t-text-unit-0-60"  :c-style="tTextUnitx0x60ComputedData.cStyle" :content="replaceCssVariables(filterData(state.mainWaterObj.ddyl, componentPropBindingMap?.['t-text-unit-13cf.c50c36c0d']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x60ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x60ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-98ec.963cbc2e" class="wysgjgy-t-rect-0-61"  :tip="tRectx0x61ComputedData.tip" :label="tRectx0x61ComputedData.label" :active="tRectx0x61ComputedData.active" :c-style="tRectx0x61ComputedData.cStyle" @click="onclick1772009931192">` +
`</t-rect>` +
`<t-rect id="t-rect-df9b.46c9eef8c" class="wysgjgy-t-rect-0-62"  :tip="tRectx0x62ComputedData.tip" :label="tRectx0x62ComputedData.label" :active="tRectx0x62ComputedData.active" :c-style="tRectx0x62ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-4361.271e6b858" class="wysgjgy-t-text-0-63"  :label="tTextx0x63ComputedData.label" :editable="tTextx0x63ComputedData.editable" :c-style="tTextx0x63ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-28d5.1b685e69a" class="wysgjgy-t-text-unit-0-64"  :c-style="tTextUnitx0x64ComputedData.cStyle" :content="replaceCssVariables(filterData(state.mainWaterObj.xz, componentPropBindingMap?.['t-text-unit-28d5.1b685e69a']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x64ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x64ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-common id="t-text-common-c4a5.755e22f9f" class="wysgjgy-t-text-common-0-65"  :label="tTextCommonx0x65ComputedData.label" :editable="tTextCommonx0x65ComputedData.editable" :c-style="tTextCommonx0x65ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-unit id="t-text-unit-f4c5.f6d0faf96" class="wysgjgy-t-text-unit-0-67"  :c-style="tTextUnitx0x67ComputedData.cStyle" :content="replaceCssVariables(filterData(state.mainWaterObj.hbRate, componentPropBindingMap?.['t-text-unit-f4c5.f6d0faf96']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x67ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x67ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-common id="t-text-common-ebbe.008ecc22c" class="wysgjgy-t-text-common-0-68"  :label="tTextCommonx0x68ComputedData.label" :editable="tTextCommonx0x68ComputedData.editable" :c-style="tTextCommonx0x68ComputedData.cStyle">` +
`</t-text-common>` +
`<t-image-base id="t-image-base-3a79.a24a04b72" class="wysgjgy-t-image-base-0-69"  :src="tImageBasex0x69ComputedData.src" :fit="tImageBasex0x69ComputedData.fit" :c-style="tImageBasex0x69ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base id="t-image-base-adb9.fef8fc69a" class="wysgjgy-t-image-base-0-70"  :src="tImageBasex0x70ComputedData.src" :fit="tImageBasex0x70ComputedData.fit" :c-style="tImageBasex0x70ComputedData.cStyle">` +
`</t-image-base>` +
`<t-text-unit id="t-text-unit-5615.9983ab1df" class="wysgjgy-t-text-unit-0-71"  :c-style="tTextUnitx0x71ComputedData.cStyle" :content="replaceCssVariables(filterData(state.mainWaterObj.tbRate, componentPropBindingMap?.['t-text-unit-5615.9983ab1df']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x71ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x71ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-3c7e.1232be824" class="wysgjgy-t-rect-0-72"  :tip="tRectx0x72ComputedData.tip" :label="tRectx0x72ComputedData.label" :active="tRectx0x72ComputedData.active" :c-style="tRectx0x72ComputedData.cStyle" @click="onclick1772012620298">` +
`</t-rect>` +
`<t-text-unit id="t-text-unit-959f.a0e1d10e3" class="wysgjgy-t-text-unit-0-73"  :c-style="tTextUnitx0x73ComputedData.cStyle" :content="replaceCssVariables(filterData(state.liveObj.hfjz, componentPropBindingMap?.['t-text-unit-959f.a0e1d10e3']['content'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x73ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x73ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-select-b014.ff6cc6ca8":{"attributeName":"tSelectx0x0","activeValue":{"filters":[]},"options":{"filters":[]},"alias":{"filters":[]},"multiple":{"filters":[]},"placeholder":{"filters":[]},"clearable":{"filters":[]},"disabled":{"filters":[]},"collapseTags":{"filters":[]},"name":{"filters":[]},"autocomplete":{"filters":[]},"filterable":{"filters":[]},"no-match-text":{"filters":[]},"no-data-text":{"filters":[]},"cStyle":{"filters":[]},"multipleLimit":{"filters":[]},"data":{"filters":[]}},"t-image-base-2474.b4f6e7302":{"attributeName":"tImageBasex0x1","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-6f23.d3c45bdda":{"attributeName":"tRectx0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-fe9d.e278b84ee":{"attributeName":"tRectx0x3","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-5d97.16e2abfb8":{"attributeName":"tRectx0x4","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-92fe.4787f97cc":{"attributeName":"tImageBasex0x5","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3967.b80800c97":{"attributeName":"tTextx0x6","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-61a9.108e9c484":{"attributeName":"tTextx0x7","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-59b4.db8177939":{"attributeName":"tTextx0x8","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-f0a1.29dca8175":{"attributeName":"tTextx0x9","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-9fcc.54eb75146":{"attributeName":"tTextx0x10","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-1586.00fcbf6b":{"attributeName":"tTextx0x11","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-00b5.a56bf13ce":{"attributeName":"tTextUnitx0x12","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-63e0.2b598a7":{"attributeName":"tTextUnitx0x13","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-e480.167e6e69b":{"attributeName":"tTextUnitx0x14","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-25d8.657b23dc":{"attributeName":"tTextUnitx0x15","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-af52.ae9748dc4":{"attributeName":"tRectx0x16","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-7792.95dc3002e":{"attributeName":"tTextx0x17","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-129d.9687cac69":{"attributeName":"tRectx0x18","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-component-6838.8435f0913":{"attributeName":"tComponentx0x19","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-text-f3aa.b702c72fc":{"attributeName":"tTextx0x20","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-023e.588344e39":{"attributeName":"tRectx0x21","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-380c.4db07eea":{"attributeName":"tRectx0x22","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-8bf0.4932654d6":{"attributeName":"tImageBasex0x23","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-c9fe.1992e3394":{"attributeName":"tRectx0x24","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-c104.320bd1bc4":{"attributeName":"tRectx0x25","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-line-b181.ade71fb8e":{"attributeName":"tLinex0x26","cStyle":{"filters":[]}},"t-image-base-29c5.a4a374598":{"attributeName":"tImageBasex0x27","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-b891.da41ab3e6":{"attributeName":"tTextx0x28","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-2e65.277e62223":{"attributeName":"tTextx0x29","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-8fd2.7181ac62a":{"attributeName":"tTextx0x30","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-1df1.cf160af2b":{"attributeName":"tTextUnitx0x31","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-9d8d.895c32f1f":{"attributeName":"tTextUnitx0x32","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-1c38.fcd54a4c":{"attributeName":"tTextUnitx0x33","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-87b5.a20f9348c":{"attributeName":"tRectx0x34","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-94d8.d51dc1e6e":{"attributeName":"tTextx0x35","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-ae8d.537bc05bf":{"attributeName":"tRectx0x36","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-2eb6.88cbfb7b6":{"attributeName":"tImageBasex0x37","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-c21f.111713054":{"attributeName":"tRectx0x38","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-305b.c2ecd71cd":{"attributeName":"tRectx0x39"},"t-image-base-cca2.15c8232dc":{"attributeName":"tImageBasex0x40","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-5eb3.f9e0da7e":{"attributeName":"tTextx0x41","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-ff2a.d8d49e6ca":{"attributeName":"tTextx0x42","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-e7c1.0da67b25a":{"attributeName":"tTextx0x43","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-2965.641fea52e":{"attributeName":"tTextUnitx0x44","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-6a32.71b5bd1f2":{"attributeName":"tTextUnitx0x45","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-f294.199e7a815":{"attributeName":"tTextUnitx0x46","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-907d.38f0513c2":{"attributeName":"tRectx0x47","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-a013.d0a6cc335":{"attributeName":"tTextx0x48","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-bdbb.b09cfdd":{"attributeName":"tRectx0x49","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-65df.85cd04d5d":{"attributeName":"tImageBasex0x50","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-bef4.b77431b82":{"attributeName":"tImageBasex0x51","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-36c1.3fdbd4c1b":{"attributeName":"tRectx0x52","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-584c.39a0f3ea3":{"attributeName":"tRectx0x53","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-9e12.2e658bd14":{"attributeName":"tTextx0x54","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-96ca.4bf887f39":{"attributeName":"tTextx0x55","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-7a2a.4ce5e45a6":{"attributeName":"tTextx0x56","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-9ced.f0e01b032":{"attributeName":"tTextUnitx0x57","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-3d77.4db76105e":{"attributeName":"tTextUnitx0x58"},"t-text-unit-a8a3.a212729f":{"attributeName":"tTextUnitx0x59"},"t-text-unit-13cf.c50c36c0d":{"attributeName":"tTextUnitx0x60","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-98ec.963cbc2e":{"attributeName":"tRectx0x61","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-df9b.46c9eef8c":{"attributeName":"tRectx0x62","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-4361.271e6b858":{"attributeName":"tTextx0x63","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-28d5.1b685e69a":{"attributeName":"tTextUnitx0x64","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-common-c4a5.755e22f9f":{"attributeName":"tTextCommonx0x65","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-581d.b168db52a":{"attributeName":"tImageBasex0x66"},"t-text-unit-f4c5.f6d0faf96":{"attributeName":"tTextUnitx0x67","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-common-ebbe.008ecc22c":{"attributeName":"tTextCommonx0x68","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-3a79.a24a04b72":{"attributeName":"tImageBasex0x69","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-adb9.fef8fc69a":{"attributeName":"tImageBasex0x70","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-5615.9983ab1df":{"attributeName":"tTextUnitx0x71","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-3c7e.1232be824":{"attributeName":"tRectx0x72","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-959f.a0e1d10e3":{"attributeName":"tTextUnitx0x73","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}}};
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
   monitorTime: "",
   liveObj: {"gjzdbh":"11","zxbwwz":"20","tywz":"16","wlrqwz":"12","hfjz":"1100"},
   economicObj: {"zydcwt":"1","sjdcwt":"3","tjwt":"2"},
   mainWaterObj: {"xz":"85","tbRate":"2.71","hbRate":"0.66","khmb":"98","ddyl":"90","controlLevelSelect":"1"},
   negativeOxygenObj: {"junzhi":"1400","zuigaozhi":"6200","zuidizhi":"1500"},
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
tSelectx0x0: {
defaultStyle: {
            default: {"width":"82px","height":"26px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--business-show-bg30)","borderLeft":"1px none var(--business-show-bg50)","borderTop":"1px none var(--business-show-bg50)","borderRight":"1px none var(--business-show-bg50)","borderBottom":"1px none var(--business-show-bg50)","color":"var(--t-white)","fontSize":"14","animationName":"","pointerEvents":"auto","paddingLeft":"12px","paddingRight":"0","position":"unset","left":"57px","top":"224px","max-width":"500px","min-width":"138px"},
            
            },
 default: { 
 
activeValue:["1"],
options:[{"value":"1","label":"国控","disabled":false},{"value":"2","label":"省控","disabled":false},{"value":"9","label":"小流域","disabled":false}],
alias:{"label":"label","value":"value","disabled":"disabled"},
multiple:true,
placeholder:"请选择",
clearable:false,
disabled:false,
collapseTags:true,
name:"",
autocomplete:"off",
filterable:false,
'no-match-text':"无匹配数据",
'no-data-text':"无数据",
cStyle:{"wrapper":{"default":{"width":"82px","height":"26px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--business-show-bg30)","borderLeft":"1px none var(--business-show-bg50)","borderTop":"1px none var(--business-show-bg50)","borderRight":"1px none var(--business-show-bg50)","borderBottom":"1px none var(--business-show-bg50)","color":"var(--t-white)","fontSize":"14","animationName":"","pointerEvents":"auto","paddingLeft":"12px","paddingRight":"0","position":"unset","left":"57px","top":"224px","max-width":"500px","min-width":"138px"},"focus":{"borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)"},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"placeholder":{"default":{"color":"var(--business-text-avianize)","fontSize":"var(--text-size-14)","backgroundColor":""}},"tag":{"default":{"backgroundColor":"var(--business-btn-default)","color":"#fff","height":"22px","lineHeight":"20px","width":"auto","maxWidth":"auto !important"}},"dropdownWrapper":{"default":{"backgroundColor":"var(--business-dialog-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","width":"300px","left":"0 !important","right":"0 !important","top":"42px !important","height":""}},"arrow":{"default":{"backgroundImage":"var(--select-arrow-up-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"6px 4px","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","fontSize":"14px","color":"var(--business-unit-icon)"}},"dropdownArrow":{"default":{"backgroundColor":"rgba(69, 87, 163, 0)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"}},"dropdownItem":{"default":{"fontSize":"14px","color":"var(--t-white)","width":"300px"},"hover":{"backgroundColor":"var(--business-show-bg15)","color":"var(--business-theme)","fontSize":"18","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"},"active":{"color":"var(--business-theme)","backgroundColor":"var(--business-show-bg15)","fontSize":"14px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}},"dropdownItemText":{"default":{"whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","fontSize":"var(--text-size-14)"},"active":{"fontSize":"var(--text-size-14)"}},"tagText":{"default":{"fontSize":"var(--text-size-14)","max-width":"30px !important"}}},
multipleLimit:4,
data:[], 
 },
},
tImageBasex0x1: {
defaultStyle: {
            default: {"width":"400px","height":"170px","position":"unset","left":"0px","top":"426px","backgroundImage":"url(assets/images/2026-02-26/cb5743100e694b7cb73058842f7f0a6d.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 165px","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"170px","position":"unset","left":"0px","top":"426px","backgroundImage":"url(assets/images/2026-02-26/cb5743100e694b7cb73058842f7f0a6d.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 165px","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"300px","top":"477px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"300px","top":"477px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"216px","top":"476px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"216px","top":"476px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"115px","top":"474px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"115px","top":"474px","position":"unset","animationName":""}}}, 
 },
},
tImageBasex0x5: {
defaultStyle: {
            default: {"width":"400px","height":"170px","position":"unset","left":"0px","top":"426px","backgroundImage":"url(assets/images/2026-02-26/4ee74c630b674dd9a4032abe7c2c6ac9.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 165px","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"170px","position":"unset","left":"0px","top":"426px","backgroundImage":"url(assets/images/2026-02-26/4ee74c630b674dd9a4032abe7c2c6ac9.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 165px","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x6: {
defaultStyle: {
            default: {"width":"68px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"227px","top":"477px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"特有物种",
editable:false,
cStyle:{"wrapper":{"default":{"width":"68px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"227px","top":"477px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x7: {
defaultStyle: {
            default: {"width":"86px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"307px","top":"476px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"外来入侵物种",
editable:false,
cStyle:{"wrapper":{"default":{"width":"86px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"307px","top":"476px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x8: {
defaultStyle: {
            default: {"width":"85px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"121px","top":"477px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"珍稀濒危物种",
editable:false,
cStyle:{"wrapper":{"default":{"width":"85px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"121px","top":"477px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x9: {
defaultStyle: {
            default: {"width":"102px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"476px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"国家重点保护",
editable:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"476px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x10: {
defaultStyle: {
            default: {"width":"162px","height":"14px","color":"var(--t-text)","fontSize":"20px","lineHeight":"20px","position":"unset","left":"86px","top":"557px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"黄腹角雉种群数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"162px","height":"14px","color":"var(--t-text)","fontSize":"20px","lineHeight":"20px","position":"unset","left":"86px","top":"557px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x11: {
defaultStyle: {
            default: {"width":"77px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"163px","top":"537px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"旗舰物种",
editable:false,
cStyle:{"wrapper":{"default":{"width":"77px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"163px","top":"537px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextUnitx0x12: {
defaultStyle: {
            default: {"width":"70px","height":"30px","position":"unset","left":"132px","top":"496px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","position":"unset","left":"132px","top":"496px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"20",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x13: {
defaultStyle: {
            default: {"width":"70px","height":"30px","position":"unset","left":"224px","top":"496px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","position":"unset","left":"224px","top":"496px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"16",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x14: {
defaultStyle: {
            default: {"width":"70px","height":"30px","position":"unset","left":"321px","top":"496px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","position":"unset","left":"321px","top":"496px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"12",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x15: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"34px","top":"496px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"34px","top":"496px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"11",
unit:"个",
showOverflowTooltip:true, 
 },
},
tRectx0x16: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"433px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"433px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x17: {
defaultStyle: {
            default: {"width":"142px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"440px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"物种多样性",
editable:false,
cStyle:{"wrapper":{"default":{"width":"142px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"440px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"398px","height":"38px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"0px none rgb(23,62,228)","borderLeft":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","position":"unset","left":"1px","top":"428px","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"398px","height":"38px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"0px none rgb(23,62,228)","borderLeft":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","position":"unset","left":"1px","top":"428px","cursor":"pointer"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tComponentx0x19: {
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
tTextx0x20: {
defaultStyle: {
            default: {"width":"195px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"55px","top":"18px","fontStyle":"italic","letterSpacing":"1px","animationName":""},
            
            },
 default: { 
 
label:"武夷山国家公园",
editable:false,
cStyle:{"wrapper":{"default":{"width":"195px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"55px","top":"18px","fontStyle":"italic","letterSpacing":"1px","animationName":""}}}, 
 },
},
tRectx0x21: {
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
tRectx0x22: {
defaultStyle: {
            default: {"width":"25px","height":"34px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","position":"unset","left":"205px","top":"13px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"25px","height":"34px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","position":"unset","left":"205px","top":"13px","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tImageBasex0x23: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"62px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"62px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tRectx0x24: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"136px","top":"114px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"136px","top":"114px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x25: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"276px","top":"113px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"276px","top":"113px","position":"unset","animationName":""}}}, 
 },
},
tLinex0x26: {
defaultStyle: {
            default: {"width":"368px","height":"1px","position":"unset","left":"17px","top":"170px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"368px","height":"1px","position":"unset","left":"17px","top":"170px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x27: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"62px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"62px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x28: {
defaultStyle: {
            default: {"width":"33px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"48px","top":"111px","animationName":""},
            
            },
 default: { 
 
label:"均值",
editable:false,
cStyle:{"wrapper":{"default":{"width":"33px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"48px","top":"111px","animationName":""}}}, 
 },
},
tTextx0x29: {
defaultStyle: {
            default: {"width":"49px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"179px","top":"110px","animationName":""},
            
            },
 default: { 
 
label:"最高值",
editable:false,
cStyle:{"wrapper":{"default":{"width":"49px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"179px","top":"110px","animationName":""}}}, 
 },
},
tTextx0x30: {
defaultStyle: {
            default: {"width":"49px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"322px","top":"110px","animationName":""},
            
            },
 default: { 
 
label:"最低值",
editable:false,
cStyle:{"wrapper":{"default":{"width":"49px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"322px","top":"110px","animationName":""}}}, 
 },
},
tTextUnitx0x31: {
defaultStyle: {
            default: {"width":"132px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"144px","top":"128px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"132px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"144px","top":"128px","position":"unset"}},"text":{"default":{"fontSize":"28px","lineHeight":"28px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"6200",
unit:"个/cm³",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x32: {
defaultStyle: {
            default: {"width":"132px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"6px","top":"128px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"132px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"6px","top":"128px","position":"unset"}},"text":{"default":{"fontSize":"28px","lineHeight":"28px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"1400",
unit:"个/cm³",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x33: {
defaultStyle: {
            default: {"width":"132px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"277px","top":"128px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"132px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"277px","top":"128px","position":"unset"}},"text":{"default":{"fontSize":"28px","lineHeight":"28px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"1500",
unit:"个/cm³",
showOverflowTooltip:true, 
 },
},
tRectx0x34: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"15px","top":"68px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"15px","top":"68px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x35: {
defaultStyle: {
            default: {"width":"142px","height":"16px","color":"var(--t-text)","position":"unset","left":"50px","top":"76px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"负氧离子浓度",
editable:false,
cStyle:{"wrapper":{"default":{"width":"142px","height":"16px","color":"var(--t-text)","position":"unset","left":"50px","top":"76px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x36: {
defaultStyle: {
            default: {"width":"400px","height":"45px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"0px","top":"62px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"45px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","position":"unset","left":"0px","top":"62px","cursor":"pointer","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tImageBasex0x37: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"303px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"303px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tRectx0x38: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"263px","top":"352px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"263px","top":"352px","position":"unset","animationName":""}}}, 
 },
},
tImageBasex0x40: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"305px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"305px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextx0x41: {
defaultStyle: {
            default: {"width":"68px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"298px","top":"353px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"体检问题",
editable:false,
cStyle:{"wrapper":{"default":{"width":"68px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"298px","top":"353px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x42: {
defaultStyle: {
            default: {"width":"85px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"155px","top":"354px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"省级督察问题",
editable:false,
cStyle:{"wrapper":{"default":{"width":"85px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"155px","top":"354px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x43: {
defaultStyle: {
            default: {"width":"102px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"353px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"中央督察问题",
editable:false,
cStyle:{"wrapper":{"default":{"width":"102px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"353px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextUnitx0x44: {
defaultStyle: {
            default: {"width":"70px","height":"30px","position":"unset","left":"166px","top":"373px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","position":"unset","left":"166px","top":"373px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"3",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x45: {
defaultStyle: {
            default: {"width":"70px","height":"30px","position":"unset","left":"298px","top":"374px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","position":"unset","left":"298px","top":"374px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"2",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x46: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"34px","top":"373px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"center","alignItems":"end","left":"34px","top":"373px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"1",
unit:"个",
showOverflowTooltip:true, 
 },
},
tRectx0x47: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"310px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"310px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x48: {
defaultStyle: {
            default: {"width":"142px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"317px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"生态问题",
editable:false,
cStyle:{"wrapper":{"default":{"width":"142px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"317px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x49: {
defaultStyle: {
            default: {"width":"396px","height":"42px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"3px","top":"305px","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"396px","height":"42px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"3px","top":"305px","cursor":"pointer"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tImageBasex0x50: {
defaultStyle: {
            default: {"width":"400px","height":"115px","position":"unset","left":"1px","top":"181px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"115px","position":"unset","left":"1px","top":"181px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x51: {
defaultStyle: {
            default: {"width":"400px","height":"113px","position":"unset","left":"1px","top":"183px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"113px","position":"unset","left":"1px","top":"183px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tRectx0x52: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"309px","top":"230px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"309px","top":"230px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x53: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"205px","top":"229px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"205px","top":"229px","position":"unset","animationName":""}}}, 
 },
},
tTextx0x54: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"232px","animationName":""},
            
            },
 default: { 
 
label:"现状",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"232px","animationName":""}}}, 
 },
},
tTextx0x55: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"330px","top":"238px","animationName":""},
            
            },
 default: { 
 
label:"达到Ⅰ类",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"330px","top":"238px","animationName":""}}}, 
 },
},
tTextx0x56: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"233px","top":"237px","animationName":""},
            
            },
 default: { 
 
label:"考核目标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"233px","top":"237px","animationName":""}}}, 
 },
},
tTextUnitx0x57: {
defaultStyle: {
            default: {"width":"55px","height":"22px","position":"unset","left":"231px","top":"255px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","gap":"2px","display":"flex"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"55px","height":"22px","position":"unset","left":"231px","top":"255px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","gap":"2px","display":"flex"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-target)","fontFamily":"DIN-black","fontWeight":"400","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":""}}},
content:"98",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x60: {
defaultStyle: {
            default: {"width":"55px","height":"22px","position":"unset","left":"334px","top":"255px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","gap":"2px","display":"flex"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"55px","height":"22px","position":"unset","left":"334px","top":"255px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","gap":"2px","display":"flex"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":""}}},
content:"90",
unit:"%",
showOverflowTooltip:true, 
 },
},
tRectx0x61: {
defaultStyle: {
            default: {"width":"395px","height":"43px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","position":"unset","left":"3px","top":"181px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"395px","height":"43px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","position":"unset","left":"3px","top":"181px","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x62: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"18px","top":"189px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2025-11-19/fa8ce540233a40a9b26e701f8ea04494.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"18px","top":"189px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x63: {
defaultStyle: {
            default: {"width":"210px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"197px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"主要水体Ⅰ-Ⅱ类水质比例",
editable:false,
cStyle:{"wrapper":{"default":{"width":"210px","height":"16px","color":"var(--t-text)","position":"unset","left":"51px","top":"197px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tTextUnitx0x64: {
defaultStyle: {
            default: {"width":"76px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"left","alignItems":"end","left":"17px","top":"250px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"76px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"left","alignItems":"end","left":"17px","top":"250px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"85",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextCommonx0x65: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"109px","top":"264px","background":"unset","backgroundClip":"unset","animationName":""},
            
            },
 default: { 
 
label:"环比",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"109px","top":"264px","background":"unset","backgroundClip":"unset","animationName":""}}}, 
 },
},
tTextUnitx0x67: {
defaultStyle: {
            default: {"width":"46px","height":"14px","flexDirection":"row","justifyContent":"center","alignItems":"center","top":"268px","left":"151px","position":"unset","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"46px","height":"14px","flexDirection":"row","justifyContent":"center","alignItems":"center","top":"268px","left":"151px","position":"unset","animationName":""}},"text":{"default":{"fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","textAlign":"center","lineHeight":"14px","letterSpacing":"0px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset"}},"unit":{"default":{"width":"auto","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","display":"inline-block","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","textAlign":"center","color":"#C5EEEA","background":"unset","backgroundClip":"unset","marginLeft":"2px"}}},
content:"0.66",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextCommonx0x68: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"109px","top":"248px","background":"unset","backgroundClip":"unset","animationName":""},
            
            },
 default: { 
 
label:"同比",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","textAlign":"center","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"109px","top":"248px","background":"unset","backgroundClip":"unset","animationName":""}}}, 
 },
},
tImageBasex0x69: {
defaultStyle: {
            default: {"width":"10px","height":"10px","position":"unset","left":"137px","top":"254px","animationName":""},
            
            },
 default: { 
 
src:"assets/images/2025-11-19/5066536b9d2d4e9486be74f253e90552.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"10px","height":"10px","position":"unset","left":"137px","top":"254px","animationName":""}}}, 
 },
},
tImageBasex0x70: {
defaultStyle: {
            default: {"width":"10px","height":"10px","position":"unset","left":"137px","top":"270px","animationName":""},
            
            },
 default: { 
 
src:"assets/images/2025-11-19/5066536b9d2d4e9486be74f253e90552.png",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"10px","height":"10px","position":"unset","left":"137px","top":"270px","animationName":""}}}, 
 },
},
tTextUnitx0x71: {
defaultStyle: {
            default: {"width":"42px","height":"14px","flexDirection":"row","justifyContent":"center","alignItems":"center","top":"252px","left":"152px","position":"unset","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"42px","height":"14px","flexDirection":"row","justifyContent":"center","alignItems":"center","top":"252px","left":"152px","position":"unset","animationName":""}},"text":{"default":{"fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","textAlign":"center","lineHeight":"14px","letterSpacing":"0px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset"}},"unit":{"default":{"width":"auto","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden","display":"inline-block","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","textAlign":"center","color":"#C5EEEA","background":"unset","backgroundClip":"unset","marginLeft":"2px"}}},
content:"2.71",
unit:"%",
showOverflowTooltip:true, 
 },
},
tRectx0x72: {
defaultStyle: {
            default: {"width":"398px","height":"42px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"1px","top":"181px","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"398px","height":"42px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"auto !important","borderTop":"1px none var(--t-rect-border-color)","borderLeft":"1px none var(--t-rect-border-color)","borderBottom":"1px none var(--t-rect-border-color)","borderRight":"1px none var(--t-rect-border-color)","position":"unset","left":"1px","top":"181px","cursor":"pointer"},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tTextUnitx0x73: {
defaultStyle: {
            default: {"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"left","alignItems":"end","left":"255px","top":"554px","position":"unset"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"70px","height":"30px","fontSize":"14px","lineHeight":"14px","animationName":"","gap":"4px","display":"flex","justifyContent":"left","alignItems":"end","left":"255px","top":"554px","position":"unset"}},"text":{"default":{"fontSize":"32px","lineHeight":"32px","color":"var(--t-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","fontWeight":"700","filter":"drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.36))","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"16px"}}},
content:"1100",
unit:"个",
showOverflowTooltip:true, 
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

// 传递的时间
let time = state.monitorTime;

const activeSelectedArr = state.mainWaterObj.controlLevelSelect ? state.mainWaterObj.controlLevelSelect.split(',') : [];
const activeItem = global.leftWaterGlobalVariables.controlLevelList.filter(item => activeSelectedArr.includes(item.value));
if (type === 'WuYiShanNationalParkWaterQualityRatio') {
  // 添加指标图层
  rootData.rootSocket.emit('message', {
    room: global.socketRoom, // 房间号
    type: 'changeIndicator', // 消息名称
    data: {
      indicator: index,
      time,
      selectedControllevel: activeItem
    },
  });
} else {
  // 添加指标图层
  rootData.rootSocket.emit('message', {
    room: global.socketRoom, // 房间号
    type: 'changeIndicator', // 消息名称
    data: {
      indicator: index,
      time,
    },
  });
}


// 修改监测时间 重新添加图层
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeMonitorTime', // 消息名称
  data: {
    time,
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
const handleSectionSelect = (data) => {
state.mainWaterObj.controlLevelSelect = data.toString();
console.log('state.mainWaterObj.controlLevelSelect', state.mainWaterObj.controlLevelSelect);
// global.leftWaterGlobalVariables.controlLevelSelected = data.toString();
const activeItem = global.leftWaterGlobalVariables.controlLevelList.filter(item => data.includes(item.value));



  // 获取当前选中的指标和时间
  const indicator = global.dashboardGlobalVariables.selectedIndicatorIndex || 1;
  let time = state.monitorTime;
  if (indicator === 2) {
    time = state.drinkWaterState.time;
  }

  // 发送消息通知地图更新筛选
  if (rootData.rootSocket) {
    rootData.rootSocket.emit('message', {
      room: global.socketRoom,
      type: 'changeIndicator',
      data: {
        indicator: indicator,
        time: time,
        selectedControllevel:activeItem
      }
    });
  }

apiRegistry.getMainWater.request();
};
const initPage = () => {
const init = async () => {
  await apiRegistry.getTime.request();
  // 获取主要水体数据
  await apiRegistry.getMainWater.request();
}
init();
};
const onclick1772012106073 = () => {
// 执行自定义方法
handleSelectCard("WuYiShanNationalParkSpeciesDiversity",37);
};
const onclick1772012169801 = () => {
// 执行自定义方法
handleSelectCard("WuYiShanNationalParkSpeciesDiversity",37);
};
const onclick1772009539184 = () => {
// 执行自定义方法
dashboardGlobalFunctions.linkTo("water");
};
const onclick1765505906524_10_0 = () => {
// 执行自定义方法
handleSelectCard("WuYiShanNationalParkNegativeOxygenConcentration",34);
};
const onclick1772012416160 = () => {
// 执行自定义方法
handleSelectCard("WuYiShanNationalParkEcologicalIssues",36);
};
const onclick1772009925273 = () => {
// 执行自定义方法
handleSelectCard("WuYiShanNationalParkWaterQualityRatio",35);
};
const onclick1772009931192 = () => {
};
const onclick1772012620298 = () => {
// 执行自定义方法
handleSelectCard("WuYiShanNationalParkWaterQualityRatio",35);
};
const onchange1768553560343_0_0 = (value,selectValueArr,selectValueItem) => {
// 执行自定义方法
handleSectionSelect(selectValueArr);
};
const onchange1772162646268_0_0 = (value,selectValueArr,selectValueItem) => {
// 执行自定义方法
handleSectionSelect(selectValueArr);
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getTime: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: true, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"REGION_CODE":"global.REGION_CODE","interfaceId":"5f5f4baf49bb7379158533c9ee1f62a0","CODE_WQDATASOURCETYPE":"surfaceWater"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"REGION_CODE":global.REGION_CODE,"interfaceId":"5f5f4baf49bb7379158533c9ee1f62a0","CODE_WQDATASOURCETYPE":"surfaceWater"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"REGION_CODE":global.REGION_CODE,"interfaceId":"5f5f4baf49bb7379158533c9ee1f62a0","CODE_WQDATASOURCETYPE":"surfaceWater"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getTime'] = res.data;
                
     if (res?.data?.data) {
  state.monitorTime = res.data.data.MONITORTIME;

  rootData.rootSocket.emit(
    'message',  // 固定的消息名称，不能修改
    {
      room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
      type: 'threeJSMapChangeAllStatus',  // 消息类型名称
      data: {                   // 消息内容，对象格式
        indicator: 1, // 指标
        time: state.monitorTime, // 时间
        REGION_NAME: global.REGION_NAME, // 行政区名称，非必须
        REGION_CODE: global.REGION_CODE, // 行政区编码
        // 默认驾驶舱（如果默认选中菜单改了，需要同步改）
        mapType: 'jsc', // 当前专题类型，驾驶舱： jsc  生态云：fjsty
      }
    }
  );



} else {
  state.monitorTime = '--';
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
        state.monitorTime = '--';
      reject(error);
    });
  });
},
              },
// 接口函数
 getMainWater: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"DISTRICT_CODE":"350782000000","CODE_WQDATASOURCETYPE":"surfaceWater,smallWater","CODE_CONTROLLEVEL":"state.mainWaterObj.controlLevelSelect","interfaceId":"5b68a402ee2000580080829b4fc68a02","ASSESSTYPE":"culmulate","REGION_CODE":"global.REGION_CODE","MONITORTIME":"state.monitorTime"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"DISTRICT_CODE":"350782000000","CODE_WQDATASOURCETYPE":"surfaceWater,smallWater","CODE_CONTROLLEVEL":state.mainWaterObj.controlLevelSelect,"interfaceId":"5b68a402ee2000580080829b4fc68a02","ASSESSTYPE":"culmulate","REGION_CODE":global.REGION_CODE,"MONITORTIME":state.monitorTime},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"DISTRICT_CODE":"350782000000","CODE_WQDATASOURCETYPE":"surfaceWater,smallWater","CODE_CONTROLLEVEL":state.mainWaterObj.controlLevelSelect,"interfaceId":"5b68a402ee2000580080829b4fc68a02","ASSESSTYPE":"culmulate","REGION_CODE":global.REGION_CODE,"MONITORTIME":state.monitorTime});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getMainWater'] = res.data;
                
     console.log('武夷山公园-主要水体 res', res);
if (res?.data?.data) {
  state.mainWaterObj.xz = res.data.data.GOODTWORATE || '--'; // 现状
  state.mainWaterObj.tbRate = res.data.data.GOODTWORATE_ONYEAR || '--'; // 同比
  state.mainWaterObj.hbRate = res.data.data.GOODTWORATE_LAST || '--'; // 环比
  state.mainWaterObj.khmb = res.data.data.TARGET_TWO || '--'; // 考核目标
  state.mainWaterObj.ddyl = res.data.data.ONERATE || '--'; // 达到一类
  // const data = res.data.data;

  // state.cityData = res?.data?.data;
  // const value = Number(data.EXCELLENT_JQN);
  // state.isOk0 = value > 0 ? 1 : (value < 0 ? -1 : 0);

  // if (Number(data.PM25_JQN) > 0) {
  //   state.isOk1 = 1;
  // } else if (Number(data.PM25_JQN) < 0) {
  //   state.isOk1 = -1;
  // } else {
  //   state.isOk1 = 0;
  // }

  // state.level3TargetValue = (100 - Number(state.cityData.GOODRATE)).toFixed(2);
  // state.level2TargetValue = (100 - Number(state.cityData.GOODTWORATE)).toFixed(2);

  // // 一类占比
  // state.level1TargetValue = data.ONERATE || 0

  // setColor(data.EXCELLENT_YYMB, 0, state);
  // setColor(data.PM25_YYMB, 1, state);

  // // 达到或优于类比例:达到1类 
  // // state.oneRate = 

} else {
  // for (let key in state.cityData) {
  //   state.cityData[key] = '--';
  // }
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
// 监听变量，调取接口
watch(() => [state.mainWaterObj.controlLevelSelect,"culmulate"], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getMainWater', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-wysgjgy', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
initPage();
onMounted(() => {
setPageScale('t-l-c-wysgjgy', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tSelectx0x0ComputedData = computed(() => _.merge({}, componentState.tSelectx0x0.default, componentState.tSelectx0x0?.[state.screenSize]));

 const tImageBasex0x1ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x1.default, componentState.tImageBasex0x1?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tImageBasex0x5ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x5.default, componentState.tImageBasex0x5?.[state.screenSize]));

 const tTextx0x6ComputedData = computed(() => _.merge({}, componentState.tTextx0x6.default, componentState.tTextx0x6?.[state.screenSize]));

 const tTextx0x7ComputedData = computed(() => _.merge({}, componentState.tTextx0x7.default, componentState.tTextx0x7?.[state.screenSize]));

 const tTextx0x8ComputedData = computed(() => _.merge({}, componentState.tTextx0x8.default, componentState.tTextx0x8?.[state.screenSize]));

 const tTextx0x9ComputedData = computed(() => _.merge({}, componentState.tTextx0x9.default, componentState.tTextx0x9?.[state.screenSize]));

 const tTextx0x10ComputedData = computed(() => _.merge({}, componentState.tTextx0x10.default, componentState.tTextx0x10?.[state.screenSize]));

 const tTextx0x11ComputedData = computed(() => _.merge({}, componentState.tTextx0x11.default, componentState.tTextx0x11?.[state.screenSize]));

 const tTextUnitx0x12ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x12.default, componentState.tTextUnitx0x12?.[state.screenSize]));

 const tTextUnitx0x13ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x13.default, componentState.tTextUnitx0x13?.[state.screenSize]));

 const tTextUnitx0x14ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x14.default, componentState.tTextUnitx0x14?.[state.screenSize]));

 const tTextUnitx0x15ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x15.default, componentState.tTextUnitx0x15?.[state.screenSize]));

 const tRectx0x16ComputedData = computed(() => _.merge({}, componentState.tRectx0x16.default, componentState.tRectx0x16?.[state.screenSize]));

 const tTextx0x17ComputedData = computed(() => _.merge({}, componentState.tTextx0x17.default, componentState.tTextx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tComponentx0x19ComputedData = computed(() => _.merge({}, componentState.tComponentx0x19.default, componentState.tComponentx0x19?.[state.screenSize]));

 const tTextx0x20ComputedData = computed(() => _.merge({}, componentState.tTextx0x20.default, componentState.tTextx0x20?.[state.screenSize]));

 const tRectx0x21ComputedData = computed(() => _.merge({}, componentState.tRectx0x21.default, componentState.tRectx0x21?.[state.screenSize]));

 const tRectx0x22ComputedData = computed(() => _.merge({}, componentState.tRectx0x22.default, componentState.tRectx0x22?.[state.screenSize]));

 const tImageBasex0x23ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x23.default, componentState.tImageBasex0x23?.[state.screenSize]));

 const tRectx0x24ComputedData = computed(() => _.merge({}, componentState.tRectx0x24.default, componentState.tRectx0x24?.[state.screenSize]));

 const tRectx0x25ComputedData = computed(() => _.merge({}, componentState.tRectx0x25.default, componentState.tRectx0x25?.[state.screenSize]));

 const tLinex0x26ComputedData = computed(() => _.merge({}, componentState.tLinex0x26.default, componentState.tLinex0x26?.[state.screenSize]));

 const tImageBasex0x27ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x27.default, componentState.tImageBasex0x27?.[state.screenSize]));

 const tTextx0x28ComputedData = computed(() => _.merge({}, componentState.tTextx0x28.default, componentState.tTextx0x28?.[state.screenSize]));

 const tTextx0x29ComputedData = computed(() => _.merge({}, componentState.tTextx0x29.default, componentState.tTextx0x29?.[state.screenSize]));

 const tTextx0x30ComputedData = computed(() => _.merge({}, componentState.tTextx0x30.default, componentState.tTextx0x30?.[state.screenSize]));

 const tTextUnitx0x31ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x31.default, componentState.tTextUnitx0x31?.[state.screenSize]));

 const tTextUnitx0x32ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x32.default, componentState.tTextUnitx0x32?.[state.screenSize]));

 const tTextUnitx0x33ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x33.default, componentState.tTextUnitx0x33?.[state.screenSize]));

 const tRectx0x34ComputedData = computed(() => _.merge({}, componentState.tRectx0x34.default, componentState.tRectx0x34?.[state.screenSize]));

 const tTextx0x35ComputedData = computed(() => _.merge({}, componentState.tTextx0x35.default, componentState.tTextx0x35?.[state.screenSize]));

 const tRectx0x36ComputedData = computed(() => _.merge({}, componentState.tRectx0x36.default, componentState.tRectx0x36?.[state.screenSize]));

 const tImageBasex0x37ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x37.default, componentState.tImageBasex0x37?.[state.screenSize]));

 const tRectx0x38ComputedData = computed(() => _.merge({}, componentState.tRectx0x38.default, componentState.tRectx0x38?.[state.screenSize]));

 const tImageBasex0x40ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x40.default, componentState.tImageBasex0x40?.[state.screenSize]));

 const tTextx0x41ComputedData = computed(() => _.merge({}, componentState.tTextx0x41.default, componentState.tTextx0x41?.[state.screenSize]));

 const tTextx0x42ComputedData = computed(() => _.merge({}, componentState.tTextx0x42.default, componentState.tTextx0x42?.[state.screenSize]));

 const tTextx0x43ComputedData = computed(() => _.merge({}, componentState.tTextx0x43.default, componentState.tTextx0x43?.[state.screenSize]));

 const tTextUnitx0x44ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x44.default, componentState.tTextUnitx0x44?.[state.screenSize]));

 const tTextUnitx0x45ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x45.default, componentState.tTextUnitx0x45?.[state.screenSize]));

 const tTextUnitx0x46ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x46.default, componentState.tTextUnitx0x46?.[state.screenSize]));

 const tRectx0x47ComputedData = computed(() => _.merge({}, componentState.tRectx0x47.default, componentState.tRectx0x47?.[state.screenSize]));

 const tTextx0x48ComputedData = computed(() => _.merge({}, componentState.tTextx0x48.default, componentState.tTextx0x48?.[state.screenSize]));

 const tRectx0x49ComputedData = computed(() => _.merge({}, componentState.tRectx0x49.default, componentState.tRectx0x49?.[state.screenSize]));

 const tImageBasex0x50ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x50.default, componentState.tImageBasex0x50?.[state.screenSize]));

 const tImageBasex0x51ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x51.default, componentState.tImageBasex0x51?.[state.screenSize]));

 const tRectx0x52ComputedData = computed(() => _.merge({}, componentState.tRectx0x52.default, componentState.tRectx0x52?.[state.screenSize]));

 const tRectx0x53ComputedData = computed(() => _.merge({}, componentState.tRectx0x53.default, componentState.tRectx0x53?.[state.screenSize]));

 const tTextx0x54ComputedData = computed(() => _.merge({}, componentState.tTextx0x54.default, componentState.tTextx0x54?.[state.screenSize]));

 const tTextx0x55ComputedData = computed(() => _.merge({}, componentState.tTextx0x55.default, componentState.tTextx0x55?.[state.screenSize]));

 const tTextx0x56ComputedData = computed(() => _.merge({}, componentState.tTextx0x56.default, componentState.tTextx0x56?.[state.screenSize]));

 const tTextUnitx0x57ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x57.default, componentState.tTextUnitx0x57?.[state.screenSize]));

 const tTextUnitx0x60ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x60.default, componentState.tTextUnitx0x60?.[state.screenSize]));

 const tRectx0x61ComputedData = computed(() => _.merge({}, componentState.tRectx0x61.default, componentState.tRectx0x61?.[state.screenSize]));

 const tRectx0x62ComputedData = computed(() => _.merge({}, componentState.tRectx0x62.default, componentState.tRectx0x62?.[state.screenSize]));

 const tTextx0x63ComputedData = computed(() => _.merge({}, componentState.tTextx0x63.default, componentState.tTextx0x63?.[state.screenSize]));

 const tTextUnitx0x64ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x64.default, componentState.tTextUnitx0x64?.[state.screenSize]));

 const tTextCommonx0x65ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x65.default, componentState.tTextCommonx0x65?.[state.screenSize]));

 const tTextUnitx0x67ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x67.default, componentState.tTextUnitx0x67?.[state.screenSize]));

 const tTextCommonx0x68ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x68.default, componentState.tTextCommonx0x68?.[state.screenSize]));

 const tImageBasex0x69ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x69.default, componentState.tImageBasex0x69?.[state.screenSize]));

 const tImageBasex0x70ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x70.default, componentState.tImageBasex0x70?.[state.screenSize]));

 const tTextUnitx0x71ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x71.default, componentState.tTextUnitx0x71?.[state.screenSize]));

 const tRectx0x72ComputedData = computed(() => _.merge({}, componentState.tRectx0x72.default, componentState.tRectx0x72?.[state.screenSize]));

 const tTextUnitx0x73ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x73.default, componentState.tTextUnitx0x73?.[state.screenSize]));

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
tSelectx0x0ComputedData,
tImageBasex0x1ComputedData,
tRectx0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tImageBasex0x5ComputedData,
tTextx0x6ComputedData,
tTextx0x7ComputedData,
tTextx0x8ComputedData,
tTextx0x9ComputedData,
tTextx0x10ComputedData,
tTextx0x11ComputedData,
tTextUnitx0x12ComputedData,
tTextUnitx0x13ComputedData,
tTextUnitx0x14ComputedData,
tTextUnitx0x15ComputedData,
tRectx0x16ComputedData,
tTextx0x17ComputedData,
tRectx0x18ComputedData,
tComponentx0x19ComputedData,
tTextx0x20ComputedData,
tRectx0x21ComputedData,
tRectx0x22ComputedData,
tImageBasex0x23ComputedData,
tRectx0x24ComputedData,
tRectx0x25ComputedData,
tLinex0x26ComputedData,
tImageBasex0x27ComputedData,
tTextx0x28ComputedData,
tTextx0x29ComputedData,
tTextx0x30ComputedData,
tTextUnitx0x31ComputedData,
tTextUnitx0x32ComputedData,
tTextUnitx0x33ComputedData,
tRectx0x34ComputedData,
tTextx0x35ComputedData,
tRectx0x36ComputedData,
tImageBasex0x37ComputedData,
tRectx0x38ComputedData,
tImageBasex0x40ComputedData,
tTextx0x41ComputedData,
tTextx0x42ComputedData,
tTextx0x43ComputedData,
tTextUnitx0x44ComputedData,
tTextUnitx0x45ComputedData,
tTextUnitx0x46ComputedData,
tRectx0x47ComputedData,
tTextx0x48ComputedData,
tRectx0x49ComputedData,
tImageBasex0x50ComputedData,
tImageBasex0x51ComputedData,
tRectx0x52ComputedData,
tRectx0x53ComputedData,
tTextx0x54ComputedData,
tTextx0x55ComputedData,
tTextx0x56ComputedData,
tTextUnitx0x57ComputedData,
tTextUnitx0x60ComputedData,
tRectx0x61ComputedData,
tRectx0x62ComputedData,
tTextx0x63ComputedData,
tTextUnitx0x64ComputedData,
tTextCommonx0x65ComputedData,
tTextUnitx0x67ComputedData,
tTextCommonx0x68ComputedData,
tImageBasex0x69ComputedData,
tImageBasex0x70ComputedData,
tTextUnitx0x71ComputedData,
tRectx0x72ComputedData,
tTextUnitx0x73ComputedData,
onchange1772162646268_0_0,
onclick1772012106073,
onclick1772012169801,
onclick1772009539184,
onclick1765505906524_10_0,
onclick1772012416160,
onclick1772009925273,
onclick1772009931192,
onclick1772012620298,
};
},
};
