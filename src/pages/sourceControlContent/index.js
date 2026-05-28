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

import { TChartDesign, THighLightText, TPaginationBase, TRect, TTable, TTextCommon } from '@ths/design';
export default {components: {
  TChartDesign,
  THighLightText,
  TPaginationBase,
  TRect,
  TTable,
  TTextCommon,
},


template: 
`<div id="t-l-c-sourceControlContent" class="t-l-c-sourceControlContent" >` +
`<t-rect id="t-rect-f399.8f0a40e95" class="sourceControlContent-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-0b5f.696baa788" class="sourceControlContent-t-rect-0-1"  :tip="tRectx0x1ComputedData.tip" :label="tRectx0x1ComputedData.label" :active="tRectx0x1ComputedData.active" :c-style="tRectx0x1ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-b762.ffdae961" class="sourceControlContent-t-text-common-0-2"  :label="tTextCommonx0x2ComputedData.label" :editable="tTextCommonx0x2ComputedData.editable" :c-style="tTextCommonx0x2ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-8e55.afab159e4" class="sourceControlContent-t-rect-0-3"  :tip="tRectx0x3ComputedData.tip" :label="tRectx0x3ComputedData.label" :active="tRectx0x3ComputedData.active" :c-style="tRectx0x3ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-5191.fc5cbfc0c" class="sourceControlContent-t-rect-0-4"  :tip="tRectx0x4ComputedData.tip" :label="tRectx0x4ComputedData.label" :active="tRectx0x4ComputedData.active" :c-style="tRectx0x4ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-31d1.e473ac595" class="sourceControlContent-t-text-common-0-5"  :label="tTextCommonx0x5ComputedData.label" :editable="tTextCommonx0x5ComputedData.editable" :c-style="tTextCommonx0x5ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-0e26.15d4ed9b2" class="sourceControlContent-t-rect-0-6"  :tip="tRectx0x6ComputedData.tip" :label="tRectx0x6ComputedData.label" :active="tRectx0x6ComputedData.active" :c-style="tRectx0x6ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-ec14.42131a13f" class="sourceControlContent-t-text-common-0-7"  :label="tTextCommonx0x7ComputedData.label" :editable="tTextCommonx0x7ComputedData.editable" :c-style="tTextCommonx0x7ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-e25f.4f3ec87c2" class="sourceControlContent-t-rect-0-8"  :tip="tRectx0x8ComputedData.tip" :label="tRectx0x8ComputedData.label" :active="tRectx0x8ComputedData.active" :c-style="tRectx0x8ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-e2b5.509cb7ed1" class="sourceControlContent-t-rect-0-9"  :tip="tRectx0x9ComputedData.tip" :label="tRectx0x9ComputedData.label" :active="tRectx0x9ComputedData.active" :c-style="tRectx0x9ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-cbb3.fc0ef3e89" class="sourceControlContent-t-text-common-0-10"  :label="tTextCommonx0x10ComputedData.label" :editable="tTextCommonx0x10ComputedData.editable" :c-style="tTextCommonx0x10ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-e534.911c32eae" class="sourceControlContent-t-rect-0-11"  :tip="tRectx0x11ComputedData.tip" :label="tRectx0x11ComputedData.label" :active="tRectx0x11ComputedData.active" :c-style="tRectx0x11ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-7d7a.81dc4c45a" class="sourceControlContent-t-text-common-0-12"  :label="tTextCommonx0x12ComputedData.label" :editable="tTextCommonx0x12ComputedData.editable" :c-style="tTextCommonx0x12ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-25d6.257b30f3" class="sourceControlContent-t-rect-0-13"  :tip="tRectx0x13ComputedData.tip" :label="tRectx0x13ComputedData.label" :active="tRectx0x13ComputedData.active" :c-style="tRectx0x13ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-609a.6c8ac76db" class="sourceControlContent-t-rect-0-14"  :tip="tRectx0x14ComputedData.tip" :label="tRectx0x14ComputedData.label" :active="tRectx0x14ComputedData.active" :c-style="tRectx0x14ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-2eb0.114078aa2" class="sourceControlContent-t-rect-0-15"  :tip="tRectx0x15ComputedData.tip" :label="tRectx0x15ComputedData.label" :active="tRectx0x15ComputedData.active" :c-style="tRectx0x15ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c0b8.149971e1a" class="sourceControlContent-t-rect-0-16"  :tip="tRectx0x16ComputedData.tip" :label="tRectx0x16ComputedData.label" :active="tRectx0x16ComputedData.active" :c-style="tRectx0x16ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-5ef3.50e6c00f2" class="sourceControlContent-t-rect-0-17"  :tip="tRectx0x17ComputedData.tip" :label="tRectx0x17ComputedData.label" :active="tRectx0x17ComputedData.active" :c-style="tRectx0x17ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-2feb.345e75461" class="sourceControlContent-t-rect-0-18"  :tip="tRectx0x18ComputedData.tip" :label="tRectx0x18ComputedData.label" :active="tRectx0x18ComputedData.active" :c-style="tRectx0x18ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7397.7382283e3" class="sourceControlContent-t-rect-0-19"  :tip="tRectx0x19ComputedData.tip" :label="tRectx0x19ComputedData.label" :active="tRectx0x19ComputedData.active" :c-style="tRectx0x19ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-896c.0077440c8" class="sourceControlContent-t-rect-0-20"  :tip="tRectx0x20ComputedData.tip" :label="tRectx0x20ComputedData.label" :active="tRectx0x20ComputedData.active" :c-style="tRectx0x20ComputedData.cStyle">` +
`</t-rect>` +
`<t-table id="t-table-2bfb.80f83ef5f" class="sourceControlContent-t-table-0-21"  :height="tTablex0x21ComputedData.height" :stripe="tTablex0x21ComputedData.stripe" :border="tTablex0x21ComputedData.border" :auto-scroll="tTablex0x21ComputedData.autoScroll" :speed="tTablex0x21ComputedData.speed" :columns="tTablex0x21ComputedData.columns" :data="replaceCssVariables(state.tableData, global?.theme || global?.activeTheme || '默认主题')" :default-sort="tTablex0x21ComputedData.defaultSort" :c-style="tTablex0x21ComputedData.cStyle" :highlight-current-row="tTablex0x21ComputedData.highlightCurrentRow">` +
`</t-table>` +
`<t-text-common id="t-text-common-43aa.6e279c78" class="sourceControlContent-t-text-common-0-22"  :label="tTextCommonx0x22ComputedData.label" :editable="tTextCommonx0x22ComputedData.editable" :c-style="tTextCommonx0x22ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-5b95.fdd788b8" class="sourceControlContent-t-text-common-0-23"  :label="tTextCommonx0x23ComputedData.label" :editable="tTextCommonx0x23ComputedData.editable" :c-style="tTextCommonx0x23ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-a0f3.f2b744a84" class="sourceControlContent-t-text-common-0-24"  :label="tTextCommonx0x24ComputedData.label" :editable="tTextCommonx0x24ComputedData.editable" :c-style="tTextCommonx0x24ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-d00b.49154aaae" class="sourceControlContent-t-rect-0-25"  :tip="tRectx0x25ComputedData.tip" :label="tRectx0x25ComputedData.label" :active="tRectx0x25ComputedData.active" :c-style="tRectx0x25ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c389.1c798c8af" class="sourceControlContent-t-rect-0-26"  :tip="tRectx0x26ComputedData.tip" :label="tRectx0x26ComputedData.label" :active="tRectx0x26ComputedData.active" :c-style="tRectx0x26ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-7417.b63858c7" class="sourceControlContent-t-text-common-0-27"  :label="tTextCommonx0x27ComputedData.label" :editable="tTextCommonx0x27ComputedData.editable" :c-style="tTextCommonx0x27ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-3d03.4c0798b31" class="sourceControlContent-t-text-common-0-28"  :label="tTextCommonx0x28ComputedData.label" :editable="tTextCommonx0x28ComputedData.editable" :c-style="tTextCommonx0x28ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-3ef8.c13a4d7ae" class="sourceControlContent-t-rect-0-29"  :tip="tRectx0x29ComputedData.tip" :label="tRectx0x29ComputedData.label" :active="tRectx0x29ComputedData.active" :c-style="tRectx0x29ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-aece.fb2110a53" class="sourceControlContent-t-rect-0-30"  :tip="tRectx0x30ComputedData.tip" :label="tRectx0x30ComputedData.label" :active="tRectx0x30ComputedData.active" :c-style="tRectx0x30ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-ffd0.78d16615a" class="sourceControlContent-t-text-common-0-31"  :label="tTextCommonx0x31ComputedData.label" :editable="tTextCommonx0x31ComputedData.editable" :c-style="tTextCommonx0x31ComputedData.cStyle">` +
`</t-text-common>` +
`<t-high-light-text id="t-high-light-text-18ca.1c5f17992" class="sourceControlContent-t-high-light-text-0-32"  :fragment-list="replaceCssVariables(state.list8, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x32ComputedData.styles" :c-style="tHighLightTextx0x32ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-8116.c41d3856c" class="sourceControlContent-t-high-light-text-0-33"  :fragment-list="replaceCssVariables(state.list7, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x33ComputedData.styles" :c-style="tHighLightTextx0x33ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-270b.89b631cec" class="sourceControlContent-t-high-light-text-0-34"  :fragment-list="replaceCssVariables(state.list6, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x34ComputedData.styles" :c-style="tHighLightTextx0x34ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-a47b.f0f880bee" class="sourceControlContent-t-high-light-text-0-35"  :fragment-list="replaceCssVariables(state.list5, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x35ComputedData.styles" :c-style="tHighLightTextx0x35ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-5159.5e9800ddc" class="sourceControlContent-t-high-light-text-0-36"  :fragment-list="replaceCssVariables(state.list4, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x36ComputedData.styles" :c-style="tHighLightTextx0x36ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-a390.71aa5864e" class="sourceControlContent-t-high-light-text-0-37"  :fragment-list="replaceCssVariables(state.list3, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x37ComputedData.styles" :c-style="tHighLightTextx0x37ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-b855.87ed833e6" class="sourceControlContent-t-high-light-text-0-38"  :fragment-list="replaceCssVariables(state.list2, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x38ComputedData.styles" :c-style="tHighLightTextx0x38ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-3378.b7a4f0492" class="sourceControlContent-t-high-light-text-0-39"  :fragment-list="replaceCssVariables(state.list1, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x39ComputedData.styles" :c-style="tHighLightTextx0x39ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-rect id="t-rect-8046.38897d265" class="sourceControlContent-t-rect-0-40"  :tip="tRectx0x40ComputedData.tip" :label="tRectx0x40ComputedData.label" :active="tRectx0x40ComputedData.active" :c-style="tRectx0x40ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-5ae9.f6be3fe44" class="sourceControlContent-t-rect-0-41"  :tip="tRectx0x41ComputedData.tip" :label="tRectx0x41ComputedData.label" :active="tRectx0x41ComputedData.active" :c-style="tRectx0x41ComputedData.cStyle">` +
`</t-rect>` +
`<t-pagination-base id="t-pagination-base-045a.456414f85" class="sourceControlContent-t-pagination-base-0-42"  :total="replaceCssVariables(state.pageInfo.total, global?.theme || global?.activeTheme || '默认主题')" :small="tPaginationBasex0x42ComputedData.small" :page-size="replaceCssVariables(state.pageInfo.pageSize, global?.theme || global?.activeTheme || '默认主题')" :pager-count="tPaginationBasex0x42ComputedData.pagerCount" :current-page="replaceCssVariables(state.pageInfo.pageNum, global?.theme || global?.activeTheme || '默认主题')" :layout="tPaginationBasex0x42ComputedData.layout" :page-sizes="tPaginationBasex0x42ComputedData.pageSizes" :disabled="tPaginationBasex0x42ComputedData.disabled" :c-style="tPaginationBasex0x42ComputedData.cStyle" @size-change="onsizeChange1740537189541" @current-change="oncurrentChange1740537217128">` +
`</t-pagination-base>` +
`<t-rect id="t-rect-b9d0.7fb7b1d36" class="sourceControlContent-t-rect-0-43"  :tip="tRectx0x43ComputedData.tip" :label="tRectx0x43ComputedData.label" :active="tRectx0x43ComputedData.active" :c-style="tRectx0x43ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-a196.2771cce05" class="sourceControlContent-t-rect-0-44"  :tip="tRectx0x44ComputedData.tip" :label="tRectx0x44ComputedData.label" :active="tRectx0x44ComputedData.active" :c-style="tRectx0x44ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-eca8.0f0e1354f" class="sourceControlContent-t-rect-0-45"  :tip="tRectx0x45ComputedData.tip" :label="tRectx0x45ComputedData.label" :active="tRectx0x45ComputedData.active" :c-style="tRectx0x45ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-c547.9d64ef0d9" class="sourceControlContent-t-rect-0-46"  :tip="tRectx0x46ComputedData.tip" :label="tRectx0x46ComputedData.label" :active="tRectx0x46ComputedData.active" :c-style="tRectx0x46ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-6464.88de6c5ba" class="sourceControlContent-t-rect-0-47"  :tip="tRectx0x47ComputedData.tip" :label="tRectx0x47ComputedData.label" :active="tRectx0x47ComputedData.active" :c-style="tRectx0x47ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-7bc2.e0c3a905e" class="sourceControlContent-t-rect-0-48"  :tip="tRectx0x48ComputedData.tip" :label="tRectx0x48ComputedData.label" :active="tRectx0x48ComputedData.active" :c-style="tRectx0x48ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-993d.f59937e44" class="sourceControlContent-t-rect-0-49"  :tip="tRectx0x49ComputedData.tip" :label="tRectx0x49ComputedData.label" :active="tRectx0x49ComputedData.active" :c-style="tRectx0x49ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-cc9a.defeb1827" class="sourceControlContent-t-rect-0-50"  :tip="tRectx0x50ComputedData.tip" :label="tRectx0x50ComputedData.label" :active="tRectx0x50ComputedData.active" :c-style="tRectx0x50ComputedData.cStyle">` +
`</t-rect>` +
`<t-high-light-text id="t-high-light-text-7dd2.094e0aca4" class="sourceControlContent-t-high-light-text-0-51"  :fragment-list="replaceCssVariables(state.mainList.zrstList.list2, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x51ComputedData.styles" :c-style="tHighLightTextx0x51ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-beb3.89c85fdaf" class="sourceControlContent-t-high-light-text-0-52"  :fragment-list="replaceCssVariables(state.mainList.zrstList.list1, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x52ComputedData.styles" :c-style="tHighLightTextx0x52ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-2e6c.9a9066d5d" class="sourceControlContent-t-high-light-text-0-53"  :fragment-list="replaceCssVariables(state.mainList.hyList.list2, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x53ComputedData.styles" :c-style="tHighLightTextx0x53ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-1d9d.239122a5d" class="sourceControlContent-t-high-light-text-0-54"  :fragment-list="replaceCssVariables(state.mainList.hyList.list1, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x54ComputedData.styles" :c-style="tHighLightTextx0x54ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-aa65.42752632e" class="sourceControlContent-t-high-light-text-0-55"  :fragment-list="replaceCssVariables(state.mainList.trList.list2, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x55ComputedData.styles" :c-style="tHighLightTextx0x55ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-4ffe.a0de26754" class="sourceControlContent-t-high-light-text-0-56"  :fragment-list="replaceCssVariables(state.mainList.trList.list1, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x56ComputedData.styles" :c-style="tHighLightTextx0x56ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-56df.11524f4e4" class="sourceControlContent-t-high-light-text-0-57"  :fragment-list="replaceCssVariables(state.mainList.dqList.list1, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x57ComputedData.styles" :c-style="tHighLightTextx0x57ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-d18d.558b0bf43" class="sourceControlContent-t-high-light-text-0-58"  :fragment-list="replaceCssVariables(state.mainList.wryList.list4, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x58ComputedData.styles" :c-style="tHighLightTextx0x58ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-2303.c4bf84c24" class="sourceControlContent-t-high-light-text-0-59"  :fragment-list="replaceCssVariables(state.mainList.wryList.list3, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x59ComputedData.styles" :c-style="tHighLightTextx0x59ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-370b.6120d38ec" class="sourceControlContent-t-high-light-text-0-60"  :fragment-list="replaceCssVariables(state.mainList.wryList.list2, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x60ComputedData.styles" :c-style="tHighLightTextx0x60ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-4bca.faeed3454" class="sourceControlContent-t-high-light-text-0-61"  :fragment-list="replaceCssVariables(state.mainList.wryList.list1, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x61ComputedData.styles" :c-style="tHighLightTextx0x61ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-cea6.3ee51ebd4" class="sourceControlContent-t-high-light-text-0-62"  :fragment-list="replaceCssVariables(state.mainList.shjList.list4, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x62ComputedData.styles" :c-style="tHighLightTextx0x62ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-aee0.c84146205" class="sourceControlContent-t-high-light-text-0-63"  :fragment-list="replaceCssVariables(state.mainList.shjList.list3, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x63ComputedData.styles" :c-style="tHighLightTextx0x63ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-e494.8468736e2" class="sourceControlContent-t-high-light-text-0-64"  :fragment-list="replaceCssVariables(state.mainList.shjList.list2, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x64ComputedData.styles" :c-style="tHighLightTextx0x64ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-high-light-text id="t-high-light-text-f199.c3afe68c3" class="sourceControlContent-t-high-light-text-0-65"  :fragment-list="replaceCssVariables(state.mainList.shjList.list1, global?.theme || global?.activeTheme || '默认主题')" :styles="tHighLightTextx0x65ComputedData.styles" :c-style="tHighLightTextx0x65ComputedData.cStyle">` +
`</t-high-light-text>` +
`<t-text-common id="t-text-common-0f9b.2d7176bb2" class="sourceControlContent-t-text-common-0-66"  :label="tTextCommonx0x66ComputedData.label" :editable="tTextCommonx0x66ComputedData.editable" :c-style="tTextCommonx0x66ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-caf2.221327867" class="sourceControlContent-t-text-common-0-67"  :label="tTextCommonx0x67ComputedData.label" :editable="tTextCommonx0x67ComputedData.editable" :c-style="tTextCommonx0x67ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-4f88.cb86c240d" class="sourceControlContent-t-text-common-0-68"  :label="tTextCommonx0x68ComputedData.label" :editable="tTextCommonx0x68ComputedData.editable" :c-style="tTextCommonx0x68ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-a285.3722e92fa" class="sourceControlContent-t-text-common-0-69"  :label="tTextCommonx0x69ComputedData.label" :editable="tTextCommonx0x69ComputedData.editable" :c-style="tTextCommonx0x69ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-7f1a.3a08ff13c" class="sourceControlContent-t-text-common-0-70"  :label="tTextCommonx0x70ComputedData.label" :editable="tTextCommonx0x70ComputedData.editable" :c-style="tTextCommonx0x70ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-2c28.eff5d7a38" class="sourceControlContent-t-text-common-0-71"  :label="tTextCommonx0x71ComputedData.label" :editable="tTextCommonx0x71ComputedData.editable" :c-style="tTextCommonx0x71ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-6d2e.41cbd45bc" class="sourceControlContent-t-text-common-0-72"  :label="tTextCommonx0x72ComputedData.label" :editable="tTextCommonx0x72ComputedData.editable" :c-style="tTextCommonx0x72ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-1d33.fb11fee03" class="sourceControlContent-t-text-common-0-73"  :label="tTextCommonx0x73ComputedData.label" :editable="tTextCommonx0x73ComputedData.editable" :c-style="tTextCommonx0x73ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-2341.a0da32dde" class="sourceControlContent-t-text-common-0-74"  :label="tTextCommonx0x74ComputedData.label" :editable="tTextCommonx0x74ComputedData.editable" :c-style="tTextCommonx0x74ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-b68d.613fab506" class="sourceControlContent-t-text-common-0-75"  :label="tTextCommonx0x75ComputedData.label" :editable="tTextCommonx0x75ComputedData.editable" :c-style="tTextCommonx0x75ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-f8d5.8814b6c0a" class="sourceControlContent-t-text-common-0-76"  :label="tTextCommonx0x76ComputedData.label" :editable="tTextCommonx0x76ComputedData.editable" :c-style="tTextCommonx0x76ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-802e.80dc6885" class="sourceControlContent-t-text-common-0-77"  :label="tTextCommonx0x77ComputedData.label" :editable="tTextCommonx0x77ComputedData.editable" :c-style="tTextCommonx0x77ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-db63.299fe5da6" class="sourceControlContent-t-text-common-0-78"  :label="tTextCommonx0x78ComputedData.label" :editable="tTextCommonx0x78ComputedData.editable" :c-style="tTextCommonx0x78ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-ef62.8ddd100d" class="sourceControlContent-t-text-common-0-79"  :label="tTextCommonx0x79ComputedData.label" :editable="tTextCommonx0x79ComputedData.editable" :c-style="tTextCommonx0x79ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-c11c.e8a3b1da4" class="sourceControlContent-t-text-common-0-80"  :label="tTextCommonx0x80ComputedData.label" :editable="tTextCommonx0x80ComputedData.editable" :c-style="tTextCommonx0x80ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-02c9.e38f411cb" class="sourceControlContent-t-text-common-0-81"  :label="tTextCommonx0x81ComputedData.label" :editable="tTextCommonx0x81ComputedData.editable" :c-style="tTextCommonx0x81ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-b010.a8ba3a451" class="sourceControlContent-t-text-common-0-82"  :label="tTextCommonx0x82ComputedData.label" :editable="tTextCommonx0x82ComputedData.editable" :c-style="tTextCommonx0x82ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-31ba.3aa4d888e" class="sourceControlContent-t-text-common-0-83"  :label="tTextCommonx0x83ComputedData.label" :editable="tTextCommonx0x83ComputedData.editable" :c-style="tTextCommonx0x83ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-0168.af727ef78" class="sourceControlContent-t-text-common-0-84"  :label="tTextCommonx0x84ComputedData.label" :editable="tTextCommonx0x84ComputedData.editable" :c-style="tTextCommonx0x84ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-34e7.18152ab9c" class="sourceControlContent-t-text-common-0-85"  :label="tTextCommonx0x85ComputedData.label" :editable="tTextCommonx0x85ComputedData.editable" :c-style="tTextCommonx0x85ComputedData.cStyle">` +
`</t-text-common>` +
`<t-text-common id="t-text-common-4bf6.1af6e6531" class="sourceControlContent-t-text-common-0-86"  :label="tTextCommonx0x86ComputedData.label" :editable="tTextCommonx0x86ComputedData.editable" :c-style="tTextCommonx0x86ComputedData.cStyle">` +
`</t-text-common>` +
`<t-rect id="t-rect-0827.320aebf4c" class="sourceControlContent-t-rect-0-87"  :tip="tRectx0x87ComputedData.tip" :label="tRectx0x87ComputedData.label" :active="tRectx0x87ComputedData.active" :c-style="tRectx0x87ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-f59d.3c140a419" class="sourceControlContent-t-rect-0-88"  :tip="tRectx0x88ComputedData.tip" :label="tRectx0x88ComputedData.label" :active="tRectx0x88ComputedData.active" :c-style="tRectx0x88ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-2b89.ec6c366ff" class="sourceControlContent-t-rect-0-89"  :tip="tRectx0x89ComputedData.tip" :label="tRectx0x89ComputedData.label" :active="tRectx0x89ComputedData.active" :c-style="tRectx0x89ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-28e7.18943658" class="sourceControlContent-t-rect-0-90"  :tip="tRectx0x90ComputedData.tip" :label="tRectx0x90ComputedData.label" :active="tRectx0x90ComputedData.active" :c-style="tRectx0x90ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-56bd.c0fed26e4" class="sourceControlContent-t-rect-0-91"  :tip="tRectx0x91ComputedData.tip" :label="tRectx0x91ComputedData.label" :active="tRectx0x91ComputedData.active" :c-style="tRectx0x91ComputedData.cStyle">` +
`</t-rect>` +
`<t-rect id="t-rect-b4b9.3c7ca716a" class="sourceControlContent-t-rect-0-92"  :tip="tRectx0x92ComputedData.tip" :label="tRectx0x92ComputedData.label" :active="tRectx0x92ComputedData.active" :c-style="tRectx0x92ComputedData.cStyle">` +
`</t-rect>` +
`<t-chart-design id="t-chart-design-085d.17083d04a" class="sourceControlContent-t-chart-design-0-93"  :register-map-name="tChartDesignx0x93ComputedData.registerMapName" :geo-json="tChartDesignx0x93ComputedData.geoJson" :empty-img="tChartDesignx0x93ComputedData.emptyImg" :c-style="tChartDesignx0x93ComputedData.cStyle" :options="replaceCssVariables(state.charOption, global?.theme || global?.activeTheme || '默认主题')">` +
`</t-chart-design>` +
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
   timeText: "",
   chartData: [],
   mainList: {"dqList":{"list1":[]},"shjList":{"list1":[],"list2":[],"list3":[],"list4":[]},"trList":{"list1":[],"list2":[]},"hyList":{"list1":[],"list2":[]},"zrstList":{"list1":[],"list2":[]},"wryList":{"list1":[],"list2":[],"list3":[],"list4":[]}},
   list8: [],
   list7: [],
   list6: [],
   list5: [],
   list4: [],
   list3: [],
   list2: [],
   list1: [],
   time: "2025-01-01",
   isLoading: "加载中...",
   isChar: false,
   xData: [],
   callsData: [],
   provideData: [],
   START_TIME: "",
   END_TIME: "",
   isClose: false,
   charOption: "",
   timeSelect: [],
   SOURCE: "",
   BUSINESS_TYPE: "",
   DATA_TYPE: "",
   sectionData: [],
   typeData: [],
   dateData: [],
   pageInfo: {"pageNum":1,"pageSize":7,"total":0,"pages":0},
   tableData: [],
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
            default: {"width":"798px","height":"788px","position":"unset","left":"835px","top":"3px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","borderTopLeftRadius":"10px","borderTopRightRadius":"10px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","backgroundColor":"var(--business-show-bg20)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"798px","height":"788px","position":"unset","left":"835px","top":"3px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","borderTopLeftRadius":"10px","borderTopRightRadius":"10px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","backgroundColor":"var(--business-show-bg20)","animationName":""}}}, 
 },
},
tRectx0x1: {
defaultStyle: {
            default: {"width":"18px","height":"18px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-text-decoration-icon)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","position":"unset","left":"853px","top":"441px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"18px","height":"18px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-text-decoration-icon)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","position":"unset","left":"853px","top":"441px","animationName":""}}}, 
 },
},
tTextCommonx0x2: {
defaultStyle: {
            default: {"width":"333px","height":"18px","color":"var(--business-theme-light)","position":"unset","left":"883px","top":"441px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"业务系统污染源主数据符合要求情况",
editable:false,
cStyle:{"wrapper":{"default":{"width":"333px","height":"18px","color":"var(--business-theme-light)","position":"unset","left":"883px","top":"441px","fontWeight":"700","animationName":""}}}, 
 },
},
tRectx0x3: {
defaultStyle: {
            default: {"width":"798px","height":"576px","position":"unset","left":"2px","top":"214px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","borderTopLeftRadius":"10px","borderTopRightRadius":"10px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","backgroundColor":"var(--business-show-bg20)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"798px","height":"576px","position":"unset","left":"2px","top":"214px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","borderTopLeftRadius":"10px","borderTopRightRadius":"10px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","backgroundColor":"var(--business-show-bg20)","animationName":""}}}, 
 },
},
tRectx0x4: {
defaultStyle: {
            default: {"width":"760px","height":"27px","position":"unset","left":"856px","top":"27px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"round","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"760px","height":"27px","position":"unset","left":"856px","top":"27px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"round","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextCommonx0x5: {
defaultStyle: {
            default: {"width":"400px","height":"20px","color":"var(--t-text)","fontFamily":"方正综艺","fontSize":"20px","position":"unset","left":"886px","top":"20px","letterSpacing":"2px","animationName":""},
            
            },
 default: { 
 
label:"主数据",
editable:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"20px","color":"var(--t-text)","fontFamily":"方正综艺","fontSize":"20px","position":"unset","left":"886px","top":"20px","letterSpacing":"2px","animationName":""}}}, 
 },
},
tRectx0x6: {
defaultStyle: {
            default: {"width":"18px","height":"18px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-text-decoration-icon)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","position":"unset","left":"22px","top":"406px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"18px","height":"18px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-text-decoration-icon)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"50% 50%","-webkit-mask-position":"","position":"unset","left":"22px","top":"406px"}}}, 
 },
},
tTextCommonx0x7: {
defaultStyle: {
            default: {"width":"333px","height":"18px","color":"var(--business-theme-light)","position":"unset","left":"50px","top":"406px","fontWeight":"700"},
            
            },
 default: { 
 
label:"业务系统公共代码引用情况",
editable:false,
cStyle:{"wrapper":{"default":{"width":"333px","height":"18px","color":"var(--business-theme-light)","position":"unset","left":"50px","top":"406px","fontWeight":"700"}}}, 
 },
},
tRectx0x8: {
defaultStyle: {
            default: {"width":"798px","height":"186px","position":"unset","left":"2px","top":"3px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","borderTopLeftRadius":"10px","borderTopRightRadius":"10px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","backgroundColor":"var(--business-show-bg20)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"798px","height":"186px","position":"unset","left":"2px","top":"3px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","borderTopLeftRadius":"10px","borderTopRightRadius":"10px","borderBottomLeftRadius":"10px","borderBottomRightRadius":"10px","backgroundColor":"var(--business-show-bg20)"}}}, 
 },
},
tRectx0x9: {
defaultStyle: {
            default: {"width":"760px","height":"27px","position":"unset","left":"16px","top":"27px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"round","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"760px","height":"27px","position":"unset","left":"16px","top":"27px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"round","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}}}, 
 },
},
tTextCommonx0x10: {
defaultStyle: {
            default: {"width":"400px","height":"20px","color":"var(--t-text)","fontFamily":"方正综艺","fontSize":"20px","position":"unset","left":"46px","top":"20px","letterSpacing":"2px"},
            
            },
 default: { 
 
label:"业务系统生产库",
editable:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"20px","color":"var(--t-text)","fontFamily":"方正综艺","fontSize":"20px","position":"unset","left":"46px","top":"20px","letterSpacing":"2px"}}}, 
 },
},
tRectx0x11: {
defaultStyle: {
            default: {"width":"760px","height":"27px","position":"unset","left":"16px","top":"235px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"round","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"760px","height":"27px","position":"unset","left":"16px","top":"235px","backgroundImage":"var(--dialog-title-level2)","-webkit-mask-image":"","backgroundRepeat":"round","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","animationName":""}}}, 
 },
},
tTextCommonx0x12: {
defaultStyle: {
            default: {"width":"400px","height":"20px","color":"var(--t-text)","fontFamily":"方正综艺","fontSize":"20px","position":"unset","left":"46px","top":"228px","letterSpacing":"2px","animationName":""},
            
            },
 default: { 
 
label:"公共代码",
editable:false,
cStyle:{"wrapper":{"default":{"width":"400px","height":"20px","color":"var(--t-text)","fontFamily":"方正综艺","fontSize":"20px","position":"unset","left":"46px","top":"228px","letterSpacing":"2px","animationName":""}}}, 
 },
},
tRectx0x13: {
defaultStyle: {
            default: {"width":"150px","height":"120px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-ggdm)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"264px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"150px","height":"120px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-ggdm)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"264px","animationName":""}}}, 
 },
},
tRectx0x14: {
defaultStyle: {
            default: {"width":"150px","height":"120px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-ywxt)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"56px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"150px","height":"120px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-ywxt)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"16px","top":"56px"}}}, 
 },
},
tRectx0x15: {
defaultStyle: {
            default: {"width":"290px","height":"64px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"485px","top":"291px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"290px","height":"64px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"485px","top":"291px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""}}}, 
 },
},
tRectx0x16: {
defaultStyle: {
            default: {"width":"290px","height":"64px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"178px","top":"291px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"290px","height":"64px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"178px","top":"291px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""}}}, 
 },
},
tRectx0x17: {
defaultStyle: {
            default: {"width":"596px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"179px","top":"123px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"596px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"179px","top":"123px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""}}}, 
 },
},
tRectx0x18: {
defaultStyle: {
            default: {"width":"190px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"178px","top":"65px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"178px","top":"65px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal"}}}, 
 },
},
tRectx0x19: {
defaultStyle: {
            default: {"width":"190px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"382px","top":"65px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"382px","top":"65px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""}}}, 
 },
},
tRectx0x20: {
defaultStyle: {
            default: {"width":"190px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"585px","top":"65px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"44px","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--t-zb-border)","borderTop":"1px solid var(--t-zb-border)","borderRight":"1px solid var(--t-zb-border)","borderBottom":"1px solid var(--t-zb-border)","position":"unset","left":"585px","top":"65px","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","background":"var(--t-zb-bgc)","color":"var(--t-text)","textAlign":"left","fontStyle":"normal","animationName":""}}}, 
 },
},
tTablex0x21: {
defaultStyle: {
            default: {"width":"760px","height":"290px","backgroundColor":"rgba(24, 37, 64, 0)","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","animationName":"","paddingLeft":"0px","borderTop":"0px solid rgba(0,255,246,0.5)","top":"446px"},
            
            },
 default: { 
 
height:"300",
stripe:true,
border:false,
autoScroll:false,
speed:6,
columns:[{"label":"序号","type":"default","key":"XH","stateKey":"","width":"80PX","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"","padding":"","fontWeight":"normal"}},"infoPosition":"left","infoStyle":{"fontStyle":{"color":"rgba(255, 255, 255, 1)"}}},{"label":"业务系统名称","type":"default","key":"datasource","stateKey":"","width":"0PX","minWidth":"200PX","align":"left","headerAlign":"left","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"0 2px","padding":"","fontWeight":"normal","fontSize":"14PX"}},"infoPosition":"right"},{"label":"引用公共代码个数","type":"default","key":"total_num","stateKey":"","width":"144PX","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"0 2px","padding":"","fontWeight":"normal","fontSize":"14PX","color":"var(--business-theme-light)"}},"infoPosition":"right"},{"label":"符合要求的数据条数","type":"default","key":"match_num","stateKey":"","width":"158PX","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"0 2px","padding":"","fontWeight":"normal","fontSize":"14PX","color":"var(--sjyy-text-green)"}},"infoPosition":"right"},{"label":"不符合要求的数据条数","type":"default","key":"not_match_num","stateKey":"","width":"172PX","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"0 2px","padding":"","fontWeight":"normal","fontSize":"14PX","color":"#FF3131"}},"infoPosition":"right"}],
data:[],
defaultSort:{"prop":"number","order":"ascending"},
cStyle:{"wrapper":{"default":{"width":"760px","height":"290px","backgroundColor":"rgba(24, 37, 64, 0)","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","animationName":"","paddingLeft":"0px","borderTop":"0px solid rgba(0,255,246,0.5)","top":"446px"}},"headerCell":{"default":{"borderBottom":"2px none rgba(26,27,31,1)","borderLeft":"1px none ","borderRight":"0px solid ","borderTop":"0px solid ","color":"var(--t-text)","width":"418px","height":"28px","backgroundColor":"rgba(255, 255, 255, 0)","fontSize":"14px","fontWeight":"400","marginRight":"0px","paddingTop":"4px","paddingBottom":"4px","marginBottom":"2px","paddingLeft":"7px","paddingRight":"0px"}},"bodyCell":{"default":{"backgroundColor":"","borderBottom":"2px solid rgba(26,27,31,0)","borderLeft":"0px none ","borderRight":"0px solid ","borderTop":"0px solid ","color":"var(--t-text)","height":"32px","paddingTop":"7px","paddingBottom":"7px","fontSize":"16px","paddingLeft":"7px","paddingRight":"0px","lineHeight":"24px"},"hover":{"backgroundColor":"rgba(48, 72, 173, 0)","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","fontSize":"16px","lineHeight":"24px","height":"32px"}},"stripeBodyCell":{"default":{"backgroundColor":"rgba(218, 24, 24, 0)","marginTop":"2px","marginBottom":"2px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"},"hover":{"backgroundColor":"","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}},"headerRowWrapper":{"default":{"backgroundColor":"rgba(223, 44, 44, 0)","paddingLeft":"0px","paddingRight":"0px","paddingTop":"0px","backgroundImage":"var(--t-small-tab-head)","-webkit-mask-image":"","backgroundRepeat":"no-repeat","-webkit-mask-repeat":"","backgroundSize":"cover","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","height":"28px"}},"rowWrapper":{"default":{"backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","height":"32px","backgroundColor":"var(--table-bm-color)"},"hover":{"borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","backgroundColor":"","height":"32px","box-shadow":"rgba(0, 255, 246, 1) 0px 0px 0px 1px inset"}},"stripeBodyRow":{"default":{"backgroundColor":"rgba(59, 182, 151, 0)","backgroundImage":"unset !important","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none "},"hover":{"borderLeft":"1px none ","borderTop":"1px none ","borderRight":"1px none ","borderBottom":"1px none ","backgroundColor":"","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":""}},"bodyCellInner":{"default":{"height":"20px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}},"highlightRow":{"default":{"height":"auto"}}},
highlightCurrentRow:false, 
 },
},
tTextCommonx0x22: {
defaultStyle: {
            default: {"width":"100px","height":"19px","color":"var(--t-text)","position":"unset","left":"189px","top":"138px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"版本变更次数",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100px","height":"19px","color":"var(--t-text)","position":"unset","left":"189px","top":"138px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x23: {
defaultStyle: {
            default: {"width":"120px","height":"19px","color":"var(--t-text)","position":"unset","left":"595px","top":"140px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"字段表变更数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"120px","height":"19px","color":"var(--t-text)","position":"unset","left":"595px","top":"140px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x24: {
defaultStyle: {
            default: {"width":"120px","height":"19px","color":"var(--t-text)","position":"unset","left":"393px","top":"140px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"数据表变更数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"120px","height":"19px","color":"var(--t-text)","position":"unset","left":"393px","top":"140px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"}}}, 
 },
},
tRectx0x25: {
defaultStyle: {
            default: {"width":"760px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"857px","top":"357px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"760px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"857px","top":"357px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""}}}, 
 },
},
tRectx0x26: {
defaultStyle: {
            default: {"width":"500px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"1117px","top":"108px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"500px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"1117px","top":"108px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""}}}, 
 },
},
tTextCommonx0x27: {
defaultStyle: {
            default: {"width":"90px","height":"19px","color":"var(--t-text)","position":"unset","left":"188px","top":"80px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","fontSize":"14px"},
            
            },
 default: { 
 
label:"生产库数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"90px","height":"19px","color":"var(--t-text)","position":"unset","left":"188px","top":"80px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x28: {
defaultStyle: {
            default: {"width":"90px","height":"19px","color":"var(--t-text)","position":"unset","left":"392px","top":"80px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"数据表数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"90px","height":"19px","color":"var(--t-text)","position":"unset","left":"392px","top":"80px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"}}}, 
 },
},
tRectx0x29: {
defaultStyle: {
            default: {"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"1372px","top":"234px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"1372px","top":"234px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""}}}, 
 },
},
tRectx0x30: {
defaultStyle: {
            default: {"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"1115px","top":"234px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"1115px","top":"234px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""}}}, 
 },
},
tTextCommonx0x31: {
defaultStyle: {
            default: {"width":"90px","height":"19px","color":"var(--t-text)","position":"unset","left":"595px","top":"80px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"字段数量",
editable:false,
cStyle:{"wrapper":{"default":{"width":"90px","height":"19px","color":"var(--t-text)","position":"unset","left":"595px","top":"80px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":"","fontSize":"14px"}}}, 
 },
},
tHighLightTextx0x32: {
defaultStyle: {
            default: {"width":"264px","height":"18px","top":"310px","left":"499px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--t-text)"}}],
cStyle:{"wrapper":{"default":{"width":"264px","height":"18px","top":"310px","left":"499px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x33: {
defaultStyle: {
            default: {"width":"264px","height":"18px","top":"310px","left":"192px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}},{"name":"style3","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--t-text)"}}],
cStyle:{"wrapper":{"default":{"width":"264px","height":"18px","top":"310px","left":"192px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x34: {
defaultStyle: {
            default: {"width":"90px","height":"18px","top":"133px","left":"679px","position":"unset","textAlign":"right","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","color":"#FF8400","fontSize":"24PX","fontWeight":700}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"90px","height":"18px","top":"133px","left":"679px","position":"unset","textAlign":"right","animationName":""}}}, 
 },
},
tHighLightTextx0x35: {
defaultStyle: {
            default: {"width":"90px","height":"18px","top":"133px","left":"477px","position":"unset","textAlign":"right","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","color":"#FF8400","fontSize":"24PX","fontWeight":700}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"90px","height":"18px","top":"133px","left":"477px","position":"unset","textAlign":"right","animationName":""}}}, 
 },
},
tHighLightTextx0x36: {
defaultStyle: {
            default: {"width":"90px","height":"18px","top":"131px","left":"273px","position":"unset","textAlign":"right","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","color":"#FF8400","fontSize":"24PX","fontWeight":700}},{"name":"style2","style":{"fontFamily":"微软雅黑","color":"var(--skin-font-color-80)","fontSize":"14PX","fontWeight":400}}],
cStyle:{"wrapper":{"default":{"width":"90px","height":"18px","top":"131px","left":"273px","position":"unset","textAlign":"right","animationName":""}}}, 
 },
},
tHighLightTextx0x37: {
defaultStyle: {
            default: {"width":"90px","height":"18px","top":"73px","left":"679px","position":"unset","textAlign":"right","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"90px","height":"18px","top":"73px","left":"679px","position":"unset","textAlign":"right","animationName":""}}}, 
 },
},
tHighLightTextx0x38: {
defaultStyle: {
            default: {"width":"90px","height":"18px","top":"73px","left":"476px","position":"unset","textAlign":"right","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"90px","height":"18px","top":"73px","left":"476px","position":"unset","textAlign":"right","animationName":""}}}, 
 },
},
tHighLightTextx0x39: {
defaultStyle: {
            default: {"width":"90px","height":"18px","top":"73px","left":"272px","position":"unset","textAlign":"right"},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"90px","height":"18px","top":"73px","left":"272px","position":"unset","textAlign":"right"}}}, 
 },
},
tRectx0x40: {
defaultStyle: {
            default: {"width":"1px","height":"24px","backgroundColor":"var(--t-split)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"373px","top":"135px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"24px","backgroundColor":"var(--t-split)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"373px","top":"135px"}}}, 
 },
},
tRectx0x41: {
defaultStyle: {
            default: {"width":"1px","height":"24px","backgroundColor":"var(--t-split)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"578px","top":"135px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"1px","height":"24px","backgroundColor":"var(--t-split)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","position":"unset","left":"578px","top":"135px","animationName":""}}}, 
 },
},
tPaginationBasex0x42: {
defaultStyle: {
            default: {"width":"760px","height":"38px","position":"unset","left":"22px","top":"744px","color":"","animationName":"","display":"flex","justifyContent":"space-between","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"},
            
            },
 default: { 
 
total:0,
small:false,
pageSize:7,
pagerCount:5,
currentPage:1,
layout:" total,sizes,prev, pager, next,jumper",
pageSizes:[7,10,20,30,40,50,100],
disabled:false,
cStyle:{"wrapper":{"default":{"width":"760px","height":"38px","position":"unset","left":"22px","top":"744px","color":"","animationName":"","display":"flex","justifyContent":"space-between","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}},"pagerItem":{"default":{"color":"var(--t-color-text-green)","fontSize":"14px","lineHeight":"32px","borderLeft":"1px none #366B92","borderTop":"1px none #366B92","borderRight":"1px none #366B92","borderBottom":"1px none #366B92","marginLeft":"0px","marginRight":"5px","backgroundColor":"var(--business-select-item-bg)"},"active":{"borderLeft":"1px none var(--theme-btn-hover)","borderTop":"1px none var(--theme-btn-hover)","borderRight":"1px none var(--theme-btn-hover)","borderBottom":"1px none var(--theme-btn-hover)","backgroundColor":"var(--t-button-bg)","color":"#FFFFFF","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":""},"hover":{"borderLeft":"1px none var(--theme-btn-hover)","borderTop":"1px none var(--theme-btn-hover)","borderRight":"1px none var(--theme-btn-hover)","borderBottom":"1px none var(--theme-btn-hover)","color":"#FFFFFF","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","backgroundColor":"var(--t-button-bg)"}},"pager":{"default":{"borderLeft":"1px none var(--theme-btn-default)","borderTop":"1px none var(--theme-btn-default)","borderRight":"1px none var(--theme-btn-default)","borderBottom":"1px none var(--theme-btn-default)","color":"var(--t-color-text-green)","marginLeft":"0px","marginRight":"0px","backgroundColor":"var(--business-select-drop-bg)"},"hover":{"color":"#FFFFFF","borderLeft":"1px none var(--theme-btn-hover)","borderTop":"1px none var(--theme-btn-hover)","borderRight":"1px none var(--theme-btn-hover)","borderBottom":"1px none var(--theme-btn-hover)","backgroundImage":"","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","backgroundColor":"var(--t-button-bg)"}},"more":{"default":{"color":"var(--t-color-text-green)"},"hover":{"color":"#366B92","backgroundColor":""}},"total":{"default":{"color":"var(--t-color-text-green)","paddingRight":"30px","paddingLeft":"0px","fontSize":"14px","marginRight":"0px","marginLeft":"-37px"}},"sizesWrapper":{"default":{"color":"var(--t-color-text-green)","fontSize":"14px","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"3px","borderTopRightRadius":"3px","borderBottomLeftRadius":"3px","borderBottomRightRadius":"3px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","marginRight":"10px"}},"sizesInput":{"default":{"color":"var(--common-white08)","borderLeft":"1px solid var(--common-white08)","borderTop":"1px solid var(--common-white08)","borderRight":"1px solid var(--common-white08)","borderBottom":"1px solid var(--common-white08)","backgroundColor":""},"hover":{"borderLeft":"1px solid var(--theme-btn-hover)","borderTop":"1px solid var(--theme-btn-hover)","borderRight":"1px solid var(--theme-btn-hover)","borderBottom":"1px solid var(--theme-btn-hover)"}},"jumpWrapper":{"default":{"color":"var(--t-color-text-green)","backgroundColor":""}},"jumpInput":{"default":{"color":"var(--t-color-text-green)","backgroundColor":"var(--business-select-item-bg)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"},"hover":{"color":"var(--common-white1)","borderLeft":"1px solid var(--theme-btn-hover)","borderTop":"1px solid var(--theme-btn-hover)","borderRight":"1px solid var(--theme-btn-hover)","borderBottom":"1px solid var(--theme-btn-hover)"}},"sizesDropdownWrapper":{"default":{"backgroundColor":"","color":"rgba(255, 255, 255, 0.9)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"6px","borderTopRightRadius":"6px","borderBottomLeftRadius":"6px","borderBottomRightRadius":"6px"}},"sizesDropdownItem":{"default":{"color":"rgba(255, 255, 255, 0.9)","backgroundColor":"","borderLeft":"1px none #00828A","borderTop":"1px none #00828A","borderRight":"1px none #00828A","borderBottom":"1px none #00828A"},"active":{"backgroundColor":"var(--business-select-item-bg)","color":"var(--business-text-hover)"},"hover":{"color":"var(--business-text-hover)","backgroundColor":"var(--business-select-item-bg)"}}}, 
 },
},
tRectx0x43: {
defaultStyle: {
            default: {"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"857px","top":"234px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"857px","top":"234px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","animationName":""}}}, 
 },
},
tRectx0x44: {
defaultStyle: {
            default: {"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"857px","top":"108px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px none var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-bgc-border-color)","position":"unset","left":"857px","top":"108px","backgroundColor":"var(--business-show-bg20)","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}}}, 
 },
},
tRectx0x45: {
defaultStyle: {
            default: {"width":"760px","height":"40px","position":"unset","left":"857px","top":"317px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"760px","height":"40px","position":"unset","left":"857px","top":"317px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""}}}, 
 },
},
tRectx0x46: {
defaultStyle: {
            default: {"width":"500px","height":"40px","position":"unset","left":"1117px","top":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"500px","height":"40px","position":"unset","left":"1117px","top":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""}}}, 
 },
},
tRectx0x47: {
defaultStyle: {
            default: {"width":"244px","height":"40px","position":"unset","left":"1372px","top":"194px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"40px","position":"unset","left":"1372px","top":"194px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""}}}, 
 },
},
tRectx0x48: {
defaultStyle: {
            default: {"width":"244px","height":"40px","position":"unset","left":"1115px","top":"194px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"40px","position":"unset","left":"1115px","top":"194px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""}}}, 
 },
},
tRectx0x49: {
defaultStyle: {
            default: {"width":"244px","height":"40px","position":"unset","left":"857px","top":"194px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"40px","position":"unset","left":"857px","top":"194px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""}}}, 
 },
},
tRectx0x50: {
defaultStyle: {
            default: {"width":"244px","height":"40px","position":"unset","left":"857px","top":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"244px","height":"40px","position":"unset","left":"857px","top":"68px","borderLeft":"1px solid var(--t-bgc-border-color)","borderTop":"1px solid var(--t-bgc-border-color)","borderRight":"1px solid var(--t-bgc-border-color)","borderBottom":"1px solid var(--t-split)","backgroundColor":"var(--table-bm-color)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}}, 
 },
},
tHighLightTextx0x51: {
defaultStyle: {
            default: {"width":"122px","height":"18px","top":"270px","left":"1492px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"122px","height":"18px","top":"270px","left":"1492px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x52: {
defaultStyle: {
            default: {"width":"122px","height":"18px","top":"270px","left":"1372px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"122px","height":"18px","top":"270px","left":"1372px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x53: {
defaultStyle: {
            default: {"width":"122px","height":"18px","top":"270px","left":"1235px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"122px","height":"18px","top":"270px","left":"1235px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x54: {
defaultStyle: {
            default: {"width":"122px","height":"18px","top":"270px","left":"1115px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"122px","height":"18px","top":"270px","left":"1115px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x55: {
defaultStyle: {
            default: {"width":"122px","height":"18px","top":"270px","left":"977px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"122px","height":"18px","top":"270px","left":"977px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x56: {
defaultStyle: {
            default: {"width":"122px","height":"18px","top":"270px","left":"857px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"122px","height":"18px","top":"270px","left":"857px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x57: {
defaultStyle: {
            default: {"width":"200px","height":"18px","top":"144px","left":"880px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"200px","height":"18px","top":"144px","left":"880px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x58: {
defaultStyle: {
            default: {"width":"190px","height":"18px","top":"393px","left":"1427px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"190px","height":"18px","top":"393px","left":"1427px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x59: {
defaultStyle: {
            default: {"width":"190px","height":"18px","top":"393px","left":"1237px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"190px","height":"18px","top":"393px","left":"1237px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x60: {
defaultStyle: {
            default: {"width":"190px","height":"18px","top":"393px","left":"1047px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"190px","height":"18px","top":"393px","left":"1047px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x61: {
defaultStyle: {
            default: {"width":"190px","height":"18px","top":"393px","left":"857px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"190px","height":"18px","top":"393px","left":"857px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x62: {
defaultStyle: {
            default: {"width":"125px","height":"18px","top":"144px","left":"1492px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"125px","height":"18px","top":"144px","left":"1492px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x63: {
defaultStyle: {
            default: {"width":"125px","height":"18px","top":"144px","left":"1367px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"125px","height":"18px","top":"144px","left":"1367px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x64: {
defaultStyle: {
            default: {"width":"125px","height":"18px","top":"144px","left":"1242px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"125px","height":"18px","top":"144px","left":"1242px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tHighLightTextx0x65: {
defaultStyle: {
            default: {"width":"125px","height":"18px","top":"144px","left":"1117px","position":"unset","textAlign":"center","animationName":""},
            
            },
 default: { 
 
fragmentList:[],
styles:[{"name":"style1","style":{"fontFamily":"DIN-bold","fontSize":"24PX","fontWeight":700,"color":"var(--business-theme-light)"}},{"name":"style2","style":{"fontFamily":"微软雅黑","fontSize":"14px","fontWeight":400,"color":"var(--skin-font-color-80)"}}],
cStyle:{"wrapper":{"default":{"width":"125px","height":"18px","top":"144px","left":"1117px","position":"unset","textAlign":"center","animationName":""}}}, 
 },
},
tTextCommonx0x66: {
defaultStyle: {
            default: {"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1492px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"自然保护区",
editable:false,
cStyle:{"wrapper":{"default":{"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1492px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x67: {
defaultStyle: {
            default: {"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1372px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"绿盈乡村",
editable:false,
cStyle:{"wrapper":{"default":{"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1372px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x68: {
defaultStyle: {
            default: {"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1235px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"入海河流",
editable:false,
cStyle:{"wrapper":{"default":{"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1235px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x69: {
defaultStyle: {
            default: {"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1115px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"浮标自动监测站",
editable:false,
cStyle:{"wrapper":{"default":{"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"1115px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x70: {
defaultStyle: {
            default: {"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"977px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"地下水型饮用水",
editable:false,
cStyle:{"wrapper":{"default":{"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"977px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x71: {
defaultStyle: {
            default: {"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"857px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""},
            
            },
 default: { 
 
label:"地下水监测点",
editable:false,
cStyle:{"wrapper":{"default":{"width":"122px","height":"19px","color":"var(--t-text)","position":"unset","left":"857px","top":"244px","textAlign":"center","fontSize":"14px","animationName":""}}}, 
 },
},
tTextCommonx0x72: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"930px","top":"118px","textAlign":"center","fontSize":"14px"},
            
            },
 default: { 
 
label:"空气站点",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"930px","top":"118px","textAlign":"center","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x73: {
defaultStyle: {
            default: {"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"1427px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"业务系统改造",
editable:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"1427px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x74: {
defaultStyle: {
            default: {"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"1237px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"入海排污口",
editable:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"1237px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x75: {
defaultStyle: {
            default: {"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"1047px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"入河排污口",
editable:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"1047px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x76: {
defaultStyle: {
            default: {"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"857px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"固定源",
editable:false,
cStyle:{"wrapper":{"default":{"width":"190px","height":"19px","color":"var(--t-text)","position":"unset","left":"857px","top":"367px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x77: {
defaultStyle: {
            default: {"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1492px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"水功能区断面",
editable:false,
cStyle:{"wrapper":{"default":{"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1492px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x78: {
defaultStyle: {
            default: {"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1367px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"水质自动站",
editable:false,
cStyle:{"wrapper":{"default":{"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1367px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x79: {
defaultStyle: {
            default: {"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1242px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"饮用水源地",
editable:false,
cStyle:{"wrapper":{"default":{"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1242px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x80: {
defaultStyle: {
            default: {"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1117px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"},
            
            },
 default: { 
 
label:"地表水手工断面",
editable:false,
cStyle:{"wrapper":{"default":{"width":"125px","height":"19px","color":"var(--t-text)","position":"unset","left":"1117px","top":"118px","textAlign":"center","animationName":"","fontSize":"14px"}}}, 
 },
},
tTextCommonx0x81: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1472px","top":"204px","fontSize":"16px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"自然生态",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1472px","top":"204px","fontSize":"16px","fontWeight":"700","animationName":""}}}, 
 },
},
tTextCommonx0x82: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1215px","top":"204px","fontSize":"16px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"海洋环境",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1215px","top":"204px","fontSize":"16px","fontWeight":"700","animationName":""}}}, 
 },
},
tTextCommonx0x83: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"957px","top":"204px","fontSize":"16px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"土壤环境",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"957px","top":"204px","fontSize":"16px","fontWeight":"700","animationName":""}}}, 
 },
},
tTextCommonx0x84: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"957px","top":"78px","fontSize":"16px","fontWeight":"700"},
            
            },
 default: { 
 
label:"大气环境",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"957px","top":"78px","fontSize":"16px","fontWeight":"700"}}}, 
 },
},
tTextCommonx0x85: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1234px","top":"327px","fontSize":"16px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"污染源",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1234px","top":"327px","fontSize":"16px","fontWeight":"700","animationName":""}}}, 
 },
},
tTextCommonx0x86: {
defaultStyle: {
            default: {"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1351px","top":"78px","fontSize":"16px","fontWeight":"700","animationName":""},
            
            },
 default: { 
 
label:"水环境",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"19px","color":"var(--t-text)","position":"unset","left":"1351px","top":"78px","fontSize":"16px","fontWeight":"700","animationName":""}}}, 
 },
},
tRectx0x87: {
defaultStyle: {
            default: {"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-zrst)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1446px","top":"205px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-zrst)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1446px","top":"205px","animationName":""}}}, 
 },
},
tRectx0x88: {
defaultStyle: {
            default: {"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-hyhj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1189px","top":"205px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-hyhj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1189px","top":"205px","animationName":""}}}, 
 },
},
tRectx0x89: {
defaultStyle: {
            default: {"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-trhj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"931px","top":"205px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-trhj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"931px","top":"205px","animationName":""}}}, 
 },
},
tRectx0x90: {
defaultStyle: {
            default: {"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-dqhj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"931px","top":"79px"},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-dqhj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"931px","top":"79px"}}}, 
 },
},
tRectx0x91: {
defaultStyle: {
            default: {"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-wry)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1208px","top":"328px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-wry)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1208px","top":"328px","animationName":""}}}, 
 },
},
tRectx0x92: {
defaultStyle: {
            default: {"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-shj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1325px","top":"79px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"20px","height":"14px","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)","backgroundImage":"var(--t-icon-shj)","-webkit-mask-image":"","backgroundRepeat":"repeat","-webkit-mask-repeat":"","backgroundSize":"auto","-webkit-mask-size":"","backgroundPosition":"0% 0%","-webkit-mask-position":"","position":"unset","left":"1325px","top":"79px","animationName":""}}}, 
 },
},
tChartDesignx0x93: {
defaultStyle: {
            default: {"height":"318px","width":"760px","position":"unset","left":"857px","top":"471px","color":"var(--t-text)"},
            
            },
 default: { 
 
registerMapName:"",
geoJson:{},
emptyImg:"",
cStyle:{"wrapper":{"default":{"height":"318px","width":"760px","position":"unset","left":"857px","top":"471px","color":"var(--t-text)"}}},
options:"", 
 },
},
});
const setOption = () => {
let tooltipColor = getCssVariable("--t-echarts-tooltip-text");
let tooltipBgc = getCssVariable("--t-echarts-tooltip-bgc");
let splitColor = getCssVariable("--t-echarts-wgx-color");
let textColor = getCssVariable("--t-echarts-text-color");




/**
 * 处理原始数据并转换为ECharts堆叠柱状图所需格式
 */
function processChartData(rawData) {
  // 验证输入数据
  if (!Array.isArray(rawData) || rawData.length === 0) {
    console.error('无效的原始数据格式');
    return { categories: [], matchData: [], notMatchData: [] };
  }

  // 提取分类和数据
  const categories = [];
  const matchData = [];
  const notMatchData = [];

  // 遍历原始数据并转换格式
  rawData.forEach(item => {
    // 提取分类名称
    categories.push(item.datasource);

    // 转换字符串数值为数字类型并处理可能的空值
    matchData.push(parseInt(item.match_num || '0', 10));
    notMatchData.push(parseInt(item.not_match_num || '0', 10));
  });

  return {
    categories: categories,
    matchData: matchData,
    notMatchData: notMatchData
  };
}

const rawData = state.chartData;
// 调用数据处理函数
const { categories, matchData, notMatchData } = processChartData(rawData);

state.charOption = {
  tooltip: {
    trigger: 'axis',
    // axisPointer: {
    //   type: 'shadow',
    //   label: {
    //     show: true,
    //     backgroundColor: tooltipBgc,
    //     color: tooltipColor,
    //     padding: [5, 10],
    //     borderRadius: 4,
    //     formatter: function (params) {
    //       // 直接返回完整的原始数据名称
    //       return params.name;
    //     }
    //   }
    // },
    textStyle: {
      color: tooltipColor,
      fontSize: 12,
    },
    borderWidth: 0,
    confine: true, // 超出范围
    backgroundColor: tooltipBgc,
       formatter: function(params) {
      // params是一个数组，包含当前所有系列的数据
      // 获取横坐标名称
      const categoryName = params[0]?.name || '';
      // 构建tooltip内容
      let result = `${categoryName}<br/>`;
      
      // 添加各个系列的数据
      params.forEach(item => {
        result += `${item.marker}${item.seriesName}: ${item.value}<br/>`;
      });
      
      return result;
    }
  },
  legend: {
    data: ['符合污染源要求数量', '不符合污染源要求数量'],
    textStyle: {
      color: textColor,
    },
    top: 0
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: categories,
    color: textColor,
    axisLabel: {
      interval: 0,
      rotate: 30,
      color: textColor,
      width: 60,
      overflow: 'truncate',
      ellipsis: true,
      formatter: function (params) {
        return params;
        // // 自动换行逻辑，每8个字符换一行
        // const newParamsName = [];
        // const paramsNameNumber = params.length;
        // const provideNumber = 8; // 每行显示的字符数
        // const rowNumber = Math.ceil(paramsNameNumber / provideNumber);

        // if (paramsNameNumber > provideNumber) {
        //   for (let p = 0; p < rowNumber; p++) {
        //     const start = p * provideNumber;
        //     const end = start + provideNumber;
        //     newParamsName.push(params.substring(start, end));
        //   }
        //   return newParamsName.join('\n');
        // } else {
        //   return params;
        // }
      },
      // width: 80, // 每个标签的宽度
      // lineHeight: 20 // 行高，控制行间距
    }
  },
  yAxis: {
    type: 'value',
    name: '条',
    color: textColor,
    nameLocation: 'end',
    nameGap: 20,
    nameTextStyle: {
      color: textColor, // 单位文字颜色
      align: 'center', // 文字对齐方式
      padding: [0, 0, 0, -20] // 调整位置，避免与轴线重叠
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: splitColor,
        type: "dashed",
      },
    },
    axisLabel: {
      color: textColor,
    }
  },
  series: [
    {
      name: '符合污染源要求数量',
      type: 'bar',
      stack: 'total',
      emphasis: { focus: 'series' },
      barWidth: 12,
      data: matchData,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(91, 255, 94, 0.5)' },
          { offset: 1, color: 'rgba(91, 255, 94, 0)' }
        ]),
        borderColor: '#5BFF5E', // 柱子边框颜色
        borderWidth: 1
      }
    },
    {
      name: '不符合污染源要求数量',
      type: 'bar',
      stack: 'total',
      barWidth: 12,
      emphasis: { focus: 'series' },
      data: notMatchData,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(255, 49, 49, 0.5)' },
          { offset: 1, color: 'rgba(255, 49, 49, 0)' }
        ]),
        borderColor: '#FF3131', // 柱子边框颜色
        borderWidth: 1
      }
    }
  ]
};

console.log(state.charOption);
};
const setTimeSelect = (data) => {
state.START_TIME = data[0];
state.END_TIME = data[1];
};
const clearLoop = () => {
if (global.loopId) {
  clearInterval(global.loopId);
}
};
const onsizeChange1740537189541 = (pageSize) => {
// 设置变量值
state.pageInfo.pageSize = pageSize;
};
const oncurrentChange1740537217128 = (currentPage) => {
// 设置变量值
state.pageInfo.pageNum = currentPage;
};
// 接口函数
const getData2 = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"dbHierarchyCode":"COMM","sysUpdateTimeStr":state.time,"interfaceId":"4df306057b3bf05f36993edf1520ff1f"},}).then((res) => {
     // 成功的操作
     console.log(res);
if (res.status === 200) {
  const { data } = res.data;
  console.log(data);

  // 从data数组中筛选出db_hierarchy_code为COMM的对象
  const commData = data.find(item => item.db_hierarchy_code === 'COMM') || {};

  state.list7 = [
    {
      "text": "公共代码分类数量  ",
      "styleName": "style3"
    },
    {
      "text": commData.quantity_code_catalog || 0,
      "styleName": "style1"
    },
    {
      "text": "类",
      "styleName": "style2"
    },
  ];

  state.list8 = [
    {
      "text": "公共代码数量  ",
      "styleName": "style3"
    },
    {
      "text": commData.quantity_code || 0,
      "styleName": "style1"
    },
    {
      "text": "个",
      "styleName": "style2"
    },
  ];


}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 接口函数
const getTableData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"main_type":"ggdm","interfaceId":"40bde55443869771b9deaa066d28034b","pageNum":state.pageInfo.pageNum,"pageSize":state.pageInfo.pageSize},}).then((res) => {
     // 成功的操作
     console.log('表格', res);
if (res?.data?.data && res?.data?.data.length > 0) {
  state.tableData = [];
  const pageInfo = res.data.head.pageInfo;
  state.tableData = res.data.data;
  state.tableData.forEach((obj, index) => {
    obj['XH'] = index + 1;
    for (const key in obj) {
      if (obj[key] === "") {
        obj[key] = "-";
      }
    }
  });
  state.pageInfo.total = Number(pageInfo.total) || 0;
  state.pageInfo.pages = Number(pageInfo.pages) || 0;
  console.log(res, state.pageInfo, state.tableData, '列表数据');
} else {
  state.tableData = [];
  // 修改暂无样式默认样式
  setTimeout(() => {
    getEl();
  })
  state.pageInfo.total = 0;
  state.pageInfo.pages = 0;
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => [state.pageInfo.pageNum,state.pageInfo.pageSize], () => {
getTableData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getTableData();
// 接口函数
const getData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"dbHierarchyCode":"PRO","sysUpdateTimeStr":state.time,"interfaceId":"4df306057b3bf05f36993edf1520ff1f"},}).then((res) => {
     // 成功的操作
     console.log(res);
if (res.status === 200) {
  const { data } = res.data;
  console.log(data);

  // 从data数组中筛选出db_hierarchy_code为PRO的对象
  const proData = data.find(item => item.db_hierarchy_code === 'PRO') || {};
  // 从data数组中筛选出db_hierarchy_code为COMM的对象
  const commData = data.find(item => item.db_hierarchy_code === 'COMM') || {};

  state.list1 = [
    {
      "text": proData.quantity_db || 0,
      "styleName": "style1"
    },
    {
      "text": " 个",
      "styleName": "style2"
    },
  ];

  state.list2 = [
    {
      "text": proData.quantity_table || 0,
      "styleName": "style1"
    },
    {
      "text": " 张",
      "styleName": "style2"
    },
  ];
  state.list3 = [
    {
      "text": proData.quantity_column || 0,
      "styleName": "style1"
    },
    {
      "text": " 个",
      "styleName": "style2"
    },
  ];
  state.list4 = [
    {
      "text": proData.quantity_version || 0,
      "styleName": "style1"
    },
    {
      "text": " 次",
      "styleName": "style2"
    },
  ];
  state.list5 = [
    {
      "text": proData.quantity_table_change || 0,
      "styleName": "style1"
    },
    {
      "text": " 张",
      "styleName": "style2"
    },
  ];
  state.list6 = [
    {
      "text": proData.quantity_table_change || 0,
      "styleName": "style1"
    },
    {
      "text": " 个",
      "styleName": "style2"
    },
  ];


  state.list7 = [
    {
      "text": "公共代码分类数量  ",
      "styleName": "style3"
    },
    {
      "text": commData.quantity_code_catalog || 0,
      "styleName": "style1"
    },
    {
      "text": "类",
      "styleName": "style2"
    },
  ];

  state.list8 = [
    {
      "text": "公共代码数量  ",
      "styleName": "style3"
    },
    {
      "text": commData.quantity_code || 0,
      "styleName": "style1"
    },
    {
      "text": "个",
      "styleName": "style2"
    },
  ];


}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 接口函数
const getMainData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"881d84eaf398fdff3ddea40941070805"},}).then((res) => {
     // 成功的操作
     console.log(res);
if (res.status === 200) {
  const { data } = res.data;
  console.log(data);


  const entityMappings = {
    dqList: { list1: ['tag_cshjkqzljcbzz_1754133561543'] },
    shjList: {
      list1: ['tag_yztdbssgdm_1622426017937'],
      list2: ['tag_yztyysyd_1622452420184'],
      list3: ['tag_yztszzdz_1622443732571'],
      list4: ['tag_yztsgnqdm_1622510521861']
    },
    trList: {
      list1: ['tag_yzthjzldxsjcd_1622615019032'],
      list2: ['tag_yzthjzlyysydd_1622612396954']
    },
    hyList: { list1: [], list2: [] },
    zrstList: { list1: ['tag_lyxc_1754279022968'], list2: ['tag_yztzrbhq_1622620769234'] },
    wryList: {
      list1: ['tag_yztgdy_1618381967642'],
      list2: ['tag_jxhglrhpwk_1686985525545'],
      list3: [''],
      list4: []
    }
  };


  // 获取数量
  function getQuantityByEntityCode(entityCode) {
    const item = data.find(item => item.entity_code === entityCode);
    return item ? item.quantity : '--';
  }

  for (const [category, lists] of Object.entries(entityMappings)) {
    for (const [listName, entityCodes] of Object.entries(lists)) {
      const targetList = state.mainList[category][listName];
      targetList.length = 0; // 清空现有数据

      const quantity = entityCodes.length > 0
        ? getQuantityByEntityCode(entityCodes[0])
        : '--';

      targetList.push(
        { text: quantity || '--', styleName: 'style1' },
        { text: ' 个', styleName: 'style2' }
      );
    }
  }


}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 初始请求，调取接口
getMainData();
// 接口函数
const getChartData = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"main_type":"wry","interfaceId":"40bde55443869771b9deaa066d28034b","pageNum":"1","pageSize":"10"},}).then((res) => {
     // 成功的操作
     console.log(res);
if (res?.data?.data && res?.data?.data.length > 0) {
  console.log(res.data.data);
  state.chartData = res.data.data;
  setOption();
}

      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 监听变量，调取接口
watch(() => ["1","10"], () => {
getChartData();
},{
deep: true, // 深度监听
});
// 初始请求，调取接口
getChartData();
// 接口函数
const getTime = () => {
return new Promise((resolve, reject) => {
  http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"d43c60bb91daa224dfee798b6d09cc23"},}).then((res) => {
     // 成功的操作
     console.log(res);
if (res.status === 200) {
  const { data } = res.data;
  console.log(data);

  state.time = data.time;

  state.timeText = `截至${state.time}`;
  getData();
  getData2();
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
};
// 初始请求，调取接口
getTime();
 function handleWindowResize() {
                            setPageScale('t-l-c-sourceControlContent', global.appScaleMode, 'cover');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
setOption("","","");
// 执行自定义方法
getEl();
/* 接收socket.io消息 */
const onSocketChange1f2afe827cbb4298a9f9 = function (data) {
if(data.type === "changeTheme"){
try{
// 执行自定义方法
setOption();
} catch (error) {
console.error('参数格式错误', error);
};
};
};rootData.rootOn('rootSocket:change', onSocketChange1f2afe827cbb4298a9f9);onUnmounted(() => {
  rootData.rootOff('rootSocket:change', onSocketChange1f2afe827cbb4298a9f9);
});
onMounted(() => {
setPageScale('t-l-c-sourceControlContent', global.appScaleMode, 'cover');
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

 const tTextCommonx0x2ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x2.default, componentState.tTextCommonx0x2?.[state.screenSize]));

 const tRectx0x3ComputedData = computed(() => _.merge({}, componentState.tRectx0x3.default, componentState.tRectx0x3?.[state.screenSize]));

 const tRectx0x4ComputedData = computed(() => _.merge({}, componentState.tRectx0x4.default, componentState.tRectx0x4?.[state.screenSize]));

 const tTextCommonx0x5ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x5.default, componentState.tTextCommonx0x5?.[state.screenSize]));

 const tRectx0x6ComputedData = computed(() => _.merge({}, componentState.tRectx0x6.default, componentState.tRectx0x6?.[state.screenSize]));

 const tTextCommonx0x7ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x7.default, componentState.tTextCommonx0x7?.[state.screenSize]));

 const tRectx0x8ComputedData = computed(() => _.merge({}, componentState.tRectx0x8.default, componentState.tRectx0x8?.[state.screenSize]));

 const tRectx0x9ComputedData = computed(() => _.merge({}, componentState.tRectx0x9.default, componentState.tRectx0x9?.[state.screenSize]));

 const tTextCommonx0x10ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x10.default, componentState.tTextCommonx0x10?.[state.screenSize]));

 const tRectx0x11ComputedData = computed(() => _.merge({}, componentState.tRectx0x11.default, componentState.tRectx0x11?.[state.screenSize]));

 const tTextCommonx0x12ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x12.default, componentState.tTextCommonx0x12?.[state.screenSize]));

 const tRectx0x13ComputedData = computed(() => _.merge({}, componentState.tRectx0x13.default, componentState.tRectx0x13?.[state.screenSize]));

 const tRectx0x14ComputedData = computed(() => _.merge({}, componentState.tRectx0x14.default, componentState.tRectx0x14?.[state.screenSize]));

 const tRectx0x15ComputedData = computed(() => _.merge({}, componentState.tRectx0x15.default, componentState.tRectx0x15?.[state.screenSize]));

 const tRectx0x16ComputedData = computed(() => _.merge({}, componentState.tRectx0x16.default, componentState.tRectx0x16?.[state.screenSize]));

 const tRectx0x17ComputedData = computed(() => _.merge({}, componentState.tRectx0x17.default, componentState.tRectx0x17?.[state.screenSize]));

 const tRectx0x18ComputedData = computed(() => _.merge({}, componentState.tRectx0x18.default, componentState.tRectx0x18?.[state.screenSize]));

 const tRectx0x19ComputedData = computed(() => _.merge({}, componentState.tRectx0x19.default, componentState.tRectx0x19?.[state.screenSize]));

 const tRectx0x20ComputedData = computed(() => _.merge({}, componentState.tRectx0x20.default, componentState.tRectx0x20?.[state.screenSize]));

 const tTablex0x21ComputedData = computed(() => _.merge({}, componentState.tTablex0x21.default, componentState.tTablex0x21?.[state.screenSize]));

 const tTextCommonx0x22ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x22.default, componentState.tTextCommonx0x22?.[state.screenSize]));

 const tTextCommonx0x23ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x23.default, componentState.tTextCommonx0x23?.[state.screenSize]));

 const tTextCommonx0x24ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x24.default, componentState.tTextCommonx0x24?.[state.screenSize]));

 const tRectx0x25ComputedData = computed(() => _.merge({}, componentState.tRectx0x25.default, componentState.tRectx0x25?.[state.screenSize]));

 const tRectx0x26ComputedData = computed(() => _.merge({}, componentState.tRectx0x26.default, componentState.tRectx0x26?.[state.screenSize]));

 const tTextCommonx0x27ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x27.default, componentState.tTextCommonx0x27?.[state.screenSize]));

 const tTextCommonx0x28ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x28.default, componentState.tTextCommonx0x28?.[state.screenSize]));

 const tRectx0x29ComputedData = computed(() => _.merge({}, componentState.tRectx0x29.default, componentState.tRectx0x29?.[state.screenSize]));

 const tRectx0x30ComputedData = computed(() => _.merge({}, componentState.tRectx0x30.default, componentState.tRectx0x30?.[state.screenSize]));

 const tTextCommonx0x31ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x31.default, componentState.tTextCommonx0x31?.[state.screenSize]));

 const tHighLightTextx0x32ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x32.default, componentState.tHighLightTextx0x32?.[state.screenSize]));

 const tHighLightTextx0x33ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x33.default, componentState.tHighLightTextx0x33?.[state.screenSize]));

 const tHighLightTextx0x34ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x34.default, componentState.tHighLightTextx0x34?.[state.screenSize]));

 const tHighLightTextx0x35ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x35.default, componentState.tHighLightTextx0x35?.[state.screenSize]));

 const tHighLightTextx0x36ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x36.default, componentState.tHighLightTextx0x36?.[state.screenSize]));

 const tHighLightTextx0x37ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x37.default, componentState.tHighLightTextx0x37?.[state.screenSize]));

 const tHighLightTextx0x38ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x38.default, componentState.tHighLightTextx0x38?.[state.screenSize]));

 const tHighLightTextx0x39ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x39.default, componentState.tHighLightTextx0x39?.[state.screenSize]));

 const tRectx0x40ComputedData = computed(() => _.merge({}, componentState.tRectx0x40.default, componentState.tRectx0x40?.[state.screenSize]));

 const tRectx0x41ComputedData = computed(() => _.merge({}, componentState.tRectx0x41.default, componentState.tRectx0x41?.[state.screenSize]));

 const tPaginationBasex0x42ComputedData = computed(() => _.merge({}, componentState.tPaginationBasex0x42.default, componentState.tPaginationBasex0x42?.[state.screenSize]));

 const tRectx0x43ComputedData = computed(() => _.merge({}, componentState.tRectx0x43.default, componentState.tRectx0x43?.[state.screenSize]));

 const tRectx0x44ComputedData = computed(() => _.merge({}, componentState.tRectx0x44.default, componentState.tRectx0x44?.[state.screenSize]));

 const tRectx0x45ComputedData = computed(() => _.merge({}, componentState.tRectx0x45.default, componentState.tRectx0x45?.[state.screenSize]));

 const tRectx0x46ComputedData = computed(() => _.merge({}, componentState.tRectx0x46.default, componentState.tRectx0x46?.[state.screenSize]));

 const tRectx0x47ComputedData = computed(() => _.merge({}, componentState.tRectx0x47.default, componentState.tRectx0x47?.[state.screenSize]));

 const tRectx0x48ComputedData = computed(() => _.merge({}, componentState.tRectx0x48.default, componentState.tRectx0x48?.[state.screenSize]));

 const tRectx0x49ComputedData = computed(() => _.merge({}, componentState.tRectx0x49.default, componentState.tRectx0x49?.[state.screenSize]));

 const tRectx0x50ComputedData = computed(() => _.merge({}, componentState.tRectx0x50.default, componentState.tRectx0x50?.[state.screenSize]));

 const tHighLightTextx0x51ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x51.default, componentState.tHighLightTextx0x51?.[state.screenSize]));

 const tHighLightTextx0x52ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x52.default, componentState.tHighLightTextx0x52?.[state.screenSize]));

 const tHighLightTextx0x53ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x53.default, componentState.tHighLightTextx0x53?.[state.screenSize]));

 const tHighLightTextx0x54ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x54.default, componentState.tHighLightTextx0x54?.[state.screenSize]));

 const tHighLightTextx0x55ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x55.default, componentState.tHighLightTextx0x55?.[state.screenSize]));

 const tHighLightTextx0x56ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x56.default, componentState.tHighLightTextx0x56?.[state.screenSize]));

 const tHighLightTextx0x57ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x57.default, componentState.tHighLightTextx0x57?.[state.screenSize]));

 const tHighLightTextx0x58ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x58.default, componentState.tHighLightTextx0x58?.[state.screenSize]));

 const tHighLightTextx0x59ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x59.default, componentState.tHighLightTextx0x59?.[state.screenSize]));

 const tHighLightTextx0x60ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x60.default, componentState.tHighLightTextx0x60?.[state.screenSize]));

 const tHighLightTextx0x61ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x61.default, componentState.tHighLightTextx0x61?.[state.screenSize]));

 const tHighLightTextx0x62ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x62.default, componentState.tHighLightTextx0x62?.[state.screenSize]));

 const tHighLightTextx0x63ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x63.default, componentState.tHighLightTextx0x63?.[state.screenSize]));

 const tHighLightTextx0x64ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x64.default, componentState.tHighLightTextx0x64?.[state.screenSize]));

 const tHighLightTextx0x65ComputedData = computed(() => _.merge({}, componentState.tHighLightTextx0x65.default, componentState.tHighLightTextx0x65?.[state.screenSize]));

 const tTextCommonx0x66ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x66.default, componentState.tTextCommonx0x66?.[state.screenSize]));

 const tTextCommonx0x67ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x67.default, componentState.tTextCommonx0x67?.[state.screenSize]));

 const tTextCommonx0x68ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x68.default, componentState.tTextCommonx0x68?.[state.screenSize]));

 const tTextCommonx0x69ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x69.default, componentState.tTextCommonx0x69?.[state.screenSize]));

 const tTextCommonx0x70ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x70.default, componentState.tTextCommonx0x70?.[state.screenSize]));

 const tTextCommonx0x71ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x71.default, componentState.tTextCommonx0x71?.[state.screenSize]));

 const tTextCommonx0x72ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x72.default, componentState.tTextCommonx0x72?.[state.screenSize]));

 const tTextCommonx0x73ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x73.default, componentState.tTextCommonx0x73?.[state.screenSize]));

 const tTextCommonx0x74ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x74.default, componentState.tTextCommonx0x74?.[state.screenSize]));

 const tTextCommonx0x75ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x75.default, componentState.tTextCommonx0x75?.[state.screenSize]));

 const tTextCommonx0x76ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x76.default, componentState.tTextCommonx0x76?.[state.screenSize]));

 const tTextCommonx0x77ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x77.default, componentState.tTextCommonx0x77?.[state.screenSize]));

 const tTextCommonx0x78ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x78.default, componentState.tTextCommonx0x78?.[state.screenSize]));

 const tTextCommonx0x79ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x79.default, componentState.tTextCommonx0x79?.[state.screenSize]));

 const tTextCommonx0x80ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x80.default, componentState.tTextCommonx0x80?.[state.screenSize]));

 const tTextCommonx0x81ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x81.default, componentState.tTextCommonx0x81?.[state.screenSize]));

 const tTextCommonx0x82ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x82.default, componentState.tTextCommonx0x82?.[state.screenSize]));

 const tTextCommonx0x83ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x83.default, componentState.tTextCommonx0x83?.[state.screenSize]));

 const tTextCommonx0x84ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x84.default, componentState.tTextCommonx0x84?.[state.screenSize]));

 const tTextCommonx0x85ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x85.default, componentState.tTextCommonx0x85?.[state.screenSize]));

 const tTextCommonx0x86ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x86.default, componentState.tTextCommonx0x86?.[state.screenSize]));

 const tRectx0x87ComputedData = computed(() => _.merge({}, componentState.tRectx0x87.default, componentState.tRectx0x87?.[state.screenSize]));

 const tRectx0x88ComputedData = computed(() => _.merge({}, componentState.tRectx0x88.default, componentState.tRectx0x88?.[state.screenSize]));

 const tRectx0x89ComputedData = computed(() => _.merge({}, componentState.tRectx0x89.default, componentState.tRectx0x89?.[state.screenSize]));

 const tRectx0x90ComputedData = computed(() => _.merge({}, componentState.tRectx0x90.default, componentState.tRectx0x90?.[state.screenSize]));

 const tRectx0x91ComputedData = computed(() => _.merge({}, componentState.tRectx0x91.default, componentState.tRectx0x91?.[state.screenSize]));

 const tRectx0x92ComputedData = computed(() => _.merge({}, componentState.tRectx0x92.default, componentState.tRectx0x92?.[state.screenSize]));

 const tChartDesignx0x93ComputedData = computed(() => replaceCssVariables(_.merge({}, componentState.tChartDesignx0x93.default, componentState.tChartDesignx0x93?.[state.screenSize]), global?.theme || global?.activeTheme || '默认主题'));

