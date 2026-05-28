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

import { TComponent, TImageBase, TLine, TRect, TRollingNumber, TRow, TText, TextUnit } from '@ths/design';
export default {components: {
  TComponent,
  TImageBase,
  TLine,
  TRect,
  TRollingNumber,
  TRow,
  TText,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-rightBeautifulCountry" class="t-l-c-rightBeautifulCountry" >` +
`<t-image-base v-if="global.isSelectedBg === 10" id="t-image-base-16ea.9e1b915d8" class="rightBeautifulCountry-t-image-base-0-0"  :src="tImageBasex0x0ComputedData.src" :fit="tImageBasex0x0ComputedData.fit" :c-style="tImageBasex0x0ComputedData.cStyle">` +
`</t-image-base>` +
`<t-rect id="t-rect-96cf.bc1ae79cc" class="rightBeautifulCountry-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base v-if="global.isSelectedBg === 11" id="t-image-base-22f5.7bee58a01" class="rightBeautifulCountry-t-image-base-0-2"  :src="tImageBasex0x2ComputedData.src" :fit="tImageBasex0x2ComputedData.fit" :c-style="tImageBasex0x2ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base v-if="global.isSelectedBg !== 10" id="t-image-base-4f81.e5868f47c" class="rightBeautifulCountry-t-image-base-0-3"  :src="tImageBasex0x3ComputedData.src" :fit="tImageBasex0x3ComputedData.fit" :c-style="tImageBasex0x3ComputedData.cStyle">` +
`</t-image-base>` +
`<t-image-base v-if="global.isSelectedBg !== 11" id="t-image-base-b65b.bf70c4b6" class="rightBeautifulCountry-t-image-base-0-4"  :src="tImageBasex0x4ComputedData.src" :fit="tImageBasex0x4ComputedData.fit" :c-style="tImageBasex0x4ComputedData.cStyle">` +
`</t-image-base>` +
`<t-component id="t-component-568d.7cecfab45" class="rightBeautifulCountry-t-component-0-5"  :name="tComponentx0x5ComputedData.name" :c-style="tComponentx0x5ComputedData.cStyle" :src="tComponentx0x5ComputedData.src" :component-name="tComponentx0x5ComputedData.componentName">` +
`</t-component>` +
`<t-rect v-if="state.forestData.ISSTANDARDS_STR === '已达标'" id="t-rect-4f5b.536d0a55c" class="rightBeautifulCountry-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.lineData.ISSTANDARDS_STR === '已达标'" id="t-rect-21f1.d5abbd0a" class="rightBeautifulCountry-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="tRectx0x7ComputedData.label" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.forestData.ISSTANDARDS_STR === '未达标'" id="t-rect-4f51.9cad7f606" class="rightBeautifulCountry-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.lineData.ISSTANDARDS_STR === '未达标'" id="t-rect-8ad0.bc14764f8" class="rightBeautifulCountry-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-text v-if="state.forestData.ISSTANDARDS_STR === '已达标'" id="t-text-8727.b45ee59d2" class="rightBeautifulCountry-t-text-0-10"  :label="tTextx0x10ComputedData.label" :editable="tTextx0x10ComputedData.editable" :c-style="tTextx0x10ComputedData.cStyle">` +
`</t-text>` +
`<t-text v-if="state.lineData.ISSTANDARDS_STR === '已达标'" id="t-text-8644.dce5dedc7" class="rightBeautifulCountry-t-text-0-11"  :label="tTextx0x11ComputedData.label" :editable="tTextx0x11ComputedData.editable" :c-style="tTextx0x11ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-e3ad.391156575" class="rightBeautifulCountry-t-text-0-12"  :label="tTextx0x12ComputedData.label" :editable="tTextx0x12ComputedData.editable" :c-style="tTextx0x12ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-1e38.8b152c0be" class="rightBeautifulCountry-t-text-0-13"  :label="tTextx0x13ComputedData.label" :editable="tTextx0x13ComputedData.editable" :c-style="tTextx0x13ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-ca8c.f28156286" class="rightBeautifulCountry-t-text-0-14"  :label="tTextx0x14ComputedData.label" :editable="tTextx0x14ComputedData.editable" :c-style="tTextx0x14ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-30f9.bb3135b6c" class="rightBeautifulCountry-t-text-0-15"  :label="tTextx0x15ComputedData.label" :editable="tTextx0x15ComputedData.editable" :c-style="tTextx0x15ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-2456.8cd16e232" class="rightBeautifulCountry-t-text-0-16"  :label="tTextx0x16ComputedData.label" :editable="tTextx0x16ComputedData.editable" :c-style="tTextx0x16ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-66c7.dc900df7b" class="rightBeautifulCountry-t-text-0-17"  :label="tTextx0x17ComputedData.label" :editable="tTextx0x17ComputedData.editable" :c-style="tTextx0x17ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-41ff.d151512ad" class="rightBeautifulCountry-t-text-0-18"  :label="replaceCssVariables(global.countryTime, global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x18ComputedData.editable" :c-style="tTextx0x18ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-b633.4ff7b5544" class="rightBeautifulCountry-t-text-unit-0-19"  :c-style="tTextUnitx0x19ComputedData.cStyle" :justify="tTextUnitx0x19ComputedData.justify" :align="tTextUnitx0x19ComputedData.align" :content="replaceCssVariables(state.forestData.GOOD_RATE_TARGET, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x19ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x19ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-f793.19ead8f4f" class="rightBeautifulCountry-t-text-unit-0-20"  :c-style="tTextUnitx0x20ComputedData.cStyle" :justify="tTextUnitx0x20ComputedData.justify" :align="tTextUnitx0x20ComputedData.align" :content="replaceCssVariables(state.lineData.GOOD_RATE_TARGET, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x20ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x20ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isRed0 === true" id="t-text-unit-ff84.f056582b1" class="rightBeautifulCountry-t-text-unit-0-21"  :c-style="tTextUnitx0x21ComputedData.cStyle" :justify="tTextUnitx0x21ComputedData.justify" :align="tTextUnitx0x21ComputedData.align" :content="replaceCssVariables(state.forestData.GOOD_RATE_YYMB, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x21ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x21ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isRed1 === true" id="t-text-unit-bb5b.1c51e1e46" class="rightBeautifulCountry-t-text-unit-0-22"  :c-style="tTextUnitx0x22ComputedData.cStyle" :justify="tTextUnitx0x22ComputedData.justify" :align="tTextUnitx0x22ComputedData.align" :content="replaceCssVariables(state.lineData.GOOD_RATE_YYMB, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x22ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x22ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isGreen0 === true" id="t-text-unit-1ca5.5f3859aeb" class="rightBeautifulCountry-t-text-unit-0-23"  :c-style="tTextUnitx0x23ComputedData.cStyle" :justify="tTextUnitx0x23ComputedData.justify" :align="tTextUnitx0x23ComputedData.align" :content="replaceCssVariables(state.forestData.GOOD_RATE_YYMB, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x23ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x23ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isWhite0 === true" id="t-text-unit-0f29.f8f3d126c" class="rightBeautifulCountry-t-text-unit-0-24"  :c-style="tTextUnitx0x24ComputedData.cStyle" :justify="tTextUnitx0x24ComputedData.justify" :align="tTextUnitx0x24ComputedData.align" :content="replaceCssVariables(state.forestData.GOOD_RATE_YYMB, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x24ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x24ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isGreen1 === true" id="t-text-unit-694c.f44b09af7" class="rightBeautifulCountry-t-text-unit-0-25"  :c-style="tTextUnitx0x25ComputedData.cStyle" :justify="tTextUnitx0x25ComputedData.justify" :align="tTextUnitx0x25ComputedData.align" :content="replaceCssVariables(state.lineData.GOOD_RATE_YYMB, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x25ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x25ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isWhite1 === true" id="t-text-unit-ba8c.f8d136f3b" class="rightBeautifulCountry-t-text-unit-0-26"  :c-style="tTextUnitx0x26ComputedData.cStyle" :justify="tTextUnitx0x26ComputedData.justify" :align="tTextUnitx0x26ComputedData.align" :content="replaceCssVariables(state.lineData.GOOD_RATE_YYMB, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x26ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x26ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text id="t-text-07a2.86c7532fb" class="rightBeautifulCountry-t-text-0-27"  :label="tTextx0x27ComputedData.label" :editable="tTextx0x27ComputedData.editable" :c-style="tTextx0x27ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-69fa.991666b61" class="rightBeautifulCountry-t-text-0-28"  :label="tTextx0x28ComputedData.label" :editable="tTextx0x28ComputedData.editable" :c-style="tTextx0x28ComputedData.cStyle">` +
`</t-text>` +
`<t-text v-if="state.forestData.ISSTANDARDS_STR === '未达标'" id="t-text-3eec.22bfafdf9" class="rightBeautifulCountry-t-text-0-29"  :label="tTextx0x29ComputedData.label" :editable="tTextx0x29ComputedData.editable" :c-style="tTextx0x29ComputedData.cStyle">` +
`</t-text>` +
`<t-text v-if="state.lineData.ISSTANDARDS_STR === '未达标'" id="t-text-91fb.c23b087ee" class="rightBeautifulCountry-t-text-0-30"  :label="tTextx0x30ComputedData.label" :editable="tTextx0x30ComputedData.editable" :c-style="tTextx0x30ComputedData.cStyle">` +
`</t-text>` +
`<t-rect id="t-rect-aa88.a72e421b" class="rightBeautifulCountry-t-rect-0-31"  :tip="tRectx0x31ComputedData.tip" :label="tRectx0x31ComputedData.label" :active="tRectx0x31ComputedData.active" :c-style="tRectx0x31ComputedData.cStyle" @click="onclick1739255126445">` +
`</t-rect>` +
`<t-rect id="t-rect-eb3a.10016d38" class="rightBeautifulCountry-t-rect-0-32"  :tip="tRectx0x32ComputedData.tip" :label="tRectx0x32ComputedData.label" :active="tRectx0x32ComputedData.active" :c-style="tRectx0x32ComputedData.cStyle" @click="onclick1739339618938_0_0">` +
`</t-rect>` +
`<t-text id="t-text-86e9.6e4bda798" class="rightBeautifulCountry-t-text-0-33"  :label="tTextx0x33ComputedData.label" :editable="tTextx0x33ComputedData.editable" :c-style="tTextx0x33ComputedData.cStyle" @click="onclick1739254824900">` +
`</t-text>` +
`<t-text id="t-text-e07b.3eb482e52" class="rightBeautifulCountry-t-text-0-34"  :label="tTextx0x34ComputedData.label" :editable="tTextx0x34ComputedData.editable" :c-style="tTextx0x34ComputedData.cStyle" @click="onclick1739339618938_0_0">` +
`</t-text>` +
`<t-rect id="t-rect-daca.2f7f683b7" class="rightBeautifulCountry-t-rect-0-35"  :tip="tRectx0x35ComputedData.tip" :label="tRectx0x35ComputedData.label" :active="tRectx0x35ComputedData.active" :c-style="tRectx0x35ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-a5a4.a161e6345" class="rightBeautifulCountry-t-rect-0-36"  :tip="tRectx0x36ComputedData.tip" :label="tRectx0x36ComputedData.label" :active="tRectx0x36ComputedData.active" :c-style="tRectx0x36ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-602e.6c24a7857" class="rightBeautifulCountry-t-rect-0-37"  :tip="tRectx0x37ComputedData.tip" :label="tRectx0x37ComputedData.label" :active="tRectx0x37ComputedData.active" :c-style="tRectx0x37ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-2175.37a6bb177" class="rightBeautifulCountry-t-rect-0-38"  :tip="tRectx0x38ComputedData.tip" :label="tRectx0x38ComputedData.label" :active="tRectx0x38ComputedData.active" :c-style="tRectx0x38ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-c252.77551f778" class="rightBeautifulCountry-t-row-0-39"  :c-style="tRowx0x39ComputedData.cStyle" :gutter="tRowx0x39ComputedData.gutter" :justify="tRowx0x39ComputedData.justify" :align="tRowx0x39ComputedData.align">` +
`<t-text-unit v-if="state.forestData.GOOD_RATE === '--'" id="t-text-unit-c640.c7fa7918e" class="rightBeautifulCountry-t-text-unit-0-39-0"  :c-style="tTextUnitx0x39x0ComputedData.cStyle" :justify="tTextUnitx0x39x0ComputedData.justify" :align="tTextUnitx0x39x0ComputedData.align" :content="replaceCssVariables(state.forestData.GOOD_RATE, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x39x0ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x39x0ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rolling-number v-if="state.forestData.GOOD_RATE !== '--'" id="t-rolling-number-0c8a.2ea5d7e05" class="rightBeautifulCountry-t-rolling-number-0-39-1"  :number="replaceCssVariables(state.forestData.GOOD_RATE, global?.theme || global?.activeTheme || '默认主题')" :min-length="tRollingNumberx0x39x1ComputedData.minLength" :prefix="tRollingNumberx0x39x1ComputedData.prefix" :suffix="tRollingNumberx0x39x1ComputedData.suffix" :animation-duration="tRollingNumberx0x39x1ComputedData.animationDuration" :c-style="tRollingNumberx0x39x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`<t-rect v-if="state.isOk0 === -1" id="t-rect-6388.d75aa1d38" class="rightBeautifulCountry-t-rect-0-39-2"  :tip="tRectx0x39x2ComputedData.tip" :label="tRectx0x39x2ComputedData.label" :active="tRectx0x39x2ComputedData.active" :c-style="tRectx0x39x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.isOk0 === 1" id="t-rect-0180.14dd05b57" class="rightBeautifulCountry-t-rect-0-39-3"  :tip="tRectx0x39x3ComputedData.tip" :label="tRectx0x39x3ComputedData.label" :active="tRectx0x39x3ComputedData.active" :c-style="tRectx0x39x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-unit id="t-text-unit-a6f3.6389f7221" class="rightBeautifulCountry-t-text-unit-0-39-4"  :c-style="tTextUnitx0x39x4ComputedData.cStyle" :justify="tTextUnitx0x39x4ComputedData.justify" :align="tTextUnitx0x39x4ComputedData.align" :content="replaceCssVariables(state.forestData.GOOD_RATE_JQN, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x39x4ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x39x4ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</t-row>` +
`<t-row id="t-row-5cbc.640fbc748" class="rightBeautifulCountry-t-row-0-40"  :c-style="tRowx0x40ComputedData.cStyle" :gutter="tRowx0x40ComputedData.gutter" :justify="tRowx0x40ComputedData.justify" :align="tRowx0x40ComputedData.align">` +
`<t-text-unit v-if="state.lineData.GOOD_RATE === '--'" id="t-text-unit-2413.7ab729172" class="rightBeautifulCountry-t-text-unit-0-40-0"  :c-style="tTextUnitx0x40x0ComputedData.cStyle" :justify="tTextUnitx0x40x0ComputedData.justify" :align="tTextUnitx0x40x0ComputedData.align" :content="replaceCssVariables(state.lineData.GOOD_RATE, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x40x0ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x40x0ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rolling-number v-if="state.lineData.GOOD_RATE !== '--'" id="t-rolling-number-b523.7ebdeb71b" class="rightBeautifulCountry-t-rolling-number-0-40-1"  :number="replaceCssVariables(state.lineData.GOOD_RATE, global?.theme || global?.activeTheme || '默认主题')" :min-length="tRollingNumberx0x40x1ComputedData.minLength" :prefix="tRollingNumberx0x40x1ComputedData.prefix" :suffix="tRollingNumberx0x40x1ComputedData.suffix" :animation-duration="tRollingNumberx0x40x1ComputedData.animationDuration" :c-style="tRollingNumberx0x40x1ComputedData.cStyle">` +
`</t-rolling-number>` +
`<t-rect v-if="state.isOk1 === -1" id="t-rect-7130.97315ff2c" class="rightBeautifulCountry-t-rect-0-40-2"  :tip="tRectx0x40x2ComputedData.tip" :label="tRectx0x40x2ComputedData.label" :active="tRectx0x40x2ComputedData.active" :c-style="tRectx0x40x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.isOk1 === 1" id="t-rect-82f3.be8dc06a2" class="rightBeautifulCountry-t-rect-0-40-3"  :tip="tRectx0x40x3ComputedData.tip" :label="tRectx0x40x3ComputedData.label" :active="tRectx0x40x3ComputedData.active" :c-style="tRectx0x40x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-unit id="t-text-unit-ae36.f4bbeb498" class="rightBeautifulCountry-t-text-unit-0-40-4"  :c-style="tTextUnitx0x40x4ComputedData.cStyle" :justify="tTextUnitx0x40x4ComputedData.justify" :align="tTextUnitx0x40x4ComputedData.align" :content="replaceCssVariables(state.lineData.GOOD_RATE_JQN, global?.theme || global?.activeTheme || '默认主题')" :unit="tTextUnitx0x40x4ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x40x4ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</t-row>` +
`<t-line id="t-line-d49f.f1aec9d46" class="rightBeautifulCountry-t-line-0-41"  :c-style="tLinex0x41ComputedData.cStyle">` +
`</t-line>` +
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
   lineData: {"GOOD_RATE":"--","GOOD_RATE_JQN":"--","GOOD_RATE_TARGET":"--","GOOD_RATE_YYMB":"--","ISSTANDARDS_STR":"--"},
   isNoStorard: false,
   isStorard: true,
   isSelectedBg1: false,
   isSelectedBg2: false,
   isRed0: false,
   isGreen0: false,
   isWhite0: true,
   isRed1: false,
   isGreen1: false,
   isWhite1: true,
   forestData: {"GOOD_RATE":"--","GOOD_RATE_JQN":"--","GOOD_RATE_TARGET":"--","GOOD_RATE_YYMB":"--","ISSTANDARDS_STR":"--"},
   isOk0: 0,
   isOk1: 0,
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
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"61px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"61px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"400px","height":"232px","position":"unset","left":"0px","top":"51px","backgroundColor":"var(--t-card-bgc)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"232px","position":"unset","left":"0px","top":"51px","backgroundColor":"var(--t-card-bgc)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"}}}, 
 },
},
tImageBasex0x2: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"1px","top":"176px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"1px","top":"176px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x3: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"61px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto"},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"61px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto"}}}, 
 },
},
tImageBasex0x4: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"175px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"175px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tComponentx0x5: {
defaultStyle: {
            default: {"width":"400px","height":"50px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"0px"},
            
            },
 default: { 
 
name:"cockpitTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"50px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"0px"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/cockpitTitle",
componentName:"cockpitTitleComponent", 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"65px","height":"21px","position":"unset","left":"142px","top":"72px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-db)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"65px","height":"21px","position":"unset","left":"142px","top":"72px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-db)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"65px","height":"21px","position":"unset","left":"297px","top":"187px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-db)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"65px","height":"21px","position":"unset","left":"297px","top":"187px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-db)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"65px","height":"21px","position":"unset","left":"142px","top":"72px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-wdb)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"65px","height":"21px","position":"unset","left":"142px","top":"72px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-wdb)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"65px","height":"21px","position":"unset","left":"297px","top":"187px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-wdb)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"65px","height":"21px","position":"unset","left":"297px","top":"187px","borderLeft":"0px none ","borderTop":"0px none ","borderRight":"0px none ","borderBottom":"0px none ","borderTopLeftRadius":"2px","borderTopRightRadius":"2px","borderBottomLeftRadius":"2px","borderBottomRightRadius":"2px","background":"var(--t-wdb)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","animationName":"","box-shadow":"","transform":"perspective(900px)\n      translate3d(0px,0px,0px)\n      rotateX(0deg) rotateY(0deg) rotateZ(0deg)\n      scaleX(100%) scaleY(100%)\n      skewX(-30deg) skewY(0deg)\n      "}}}, 
 },
},
tTextx0x10: {
defaultStyle: {
            default: {"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"75px","left":"153px","position":"unset","animationName":"","fontFamily":"钉钉进步体"},
            
            },
 default: { 
 
label:"已达标",
editable:true,
cStyle:{"wrapper":{"default":{"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"75px","left":"153px","position":"unset","animationName":"","fontFamily":"钉钉进步体"}}}, 
 },
},
tTextx0x11: {
defaultStyle: {
            default: {"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"190px","left":"308px","position":"unset","animationName":"","fontFamily":"钉钉进步体"},
            
            },
 default: { 
 
label:"已达标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"190px","left":"308px","position":"unset","animationName":"","fontFamily":"钉钉进步体"}}}, 
 },
},
tTextx0x12: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"110px"},
            
            },
 default: { 
 
label:"现状",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"110px"}}}, 
 },
},
tTextx0x13: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"225px","animationName":""},
            
            },
 default: { 
 
label:"现状",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"17px","top":"225px","animationName":""}}}, 
 },
},
tTextx0x14: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"323px","top":"112px","animationName":""},
            
            },
 default: { 
 
label:"优于目标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"323px","top":"112px","animationName":""}}}, 
 },
},
tTextx0x15: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"323px","top":"227px","animationName":""},
            
            },
 default: { 
 
label:"优于目标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"323px","top":"227px","animationName":""}}}, 
 },
},
tTextx0x16: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"223px","top":"112px","animationName":""},
            
            },
 default: { 
 
label:"考核目标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"223px","top":"112px","animationName":""}}}, 
 },
},
tTextx0x17: {
defaultStyle: {
            default: {"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"223px","top":"227px","animationName":""},
            
            },
 default: { 
 
label:"考核目标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"56px","height":"14px","color":"var(--t-text)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"223px","top":"227px","animationName":""}}}, 
 },
},
tTextx0x18: {
defaultStyle: {
            default: {"width":"78px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"312px","top":"22px","animationName":""},
            
            },
 default: { 
 
label:"",
editable:false,
cStyle:{"wrapper":{"default":{"width":"78px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"312px","top":"22px","animationName":""}}}, 
 },
},
tTextUnitx0x19: {
defaultStyle: {
            default: {"width":"auto","height":"22px","position":"unset","left":"227px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"22px","position":"unset","left":"227px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":""}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-target)","fontFamily":"DIN-black"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x20: {
defaultStyle: {
            default: {"width":"auto","height":"22px","position":"unset","left":"227px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"22px","position":"unset","left":"227px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":""}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-target)","fontFamily":"DIN-black"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x21: {
defaultStyle: {
            default: {"width":"auto","height":"22px","position":"unset","left":"324px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"22px","position":"unset","left":"324px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-wdb-color)","fontFamily":"DIN-black","textAlign":"center"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","textAlign":"center"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x22: {
defaultStyle: {
            default: {"width":"auto","height":"22px","position":"unset","left":"324px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"22px","position":"unset","left":"324px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-wdb-color)","fontFamily":"DIN-black","textAlign":"center"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","textAlign":"center"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x23: {
defaultStyle: {
            default: {"width":"auto","height":"22px","position":"unset","left":"324px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"22px","position":"unset","left":"324px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":""}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x24: {
defaultStyle: {
            default: {"width":"auto","height":"22px","position":"unset","left":"324px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"22px","position":"unset","left":"324px","top":"130px","fontSize":"14px","lineHeight":"14px","animationName":""}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"#fff","fontFamily":"DIN-black"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x25: {
defaultStyle: {
            default: {"width":"auto","height":"22px","position":"unset","left":"324px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"22px","position":"unset","left":"324px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":""}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x26: {
defaultStyle: {
            default: {"width":"26px","height":"22px","position":"unset","left":"324px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"26px","height":"22px","position":"unset","left":"324px","top":"245px","fontSize":"14px","lineHeight":"14px","animationName":""}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"#fff","fontFamily":"DIN-black"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextx0x27: {
defaultStyle: {
            default: {"width":"28px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"282px","top":"22px","animationName":""},
            
            },
 default: { 
 
label:"截至",
editable:false,
cStyle:{"wrapper":{"default":{"width":"28px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"282px","top":"22px","animationName":""}}}, 
 },
},
tTextx0x28: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"49px","top":"19px"},
            
            },
 default: { 
 
label:"美丽乡村",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"49px","top":"19px"}}}, 
 },
},
tTextx0x29: {
defaultStyle: {
            default: {"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"75px","left":"153px","position":"unset","animationName":"","fontFamily":"钉钉进步体"},
            
            },
 default: { 
 
label:"未达标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"75px","left":"153px","position":"unset","animationName":"","fontFamily":"钉钉进步体"}}}, 
 },
},
tTextx0x30: {
defaultStyle: {
            default: {"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"190px","left":"308px","position":"unset","animationName":"","fontFamily":"钉钉进步体"},
            
            },
 default: { 
 
label:"未达标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"42px","height":"14px","color":"#fff","fontSize":"14px","lineHeight":"14px","top":"190px","left":"308px","position":"unset","animationName":"","fontFamily":"钉钉进步体"}}}, 
 },
},
tRectx0x31: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-card11)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"67px","cursor":"pointer"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-card11)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"67px","cursor":"pointer"}}}, 
 },
},
tRectx0x32: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-card12)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"182px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-cockpit-card12)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"182px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x33: {
defaultStyle: {
            default: {"width":"82px","height":"16px","color":"var(--t-text)","position":"unset","left":"49px","top":"74px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer"},
            
            },
 default: { 
 
label:"森林覆盖率",
editable:false,
cStyle:{"wrapper":{"default":{"width":"82px","height":"16px","color":"var(--t-text)","position":"unset","left":"49px","top":"74px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer"}}}, 
 },
},
tTextx0x34: {
defaultStyle: {
            default: {"width":"243px","height":"16px","color":"var(--t-text)","position":"unset","left":"49px","top":"189px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"陆域生态保护红线占国土面积比例",
editable:false,
cStyle:{"wrapper":{"default":{"width":"243px","height":"16px","color":"var(--t-text)","position":"unset","left":"49px","top":"189px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x35: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"200px","top":"111px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"200px","top":"111px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x36: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"305px","top":"112px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"305px","top":"112px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x37: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"200px","top":"226px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"200px","top":"226px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x38: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"305px","top":"227px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"305px","top":"227px","position":"unset","animationName":""}}}, 
 },
},
tRowx0x39: {
defaultStyle: {
            default: {"width":"auto","height":"32px","position":"unset","left":"16px","top":"129px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","position":"unset","left":"16px","top":"129px","animationName":""}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextUnitx0x39x0: {
defaultStyle: {
            default: {"width":"30px","height":"32px","color":"var(--t-text)","position":"unset","left":"318px","top":"-91px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"30px","height":"32px","color":"var(--t-text)","position":"unset","left":"318px","top":"-91px","animationName":""}},"text":{"default":{"color":"var(--t-text)"}},"unit":{"default":{"color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tRollingNumberx0x39x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"32px","marginLeft":"0px","marginRight":"0px","animationName":"","left":"864px","top":"148.79998779296875px"},
            
            },
 default: { 
 
number:"--",
minLength:1,
prefix:"",
suffix:"%",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"32px","marginLeft":"0px","marginRight":"0px","animationName":"","left":"864px","top":"148.79998779296875px"}},"separator":{"default":{"height":"48px","lineHeight":"32px","fontSize":"32px","color":"var(--t-text)","fontFamily":"DIN-black","fontWeight":"700"}},"number":{"default":{"width":"5px","height":"64px","margin":"0 6px","borderRadius":"6px","color":"var(--t-text)","lineHeight":"32px","fontSize":"32px","fontFamily":"DIN-black","fontWeight":"700","backgroundColor":"var(--t-body-background)"}},"suffix":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","marginTop":"18px"}}}, 
 },
},
tRectx0x39x2: {
defaultStyle: {
            default: {"width":"6px","height":"4px","left":"1032px","top":"92.79998779296875px","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-18/c749b7c7104541ee98ff4e81c2b07d4e.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"6px","height":"4px","left":"1032px","top":"92.79998779296875px","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-18/c749b7c7104541ee98ff4e81c2b07d4e.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x39x3: {
defaultStyle: {
            default: {"width":"6px","height":"4px","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover,cover","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-10/ded6adfb3bd246feb79888017adfc0e4.png)","-webkit-mask-image":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","paddingBottom":"0px","marginBottom":"0px","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","animationName":"","left":"1032px","top":"92.79998779296875px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"6px","height":"4px","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover,cover","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-10/ded6adfb3bd246feb79888017adfc0e4.png)","-webkit-mask-image":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","paddingBottom":"0px","marginBottom":"0px","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","animationName":"","left":"1032px","top":"92.79998779296875px"}}}, 
 },
},
tTextUnitx0x39x4: {
defaultStyle: {
            default: {"width":"auto","height":"29px","marginRight":"0px","marginLeft":"10px","animationName":"","left":"1166px","top":"-72.20001220703125px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"29px","marginRight":"0px","marginLeft":"10px","animationName":"","left":"1166px","top":"-72.20001220703125px"}},"text":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-text)"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"14px"}}},
justify:"flex-start",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tRowx0x40: {
defaultStyle: {
            default: {"width":"auto","height":"32px","position":"unset","left":"16px","top":"244px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"32px","position":"unset","left":"16px","top":"244px","animationName":""}}},
gutter:0,
justify:"start",
align:"middle", 
 },
},
tTextUnitx0x40x0: {
defaultStyle: {
            default: {"width":"30px","height":"32px","color":"var(--t-text)","position":"unset","left":"251px","top":"-77px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"30px","height":"32px","color":"var(--t-text)","position":"unset","left":"251px","top":"-77px"}},"text":{"default":{"color":"var(--t-text)"}},"unit":{"default":{"color":"var(--t-color-text-green)"}}},
justify:"flex-end",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tRollingNumberx0x40x1: {
defaultStyle: {
            default: {"overflow":"hidden","width":"auto","height":"32px","marginLeft":"0px","marginRight":"0px","animationName":"","left":"951px","top":"411.1999816894531px"},
            
            },
 default: { 
 
number:"--",
minLength:1,
prefix:"",
suffix:"%",
animationDuration:1,
cStyle:{"wrapper":{"default":{"overflow":"hidden","width":"auto","height":"32px","marginLeft":"0px","marginRight":"0px","animationName":"","left":"951px","top":"411.1999816894531px"}},"separator":{"default":{"height":"48px","lineHeight":"32px","fontSize":"32px","color":"var(--t-text)","fontFamily":"DIN-black","fontWeight":"700"}},"number":{"default":{"width":"5px","height":"64px","margin":"0 6px","borderRadius":"6px","color":"var(--t-text)","lineHeight":"32px","fontSize":"32px","fontFamily":"DIN-black","fontWeight":"700","backgroundColor":"var(--t-body-background)"}},"suffix":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","marginTop":"18px"}}}, 
 },
},
tRectx0x40x2: {
defaultStyle: {
            default: {"width":"6px","height":"4px","left":"1119px","top":"355.1999816894531px","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-18/c749b7c7104541ee98ff4e81c2b07d4e.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"6px","height":"4px","left":"1119px","top":"355.1999816894531px","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-18/c749b7c7104541ee98ff4e81c2b07d4e.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tRectx0x40x3: {
defaultStyle: {
            default: {"width":"6px","height":"4px","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover,cover","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-10/ded6adfb3bd246feb79888017adfc0e4.png)","-webkit-mask-image":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","paddingBottom":"0px","marginBottom":"0px","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","animationName":"","left":"1119px","top":"355.1999816894531px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"6px","height":"4px","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover,cover","-webkit-mask-size":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/assets/images/2025-02-10/ded6adfb3bd246feb79888017adfc0e4.png)","-webkit-mask-image":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","paddingBottom":"0px","marginBottom":"0px","marginTop":"15px","marginLeft":"15px","marginRight":"-8px","animationName":"","left":"1119px","top":"355.1999816894531px"}}}, 
 },
},
tTextUnitx0x40x4: {
defaultStyle: {
            default: {"width":"auto","height":"29px","marginRight":"0px","marginLeft":"10px","animationName":"","left":"1253px","top":"190.19998168945312px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"29px","marginRight":"0px","marginLeft":"10px","animationName":"","left":"1253px","top":"190.19998168945312px"}},"text":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-text)"}},"unit":{"default":{"fontSize":"14px","lineHeight":"14px","color":"var(--t-color-text-green)","width":"auto","height":"14px"}}},
justify:"flex-start",
align:"flex-end",
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tLinex0x41: {
defaultStyle: {
            default: {"width":"368px","height":"1px","position":"unset","left":"17px","top":"173px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"368px","height":"1px","position":"unset","left":"17px","top":"173px","backgroundColor":"var(--t-card-fgx)","color":"var(--t-card-fgx)","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px none rgb(23,62,228)"}}}, 
 },
},
});
const selectCardOne = () => {
global.isLoop = false;
global.isSelectedBg = 10;
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeIndicator', // 消息名称
  data: {
    indicator: 11,
  },
});
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeMonitorTime', // 消息名称
  data: {
    time: '', // 时间
  },
});

// 改变全局参数
global.mapChangeAllStatusParams = {
  time: '',
  indicator: 11,
};

if (global.intervalId) {
  clearInterval(global.intervalId);
}
};
const selectCardTwo = () => {
global.isLoop = false;
global.isSelectedBg = 11;
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeIndicator', // 消息名称
  data: {
    indicator: 12,
  },
});
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeMonitorTime', // 消息名称
  data: {
    time: '', // 时间
  },
});

// 改变全局参数
global.mapChangeAllStatusParams = {
  time: '',
  indicator: 12,
};

if (global.intervalId) {
  clearInterval(global.intervalId);
}
};
const onclick1739255126445 = () => {
// 执行自定义方法
selectCardOne();
};
const onclick1739339618938_0_0 = () => {
// 执行自定义方法
selectCardTwo();
};
const onclick1739254824900 = () => {
// 执行自定义方法
selectCardOne();
};
// 接口函数
const getLineData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"c852cdb4b9a6d1f2514df176d2f220d6","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"DATA_TYPE":"ACC_MONTH","TYPE":"REDLINE"},}).then((res) => {
     // 成功的操作
     if (res?.data?.data && res?.data?.data.length > 0) {
  const data = res.data.data[0];
  global.countryTime = data.MONITORTIME;
  for (let key in state.lineData) {
    if (data.hasOwnProperty(key)) {
      state.lineData[key] = data[key] || '--';
    }
  }
  if (Number(data.GOOD_RATE_JQN) > 0) {
    state.isOk1 = 1;
  } else if (Number(data.GOOD_RATE_JQN) < 0) {
    state.isOk1 = -1;
  } else {
    state.isOk1 = 0;
  }
  setColor(data.GOOD_RATE_YYMB, 1, state);
} else {
  global.countryTime = '--';
  for (let key in state.lineData) {
    state.lineData[key] = '--';
  }
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      global.countryTime = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => ["",global.REGION_CODE], () => {
getLineData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getLineData();
// 接口函数
const getForestData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"c852cdb4b9a6d1f2514df176d2f220d6","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"DATA_TYPE":"ACC_MONTH","TYPE":"FOREST"},}).then((res) => {
     // 成功的操作
     if (res?.data?.data && res?.data?.data.length > 0) {
  const data = res.data.data[0];
  global.countryTime = data.MONITORTIME;
  for (let key in state.forestData) {
    if (data.hasOwnProperty(key)) {
      state.forestData[key] = data[key] || '--';
    }
  }
  if (Number(data.GOOD_RATE_JQN) > 0) {
    state.isOk0 = 1;
  } else if (Number(data.GOOD_RATE_JQN) < 0) {
    state.isOk0 = -1;
  } else {
    state.isOk0 = 0;
  }
  setColor(data.GOOD_RATE_YYMB, 0, state);
} else {
  global.countryTime = '--';
  for (let key in state.forestData) {
    state.forestData[key] = '--';
  }
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      global.countryTime = '--';
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => ["",global.REGION_CODE], () => {
getForestData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getForestData();
 function handleWindowResize() {
                            setPageScale('t-l-c-rightBeautifulCountry', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-rightBeautifulCountry', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tImageBasex0x0ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x0.default, componentState.tImageBasex0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tImageBasex0x2ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x2.default, componentState.tImageBasex0x2?.[state.screenSize]));

 const tImageBasex0x3ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x3.default, componentState.tImageBasex0x3?.[state.screenSize]));

 const tImageBasex0x4ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x4.default, componentState.tImageBasex0x4?.[state.screenSize]));

 const tComponentx0x5ComputedData = computed(() => _.merge({}, componentState.tComponentx0x5.default, componentState.tComponentx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tTextx0x10ComputedData = computed(() => _.merge({}, componentState.tTextx0x10.default, componentState.tTextx0x10?.[state.screenSize]));

 const tTextx0x11ComputedData = computed(() => _.merge({}, componentState.tTextx0x11.default, componentState.tTextx0x11?.[state.screenSize]));

 const tTextx0x12ComputedData = computed(() => _.merge({}, componentState.tTextx0x12.default, componentState.tTextx0x12?.[state.screenSize]));

 const tTextx0x13ComputedData = computed(() => _.merge({}, componentState.tTextx0x13.default, componentState.tTextx0x13?.[state.screenSize]));

 const tTextx0x14ComputedData = computed(() => _.merge({}, componentState.tTextx0x14.default, componentState.tTextx0x14?.[state.screenSize]));

 const tTextx0x15ComputedData = computed(() => _.merge({}, componentState.tTextx0x15.default, componentState.tTextx0x15?.[state.screenSize]));

 const tTextx0x16ComputedData = computed(() => _.merge({}, componentState.tTextx0x16.default, componentState.tTextx0x16?.[state.screenSize]));

 const tTextx0x17ComputedData = computed(() => _.merge({}, componentState.tTextx0x17.default, componentState.tTextx0x17?.[state.screenSize]));

 const tTextx0x18ComputedData = computed(() => _.merge({}, componentState.tTextx0x18.default, componentState.tTextx0x18?.[state.screenSize]));

 const tTextUnitx0x19ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x19.default, componentState.tTextUnitx0x19?.[state.screenSize]));

 const tTextUnitx0x20ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x20.default, componentState.tTextUnitx0x20?.[state.screenSize]));

 const tTextUnitx0x21ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x21.default, componentState.tTextUnitx0x21?.[state.screenSize]));

 const tTextUnitx0x22ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x22.default, componentState.tTextUnitx0x22?.[state.screenSize]));

 const tTextUnitx0x23ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x23.default, componentState.tTextUnitx0x23?.[state.screenSize]));

 const tTextUnitx0x24ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x24.default, componentState.tTextUnitx0x24?.[state.screenSize]));

 const tTextUnitx0x25ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x25.default, componentState.tTextUnitx0x25?.[state.screenSize]));

 const tTextUnitx0x26ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x26.default, componentState.tTextUnitx0x26?.[state.screenSize]));

 const tTextx0x27ComputedData = computed(() => _.merge({}, componentState.tTextx0x27.default, componentState.tTextx0x27?.[state.screenSize]));

 const tTextx0x28ComputedData = computed(() => _.merge({}, componentState.tTextx0x28.default, componentState.tTextx0x28?.[state.screenSize]));

 const tTextx0x29ComputedData = computed(() => _.merge({}, componentState.tTextx0x29.default, componentState.tTextx0x29?.[state.screenSize]));

 const tTextx0x30ComputedData = computed(() => _.merge({}, componentState.tTextx0x30.default, componentState.tTextx0x30?.[state.screenSize]));

 const tRectx0x31ComputedData = computed(() => _.merge({}, componentState.tRectx0x31.default, componentState.tRectx0x31?.[state.screenSize]));

 const tRectx0x32ComputedData = computed(() => _.merge({}, componentState.tRectx0x32.default, componentState.tRectx0x32?.[state.screenSize]));

 const tTextx0x33ComputedData = computed(() => _.merge({}, componentState.tTextx0x33.default, componentState.tTextx0x33?.[state.screenSize]));

 const tTextx0x34ComputedData = computed(() => _.merge({}, componentState.tTextx0x34.default, componentState.tTextx0x34?.[state.screenSize]));

 const tRectx0x35ComputedData = computed(() => _.merge({}, componentState.tRectx0x35.default, componentState.tRectx0x35?.[state.screenSize]));

 const tRectx0x36ComputedData = computed(() => _.merge({}, componentState.tRectx0x36.default, componentState.tRectx0x36?.[state.screenSize]));

 const tRectx0x37ComputedData = computed(() => _.merge({}, componentState.tRectx0x37.default, componentState.tRectx0x37?.[state.screenSize]));

 const tRectx0x38ComputedData = computed(() => _.merge({}, componentState.tRectx0x38.default, componentState.tRectx0x38?.[state.screenSize]));

 const tRowx0x39ComputedData = computed(() => _.merge({}, componentState.tRowx0x39.default, componentState.tRowx0x39?.[state.screenSize]));

 const tTextUnitx0x39x0ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x39x0.default, componentState.tTextUnitx0x39x0?.[state.screenSize]));

 const tRollingNumberx0x39x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x39x1.default, componentState.tRollingNumberx0x39x1?.[state.screenSize]));

 const tRectx0x39x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x39x2.default, componentState.tRectx0x39x2?.[state.screenSize]));

 const tRectx0x39x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x39x3.default, componentState.tRectx0x39x3?.[state.screenSize]));

 const tTextUnitx0x39x4ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x39x4.default, componentState.tTextUnitx0x39x4?.[state.screenSize]));

 const tRowx0x40ComputedData = computed(() => _.merge({}, componentState.tRowx0x40.default, componentState.tRowx0x40?.[state.screenSize]));

 const tTextUnitx0x40x0ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x40x0.default, componentState.tTextUnitx0x40x0?.[state.screenSize]));

 const tRollingNumberx0x40x1ComputedData = computed(() => _.merge({}, componentState.tRollingNumberx0x40x1.default, componentState.tRollingNumberx0x40x1?.[state.screenSize]));

 const tRectx0x40x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x40x2.default, componentState.tRectx0x40x2?.[state.screenSize]));

 const tRectx0x40x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x40x3.default, componentState.tRectx0x40x3?.[state.screenSize]));

 const tTextUnitx0x40x4ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x40x4.default, componentState.tTextUnitx0x40x4?.[state.screenSize]));

 const tLinex0x41ComputedData = computed(() => _.merge({}, componentState.tLinex0x41.default, componentState.tLinex0x41?.[state.screenSize]));

