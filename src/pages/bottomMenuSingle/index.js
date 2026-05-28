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
`<div id="t-l-c-bottomMenuSingle" class="t-l-c-bottomMenuSingle" >` +
`<t-rect id="t-rect-9d12.1d1d2a0b2" class="bottomMenuSingle-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data8.isActive === false" id="t-rect-96b8.c8e706c24" class="bottomMenuSingle-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="state.menuList.data8.text" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle" @click="onclick1739261552087" @mouseleave="onmouseleave1739502364459" @mouseenter="onmouseenter1739502383500">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data8.isActive === true" id="t-rect-4db7.9ba6bdb7f" class="bottomMenuSingle-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="state.menuList.data8.text" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle" @click="onclick1739261566403" @mouseleave="onmouseleave1739502359247" @mouseenter="onmouseenter1739502379574">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data6.isActive === false" id="t-rect-ddf0.76a91d001" class="bottomMenuSingle-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="state.menuList.data6.text" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle" @click="onclick1739261663457" @mouseenter="onmouseenter1739502209599" @mouseleave="onmouseleave1739502225405">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data2.isActive === false" id="t-rect-cab2.a1c2e4463" class="bottomMenuSingle-t-rect-0-5"  :tip="tRectx0x5ComputedData.tip" :label="state.menuList.data2.text" :active="tRectx0x5ComputedData.active" :c-style="tRectx0x5ComputedData.cStyle" @click="onclick1739262016032_0_0" @mouseenter="onmouseenter1739501766415" @mouseleave="onmouseleave1739501789265">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data2.isActive === true" id="t-rect-1e55.45f25638e" class="bottomMenuSingle-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="state.menuList.data2.text" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle" @click="onclick1739449266071_0_0" @mouseenter="onmouseenter1739501769805" @mouseleave="onmouseleave1739501785594">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data1.isActive === true" id="t-rect-e437.bd1b02eff" class="bottomMenuSingle-t-rect-0-7"  :tip="tRectx0x7ComputedData.tip" :label="state.menuList.data1.text" :active="tRectx0x7ComputedData.active" :c-style="tRectx0x7ComputedData.cStyle" @click="onclick1739262547826_0_2" @mouseleave="onmouseleave1739501643006" @mouseenter="onmouseenter1739501656134">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data1.isActive === false" id="t-rect-78b4.bd0244839" class="bottomMenuSingle-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="state.menuList.data1.text" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle" @click="onclick1739262533653" @mouseleave="onmouseleave1739501639921" @mouseenter="onmouseenter1739501652473">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data6.isActive === true" id="t-rect-b98e.ed2ce2f7d" class="bottomMenuSingle-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="state.menuList.data6.text" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle" @click="onclick1739261683646_0_0" @mouseenter="onmouseenter1739502205089" @mouseleave="onmouseleave1739502221432">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data4.isActive === false" id="t-rect-d7f9.fd771a718" class="bottomMenuSingle-t-rect-0-10"  :tip="tRectx0x10ComputedData.tip" :label="state.menuList.data4.text" :active="tRectx0x10ComputedData.active" :c-style="tRectx0x10ComputedData.cStyle" @click="onclick1739261819696" @mouseleave="onmouseleave1739501911280" @mouseenter="onmouseenter1739501935673">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data4.isActive === true" id="t-rect-e2d7.6249b5ba" class="bottomMenuSingle-t-rect-0-11"  :tip="tRectx0x11ComputedData.tip" :label="state.menuList.data4.text" :active="tRectx0x11ComputedData.active" :c-style="tRectx0x11ComputedData.cStyle" @click="onclick1739261847660_0_0" @mouseleave="onmouseleave1739501915198" @mouseenter="onmouseenter1739501932398">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data3.isActive === false" id="t-rect-6211.6dfc93282" class="bottomMenuSingle-t-rect-0-12"  :tip="tRectx0x12ComputedData.tip" :label="state.menuList.data3.text" :active="tRectx0x12ComputedData.active" :c-style="tRectx0x12ComputedData.cStyle" @click="onclick1739263448982" @mouseenter="onmouseenter1739501478085" @mouseleave="onmouseleave1739501494085">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data3.isActive === true" id="t-rect-6942.b8aece9c8" class="bottomMenuSingle-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="state.menuList.data3.text" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle" @click="onclick1739263462065" @mouseenter="onmouseenter1739501474527" @mouseleave="onmouseleave1739501490696">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data7.isActive === true" id="t-rect-e7ae.e2e17ae41" class="bottomMenuSingle-t-rect-0-14"  :tip="tRectx0x14ComputedData.tip" :label="state.menuList.data7.text" :active="tRectx0x14ComputedData.active" :c-style="tRectx0x14ComputedData.cStyle" @click="onclick1739263733129_0_0" @mouseenter="onmouseenter1739501167868" @mouseleave="onmouseleave1739501188373">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data13.isActive === false" id="t-rect-8675.0c6d968be" class="bottomMenuSingle-t-rect-0-15"  :tip="tRectx0x15ComputedData.tip" :label="state.menuList.data13.text" :active="tRectx0x15ComputedData.active" :c-style="tRectx0x15ComputedData.cStyle" @click="onclick1739265152122" @mouseenter="onmouseenter1739500204317" @mouseleave="onmouseleave1739500232057">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data7.isActive === false" id="t-rect-aeff.61bc4ed09" class="bottomMenuSingle-t-rect-0-16"  :tip="tRectx0x16ComputedData.tip" :label="state.menuList.data7.text" :active="tRectx0x16ComputedData.active" :c-style="tRectx0x16ComputedData.cStyle" @click="onclick1739263716948" @mouseenter="onmouseenter1739501163586" @mouseleave="onmouseleave1739501184967">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data5.isActive === false" id="t-rect-81c3.de9cb3b55" class="bottomMenuSingle-t-rect-0-17"  :tip="tRectx0x17ComputedData.tip" :label="state.menuList.data5.text" :active="tRectx0x17ComputedData.active" :c-style="tRectx0x17ComputedData.cStyle" @click="onclick1739263577686" @mouseleave="onmouseleave1739501354900" @mouseenter="onmouseenter1739501380797">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data5.isActive === true" id="t-rect-2e2f.51651f2b6" class="bottomMenuSingle-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="state.menuList.data5.text" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle" @click="onclick1739263586641_0_0" @mouseleave="onmouseleave1739501351050" @mouseenter="onmouseenter1739501377050">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data13.isActive === true" id="t-rect-7757.1d8fa4457" class="bottomMenuSingle-t-rect-0-19"  :tip="tRectx0x19ComputedData.tip" :label="state.menuList.data13.text" :active="tRectx0x19ComputedData.active" :c-style="tRectx0x19ComputedData.cStyle" @click="onclick1739265167394_0_0" @mouseenter="onmouseenter1739500212469" @mouseleave="onmouseleave1739500235650">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data9.isActive === false" id="t-rect-3e0e.9f01b42b1" class="bottomMenuSingle-t-rect-0-20"  :tip="tRectx0x20ComputedData.tip" :label="state.menuList.data9.text" :active="tRectx0x20ComputedData.active" :c-style="tRectx0x20ComputedData.cStyle" @click="onclick1739264874414" @mouseleave="onmouseleave1739500827709" @mouseenter="onmouseenter1739500872571">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data9.isActive === true" id="t-rect-b009.5b80a1572" class="bottomMenuSingle-t-rect-0-21"  :tip="tRectx0x21ComputedData.tip" :label="state.menuList.data9.text" :active="tRectx0x21ComputedData.active" :c-style="tRectx0x21ComputedData.cStyle" @click="onclick1739264887369_0_0" @mouseleave="onmouseleave1739500852376" @mouseenter="onmouseenter1739500868136">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data14.isActive === false" id="t-rect-5b90.ae677e9ba" class="bottomMenuSingle-t-rect-0-22"  :tip="tRectx0x22ComputedData.tip" :label="state.menuList.data14.text" :active="tRectx0x22ComputedData.active" :c-style="tRectx0x22ComputedData.cStyle" @click="onclick1739261028622" @mouseenter="onmouseenter1739502835282" @mouseleave="onmouseleave1739502857819">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data14.isActive === true" id="t-rect-5b24.ddcf6fa67" class="bottomMenuSingle-t-rect-0-23"  :tip="tRectx0x23ComputedData.tip" :label="state.menuList.data14.text" :active="tRectx0x23ComputedData.active" :c-style="tRectx0x23ComputedData.cStyle" @click="onclick1739261048933" @mouseenter="onmouseenter1739502838964" @mouseleave="onmouseleave1739502854126">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data12.isActive === false" id="t-rect-b43e.4b6a54464" class="bottomMenuSingle-t-rect-0-24"  :tip="tRectx0x24ComputedData.tip" :label="state.menuList.data12.text" :active="tRectx0x24ComputedData.active" :c-style="tRectx0x24ComputedData.cStyle" @click="onclick1739261084073" @mouseleave="onmouseleave1739502682072" @mouseenter="onmouseenter1739502707735">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data12.isActive === true" id="t-rect-957a.589b0a9ad" class="bottomMenuSingle-t-rect-0-25"  :tip="tRectx0x25ComputedData.tip" :label="state.menuList.data12.text" :active="tRectx0x25ComputedData.active" :c-style="tRectx0x25ComputedData.cStyle" @click="onclick1739261099702" @mouseleave="onmouseleave1739502686142" @mouseenter="onmouseenter1739502704034">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data10.isActive === false" id="t-rect-998c.73e9741f6" class="bottomMenuSingle-t-rect-0-26"  :tip="tRectx0x26ComputedData.tip" :label="state.menuList.data10.text" :active="tRectx0x26ComputedData.active" :c-style="tRectx0x26ComputedData.cStyle" @click="onclick1739261419314" @mouseenter="onmouseenter1739502527497" @mouseleave="onmouseleave1739502552048">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data10.isActive === true" id="t-rect-156d.961e5f97c" class="bottomMenuSingle-t-rect-0-27"  :tip="tRectx0x27ComputedData.tip" :label="state.menuList.data10.text" :active="tRectx0x27ComputedData.active" :c-style="tRectx0x27ComputedData.cStyle" @click="onclick1739261434278" @mouseenter="onmouseenter1739502523292" @mouseleave="onmouseleave1739502548055">` +
`</t-rect>` +
`<t-tabs v-if="state.menuList.data1.dropdownState === true" id="t-tabs-aa53.83bb436e4" class="bottomMenuSingle-t-tabs-0-28"  :data="state.menuList.data1.subMenu" :active-tab="tTabsx0x28ComputedData.activeTab" :tab-position-extend="tTabsx0x28ComputedData.tabPositionExtend" :stretch="tTabsx0x28ComputedData.stretch" :c-style="tTabsx0x28ComputedData.cStyle" @mouseleave="onmouseleave1739501556751_0_0" @mouseenter="onmouseenter1739501556751_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data2.dropdownState === true" id="t-tabs-2aec.af8aca068" class="bottomMenuSingle-t-tabs-0-29"  :data="state.menuList.data2.subMenu" :active-tab="tTabsx0x29ComputedData.activeTab" :tab-position-extend="tTabsx0x29ComputedData.tabPositionExtend" :stretch="tTabsx0x29ComputedData.stretch" :c-style="tTabsx0x29ComputedData.cStyle" @mouseleave="onmouseleave1739501718264_0_0" @mouseenter="onmouseenter1739501718264_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data4.dropdownState === true" id="t-tabs-d7ce.7fdb0c48c" class="bottomMenuSingle-t-tabs-0-30"  :data="state.menuList.data4.subMenu" :active-tab="tTabsx0x30ComputedData.activeTab" :tab-position-extend="tTabsx0x30ComputedData.tabPositionExtend" :stretch="tTabsx0x30ComputedData.stretch" :c-style="tTabsx0x30ComputedData.cStyle" @mouseleave="onmouseleave1739501849544_0_0" @mouseenter="onmouseenter1739501849544_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data6.dropdownState === true" id="t-tabs-df35.3791e2a1e" class="bottomMenuSingle-t-tabs-0-31"  :data="state.menuList.data6.subMenu" :active-tab="tTabsx0x31ComputedData.activeTab" :tab-position-extend="tTabsx0x31ComputedData.tabPositionExtend" :stretch="tTabsx0x31ComputedData.stretch" :c-style="tTabsx0x31ComputedData.cStyle" @mouseleave="onmouseleave1739502148093_0_0" @mouseenter="onmouseenter1739502148093_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data8.dropdownState === true" id="t-tabs-029c.7cbf10941" class="bottomMenuSingle-t-tabs-0-32"  :data="state.menuList.data8.subMenu" :active-tab="tTabsx0x32ComputedData.activeTab" :tab-position-extend="tTabsx0x32ComputedData.tabPositionExtend" :stretch="tTabsx0x32ComputedData.stretch" :c-style="tTabsx0x32ComputedData.cStyle" @mouseleave="onmouseleave1739502307650_0_0" @mouseenter="onmouseenter1739502307650_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data10.dropdownState === true" id="t-tabs-5586.f25b5496f" class="bottomMenuSingle-t-tabs-0-33"  :data="state.menuList.data10.subMenu" :active-tab="tTabsx0x33ComputedData.activeTab" :tab-position-extend="tTabsx0x33ComputedData.tabPositionExtend" :stretch="tTabsx0x33ComputedData.stretch" :c-style="tTabsx0x33ComputedData.cStyle" @mouseleave="onmouseleave1739502424036_0_0" @mouseenter="onmouseenter1739502424036_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data12.dropdownState === true" id="t-tabs-c5b0.abb52202d" class="bottomMenuSingle-t-tabs-0-34"  :data="state.menuList.data12.subMenu" :active-tab="tTabsx0x34ComputedData.activeTab" :tab-position-extend="tTabsx0x34ComputedData.tabPositionExtend" :stretch="tTabsx0x34ComputedData.stretch" :c-style="tTabsx0x34ComputedData.cStyle" @mouseleave="onmouseleave1739502624034_0_0" @mouseenter="onmouseenter1739502624034_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data14.dropdownState === true" id="t-tabs-fa6d.becbab30d" class="bottomMenuSingle-t-tabs-0-35"  :data="state.menuList.data14.subMenu" :active-tab="tTabsx0x35ComputedData.activeTab" :tab-position-extend="tTabsx0x35ComputedData.tabPositionExtend" :stretch="tTabsx0x35ComputedData.stretch" :c-style="tTabsx0x35ComputedData.cStyle" @mouseleave="onmouseleave1739502755545_0_0" @mouseenter="onmouseenter1739502755545_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data16.dropdownState === true" id="t-tabs-ae47.695dfa3ff" class="bottomMenuSingle-t-tabs-0-36"  :data="state.menuList.data16.subMenu" :active-tab="tTabsx0x36ComputedData.activeTab" :tab-position-extend="tTabsx0x36ComputedData.tabPositionExtend" :stretch="tTabsx0x36ComputedData.stretch" :c-style="tTabsx0x36ComputedData.cStyle" @mouseleave="onmouseleave1739502915771_0_0" @mouseenter="onmouseenter1739502915771_0_1">` +
`</t-tabs>` +
`<t-rect v-if="state.menuList.data11.isActive === false" id="t-rect-024d.166932bd" class="bottomMenuSingle-t-rect-0-37"  :tip="tRectx0x37ComputedData.tip" :label="state.menuList.data11.text" :active="tRectx0x37ComputedData.active" :c-style="tRectx0x37ComputedData.cStyle" @click="onclick1739265027340" @mouseenter="onmouseenter1739499812309" @mouseleave="onmouseleave1739499839806">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data11.isActive === true" id="t-rect-66b7.3792ac907" class="bottomMenuSingle-t-rect-0-38"  :tip="tRectx0x38ComputedData.tip" :label="state.menuList.data11.text" :active="tRectx0x38ComputedData.active" :c-style="tRectx0x38ComputedData.cStyle" @click="onclick1739265043843_0_0" @mouseenter="onmouseenter1739447368228" @mouseleave="onmouseleave1739447380996">` +
`</t-rect>` +
`<t-tabs v-if="state.menuList.data3.dropdownState === true" id="t-tabs-73d5.72fef4af6" class="bottomMenuSingle-t-tabs-0-39"  :data="state.menuList.data3.subMenu" :active-tab="tTabsx0x39ComputedData.activeTab" :tab-position-extend="tTabsx0x39ComputedData.tabPositionExtend" :stretch="tTabsx0x39ComputedData.stretch" :c-style="tTabsx0x39ComputedData.cStyle" @mouseleave="onmouseleave1739501428053_0_0" @mouseenter="onmouseenter1739501428053_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data5.dropdownState === true" id="t-tabs-c6b3.9274ee3ea" class="bottomMenuSingle-t-tabs-0-40"  :data="state.menuList.data5.subMenu" :active-tab="tTabsx0x40ComputedData.activeTab" :tab-position-extend="tTabsx0x40ComputedData.tabPositionExtend" :stretch="tTabsx0x40ComputedData.stretch" :c-style="tTabsx0x40ComputedData.cStyle" @mouseleave="onmouseleave1739501269446_0_0" @mouseenter="onmouseenter1739501269446_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data7.dropdownState === true" id="t-tabs-76d8.d7b26a46c" class="bottomMenuSingle-t-tabs-0-41"  :data="state.menuList.data7.subMenu" :active-tab="tTabsx0x41ComputedData.activeTab" :tab-position-extend="tTabsx0x41ComputedData.tabPositionExtend" :stretch="tTabsx0x41ComputedData.stretch" :c-style="tTabsx0x41ComputedData.cStyle" @mouseleave="onmouseleave1739501093511_0_0" @mouseenter="onmouseenter1739501093511_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data9.dropdownState === true" id="t-tabs-9efa.0de85629d" class="bottomMenuSingle-t-tabs-0-42"  :data="state.menuList.data9.subMenu" :active-tab="tTabsx0x42ComputedData.activeTab" :tab-position-extend="tTabsx0x42ComputedData.tabPositionExtend" :stretch="tTabsx0x42ComputedData.stretch" :c-style="tTabsx0x42ComputedData.cStyle" @mouseleave="onmouseleave1739500420268_0_0" @mouseenter="onmouseenter1739500420268_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data11.dropdownState === true" id="t-tabs-27e3.253974f63" class="bottomMenuSingle-t-tabs-0-43"  :data="state.menuList.data11.subMenu" :active-tab="tTabsx0x43ComputedData.activeTab" :tab-position-extend="tTabsx0x43ComputedData.tabPositionExtend" :stretch="tTabsx0x43ComputedData.stretch" :c-style="tTabsx0x43ComputedData.cStyle" @mouseleave="onmouseleave1739499854204" @mouseenter="onmouseenter1739499872362">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data13.dropdownState === true" id="t-tabs-0eb4.3649ed107" class="bottomMenuSingle-t-tabs-0-44"  :data="state.menuList.data13.subMenu" :active-tab="tTabsx0x44ComputedData.activeTab" :tab-position-extend="tTabsx0x44ComputedData.tabPositionExtend" :stretch="tTabsx0x44ComputedData.stretch" :c-style="tTabsx0x44ComputedData.cStyle" @mouseleave="onmouseleave1739500054322_0_0" @mouseenter="onmouseenter1739500054322_0_1">` +
`</t-tabs>` +
`<t-tabs v-if="state.menuList.data15.dropdownState === true" id="t-tabs-0f17.024920fce" class="bottomMenuSingle-t-tabs-0-45"  :data="state.menuList.data15.subMenu" :active-tab="tTabsx0x45ComputedData.activeTab" :tab-position-extend="tTabsx0x45ComputedData.tabPositionExtend" :stretch="tTabsx0x45ComputedData.stretch" :c-style="tTabsx0x45ComputedData.cStyle" @mouseleave="onmouseleave1739498505373_0_0" @mouseenter="onmouseenter1739498505373_0_1">` +
`</t-tabs>` +
`<t-rect v-if="state.menuList.data15.isActive === false" id="t-rect-0466.791830d0b" class="bottomMenuSingle-t-rect-0-46"  :tip="tRectx0x46ComputedData.tip" :label="state.menuList.data15.text" :active="tRectx0x46ComputedData.active" :c-style="tRectx0x46ComputedData.cStyle" @click="onclick1739265424400" @mouseenter="onmouseenter1739498791173" @mouseleave="onmouseleave1739498798922">` +
`</t-rect>` +
`<t-rect v-if="state.menuList.data15.isActive === true" id="t-rect-a7de.3d5cb9e2f" class="bottomMenuSingle-t-rect-0-47"  :tip="tRectx0x47ComputedData.tip" :label="state.menuList.data15.text" :active="tRectx0x47ComputedData.active" :c-style="tRectx0x47ComputedData.cStyle" @click="onclick1739265445540_0_0" @mouseenter="onmouseenter1739500192855" @mouseleave="onmouseleave1739500225333">` +
`</t-rect>` +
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
defaultStyle: {
            default: {"width":"1919px","height":"139px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"-1px","top":"0px","backgroundImage":"var(--t-bottom-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 100%","-webkit-mask-position":"","pointerEvents":"none"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1919px","height":"139px","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"-1px","top":"0px","backgroundImage":"var(--t-bottom-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 100%","-webkit-mask-position":"","pointerEvents":"none"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"420px","top":"-10px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"420px","top":"-10px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-trhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"420px","top":"-10px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-trhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"420px","top":"-10px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"543px","top":"-18px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"543px","top":"-18px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-hyhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x5: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-27px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"自然生态",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-27px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-zrst-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-27px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"自然生态",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-zrst-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"794px","top":"-27px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x7: {
defaultStyle: {
            default: {"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"916px","top":"-2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"核与辐射",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"916px","top":"-2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"916px","top":"-2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"核与辐射",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"120px","backgroundImage":"var(--t-bottom-menu-heyf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"916px","top":"-2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"40px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-heyf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 0%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"543px","top":"-18px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-hyhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"543px","top":"-18px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x10: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"669px","top":"-22px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"669px","top":"-22px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-gfjg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x11: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"669px","top":"-22px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gfjg-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"669px","top":"-22px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x12: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1041px","top":"-26px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1041px","top":"-26px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-yjgl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1041px","top":"-26px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-yjgl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1041px","top":"-26px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x14: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1292px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1292px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x15: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1666px","top":"0px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1666px","top":"0px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-jdkb-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x16: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1292px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-xfts-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1292px","top":"-16px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-xfts-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x17: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1166px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1166px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1166px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1166px","top":"-19px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"var(--t-bottom-menu-jxzf-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x19: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1666px","top":"0px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-jdkb-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1666px","top":"0px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x20: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1416px","top":"-11px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1416px","top":"-11px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-lyxc-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x21: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1416px","top":"-11px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-lyxc-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1416px","top":"-11px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x22: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"45px","top":"2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"45px","top":"2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-gl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x23: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"45px","top":"2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","box-shadow":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-gl-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"45px","top":"2px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","box-shadow":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x24: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-1px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-1px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-dqhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x25: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-1px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-dqhj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"170px","top":"-1px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tRectx0x26: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-shj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x27: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"294px","top":"-5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
},
tTabsx0x28: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"885px","top":"-235px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"885px","top":"-235px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x29: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"767px","top":"-233px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"767px","top":"-233px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x30: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"637px","top":"-231px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"637px","top":"-231px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x31: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"514px","top":"-224px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"514px","top":"-224px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x32: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"388px","top":"-214px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"388px","top":"-214px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x33: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"269px","top":"-208px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"269px","top":"-208px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x34: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"143px","top":"-207px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"143px","top":"-207px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x35: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"18px","top":"-206px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"18px","top":"-206px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x36: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1773px","top":"-206px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1773px","top":"-206px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tRectx0x37: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shenghj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1543px","top":"-7px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shenghj-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1543px","top":"-7px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-shenghj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x38: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shenghj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1543px","top":"-7px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-shenghj-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1543px","top":"-7px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tTabsx0x39: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1015px","top":"-235px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1015px","top":"-235px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x40: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1139px","top":"-231px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1139px","top":"-231px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x41: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1262px","top":"-224px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1262px","top":"-224px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x42: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1386px","top":"-214px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1386px","top":"-214px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x43: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1511px","top":"-208px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)"},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1511px","top":"-208px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)"}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x44: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1637px","top":"-207px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1637px","top":"-207px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tTabsx0x45: {
defaultStyle: {
            default: {"width":"144px","height":"228px","left":"1761px","top":"-206px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""},
            
            },
 default: { 
 
data:[],
activeTab:"work",
tabPositionExtend:"right",
stretch:false,
cStyle:{"wrapper":{"default":{"width":"144px","height":"228px","left":"1761px","top":"-206px","bottom":"120px !important","backgroundImage":"var(--t-sub-menu-bottom-border),var(--t-sub-menu-top-border)","-webkit-mask-image":"","backgroundRepeat":"no-repeat,no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto,auto auto","-webkit-mask-size":"","backgroundPosition":"50% 100%,50% 0%","-webkit-mask-position":"","display":"grid","alignContent":"space-between","justifyContent":"center","justifyItems":"baseline","marginTop":"0px","paddingTop":"20px","overflow":"visible","alignItems":"baseline","position":"unset","paddingBottom":"20px","backgroundColor":"var(--t-sub-menu-background)","borderTopLeftRadius":"17px","borderTopRightRadius":"17px","borderBottomLeftRadius":"17px","borderBottomRightRadius":"17px","borderLeft":"1px solid rgba(23,62,228,0)","borderTop":"1px solid rgba(23,62,228,0)","borderRight":"1px solid rgba(23,62,228,0)","borderBottom":"1px solid rgba(23,62,228,0)","animationName":""}},"itemActiveBorder":{"default":{"width":"4px","height":"100%","display":"none"}},"itemWrapper":{"default":{"display":"block","height":"22px","width":"112px","backgroundColor":"rgba(23, 62, 228, 0)","marginLeft":"10px","marginTop":"9px"},"active":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":""},"hover":{"backgroundImage":"var(--t-select-dropdown-item-background)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":""}},"itemLabel":{"default":{"display":"flex","flexDirection":"row","alignItems":"center","justifyContent":"center","flexWrap":"wrap","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)"}},"itemIcon":{"default":{"display":"none"}}}, 
 },
},
tRectx0x46: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1790px","top":"0.5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-default)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1790px","top":"0.5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":"","transition":".3s"},"hover":{"backgroundImage":"var(--t-bottom-menu-ghhp-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","color":"var(--t-color-text-green-default)"}}}, 
 },
},
tRectx0x47: {
defaultStyle: {
            default: {"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1790px","top":"0.5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"83px","height":"123px","backgroundImage":"var(--t-bottom-menu-ghhp-active)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","position":"unset","left":"1790px","top":"0.5px","fontSize":"16px","fontWeight":"700","color":"var(--t-color-text-green-default)","marginTop":"0px","paddingTop":"100px","cursor":"pointer","animationName":""},"hover":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","color":""}}}, 
 },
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
  'gl', 'dqhj','shj','trhj','hyhj',
  'gfjg','zrst','heyf','yjgl', 'jxzf',
  'xfts','lyxc','shenghj','jdkb','gl'
  ]

menuList.forEach((item,index) =>{
  dom.style.setProperty(`--t-bottom-menu-${item}-default`, `url(${menuData[index]?.defaultImg})`)
  dom.style.setProperty(`--t-bottom-menu-${item}-active`, `url(${menuData[index]?.activeImg})`)
})
};
const handleSubMenuVisible = (value,type) => {
if(type === 'enter'){
  if(state.menuList[value].subMenu.length > 0){
    state.menuList[value].dropdownState = true
  }else{
      state.menuList[value].dropdownState = false
  }
}else if(type === 'leave'){
     state.menuList[value].dropdownState = false
}
};
const changeTheme = () => {
console.log('实例初始化完成，开启对global.activeTheme的监听-单');
watch(() => global.activeTheme,() =>{
  getMenuList()
})
};
const onclick1739263733129_0_0 = () => {
// 执行自定义方法
clickItem("data7");
};
const onmouseenter1739501167868 = () => {
// 执行自定义方法
handleSubMenuVisible("data7","enter");
};
const onmouseleave1739501188373 = () => {
// 执行自定义方法
handleSubMenuVisible("data7","leave");
};
const onclick1739263716948 = () => {
// 执行自定义方法
clickItem("data7");
};
const onmouseenter1739501163586 = () => {
// 执行自定义方法
handleSubMenuVisible("data7","enter");
};
const onmouseleave1739501184967 = () => {
// 执行自定义方法
handleSubMenuVisible("data7","leave");
};
const onclick1739263448982 = () => {
// 执行自定义方法
clickItem("data3");
};
const onmouseenter1739501478085 = () => {
// 执行自定义方法
handleSubMenuVisible("data3","enter");
};
const onmouseleave1739501494085 = () => {
// 执行自定义方法
handleSubMenuVisible("data3","leave");
};
const onclick1739263462065 = () => {
// 执行自定义方法
clickItem("data3");
};
const onmouseenter1739501474527 = () => {
// 执行自定义方法
handleSubMenuVisible("data3","enter");
};
const onmouseleave1739501490696 = () => {
// 执行自定义方法
handleSubMenuVisible("data3","leave");
};
const onclick1739262547826_0_2 = () => {
// 执行自定义方法
clickItem("data1");
};
const onmouseleave1739501643006 = () => {
// 执行自定义方法
handleSubMenuVisible("data1","leave");
};
const onmouseenter1739501656134 = () => {
// 执行自定义方法
handleSubMenuVisible("data1","enter");
};
const onclick1739262533653 = () => {
// 执行自定义方法
clickItem("data1");
};
const onmouseleave1739501639921 = () => {
// 执行自定义方法
handleSubMenuVisible("data1","leave");
};
const onmouseenter1739501652473 = () => {
// 执行自定义方法
handleSubMenuVisible("data1","enter");
};
const onclick1739261552087 = () => {
// 执行自定义方法
clickItem("data8");
};
const onmouseleave1739502364459 = () => {
// 执行自定义方法
handleSubMenuVisible("data8","leave");
};
const onmouseenter1739502383500 = () => {
// 执行自定义方法
handleSubMenuVisible("data8","enter");
};
const onclick1739261566403 = () => {
// 执行自定义方法
clickItem("data8");
};
const onmouseleave1739502359247 = () => {
// 执行自定义方法
handleSubMenuVisible("data8","leave");
};
const onmouseenter1739502379574 = () => {
// 执行自定义方法
handleSubMenuVisible("data8","enter");
};
const onclick1739261663457 = () => {
// 执行自定义方法
clickItem("data6");
};
const onmouseenter1739502209599 = () => {
// 执行自定义方法
handleSubMenuVisible("data6","enter");
};
const onmouseleave1739502225405 = () => {
// 执行自定义方法
handleSubMenuVisible("data6","leave");
};
const onclick1739261683646_0_0 = () => {
// 执行自定义方法
clickItem("data6");
};
const onmouseenter1739502205089 = () => {
// 执行自定义方法
handleSubMenuVisible("data6","enter");
};
const onmouseleave1739502221432 = () => {
// 执行自定义方法
handleSubMenuVisible("data6","leave");
};
const onclick1739262016032_0_0 = () => {
// 执行自定义方法
clickItem("data2");
};
const onmouseenter1739501766415 = () => {
// 执行自定义方法
handleSubMenuVisible("data2","enter");
};
const onmouseleave1739501789265 = () => {
// 执行自定义方法
handleSubMenuVisible("data2","leave");
};
const onclick1739449266071_0_0 = () => {
// 执行自定义方法
clickItem("data2");
};
const onmouseenter1739501769805 = () => {
// 执行自定义方法
handleSubMenuVisible("data2","enter");
};
const onmouseleave1739501785594 = () => {
// 执行自定义方法
handleSubMenuVisible("data2","leave");
};
const onclick1739261819696 = () => {
// 执行自定义方法
clickItem("data4");
};
const onmouseleave1739501911280 = () => {
// 执行自定义方法
handleSubMenuVisible("data4","leave");
};
const onmouseenter1739501935673 = () => {
// 执行自定义方法
handleSubMenuVisible("data4","enter");
};
const onclick1739261847660_0_0 = () => {
// 执行自定义方法
clickItem("data4");
};
const onmouseleave1739501915198 = () => {
// 执行自定义方法
handleSubMenuVisible("data4","leave");
};
const onmouseenter1739501932398 = () => {
// 执行自定义方法
handleSubMenuVisible("data4","enter");
};
const onclick1739263577686 = () => {
// 执行自定义方法
clickItem("data5");
};
const onmouseleave1739501354900 = () => {
// 执行自定义方法
handleSubMenuVisible("data5","leave");
};
const onmouseenter1739501380797 = () => {
// 执行自定义方法
handleSubMenuVisible("data5","enter");
};
const onclick1739263586641_0_0 = () => {
// 执行自定义方法
clickItem("data5");
};
const onmouseleave1739501351050 = () => {
// 执行自定义方法
handleSubMenuVisible("data5","leave");
};
const onmouseenter1739501377050 = () => {
// 执行自定义方法
handleSubMenuVisible("data5","enter");
};
const onclick1739265152122 = () => {
// 执行自定义方法
clickItem("data13");
};
const onmouseenter1739500204317 = () => {
// 执行自定义方法
handleSubMenuVisible("data13","enter");
};
const onmouseleave1739500232057 = () => {
// 执行自定义方法
handleSubMenuVisible("data13","leave");
};
const onclick1739265167394_0_0 = () => {
// 执行自定义方法
clickItem("data13");
};
const onmouseenter1739500212469 = () => {
// 执行自定义方法
handleSubMenuVisible("data13","enter");
};
const onmouseleave1739500235650 = () => {
// 执行自定义方法
handleSubMenuVisible("data13","leave");
};
const onclick1739264874414 = () => {
// 执行自定义方法
clickItem("data9");
};
const onmouseleave1739500827709 = () => {
// 执行自定义方法
handleSubMenuVisible("data9","leave");
};
const onmouseenter1739500872571 = () => {
// 执行自定义方法
handleSubMenuVisible("data9","enter");
};
const onclick1739264887369_0_0 = () => {
// 执行自定义方法
clickItem("data9");
};
const onmouseleave1739500852376 = () => {
// 执行自定义方法
handleSubMenuVisible("data9","leave");
};
const onmouseenter1739500868136 = () => {
// 执行自定义方法
handleSubMenuVisible("data9","enter");
};
const onclick1739261028622 = () => {
// 执行自定义方法
clickItem("data14");
};
const onmouseenter1739502835282 = () => {
// 执行自定义方法
handleSubMenuVisible("data14","enter");
};
const onmouseleave1739502857819 = () => {
// 执行自定义方法
handleSubMenuVisible("data14","leave");
};
const onclick1739261048933 = () => {
// 执行自定义方法
clickItem("data14");
};
const onmouseenter1739502838964 = () => {
// 执行自定义方法
handleSubMenuVisible("data14","enter");
};
const onmouseleave1739502854126 = () => {
// 执行自定义方法
handleSubMenuVisible("data14","leave");
};
const onclick1739261084073 = () => {
// 执行自定义方法
clickItem("data12");
};
const onmouseleave1739502682072 = () => {
// 执行自定义方法
handleSubMenuVisible("data12","leave");
};
const onmouseenter1739502707735 = () => {
// 执行自定义方法
handleSubMenuVisible("data12","enter");
};
const onclick1739261099702 = () => {
// 执行自定义方法
clickItem("data12");
};
const onmouseleave1739502686142 = () => {
// 执行自定义方法
handleSubMenuVisible("data12","leave");
};
const onmouseenter1739502704034 = () => {
// 执行自定义方法
handleSubMenuVisible("data12","enter");
};
const onclick1739261419314 = () => {
// 执行自定义方法
clickItem("data10");
};
const onmouseenter1739502527497 = () => {
// 执行自定义方法
handleSubMenuVisible("data10","enter");
};
const onmouseleave1739502552048 = () => {
// 执行自定义方法
handleSubMenuVisible("data10","leave");
};
const onclick1739261434278 = () => {
// 执行自定义方法
clickItem("data10");
};
const onmouseenter1739502523292 = () => {
// 执行自定义方法
handleSubMenuVisible("data10","enter");
};
const onmouseleave1739502548055 = () => {
// 执行自定义方法
handleSubMenuVisible("data10","leave");
};
const onmouseleave1739501556751_0_0 = () => {
// 设置变量值
state.menuList.data1.dropdownState = false;
};
const onmouseenter1739501556751_0_1 = () => {
// 设置变量值
state.menuList.data1.dropdownState = true;
};
const onmouseleave1739501718264_0_0 = () => {
// 设置变量值
state.menuList.data2.dropdownState = false;
};
const onmouseenter1739501718264_0_1 = () => {
// 设置变量值
state.menuList.data2.dropdownState = true;
};
const onmouseleave1739501849544_0_0 = () => {
// 设置变量值
state.menuList.data4.dropdownState = false;
};
const onmouseenter1739501849544_0_1 = () => {
// 设置变量值
state.menuList.data4.dropdownState = true;
};
const onmouseleave1739502148093_0_0 = () => {
// 设置变量值
state.menuList.data6.dropdownState = false;
};
const onmouseenter1739502148093_0_1 = () => {
// 设置变量值
state.menuList.data6.dropdownState = true;
};
const onmouseleave1739502307650_0_0 = () => {
// 设置变量值
state.menuList.data6.dropdownState = false;
};
const onmouseenter1739502307650_0_1 = () => {
// 设置变量值
state.menuList.data8.dropdownState = true;
};
const onmouseleave1739502424036_0_0 = () => {
// 设置变量值
state.menuList.data10.dropdownState = false;
};
const onmouseenter1739502424036_0_1 = () => {
// 设置变量值
state.menuList.data10.dropdownState = true;
};
const onmouseleave1739502624034_0_0 = () => {
// 设置变量值
state.menuList.data12.dropdownState = false;
};
const onmouseenter1739502624034_0_1 = () => {
// 设置变量值
state.menuList.data12.dropdownState = true;
};
const onmouseleave1739502755545_0_0 = () => {
// 设置变量值
state.menuList.data14.dropdownState = false;
};
const onmouseenter1739502755545_0_1 = () => {
// 设置变量值
state.menuList.data14.dropdownState = true;
};
const onmouseleave1739502915771_0_0 = () => {
// 设置变量值
state.menuList.data16.dropdownState = false;
};
const onmouseenter1739502915771_0_1 = () => {
// 设置变量值
state.menuList.data16.dropdownState = true;
};
const onclick1739265027340 = () => {
// 执行自定义方法
clickItem("data11");
};
const onmouseenter1739499812309 = () => {
// 执行自定义方法
handleSubMenuVisible("data11","enter");
};
const onmouseleave1739499839806 = () => {
// 执行自定义方法
handleSubMenuVisible("data11","leave");
};
const onclick1739265043843_0_0 = () => {
// 执行自定义方法
clickItem("data11");
};
const onmouseenter1739447368228 = () => {
// 执行自定义方法
handleSubMenuVisible("data11","enter");
};
const onmouseleave1739447380996 = () => {
// 执行自定义方法
handleSubMenuVisible("data11","leave");
};
const onmouseleave1739501428053_0_0 = () => {
// 设置变量值
state.menuList.data3.dropdownState = false;
};
const onmouseenter1739501428053_0_1 = () => {
// 设置变量值
state.menuList.data3.dropdownState = true;
};
const onmouseleave1739501269446_0_0 = () => {
// 设置变量值
state.menuList.data5.dropdownState = false;
};
const onmouseenter1739501269446_0_1 = () => {
// 设置变量值
state.menuList.data5.dropdownState = true;
};
const onmouseleave1739501093511_0_0 = () => {
// 设置变量值
state.menuList.data7.dropdownState = false;
};
const onmouseenter1739501093511_0_1 = () => {
// 设置变量值
state.menuList.data7.dropdownState = true;
};
const onmouseleave1739500420268_0_0 = () => {
// 设置变量值
state.menuList.data9.dropdownState = false;
};
const onmouseenter1739500420268_0_1 = () => {
// 设置变量值
state.menuList.data9.dropdownState = true;
};
const onmouseleave1739499854204 = () => {
// 执行自定义方法
handleSubMenuVisible("data11","leave");
};
const onmouseenter1739499872362 = () => {
// 执行自定义方法
handleSubMenuVisible("data11","enter");
};
const onmouseleave1739500054322_0_0 = () => {
// 设置变量值
state.menuList.data13.dropdownState = false;
};
const onmouseenter1739500054322_0_1 = () => {
// 设置变量值
state.menuList.data13.dropdownState = false;
};
const onmouseleave1739498505373_0_0 = () => {
// 设置变量值
state.menuList.data15.dropdownState = false;
};
const onmouseenter1739498505373_0_1 = () => {
// 设置变量值
state.menuList.data15.dropdownState = true;
};
const onclick1739265424400 = () => {
// 执行自定义方法
clickItem("data15");
};
const onmouseenter1739498791173 = () => {
// 执行自定义方法
handleSubMenuVisible("data15","enter");
};
const onmouseleave1739498798922 = () => {
// 执行自定义方法
handleSubMenuVisible("data15","leave");
};
const onclick1739265445540_0_0 = () => {
// 执行自定义方法
clickItem("data15");
};
const onmouseenter1739500192855 = () => {
// 执行自定义方法
handleSubMenuVisible("data15","enter");
};
const onmouseleave1739500225333 = () => {
// 执行自定义方法
handleSubMenuVisible("data15","leave");
};
// 接口函数
const getMenuList = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"dee50f8ea76eaf13dc5750b740ad44ff","sss":"FJSTY.OVERVIEW"},}).then((res) => {
     // 成功的操作
     if(res?.data?.length){
  const isGeeentheme = global.activeTheme === '绿色主题'
  const arr = res?.data?.filter(item => item?.PARENT === '1a0c3796-f8ba-410c-9d4b-c643a9b606d8')?.map(item =>{
    return{
      text:item?.RES_NAME,
      defaultImg: isGeeentheme ? item?.EXT1 : item.EXT3,
      activeImg: isGeeentheme ? item?.EXT2 : item.EXT4,
      sort: item?.SORT,
      isActive: false,
      dropdownState: false,
      subMenu: res.data?.filter(i => i?.PARENT === item?.RES_ID)?.map(a => {
        return{
          label: a?.RES_NAME,
          value: a?.RES_ID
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
 function handleWindowResize() {
                            setPageScale('t-l-c-bottomMenuSingle', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
changeTheme();
onMounted(() => {
setPageScale('t-l-c-bottomMenuSingle', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tRectx0x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x0.default, componentState.tRectx0x0?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tRectx0x5ComputedData = computed(() => _.merge({}, componentState.tRectx0x5.default, componentState.tRectx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tRectx0x7ComputedData = computed(() => _.merge({}, componentState.tRectx0x7.default, componentState.tRectx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tRectx0x10ComputedData = computed(() => _.merge({}, componentState.tRectx0x10.default, componentState.tRectx0x10?.[state.screenSize]));

 const tRectx0x11ComputedData = computed(() => _.merge({}, componentState.tRectx0x11.default, componentState.tRectx0x11?.[state.screenSize]));

 const tRectx0x12ComputedData = computed(() => _.merge({}, componentState.tRectx0x12.default, componentState.tRectx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tRectx0x14ComputedData = computed(() => _.merge({}, componentState.tRectx0x14.default, componentState.tRectx0x14?.[state.screenSize]));

 const tRectx0x15ComputedData = computed(() => _.merge({}, componentState.tRectx0x15.default, componentState.tRectx0x15?.[state.screenSize]));

 const tRectx0x16ComputedData = computed(() => _.merge({}, componentState.tRectx0x16.default, componentState.tRectx0x16?.[state.screenSize]));

 const tRectx0x17ComputedData = computed(() => _.merge({}, componentState.tRectx0x17.default, componentState.tRectx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tRectx0x19ComputedData = computed(() => _.merge({}, componentState.tRectx0x19.default, componentState.tRectx0x19?.[state.screenSize]));

 const tRectx0x20ComputedData = computed(() => _.merge({}, componentState.tRectx0x20.default, componentState.tRectx0x20?.[state.screenSize]));

 const tRectx0x21ComputedData = computed(() => _.merge({}, componentState.tRectx0x21.default, componentState.tRectx0x21?.[state.screenSize]));

 const tRectx0x22ComputedData = computed(() => _.merge({}, componentState.tRectx0x22.default, componentState.tRectx0x22?.[state.screenSize]));

 const tRectx0x23ComputedData = computed(() => _.merge({}, componentState.tRectx0x23.default, componentState.tRectx0x23?.[state.screenSize]));

 const tRectx0x24ComputedData = computed(() => _.merge({}, componentState.tRectx0x24.default, componentState.tRectx0x24?.[state.screenSize]));

 const tRectx0x25ComputedData = computed(() => _.merge({}, componentState.tRectx0x25.default, componentState.tRectx0x25?.[state.screenSize]));

 const tRectx0x26ComputedData = computed(() => _.merge({}, componentState.tRectx0x26.default, componentState.tRectx0x26?.[state.screenSize]));

 const tRectx0x27ComputedData = computed(() => _.merge({}, componentState.tRectx0x27.default, componentState.tRectx0x27?.[state.screenSize]));

 const tTabsx0x28ComputedData = computed(() => _.merge({}, componentState.tTabsx0x28.default, componentState.tTabsx0x28?.[state.screenSize]));

 const tTabsx0x29ComputedData = computed(() => _.merge({}, componentState.tTabsx0x29.default, componentState.tTabsx0x29?.[state.screenSize]));

 const tTabsx0x30ComputedData = computed(() => _.merge({}, componentState.tTabsx0x30.default, componentState.tTabsx0x30?.[state.screenSize]));

 const tTabsx0x31ComputedData = computed(() => _.merge({}, componentState.tTabsx0x31.default, componentState.tTabsx0x31?.[state.screenSize]));

 const tTabsx0x32ComputedData = computed(() => _.merge({}, componentState.tTabsx0x32.default, componentState.tTabsx0x32?.[state.screenSize]));

 const tTabsx0x33ComputedData = computed(() => _.merge({}, componentState.tTabsx0x33.default, componentState.tTabsx0x33?.[state.screenSize]));

 const tTabsx0x34ComputedData = computed(() => _.merge({}, componentState.tTabsx0x34.default, componentState.tTabsx0x34?.[state.screenSize]));

 const tTabsx0x35ComputedData = computed(() => _.merge({}, componentState.tTabsx0x35.default, componentState.tTabsx0x35?.[state.screenSize]));

 const tTabsx0x36ComputedData = computed(() => _.merge({}, componentState.tTabsx0x36.default, componentState.tTabsx0x36?.[state.screenSize]));

 const tRectx0x37ComputedData = computed(() => _.merge({}, componentState.tRectx0x37.default, componentState.tRectx0x37?.[state.screenSize]));

 const tRectx0x38ComputedData = computed(() => _.merge({}, componentState.tRectx0x38.default, componentState.tRectx0x38?.[state.screenSize]));

 const tTabsx0x39ComputedData = computed(() => _.merge({}, componentState.tTabsx0x39.default, componentState.tTabsx0x39?.[state.screenSize]));

 const tTabsx0x40ComputedData = computed(() => _.merge({}, componentState.tTabsx0x40.default, componentState.tTabsx0x40?.[state.screenSize]));

 const tTabsx0x41ComputedData = computed(() => _.merge({}, componentState.tTabsx0x41.default, componentState.tTabsx0x41?.[state.screenSize]));

 const tTabsx0x42ComputedData = computed(() => _.merge({}, componentState.tTabsx0x42.default, componentState.tTabsx0x42?.[state.screenSize]));

 const tTabsx0x43ComputedData = computed(() => _.merge({}, componentState.tTabsx0x43.default, componentState.tTabsx0x43?.[state.screenSize]));

 const tTabsx0x44ComputedData = computed(() => _.merge({}, componentState.tTabsx0x44.default, componentState.tTabsx0x44?.[state.screenSize]));

 const tTabsx0x45ComputedData = computed(() => _.merge({}, componentState.tTabsx0x45.default, componentState.tTabsx0x45?.[state.screenSize]));

 const tRectx0x46ComputedData = computed(() => _.merge({}, componentState.tRectx0x46.default, componentState.tRectx0x46?.[state.screenSize]));

 const tRectx0x47ComputedData = computed(() => _.merge({}, componentState.tRectx0x47.default, componentState.tRectx0x47?.[state.screenSize]));

return {
global,
state,
componentState,
tRectx0x0ComputedData,
tRectx0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tRectx0x5ComputedData,
tRectx0x6ComputedData,
tRectx0x7ComputedData,
tRectx0x8ComputedData,
tRectx0x9ComputedData,
tRectx0x10ComputedData,
tRectx0x11ComputedData,
tRectx0x12ComputedData,
tRectx0x13ComputedData,
tRectx0x14ComputedData,
tRectx0x15ComputedData,
tRectx0x16ComputedData,
tRectx0x17ComputedData,
tRectx0x18ComputedData,
tRectx0x19ComputedData,
tRectx0x20ComputedData,
tRectx0x21ComputedData,
tRectx0x22ComputedData,
tRectx0x23ComputedData,
tRectx0x24ComputedData,
tRectx0x25ComputedData,
tRectx0x26ComputedData,
tRectx0x27ComputedData,
tTabsx0x28ComputedData,
tTabsx0x29ComputedData,
tTabsx0x30ComputedData,
tTabsx0x31ComputedData,
tTabsx0x32ComputedData,
tTabsx0x33ComputedData,
tTabsx0x34ComputedData,
tTabsx0x35ComputedData,
tTabsx0x36ComputedData,
tRectx0x37ComputedData,
tRectx0x38ComputedData,
tTabsx0x39ComputedData,
tTabsx0x40ComputedData,
tTabsx0x41ComputedData,
tTabsx0x42ComputedData,
tTabsx0x43ComputedData,
tTabsx0x44ComputedData,
tTabsx0x45ComputedData,
tRectx0x46ComputedData,
tRectx0x47ComputedData,
onclick1739261552087,
onmouseleave1739502364459,
onmouseenter1739502383500,
onclick1739261566403,
onmouseleave1739502359247,
onmouseenter1739502379574,
onclick1739261663457,
onmouseenter1739502209599,
onmouseleave1739502225405,
onclick1739262016032_0_0,
onmouseenter1739501766415,
onmouseleave1739501789265,
onclick1739449266071_0_0,
onmouseenter1739501769805,
onmouseleave1739501785594,
onclick1739262547826_0_2,
onmouseleave1739501643006,
onmouseenter1739501656134,
onclick1739262533653,
onmouseleave1739501639921,
onmouseenter1739501652473,
onclick1739261683646_0_0,
onmouseenter1739502205089,
onmouseleave1739502221432,
onclick1739261819696,
onmouseleave1739501911280,
onmouseenter1739501935673,
onclick1739261847660_0_0,
onmouseleave1739501915198,
onmouseenter1739501932398,
onclick1739263448982,
onmouseenter1739501478085,
onmouseleave1739501494085,
onclick1739263462065,
onmouseenter1739501474527,
onmouseleave1739501490696,
onclick1739263733129_0_0,
onmouseenter1739501167868,
onmouseleave1739501188373,
onclick1739265152122,
onmouseenter1739500204317,
onmouseleave1739500232057,
onclick1739263716948,
onmouseenter1739501163586,
onmouseleave1739501184967,
onclick1739263577686,
onmouseleave1739501354900,
onmouseenter1739501380797,
onclick1739263586641_0_0,
onmouseleave1739501351050,
onmouseenter1739501377050,
onclick1739265167394_0_0,
onmouseenter1739500212469,
onmouseleave1739500235650,
onclick1739264874414,
onmouseleave1739500827709,
onmouseenter1739500872571,
onclick1739264887369_0_0,
onmouseleave1739500852376,
onmouseenter1739500868136,
onclick1739261028622,
onmouseenter1739502835282,
onmouseleave1739502857819,
onclick1739261048933,
onmouseenter1739502838964,
onmouseleave1739502854126,
onclick1739261084073,
onmouseleave1739502682072,
onmouseenter1739502707735,
onclick1739261099702,
onmouseleave1739502686142,
onmouseenter1739502704034,
onclick1739261419314,
onmouseenter1739502527497,
onmouseleave1739502552048,
onclick1739261434278,
onmouseenter1739502523292,
onmouseleave1739502548055,
onmouseleave1739501556751_0_0,
onmouseenter1739501556751_0_1,
onmouseleave1739501718264_0_0,
onmouseenter1739501718264_0_1,
onmouseleave1739501849544_0_0,
onmouseenter1739501849544_0_1,
onmouseleave1739502148093_0_0,
onmouseenter1739502148093_0_1,
onmouseleave1739502307650_0_0,
onmouseenter1739502307650_0_1,
onmouseleave1739502424036_0_0,
onmouseenter1739502424036_0_1,
onmouseleave1739502624034_0_0,
onmouseenter1739502624034_0_1,
onmouseleave1739502755545_0_0,
onmouseenter1739502755545_0_1,
onmouseleave1739502915771_0_0,
onmouseenter1739502915771_0_1,
onclick1739265027340,
onmouseenter1739499812309,
onmouseleave1739499839806,
onclick1739265043843_0_0,
onmouseenter1739447368228,
onmouseleave1739447380996,
onmouseleave1739501428053_0_0,
onmouseenter1739501428053_0_1,
onmouseleave1739501269446_0_0,
onmouseenter1739501269446_0_1,
onmouseleave1739501093511_0_0,
onmouseenter1739501093511_0_1,
onmouseleave1739500420268_0_0,
onmouseenter1739500420268_0_1,
onmouseleave1739499854204,
onmouseenter1739499872362,
onmouseleave1739500054322_0_0,
onmouseenter1739500054322_0_1,
onmouseleave1739498505373_0_0,
onmouseenter1739498505373_0_1,
onclick1739265424400,
onmouseenter1739498791173,
onmouseleave1739498798922,
onclick1739265445540_0_0,
onmouseenter1739500192855,
onmouseleave1739500225333,
};
},
};