return {
replaceCssVariables,
global,
state,
componentState,
tRectx0x0ComputedData,
tRectx0x1ComputedData,
tTextCommonx0x2ComputedData,
tRectx0x3ComputedData,
tRectx0x4ComputedData,
tTextCommonx0x5ComputedData,
tRectx0x6ComputedData,
tTextCommonx0x7ComputedData,
tRectx0x8ComputedData,
tRectx0x9ComputedData,
tTextCommonx0x10ComputedData,
tRectx0x11ComputedData,
tTextCommonx0x12ComputedData,
tRectx0x13ComputedData,
tRectx0x14ComputedData,
tRectx0x15ComputedData,
tRectx0x16ComputedData,
tRectx0x17ComputedData,
tRectx0x18ComputedData,
tRectx0x19ComputedData,
tRectx0x20ComputedData,
tTablex0x21ComputedData,
tTextCommonx0x22ComputedData,
tTextCommonx0x23ComputedData,
tTextCommonx0x24ComputedData,
tRectx0x25ComputedData,
tRectx0x26ComputedData,
tTextCommonx0x27ComputedData,
tTextCommonx0x28ComputedData,
tRectx0x29ComputedData,
tRectx0x30ComputedData,
tTextCommonx0x31ComputedData,
tHighLightTextx0x32ComputedData,
tHighLightTextx0x33ComputedData,
tHighLightTextx0x34ComputedData,
tHighLightTextx0x35ComputedData,
tHighLightTextx0x36ComputedData,
tHighLightTextx0x37ComputedData,
tHighLightTextx0x38ComputedData,
tHighLightTextx0x39ComputedData,
tRectx0x40ComputedData,
tRectx0x41ComputedData,
tPaginationBasex0x42ComputedData,
tRectx0x43ComputedData,
tRectx0x44ComputedData,
tRectx0x45ComputedData,
tRectx0x46ComputedData,
tRectx0x47ComputedData,
tRectx0x48ComputedData,
tRectx0x49ComputedData,
tRectx0x50ComputedData,
tHighLightTextx0x51ComputedData,
tHighLightTextx0x52ComputedData,
tHighLightTextx0x53ComputedData,
tHighLightTextx0x54ComputedData,
tHighLightTextx0x55ComputedData,
tHighLightTextx0x56ComputedData,
tHighLightTextx0x57ComputedData,
tHighLightTextx0x58ComputedData,
tHighLightTextx0x59ComputedData,
tHighLightTextx0x60ComputedData,
tHighLightTextx0x61ComputedData,
tHighLightTextx0x62ComputedData,
tHighLightTextx0x63ComputedData,
tHighLightTextx0x64ComputedData,
tHighLightTextx0x65ComputedData,
tTextCommonx0x66ComputedData,
tTextCommonx0x67ComputedData,
tTextCommonx0x68ComputedData,
tTextCommonx0x69ComputedData,
tTextCommonx0x70ComputedData,
tTextCommonx0x71ComputedData,
tTextCommonx0x72ComputedData,
tTextCommonx0x73ComputedData,
tTextCommonx0x74ComputedData,
tTextCommonx0x75ComputedData,
tTextCommonx0x76ComputedData,
tTextCommonx0x77ComputedData,
tTextCommonx0x78ComputedData,
tTextCommonx0x79ComputedData,
tTextCommonx0x80ComputedData,
tTextCommonx0x81ComputedData,
tTextCommonx0x82ComputedData,
tTextCommonx0x83ComputedData,
tTextCommonx0x84ComputedData,
tTextCommonx0x85ComputedData,
tTextCommonx0x86ComputedData,
tRectx0x87ComputedData,
tRectx0x88ComputedData,
tRectx0x89ComputedData,
tRectx0x90ComputedData,
tRectx0x91ComputedData,
tRectx0x92ComputedData,
tChartDesignx0x93ComputedData,
onsizeChange1740537189541,
oncurrentChange1740537217128,
};
},
};
