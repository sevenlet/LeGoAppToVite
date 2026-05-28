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

import { TComponent, TImageBase, TRect, TText, TextUnit } from '@ths/design';
export default {components: {
  TComponent,
  TImageBase,
  TRect,
  TText,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-remotePatform" class="t-l-c-remotePatform" >` +
`<t-component id="t-component-fd92.06752aa5d" class="remotePatform-t-component-0-0"  :name="tComponentx0x0ComputedData.name" :c-style="tComponentx0x0ComputedData.cStyle" :src="tComponentx0x0ComputedData.src" :component-name="tComponentx0x0ComputedData.componentName">` +
`</t-component>` +
`<t-rect id="t-rect-4e24.ff7e5f694" class="remotePatform-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-0d06.b4bd2257b" class="remotePatform-t-text-0-2"  :label="tTextx0x2ComputedData.label" :editable="tTextx0x2ComputedData.editable" :c-style="tTextx0x2ComputedData.cStyle" @click="onclick1773027946684">` +
`</t-text>` +
`<t-rect id="t-rect-b82c.76d1aada" class="remotePatform-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-text id="t-text-0c82.715d1a89c" class="remotePatform-t-text-0-4"  :label="tTextx0x4ComputedData.label" :editable="tTextx0x4ComputedData.editable" :c-style="tTextx0x4ComputedData.cStyle">` +
`</t-text>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 22" id="t-image-base-41bc.9e02c2ff2" class="remotePatform-t-image-base-0-5"  :src="tImageBasex0x5ComputedData.src" :fit="tImageBasex0x5ComputedData.fit" :c-style="tImageBasex0x5ComputedData.cStyle" @click="onclick1772765009875_0_0">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 22" id="t-image-base-c732.302021e3a" class="remotePatform-t-image-base-0-6"  :src="tImageBasex0x6ComputedData.src" :fit="tImageBasex0x6ComputedData.fit" :c-style="tImageBasex0x6ComputedData.cStyle" @click="onclick1772765009875_0_0">` +
`</t-image-base>` +
`<t-text id="t-text-0e06.7ef11e98e" class="remotePatform-t-text-0-7"  :label="tTextx0x7ComputedData.label" :editable="tTextx0x7ComputedData.editable" :c-style="tTextx0x7ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-8920.c1835514" class="remotePatform-t-text-0-8"  :label="tTextx0x8ComputedData.label" :editable="tTextx0x8ComputedData.editable" :c-style="tTextx0x8ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-a486.a3d0a637d" class="remotePatform-t-text-0-9"  :label="tTextx0x9ComputedData.label" :editable="tTextx0x9ComputedData.editable" :c-style="tTextx0x9ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-ac54.a51e0dad" class="remotePatform-t-text-0-10"  :label="tTextx0x10ComputedData.label" :editable="tTextx0x10ComputedData.editable" :c-style="tTextx0x10ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-a463.bd39947fe" class="remotePatform-t-text-unit-0-11"  :c-style="tTextUnitx0x11ComputedData.cStyle" :content="tTextUnitx0x11ComputedData.content" :unit="tTextUnitx0x11ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x11ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-1283.9a3da6fc4" class="remotePatform-t-text-unit-0-12"  :c-style="tTextUnitx0x12ComputedData.cStyle" :content="tTextUnitx0x12ComputedData.content" :unit="tTextUnitx0x12ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x12ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-9f37.1267ce9ea" class="remotePatform-t-text-unit-0-13"  :c-style="tTextUnitx0x13ComputedData.cStyle" :content="tTextUnitx0x13ComputedData.content" :unit="tTextUnitx0x13ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x13ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isWhite0 === true" id="t-text-unit-d959.42e9d3908" class="remotePatform-t-text-unit-0-14"  :c-style="tTextUnitx0x14ComputedData.cStyle" :content="tTextUnitx0x14ComputedData.content" :unit="tTextUnitx0x14ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x14ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-0515.3be6a99e4" class="remotePatform-t-rect-0-15"  :tip="tRectx0x15ComputedData.tip" :label="tRectx0x15ComputedData.label" :active="tRectx0x15ComputedData.active" :c-style="tRectx0x15ComputedData.cStyle" @click="onclick1772765009877_0_0">` +
`</t-rect>` +
`<t-text id="t-text-63e6.146f69844" class="remotePatform-t-text-0-16"  :label="tTextx0x16ComputedData.label" :editable="tTextx0x16ComputedData.editable" :c-style="tTextx0x16ComputedData.cStyle" @click="onclick1772765009877_0_0">` +
`</t-text>` +
`<t-rect id="t-rect-4ef7.b5e056174" class="remotePatform-t-rect-0-17"  :tip="tRectx0x17ComputedData.tip" :label="tRectx0x17ComputedData.label" :active="tRectx0x17ComputedData.active" :c-style="tRectx0x17ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-6da0.bf37209c6" class="remotePatform-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c031.3abeeabb8" class="remotePatform-t-rect-0-19"  :tip="tRectx0x19ComputedData.tip" :label="tRectx0x19ComputedData.label" :active="tRectx0x19ComputedData.active" :c-style="tRectx0x19ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 21" id="t-image-base-982d.223060cca" class="remotePatform-t-image-base-0-20"  :src="tImageBasex0x20ComputedData.src" :fit="tImageBasex0x20ComputedData.fit" :c-style="tImageBasex0x20ComputedData.cStyle" @click="onclick1769484606539">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 21" id="t-image-base-3e4b.e5d88bb28" class="remotePatform-t-image-base-0-21"  :src="tImageBasex0x21ComputedData.src" :fit="tImageBasex0x21ComputedData.fit" :c-style="tImageBasex0x21ComputedData.cStyle" @click="onclick1769484769491">` +
`</t-image-base>` +
`<t-text id="t-text-3e92.667e8af67" class="remotePatform-t-text-0-22"  :label="tTextx0x22ComputedData.label" :editable="tTextx0x22ComputedData.editable" :c-style="tTextx0x22ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-83c9.7db3d45bc" class="remotePatform-t-text-0-23"  :label="tTextx0x23ComputedData.label" :editable="tTextx0x23ComputedData.editable" :c-style="tTextx0x23ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-4b92.2fed16062" class="remotePatform-t-text-0-24"  :label="tTextx0x24ComputedData.label" :editable="tTextx0x24ComputedData.editable" :c-style="tTextx0x24ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-8d4c.d4411f833" class="remotePatform-t-text-0-25"  :label="tTextx0x25ComputedData.label" :editable="tTextx0x25ComputedData.editable" :c-style="tTextx0x25ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-c32b.34bb3c063" class="remotePatform-t-text-unit-0-26"  :c-style="tTextUnitx0x26ComputedData.cStyle" :content="tTextUnitx0x26ComputedData.content" :unit="tTextUnitx0x26ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x26ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-2337.cc4f6ebac" class="remotePatform-t-text-unit-0-27"  :c-style="tTextUnitx0x27ComputedData.cStyle" :content="tTextUnitx0x27ComputedData.content" :unit="tTextUnitx0x27ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x27ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-fcd0.f113d1b44" class="remotePatform-t-text-unit-0-28"  :c-style="tTextUnitx0x28ComputedData.cStyle" :content="tTextUnitx0x28ComputedData.content" :unit="tTextUnitx0x28ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x28ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isWhite0 === true" id="t-text-unit-8475.2197363e8" class="remotePatform-t-text-unit-0-29"  :c-style="tTextUnitx0x29ComputedData.cStyle" :content="tTextUnitx0x29ComputedData.content" :unit="tTextUnitx0x29ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x29ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-5669.5eb322c9a" class="remotePatform-t-rect-0-30"  :tip="tRectx0x30ComputedData.tip" :label="tRectx0x30ComputedData.label" :active="tRectx0x30ComputedData.active" :c-style="tRectx0x30ComputedData.cStyle" @click="onclick1763618644613_27_0">` +
`</t-rect>` +
`<t-text id="t-text-b934.755c946e4" class="remotePatform-t-text-0-31"  :label="tTextx0x31ComputedData.label" :editable="tTextx0x31ComputedData.editable" :c-style="tTextx0x31ComputedData.cStyle" @click="onclick1763618644613_30_0">` +
`</t-text>` +
`<t-rect id="t-rect-83d2.cd1fee4a6" class="remotePatform-t-rect-0-32"  :tip="tRectx0x32ComputedData.tip" :label="tRectx0x32ComputedData.label" :active="tRectx0x32ComputedData.active" :c-style="tRectx0x32ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-b69f.30a4cf0a3" class="remotePatform-t-rect-0-33"  :tip="tRectx0x33ComputedData.tip" :label="tRectx0x33ComputedData.label" :active="tRectx0x33ComputedData.active" :c-style="tRectx0x33ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-63fe.271e21218" class="remotePatform-t-rect-0-34"  :tip="tRectx0x34ComputedData.tip" :label="tRectx0x34ComputedData.label" :active="tRectx0x34ComputedData.active" :c-style="tRectx0x34ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 23" id="t-image-base-5572.440e385b6" class="remotePatform-t-image-base-0-35"  :src="tImageBasex0x35ComputedData.src" :fit="tImageBasex0x35ComputedData.fit" :c-style="tImageBasex0x35ComputedData.cStyle" @click="onclick1772765506764_0_0">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 23" id="t-image-base-15ca.73017065c" class="remotePatform-t-image-base-0-36"  :src="tImageBasex0x36ComputedData.src" :fit="tImageBasex0x36ComputedData.fit" :c-style="tImageBasex0x36ComputedData.cStyle" @click="onclick1772765506764_0_0">` +
`</t-image-base>` +
`<t-text id="t-text-2b82.273a9c502" class="remotePatform-t-text-0-37"  :label="tTextx0x37ComputedData.label" :editable="tTextx0x37ComputedData.editable" :c-style="tTextx0x37ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-ced7.7571c03e" class="remotePatform-t-text-0-38"  :label="tTextx0x38ComputedData.label" :editable="tTextx0x38ComputedData.editable" :c-style="tTextx0x38ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-cfdc.cb290ea4e" class="remotePatform-t-text-0-39"  :label="tTextx0x39ComputedData.label" :editable="tTextx0x39ComputedData.editable" :c-style="tTextx0x39ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-7862.e0ced8d37" class="remotePatform-t-text-0-40"  :label="tTextx0x40ComputedData.label" :editable="tTextx0x40ComputedData.editable" :c-style="tTextx0x40ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-25cd.71066cee4" class="remotePatform-t-text-unit-0-41"  :c-style="tTextUnitx0x41ComputedData.cStyle" :content="tTextUnitx0x41ComputedData.content" :unit="tTextUnitx0x41ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x41ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-136a.eecc00cff" class="remotePatform-t-text-unit-0-42"  :c-style="tTextUnitx0x42ComputedData.cStyle" :content="tTextUnitx0x42ComputedData.content" :unit="tTextUnitx0x42ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x42ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-4829.113914f4e" class="remotePatform-t-text-unit-0-43"  :c-style="tTextUnitx0x43ComputedData.cStyle" :content="tTextUnitx0x43ComputedData.content" :unit="tTextUnitx0x43ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x43ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isWhite0 === true" id="t-text-unit-3878.99e76ac64" class="remotePatform-t-text-unit-0-44"  :c-style="tTextUnitx0x44ComputedData.cStyle" :content="tTextUnitx0x44ComputedData.content" :unit="tTextUnitx0x44ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x44ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-ebb7.35f70e85c" class="remotePatform-t-rect-0-45"  :tip="tRectx0x45ComputedData.tip" :label="tRectx0x45ComputedData.label" :active="tRectx0x45ComputedData.active" :c-style="tRectx0x45ComputedData.cStyle" @click="onclick1772765506765_0_0">` +
`</t-rect>` +
`<t-text id="t-text-b6fa.e82787b52" class="remotePatform-t-text-0-46"  :label="tTextx0x46ComputedData.label" :editable="tTextx0x46ComputedData.editable" :c-style="tTextx0x46ComputedData.cStyle" @click="onclick1772765506765_0_0">` +
`</t-text>` +
`<t-rect id="t-rect-98da.285cd5191" class="remotePatform-t-rect-0-47"  :tip="tRectx0x47ComputedData.tip" :label="tRectx0x47ComputedData.label" :active="tRectx0x47ComputedData.active" :c-style="tRectx0x47ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-df55.fa05132ec" class="remotePatform-t-rect-0-48"  :tip="tRectx0x48ComputedData.tip" :label="tRectx0x48ComputedData.label" :active="tRectx0x48ComputedData.active" :c-style="tRectx0x48ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-b88a.e29c6263f" class="remotePatform-t-rect-0-49"  :tip="tRectx0x49ComputedData.tip" :label="tRectx0x49ComputedData.label" :active="tRectx0x49ComputedData.active" :c-style="tRectx0x49ComputedData.cStyle">` +
`</t-rect>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex === 24" id="t-image-base-0667.62d9a280c" class="remotePatform-t-image-base-0-50"  :src="tImageBasex0x50ComputedData.src" :fit="tImageBasex0x50ComputedData.fit" :c-style="tImageBasex0x50ComputedData.cStyle" @click="onclick1772765518992_0_0">` +
`</t-image-base>` +
`<t-image-base v-if="global.dashboardGlobalVariables.selectedIndicatorIndex !== 24" id="t-image-base-475b.8e92e30bc" class="remotePatform-t-image-base-0-51"  :src="tImageBasex0x51ComputedData.src" :fit="tImageBasex0x51ComputedData.fit" :c-style="tImageBasex0x51ComputedData.cStyle" @click="onclick1772765518992_0_0">` +
`</t-image-base>` +
`<t-text id="t-text-0d13.8f88420ba" class="remotePatform-t-text-0-52"  :label="tTextx0x52ComputedData.label" :editable="tTextx0x52ComputedData.editable" :c-style="tTextx0x52ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-e497.ddbebef8" class="remotePatform-t-text-0-53"  :label="tTextx0x53ComputedData.label" :editable="tTextx0x53ComputedData.editable" :c-style="tTextx0x53ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-73f3.0cd8e2633" class="remotePatform-t-text-0-54"  :label="tTextx0x54ComputedData.label" :editable="tTextx0x54ComputedData.editable" :c-style="tTextx0x54ComputedData.cStyle">` +
`</t-text>` +
`<t-text id="t-text-1e0d.a9226465c" class="remotePatform-t-text-0-55"  :label="tTextx0x55ComputedData.label" :editable="tTextx0x55ComputedData.editable" :c-style="tTextx0x55ComputedData.cStyle">` +
`</t-text>` +
`<t-text-unit id="t-text-unit-423a.935040441" class="remotePatform-t-text-unit-0-56"  :c-style="tTextUnitx0x56ComputedData.cStyle" :content="tTextUnitx0x56ComputedData.content" :unit="tTextUnitx0x56ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x56ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-d7b7.c761c20d8" class="remotePatform-t-text-unit-0-57"  :c-style="tTextUnitx0x57ComputedData.cStyle" :content="tTextUnitx0x57ComputedData.content" :unit="tTextUnitx0x57ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x57ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit id="t-text-unit-b2fb.d03ae3931" class="remotePatform-t-text-unit-0-58"  :c-style="tTextUnitx0x58ComputedData.cStyle" :content="tTextUnitx0x58ComputedData.content" :unit="tTextUnitx0x58ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x58ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-text-unit v-if="state.isWhite0 === true" id="t-text-unit-c363.23efc0fe2" class="remotePatform-t-text-unit-0-59"  :c-style="tTextUnitx0x59ComputedData.cStyle" :content="tTextUnitx0x59ComputedData.content" :unit="tTextUnitx0x59ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x59ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`<t-rect id="t-rect-a59a.44e6ad8cc" class="remotePatform-t-rect-0-60"  :tip="tRectx0x60ComputedData.tip" :label="tRectx0x60ComputedData.label" :active="tRectx0x60ComputedData.active" :c-style="tRectx0x60ComputedData.cStyle" @click="onclick1772765518994_0_0">` +
`</t-rect>` +
`<t-text id="t-text-8b34.6d2dfea54" class="remotePatform-t-text-0-61"  :label="tTextx0x61ComputedData.label" :editable="tTextx0x61ComputedData.editable" :c-style="tTextx0x61ComputedData.cStyle" @click="onclick1772765518994_0_0">` +
`</t-text>` +
`<t-rect id="t-rect-210f.cf68d34bf" class="remotePatform-t-rect-0-62"  :tip="tRectx0x62ComputedData.tip" :label="tRectx0x62ComputedData.label" :active="tRectx0x62ComputedData.active" :c-style="tRectx0x62ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-abcd.73d3db7d8" class="remotePatform-t-rect-0-63"  :tip="tRectx0x63ComputedData.tip" :label="tRectx0x63ComputedData.label" :active="tRectx0x63ComputedData.active" :c-style="tRectx0x63ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-9dd7.fa1955504" class="remotePatform-t-rect-0-64"  :tip="tRectx0x64ComputedData.tip" :label="tRectx0x64ComputedData.label" :active="tRectx0x64ComputedData.active" :c-style="tRectx0x64ComputedData.cStyle">` +
`</t-rect>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-component-fd92.06752aa5d":{"attributeName":"tComponentx0x0","name":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]}},"t-rect-4e24.ff7e5f694":{"attributeName":"tRectx0x1","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-0d06.b4bd2257b":{"attributeName":"tTextx0x2","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-b82c.76d1aada":{"attributeName":"tRectx0x3","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-0c82.715d1a89c":{"attributeName":"tTextx0x4","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-41bc.9e02c2ff2":{"attributeName":"tImageBasex0x5","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-c732.302021e3a":{"attributeName":"tImageBasex0x6","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-0e06.7ef11e98e":{"attributeName":"tTextx0x7","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-8920.c1835514":{"attributeName":"tTextx0x8","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-a486.a3d0a637d":{"attributeName":"tTextx0x9","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-ac54.a51e0dad":{"attributeName":"tTextx0x10","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-a463.bd39947fe":{"attributeName":"tTextUnitx0x11","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-1283.9a3da6fc4":{"attributeName":"tTextUnitx0x12","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-9f37.1267ce9ea":{"attributeName":"tTextUnitx0x13","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-d959.42e9d3908":{"attributeName":"tTextUnitx0x14","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-0515.3be6a99e4":{"attributeName":"tRectx0x15","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-63e6.146f69844":{"attributeName":"tTextx0x16","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-4ef7.b5e056174":{"attributeName":"tRectx0x17","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-6da0.bf37209c6":{"attributeName":"tRectx0x18","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-c031.3abeeabb8":{"attributeName":"tRectx0x19","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-982d.223060cca":{"attributeName":"tImageBasex0x20","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-3e4b.e5d88bb28":{"attributeName":"tImageBasex0x21","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3e92.667e8af67":{"attributeName":"tTextx0x22","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-83c9.7db3d45bc":{"attributeName":"tTextx0x23","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-4b92.2fed16062":{"attributeName":"tTextx0x24","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-8d4c.d4411f833":{"attributeName":"tTextx0x25","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-c32b.34bb3c063":{"attributeName":"tTextUnitx0x26","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-2337.cc4f6ebac":{"attributeName":"tTextUnitx0x27","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-fcd0.f113d1b44":{"attributeName":"tTextUnitx0x28","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-8475.2197363e8":{"attributeName":"tTextUnitx0x29","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-5669.5eb322c9a":{"attributeName":"tRectx0x30","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-b934.755c946e4":{"attributeName":"tTextx0x31","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-83d2.cd1fee4a6":{"attributeName":"tRectx0x32","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-b69f.30a4cf0a3":{"attributeName":"tRectx0x33","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-63fe.271e21218":{"attributeName":"tRectx0x34","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-5572.440e385b6":{"attributeName":"tImageBasex0x35","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-15ca.73017065c":{"attributeName":"tImageBasex0x36","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-2b82.273a9c502":{"attributeName":"tTextx0x37","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-ced7.7571c03e":{"attributeName":"tTextx0x38","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-cfdc.cb290ea4e":{"attributeName":"tTextx0x39","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-7862.e0ced8d37":{"attributeName":"tTextx0x40","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-25cd.71066cee4":{"attributeName":"tTextUnitx0x41","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-136a.eecc00cff":{"attributeName":"tTextUnitx0x42","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-4829.113914f4e":{"attributeName":"tTextUnitx0x43","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-3878.99e76ac64":{"attributeName":"tTextUnitx0x44","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-ebb7.35f70e85c":{"attributeName":"tRectx0x45","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-b6fa.e82787b52":{"attributeName":"tTextx0x46","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-98da.285cd5191":{"attributeName":"tRectx0x47","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-df55.fa05132ec":{"attributeName":"tRectx0x48","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-b88a.e29c6263f":{"attributeName":"tRectx0x49","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-0667.62d9a280c":{"attributeName":"tImageBasex0x50","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-image-base-475b.8e92e30bc":{"attributeName":"tImageBasex0x51","src":{"filters":[]},"fit":{"filters":[]},"cStyle":{"filters":[]}},"t-text-0d13.8f88420ba":{"attributeName":"tTextx0x52","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-e497.ddbebef8":{"attributeName":"tTextx0x53","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-73f3.0cd8e2633":{"attributeName":"tTextx0x54","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-1e0d.a9226465c":{"attributeName":"tTextx0x55","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-unit-423a.935040441":{"attributeName":"tTextUnitx0x56","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-d7b7.c761c20d8":{"attributeName":"tTextUnitx0x57","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-b2fb.d03ae3931":{"attributeName":"tTextUnitx0x58","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-text-unit-c363.23efc0fe2":{"attributeName":"tTextUnitx0x59","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-rect-a59a.44e6ad8cc":{"attributeName":"tRectx0x60","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-8b34.6d2dfea54":{"attributeName":"tTextx0x61","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-210f.cf68d34bf":{"attributeName":"tRectx0x62","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-abcd.73d3db7d8":{"attributeName":"tRectx0x63","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-9dd7.fa1955504":{"attributeName":"tRectx0x64","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}}};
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
   remoteFour: {},
   remoteThree: {},
   remoteTwo: {},
   remoteOne: {},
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
   riskData: {"GOOD_RATE":"--","GOOD_RATE_JQN":"--","GOOD_RATE_TARGET":"--","GOOD_RATE_YYMB":"--","ISSTANDARDS_STR":"--"},
   constructData: {"GOOD_RATE":"--","GOOD_RATE_JQN":"--","GOOD_RATE_TARGET":"--","GOOD_RATE_YYMB":"--","ISSTANDARDS_STR":"--","DATA_3":"--"},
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
tComponentx0x0: {
defaultStyle: {
            default: {"width":"400px","height":"50px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"0px","animationName":""},
            
            },
 default: { 
 
name:"cockpitTitleComponent",
cStyle:{"wrapper":{"default":{"width":"400px","height":"50px","margin":"0 auto","backgroundColor":"rgba(255, 255, 255, 0)","position":"unset","left":"0px","top":"0px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1/index.html#/cockpitTitle",
componentName:"cockpitTitleComponent", 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"388px","height":"38px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","top":"7px","left":"5px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"388px","height":"38px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","top":"7px","left":"5px","position":"unset","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tTextx0x2: {
defaultStyle: {
            default: {"width":"156px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"52px","top":"18px","fontStyle":"italic","letterSpacing":"1px","animationName":""},
            
            },
 default: { 
 
label:"遥感平台",
editable:false,
cStyle:{"wrapper":{"default":{"width":"156px","height":"20px","color":"#fff","fontSize":"20px","fontFamily":"方正综艺","position":"unset","left":"52px","top":"18px","fontStyle":"italic","letterSpacing":"1px","animationName":""}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"25px","height":"34px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","position":"unset","left":"140px","top":"12px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"25px","height":"34px","justifyContent":"center","alignItems":"center","flexDirection":"row","border":"unset !important","borderTop":"1px Solid var(--t-rect-border-color)","borderLeft":"1px Solid var(--t-rect-border-color)","borderBottom":"1px Solid var(--t-rect-border-color)","borderRight":"1px Solid var(--t-rect-border-color)","background":"url(assets/images/2022-11-01/e6300ac4e8304941b76850a471c10f4b.svg)","backgroundSize":"100% 100%","backgroundRepeat":"no-repeat","fillType":"image","position":"unset","left":"140px","top":"12px","animationName":""},"active":{"background":"var(--t-brand8)"}},"text":{"default":{"display":"block !important","width":"100%","height":"auto","minHeight":"12px","color":"rgba(255, 255, 255, 1)","background":"unset","backgroundClip":"unset","textAlign":"center","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"14px","letterSpacing":"0px","whiteSpace":"nowrap","textOverflow":"ellipsis","overflow":"hidden"}}}, 
 },
},
tTextx0x4: {
defaultStyle: {
            default: {"width":"60px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"341px","top":"21px","animationName":""},
            
            },
 default: { 
 
label:"2025-10",
editable:false,
cStyle:{"wrapper":{"default":{"width":"60px","height":"14px","color":"rgba(255, 255, 255, 0.7)","fontSize":"14px","lineHeight":"14px","position":"unset","left":"341px","top":"21px","animationName":""}}}, 
 },
},
tImageBasex0x5: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"184px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"184px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x6: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"184px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"184px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tTextx0x7: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"238px"},
            
            },
 default: { 
 
label:"整改率",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"238px"}}}, 
 },
},
tTextx0x8: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"238px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"已整治数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"238px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x9: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"238px"},
            
            },
 default: { 
 
label:"疑似问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"238px"}}}, 
 },
},
tTextx0x10: {
defaultStyle: {
            default: {"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"238px"},
            
            },
 default: { 
 
label:"已核查问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"238px"}}}, 
 },
},
tTextUnitx0x11: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"260px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"260px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-blue)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x12: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"260px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"260px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x13: {
defaultStyle: {
            default: {"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"260px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"260px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-yellow)","fontFamily":"DIN-black","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"16px","color":"var(--t-color-text-green)","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x14: {
defaultStyle: {
            default: {"width":"66px","height":"22px","position":"unset","left":"313px","top":"260px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","position":"unset","left":"313px","top":"260px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tRectx0x15: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"191px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"191px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x16: {
defaultStyle: {
            default: {"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"198px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"环武夷山国家公园保护发展带茶园遥感监测",
editable:false,
cStyle:{"wrapper":{"default":{"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"198px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x17: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"240px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"240px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"240px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"240px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x19: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"240px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"240px","position":"unset","animationName":""}}}, 
 },
},
tImageBasex0x20: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"63px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"63px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x21: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"63px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"63px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tTextx0x22: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"117px"},
            
            },
 default: { 
 
label:"整改率",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"117px"}}}, 
 },
},
tTextx0x23: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"117px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"已整治数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"117px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x24: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"117px"},
            
            },
 default: { 
 
label:"疑似问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"117px"}}}, 
 },
},
tTextx0x25: {
defaultStyle: {
            default: {"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"117px"},
            
            },
 default: { 
 
label:"已核查问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"117px"}}}, 
 },
},
tTextUnitx0x26: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"139px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"139px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-blue)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x27: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"139px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"139px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x28: {
defaultStyle: {
            default: {"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"139px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"139px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-yellow)","fontFamily":"DIN-black","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"16px","color":"var(--t-color-text-green)","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x29: {
defaultStyle: {
            default: {"width":"66px","height":"22px","position":"unset","left":"313px","top":"139px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","position":"unset","left":"313px","top":"139px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tRectx0x30: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"70px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"70px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x31: {
defaultStyle: {
            default: {"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"77px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"自然保护地人为活动遥感监测",
editable:false,
cStyle:{"wrapper":{"default":{"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"77px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x32: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"119px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"119px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x33: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"119px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"119px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x34: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"119px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"119px","position":"unset","animationName":""}}}, 
 },
},
tImageBasex0x35: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"306px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"306px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x36: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"306px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"306px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tTextx0x37: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"360px"},
            
            },
 default: { 
 
label:"整改率",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"360px"}}}, 
 },
},
tTextx0x38: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"360px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"已整治数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"360px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x39: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"360px"},
            
            },
 default: { 
 
label:"疑似问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"360px"}}}, 
 },
},
tTextx0x40: {
defaultStyle: {
            default: {"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"360px"},
            
            },
 default: { 
 
label:"已核查问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"360px"}}}, 
 },
},
tTextUnitx0x41: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"382px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"382px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-blue)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x42: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"382px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"382px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x43: {
defaultStyle: {
            default: {"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"382px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"382px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-yellow)","fontFamily":"DIN-black","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"16px","color":"var(--t-color-text-green)","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x44: {
defaultStyle: {
            default: {"width":"66px","height":"22px","position":"unset","left":"313px","top":"382px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","position":"unset","left":"313px","top":"382px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tRectx0x45: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"313px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"313px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x46: {
defaultStyle: {
            default: {"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"320px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"废弃矿山复绿遥感监测",
editable:false,
cStyle:{"wrapper":{"default":{"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"320px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x47: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"362px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"362px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x48: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"362px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"362px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x49: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"362px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"362px","position":"unset","animationName":""}}}, 
 },
},
tImageBasex0x50: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"425px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"425px","backgroundImage":"var(--t-cockpit-card-green-bg-selected)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tImageBasex0x51: {
defaultStyle: {
            default: {"width":"400px","height":"108px","position":"unset","left":"0px","top":"425px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""},
            
            },
 default: { 
 
src:"",
fit:"fill",
cStyle:{"wrapper":{"default":{"width":"400px","height":"108px","position":"unset","left":"0px","top":"425px","backgroundImage":"var(--t-cockpit-card-green-bg)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"400px 108px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","marginTop":"0px","paddingTop":"0px","borderTop":"1px none rgb(23,62,228)","cursor":"auto","animationName":""}}}, 
 },
},
tTextx0x52: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"479px"},
            
            },
 default: { 
 
label:"整改率",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"1px","position":"unset","top":"479px"}}}, 
 },
},
tTextx0x53: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"479px","animationName":"","textAlign":"center"},
            
            },
 default: { 
 
label:"已整治数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","position":"unset","left":"306px","top":"479px","animationName":"","textAlign":"center"}}}, 
 },
},
tTextx0x54: {
defaultStyle: {
            default: {"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"479px"},
            
            },
 default: { 
 
label:"疑似问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"80px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"88px","position":"unset","top":"479px"}}}, 
 },
},
tTextx0x55: {
defaultStyle: {
            default: {"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"479px"},
            
            },
 default: { 
 
label:"已核查问题数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"94px","height":"16px","color":"var(--t-text) ","fontSize":"14px","lineHeight":"14px","animationName":"","textAlign":"center","left":"191px","position":"unset","top":"479px"}}}, 
 },
},
tTextUnitx0x56: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"501px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","left":"95px","position":"unset","top":"501px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-blue)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x57: {
defaultStyle: {
            default: {"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"501px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex","position":"unset","left":"8px","top":"501px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-white)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"%",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x58: {
defaultStyle: {
            default: {"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"501px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"60px","height":"23px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","position":"unset","left":"208px","top":"501px"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-num-color-yellow)","fontFamily":"DIN-black","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"16px","color":"var(--t-color-text-green)","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tTextUnitx0x59: {
defaultStyle: {
            default: {"width":"66px","height":"22px","position":"unset","left":"313px","top":"501px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"66px","height":"22px","position":"unset","left":"313px","top":"501px","fontSize":"14px","lineHeight":"14px","animationName":"","justifyContent":"center","alignItems":"end","paddingLeft":"0px","gap":"2px","display":"flex"}},"text":{"default":{"fontSize":"22px","lineHeight":"22px","color":"var(--t-db-color)","fontFamily":"DIN-black","background":"unset","backgroundClip":"unset","width":"auto","height":""}},"unit":{"default":{"fontSize":"14px","lineHeight":"18px","color":"rgba(255, 255, 255, 0.82)","background":"unset","backgroundClip":"unset","width":"auto","height":""}}},
content:"--",
unit:"个",
showOverflowTooltip:true, 
 },
},
tRectx0x60: {
defaultStyle: {
            default: {"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"432px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"30px","height":"30px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"url(assets/images/2026-03-06/91fd3cfbbe20474c9fbfddb756986e87.png)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"30px 30px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"432px","cursor":"pointer","animationName":""}}}, 
 },
},
tTextx0x61: {
defaultStyle: {
            default: {"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"439px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
label:"入河排污口遥感监测",
editable:false,
cStyle:{"wrapper":{"default":{"width":"325px","height":"16px","color":"var(--t-text) ","position":"unset","left":"49px","top":"439px","fontSize":"16px","lineHeight":"16px","fontWeight":"700","cursor":"pointer","animationName":""}}}, 
 },
},
tRectx0x62: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"481px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"182px","top":"481px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x63: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"481px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"84px","top":"481px","position":"unset","animationName":""}}}, 
 },
},
tRectx0x64: {
defaultStyle: {
            default: {"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"481px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"38px","backgroundImage":"var(--t-fgx-green)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"1px 38px","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","left":"295px","top":"481px","position":"unset","animationName":""}}}, 
 },
},
});
const handleSelectCard = (index) => {
global.isLoop = false;
global.isSelectedBg = index;
global.currentIndex = index + 1;

// 全局变量中驾驶舱专题变量中记录了选择的指标索引 从1开始
global.dashboardGlobalVariables.selectedIndicatorIndex = index;
// 全局变量中驾驶舱专题变量中记录了当前的模块 用于地图下方弹窗显示使用
global.dashboardGlobalVariables.activeTopic = '';
global.dashboardGlobalVariables.supervision.layerSwitch = false;
global.dashboardGlobalVariables.supervision.layerSwitchVisible = true;
global.dashboardGlobalVariables.supervision.PROBLEM_SOURCE = '3';
global.dashboardGlobalVariables.supervision.ROUND_NO = '';

// 添加指标图层
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeIndicator', // 消息名称
  data: {
    indicator: index,
    time: global.dashboardGlobalVariables.supervision.monitorTime,
  },
});

// 修改监测时间 重新添加图层
rootData.rootSocket.emit('message', {
  room: global.socketRoom, // 房间号
  type: 'changeMonitorTime', // 消息名称
  data: {
    time: global.dashboardGlobalVariables.supervision.monitorTime,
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

// 打开弹窗
// global.showPhysicalExamCenterPop = true
// global.dialogName = 'physicalExamCenterPopComponent'

// 创建弹窗
// rootData.rootSocket.emit(
//   'message',  // 固定的消息名称，不能修改
//   {
//     room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
//     type: 'createDialog',  // 消息类型名称
//     data: {
//       data: {
//         headerComName: "",
//         contentComName: "physicalExamCenterPopComponent",
//         maxWidth: "1600px",
//         maxHeight: "930px",
//         minWidth: "1000px",
//         minHeight: "500px",
//         isScalse: false,
//         title: "体检问题"
//       }
//     }
//   }
// );
};
const openUrl = () => {
window.open('http://121.41.164.20/user/login','_blank');
};
const onclick1763618644613_27_0 = () => {
// 执行自定义方法
handleSelectCard(13);
};
const onclick1763618644613_30_0 = () => {
// 执行自定义方法
handleSelectCard(21);
};
const onclick1769484606539 = () => {
// 执行自定义方法
handleSelectCard(21);
};
const onclick1769484769491 = () => {
// 执行自定义方法
handleSelectCard(21);
};
const onclick1772765009875_0_0 = () => {
// 执行自定义方法
handleSelectCard(22);
};
const onclick1772765009877_0_0 = () => {
// 执行自定义方法
handleSelectCard(22);
};
const onclick1772765506764_0_0 = () => {
// 执行自定义方法
handleSelectCard(23);
};
const onclick1772765506765_0_0 = () => {
// 执行自定义方法
handleSelectCard(23);
};
const onclick1772765518992_0_0 = () => {
// 执行自定义方法
handleSelectCard(24);
};
const onclick1772765518994_0_0 = () => {
// 执行自定义方法
handleSelectCard(24);
};
const onclick1773027946684 = () => {
// 执行自定义方法
openUrl();
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getConstructData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":"global.REGION_CODE","TYPE":"EN"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"EN"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"EN"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getConstructData'] = res.data;
                
     if (res?.data?.data && res?.data?.data.length > 0) {
  console.log(res, '受污染耕地和建设用地安全利用率');
  const data = res.data.data[0];
  global.constructTime = data.MONITORTIME;
  for (let key in state.constructData) {
    if (data.hasOwnProperty(key)) {
      state.constructData[key] = data[key] || '--';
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
  global.constructTime = '--';
  for (let key in state.constructData) {
    state.constructData[key] = '--';
  }
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      global.constructTime = '--';
      reject(error);
    });
  });
},
              },
// 接口函数
 getRiskData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":"global.REGION_CODE","TYPE":"PL"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"PL"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"interfaceId":"7935d95132f9932bb0fc1f45111c83ef","DATA_TYPE":"ACC_MONTH","MONITORTIME":"","REGION_CODE":global.REGION_CODE,"TYPE":"PL"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getRiskData'] = res.data;
                
     if (res?.data?.data && res?.data?.data.length > 0) {
  console.log(res, '受污染耕地和建设用地安全利用率');
  const data = res.data.data[0];
  global.constructTime = data.MONITORTIME;
  for (let key in state.riskData) {
    if (data.hasOwnProperty(key)) {
      state.riskData[key] = data[key] || '--';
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
    global.constructTime = '--';
  for (let key in state.riskData) {
    state.riskData[key] = '--';
  }
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
        global.constructTime = '--';
      reject(error);
    });
  });
},
              },
};
// 监听变量，调取接口
watch(() => [""], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getRiskData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-remotePatform', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-remotePatform', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tComponentx0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0.default, componentState.tComponentx0x0?.[state.screenSize]));

 const tRectx0x1ComputedData = computed(() => _.merge({}, componentState.tRectx0x1.default, componentState.tRectx0x1?.[state.screenSize]));

 const tTextx0x2ComputedData = computed(() => _.merge({}, componentState.tTextx0x2.default, componentState.tTextx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tTextx0x4ComputedData = computed(() => _.merge({}, componentState.tTextx0x4.default, componentState.tTextx0x4?.[state.screenSize]));

 const tImageBasex0x5ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x5.default, componentState.tImageBasex0x5?.[state.screenSize]));

 const tImageBasex0x6ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x6.default, componentState.tImageBasex0x6?.[state.screenSize]));

 const tTextx0x7ComputedData = computed(() => _.merge({}, componentState.tTextx0x7.default, componentState.tTextx0x7?.[state.screenSize]));

 const tTextx0x8ComputedData = computed(() => _.merge({}, componentState.tTextx0x8.default, componentState.tTextx0x8?.[state.screenSize]));

 const tTextx0x9ComputedData = computed(() => _.merge({}, componentState.tTextx0x9.default, componentState.tTextx0x9?.[state.screenSize]));

 const tTextx0x10ComputedData = computed(() => _.merge({}, componentState.tTextx0x10.default, componentState.tTextx0x10?.[state.screenSize]));

 const tTextUnitx0x11ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x11.default, componentState.tTextUnitx0x11?.[state.screenSize]));

 const tTextUnitx0x12ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x12.default, componentState.tTextUnitx0x12?.[state.screenSize]));

 const tTextUnitx0x13ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x13.default, componentState.tTextUnitx0x13?.[state.screenSize]));

 const tTextUnitx0x14ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x14.default, componentState.tTextUnitx0x14?.[state.screenSize]));

 const tRectx0x15ComputedData = computed(() => _.merge({}, componentState.tRectx0x15.default, componentState.tRectx0x15?.[state.screenSize]));

 const tTextx0x16ComputedData = computed(() => _.merge({}, componentState.tTextx0x16.default, componentState.tTextx0x16?.[state.screenSize]));

 const tRectx0x17ComputedData = computed(() => _.merge({}, componentState.tRectx0x17.default, componentState.tRectx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tRectx0x19ComputedData = computed(() => _.merge({}, componentState.tRectx0x19.default, componentState.tRectx0x19?.[state.screenSize]));

 const tImageBasex0x20ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x20.default, componentState.tImageBasex0x20?.[state.screenSize]));

 const tImageBasex0x21ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x21.default, componentState.tImageBasex0x21?.[state.screenSize]));

 const tTextx0x22ComputedData = computed(() => _.merge({}, componentState.tTextx0x22.default, componentState.tTextx0x22?.[state.screenSize]));

 const tTextx0x23ComputedData = computed(() => _.merge({}, componentState.tTextx0x23.default, componentState.tTextx0x23?.[state.screenSize]));

 const tTextx0x24ComputedData = computed(() => _.merge({}, componentState.tTextx0x24.default, componentState.tTextx0x24?.[state.screenSize]));

 const tTextx0x25ComputedData = computed(() => _.merge({}, componentState.tTextx0x25.default, componentState.tTextx0x25?.[state.screenSize]));

 const tTextUnitx0x26ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x26.default, componentState.tTextUnitx0x26?.[state.screenSize]));

 const tTextUnitx0x27ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x27.default, componentState.tTextUnitx0x27?.[state.screenSize]));

 const tTextUnitx0x28ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x28.default, componentState.tTextUnitx0x28?.[state.screenSize]));

 const tTextUnitx0x29ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x29.default, componentState.tTextUnitx0x29?.[state.screenSize]));

 const tRectx0x30ComputedData = computed(() => _.merge({}, componentState.tRectx0x30.default, componentState.tRectx0x30?.[state.screenSize]));

 const tTextx0x31ComputedData = computed(() => _.merge({}, componentState.tTextx0x31.default, componentState.tTextx0x31?.[state.screenSize]));

 const tRectx0x32ComputedData = computed(() => _.merge({}, componentState.tRectx0x32.default, componentState.tRectx0x32?.[state.screenSize]));

 const tRectx0x33ComputedData = computed(() => _.merge({}, componentState.tRectx0x33.default, componentState.tRectx0x33?.[state.screenSize]));

 const tRectx0x34ComputedData = computed(() => _.merge({}, componentState.tRectx0x34.default, componentState.tRectx0x34?.[state.screenSize]));

 const tImageBasex0x35ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x35.default, componentState.tImageBasex0x35?.[state.screenSize]));

 const tImageBasex0x36ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x36.default, componentState.tImageBasex0x36?.[state.screenSize]));

 const tTextx0x37ComputedData = computed(() => _.merge({}, componentState.tTextx0x37.default, componentState.tTextx0x37?.[state.screenSize]));

 const tTextx0x38ComputedData = computed(() => _.merge({}, componentState.tTextx0x38.default, componentState.tTextx0x38?.[state.screenSize]));

 const tTextx0x39ComputedData = computed(() => _.merge({}, componentState.tTextx0x39.default, componentState.tTextx0x39?.[state.screenSize]));

 const tTextx0x40ComputedData = computed(() => _.merge({}, componentState.tTextx0x40.default, componentState.tTextx0x40?.[state.screenSize]));

 const tTextUnitx0x41ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x41.default, componentState.tTextUnitx0x41?.[state.screenSize]));

 const tTextUnitx0x42ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x42.default, componentState.tTextUnitx0x42?.[state.screenSize]));

 const tTextUnitx0x43ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x43.default, componentState.tTextUnitx0x43?.[state.screenSize]));

 const tTextUnitx0x44ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x44.default, componentState.tTextUnitx0x44?.[state.screenSize]));

 const tRectx0x45ComputedData = computed(() => _.merge({}, componentState.tRectx0x45.default, componentState.tRectx0x45?.[state.screenSize]));

 const tTextx0x46ComputedData = computed(() => _.merge({}, componentState.tTextx0x46.default, componentState.tTextx0x46?.[state.screenSize]));

 const tRectx0x47ComputedData = computed(() => _.merge({}, componentState.tRectx0x47.default, componentState.tRectx0x47?.[state.screenSize]));

 const tRectx0x48ComputedData = computed(() => _.merge({}, componentState.tRectx0x48.default, componentState.tRectx0x48?.[state.screenSize]));

 const tRectx0x49ComputedData = computed(() => _.merge({}, componentState.tRectx0x49.default, componentState.tRectx0x49?.[state.screenSize]));

 const tImageBasex0x50ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x50.default, componentState.tImageBasex0x50?.[state.screenSize]));

 const tImageBasex0x51ComputedData = computed(() => _.merge({}, componentState.tImageBasex0x51.default, componentState.tImageBasex0x51?.[state.screenSize]));

 const tTextx0x52ComputedData = computed(() => _.merge({}, componentState.tTextx0x52.default, componentState.tTextx0x52?.[state.screenSize]));

 const tTextx0x53ComputedData = computed(() => _.merge({}, componentState.tTextx0x53.default, componentState.tTextx0x53?.[state.screenSize]));

 const tTextx0x54ComputedData = computed(() => _.merge({}, componentState.tTextx0x54.default, componentState.tTextx0x54?.[state.screenSize]));

 const tTextx0x55ComputedData = computed(() => _.merge({}, componentState.tTextx0x55.default, componentState.tTextx0x55?.[state.screenSize]));

 const tTextUnitx0x56ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x56.default, componentState.tTextUnitx0x56?.[state.screenSize]));

 const tTextUnitx0x57ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x57.default, componentState.tTextUnitx0x57?.[state.screenSize]));

 const tTextUnitx0x58ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x58.default, componentState.tTextUnitx0x58?.[state.screenSize]));

 const tTextUnitx0x59ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x59.default, componentState.tTextUnitx0x59?.[state.screenSize]));

 const tRectx0x60ComputedData = computed(() => _.merge({}, componentState.tRectx0x60.default, componentState.tRectx0x60?.[state.screenSize]));

 const tTextx0x61ComputedData = computed(() => _.merge({}, componentState.tTextx0x61.default, componentState.tTextx0x61?.[state.screenSize]));

 const tRectx0x62ComputedData = computed(() => _.merge({}, componentState.tRectx0x62.default, componentState.tRectx0x62?.[state.screenSize]));

 const tRectx0x63ComputedData = computed(() => _.merge({}, componentState.tRectx0x63.default, componentState.tRectx0x63?.[state.screenSize]));

 const tRectx0x64ComputedData = computed(() => _.merge({}, componentState.tRectx0x64.default, componentState.tRectx0x64?.[state.screenSize]));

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
tComponentx0x0ComputedData,
tRectx0x1ComputedData,
tTextx0x2ComputedData,
tRectx0x3ComputedData,
tTextx0x4ComputedData,
tImageBasex0x5ComputedData,
tImageBasex0x6ComputedData,
tTextx0x7ComputedData,
tTextx0x8ComputedData,
tTextx0x9ComputedData,
tTextx0x10ComputedData,
tTextUnitx0x11ComputedData,
tTextUnitx0x12ComputedData,
tTextUnitx0x13ComputedData,
tTextUnitx0x14ComputedData,
tRectx0x15ComputedData,
tTextx0x16ComputedData,
tRectx0x17ComputedData,
tRectx0x18ComputedData,
tRectx0x19ComputedData,
tImageBasex0x20ComputedData,
tImageBasex0x21ComputedData,
tTextx0x22ComputedData,
tTextx0x23ComputedData,
tTextx0x24ComputedData,
tTextx0x25ComputedData,
tTextUnitx0x26ComputedData,
tTextUnitx0x27ComputedData,
tTextUnitx0x28ComputedData,
tTextUnitx0x29ComputedData,
tRectx0x30ComputedData,
tTextx0x31ComputedData,
tRectx0x32ComputedData,
tRectx0x33ComputedData,
tRectx0x34ComputedData,
tImageBasex0x35ComputedData,
tImageBasex0x36ComputedData,
tTextx0x37ComputedData,
tTextx0x38ComputedData,
tTextx0x39ComputedData,
tTextx0x40ComputedData,
tTextUnitx0x41ComputedData,
tTextUnitx0x42ComputedData,
tTextUnitx0x43ComputedData,
tTextUnitx0x44ComputedData,
tRectx0x45ComputedData,
tTextx0x46ComputedData,
tRectx0x47ComputedData,
tRectx0x48ComputedData,
tRectx0x49ComputedData,
tImageBasex0x50ComputedData,
tImageBasex0x51ComputedData,
tTextx0x52ComputedData,
tTextx0x53ComputedData,
tTextx0x54ComputedData,
tTextx0x55ComputedData,
tTextUnitx0x56ComputedData,
tTextUnitx0x57ComputedData,
tTextUnitx0x58ComputedData,
tTextUnitx0x59ComputedData,
tRectx0x60ComputedData,
tTextx0x61ComputedData,
tRectx0x62ComputedData,
tRectx0x63ComputedData,
tRectx0x64ComputedData,
onclick1773027946684,
onclick1772765009875_0_0,
onclick1772765009875_0_0,
onclick1772765009877_0_0,
onclick1772765009877_0_0,
onclick1769484606539,
onclick1769484769491,
onclick1763618644613_27_0,
onclick1763618644613_30_0,
onclick1772765506764_0_0,
onclick1772765506764_0_0,
onclick1772765506765_0_0,
onclick1772765506765_0_0,
onclick1772765518992_0_0,
onclick1772765518992_0_0,
onclick1772765518994_0_0,
onclick1772765518994_0_0,
};
},
};