return {
replaceCssVariables,
global,
state,
componentState,
tImageBasex0x0ComputedData,
tRectx0x1ComputedData,
tImageBasex0x2ComputedData,
tImageBasex0x3ComputedData,
tImageBasex0x4ComputedData,
tComponentx0x5ComputedData,
tRectx0x6ComputedData,
tRectx0x7ComputedData,
tRectx0x8ComputedData,
tRectx0x9ComputedData,
tTextx0x10ComputedData,
tTextx0x11ComputedData,
tTextx0x12ComputedData,
tTextx0x13ComputedData,
tTextx0x14ComputedData,
tTextx0x15ComputedData,
tTextx0x16ComputedData,
tTextx0x17ComputedData,
tTextx0x18ComputedData,
tTextUnitx0x19ComputedData,
tTextUnitx0x20ComputedData,
tTextUnitx0x21ComputedData,
tTextUnitx0x22ComputedData,
tTextUnitx0x23ComputedData,
tTextUnitx0x24ComputedData,
tTextUnitx0x25ComputedData,
tTextUnitx0x26ComputedData,
tTextx0x27ComputedData,
tTextx0x28ComputedData,
tTextx0x29ComputedData,
tTextx0x30ComputedData,
tRectx0x31ComputedData,
tRectx0x32ComputedData,
tTextx0x33ComputedData,
tTextx0x34ComputedData,
tRectx0x35ComputedData,
tRectx0x36ComputedData,
tRectx0x37ComputedData,
tRectx0x38ComputedData,
tRowx0x39ComputedData,
tTextUnitx0x39x0ComputedData,
tRollingNumberx0x39x1ComputedData,
tRectx0x39x2ComputedData,
tRectx0x39x3ComputedData,
tTextUnitx0x39x4ComputedData,
tRowx0x40ComputedData,
tTextUnitx0x40x0ComputedData,
tRollingNumberx0x40x1ComputedData,
tRectx0x40x2ComputedData,
tRectx0x40x3ComputedData,
tTextUnitx0x40x4ComputedData,
tLinex0x41ComputedData,
onclick1739255126445,
onclick1739339618938_0_0,
onclick1739254824900,
onclick1739339618938_0_0,
};
},
};
