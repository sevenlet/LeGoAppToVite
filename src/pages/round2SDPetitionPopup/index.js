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

import { TChartBarSimple, TChartPieDoughnutData, TCol, TComponent, TDatePicker, TRect, TRow, TSelect, TTable, TText, TTextCommon, TextUnit } from '@ths/design';
export default {components: {
  TChartBarSimple,
  TChartPieDoughnutData,
  TCol,
  TComponent,
  TDatePicker,
  TRect,
  TRow,
  TSelect,
  TTable,
  TText,
  TTextCommon,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-round2SDPetitionPopup" class="t-l-c-round2SDPetitionPopup" >` +
`<t-rect id="t-rect-dae6.d47069d7c" class="round2SDPetitionPopup-t-rect-0-0"  :tip="tRectx0x0ComputedData.tip" :label="tRectx0x0ComputedData.label" :active="tRectx0x0ComputedData.active" :c-style="tRectx0x0ComputedData.cStyle">` +
`</t-rect>` +
`<t-row id="t-row-af64.0cebdc19c" class="round2SDPetitionPopup-t-row-0-1"  :c-style="tRowx0x1ComputedData.cStyle" :gutter="tRowx0x1ComputedData.gutter" :justify="tRowx0x1ComputedData.justify" :align="tRowx0x1ComputedData.align">` +
`<t-col id="t-col-4545.8a0b271e3" class="round2SDPetitionPopup-t-col-0-1-0"  :span="tColx0x1x0ComputedData.span" :offset="tColx0x1x0ComputedData.offset" :push="tColx0x1x0ComputedData.push" :pull="tColx0x1x0ComputedData.pull" :c-style="tColx0x1x0ComputedData.cStyle">` +
`<t-component id="t-component-157d.c98910ce9" class="round2SDPetitionPopup-t-component-0-1-0-0"  :name="tComponentx0x1x0x0ComputedData.name" :loading="tComponentx0x1x0x0ComputedData.loading" :c-style="tComponentx0x1x0x0ComputedData.cStyle" :src="tComponentx0x1x0x0ComputedData.src" :component-name="tComponentx0x1x0x0ComputedData.componentName" :page-id="tComponentx0x1x0x0ComputedData.pageId" :page-code="tComponentx0x1x0x0ComputedData.pageCode">` +
`</t-component>` +
`<t-text-unit id="t-text-unit-1a48.8f9535674" class="round2SDPetitionPopup-t-text-unit-0-1-0-1"  :c-style="tTextUnitx0x1x0x1ComputedData.cStyle" :content="tTextUnitx0x1x0x1ComputedData.content" :unit="tTextUnitx0x1x0x1ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x1x0x1ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</t-col>` +
`<t-col id="t-col-4604.1933b244a" class="round2SDPetitionPopup-t-col-0-1-1"  :span="tColx0x1x1ComputedData.span" :offset="tColx0x1x1ComputedData.offset" :push="tColx0x1x1ComputedData.push" :pull="tColx0x1x1ComputedData.pull" :c-style="tColx0x1x1ComputedData.cStyle">` +
`<t-row id="t-row-3636.5d114c08c" class="round2SDPetitionPopup-t-row-0-1-1-0"  :c-style="tRowx0x1x1x0ComputedData.cStyle" :gutter="tRowx0x1x1x0ComputedData.gutter" :justify="tRowx0x1x1x0ComputedData.justify" :align="tRowx0x1x1x0ComputedData.align">` +
`<t-col id="t-col-e487.deadac10c" class="round2SDPetitionPopup-t-col-0-1-1-0-0"  :span="tColx0x1x1x0x0ComputedData.span" :offset="tColx0x1x1x0x0ComputedData.offset" :push="tColx0x1x1x0x0ComputedData.push" :pull="tColx0x1x1x0x0ComputedData.pull" :c-style="tColx0x1x1x0x0ComputedData.cStyle">` +
`<t-chart-bar-simple id="t-chart-bar-simple-4e5f.d04a1aaee" class="round2SDPetitionPopup-t-chart-bar-simple-0-1-1-0-0-0"  :c-style="tChartBarSimplex0x1x1x0x0x0ComputedData.cStyle" :options="tChartBarSimplex0x1x1x0x0x0ComputedData.options" :data="replaceCssVariables(getApiData('t-chart-bar-simple-4e5f.d04a1aaee', 'data').value, global?.theme || global?.activeTheme || '默认主题')" :series-setting="tChartBarSimplex0x1x1x0x0x0ComputedData.seriesSetting" :bar="componentState.tChartBarSimplex0x1x1x0x0x0.bar">` +
`</t-chart-bar-simple>` +
`</t-col>` +
`<t-col id="t-col-033d.65db80e3e" class="round2SDPetitionPopup-t-col-0-1-1-0-1"  :span="tColx0x1x1x0x1ComputedData.span" :offset="tColx0x1x1x0x1ComputedData.offset" :push="tColx0x1x1x0x1ComputedData.push" :pull="tColx0x1x1x0x1ComputedData.pull" :c-style="tColx0x1x1x0x1ComputedData.cStyle">` +
`<t-chart-pie-doughnut-data id="t-chart-pie-doughnut-data-7cff.b647dcb52" class="round2SDPetitionPopup-t-chart-pie-doughnut-data-0-1-1-0-1-0"  :data="replaceCssVariables(getApiData('t-chart-pie-doughnut-data-7cff.b647dcb52', 'data').value, global?.theme || global?.activeTheme || '默认主题')" :alias="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.alias" :unit="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.unit" :inner-text="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.innerText" :radius="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.radius" :separation="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.separation" :shadow-radius="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.shadowRadius" :shadow-style="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.shadowStyle" :show-inner="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.showInner" :show-list="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.showList" :list-style="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.listStyle" :options="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.options" :c-style="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.cStyle" :inner-style="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.innerStyle" :show-center-time="tChartPieDoughnutDatax0x1x1x0x1x0ComputedData.showCenterTime">` +
`</t-chart-pie-doughnut-data>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-7f2a.9c96a3c38" class="round2SDPetitionPopup-t-col-0-1-2"  :span="tColx0x1x2ComputedData.span" :offset="tColx0x1x2ComputedData.offset" :push="tColx0x1x2ComputedData.push" :pull="tColx0x1x2ComputedData.pull" :c-style="tColx0x1x2ComputedData.cStyle">` +
`<t-component id="t-component-74de.35a9aca38" class="round2SDPetitionPopup-t-component-0-1-2-0"  :name="tComponentx0x1x2x0ComputedData.name" :loading="tComponentx0x1x2x0ComputedData.loading" :c-style="tComponentx0x1x2x0ComputedData.cStyle" :src="tComponentx0x1x2x0ComputedData.src" :component-name="tComponentx0x1x2x0ComputedData.componentName" :page-id="tComponentx0x1x2x0ComputedData.pageId" :page-code="tComponentx0x1x2x0ComputedData.pageCode">` +
`</t-component>` +
`<t-text-unit id="t-text-unit-3ed3.5912d66df" class="round2SDPetitionPopup-t-text-unit-0-1-2-1"  :c-style="tTextUnitx0x1x2x1ComputedData.cStyle" :content="tTextUnitx0x1x2x1ComputedData.content" :unit="tTextUnitx0x1x2x1ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x1x2x1ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</t-col>` +
`<t-col id="t-col-1bba.bd1706eb1" class="round2SDPetitionPopup-t-col-0-1-3"  :span="tColx0x1x3ComputedData.span" :offset="tColx0x1x3ComputedData.offset" :push="tColx0x1x3ComputedData.push" :pull="tColx0x1x3ComputedData.pull" :c-style="tColx0x1x3ComputedData.cStyle">` +
`<t-text-common id="t-text-common-9f96.85b2e168d" class="round2SDPetitionPopup-t-text-common-0-1-3-0"  :label="tTextCommonx0x1x3x0ComputedData.label" :editable="tTextCommonx0x1x3x0ComputedData.editable" :c-style="tTextCommonx0x1x3x0ComputedData.cStyle">` +
`</t-text-common>` +
`<t-select id="t-select-14eb.d890d32b2" class="round2SDPetitionPopup-t-select-0-1-3-1"  :active-value="tSelectx0x1x3x1ComputedData.activeValue" :options="replaceCssVariables(getApiData('t-select-14eb.d890d32b2', 'options').value, global?.theme || global?.activeTheme || '默认主题')" :alias="tSelectx0x1x3x1ComputedData.alias" :multiple="tSelectx0x1x3x1ComputedData.multiple" :placeholder="tSelectx0x1x3x1ComputedData.placeholder" :clearable="tSelectx0x1x3x1ComputedData.clearable" :disabled="tSelectx0x1x3x1ComputedData.disabled" :name="tSelectx0x1x3x1ComputedData.name" :autocomplete="tSelectx0x1x3x1ComputedData.autocomplete" :filterable="tSelectx0x1x3x1ComputedData.filterable" :no-match-text="tSelectx0x1x3x1ComputedData.no-match-text" :no-data-text="tSelectx0x1x3x1ComputedData.no-data-text" :c-style="tSelectx0x1x3x1ComputedData.cStyle" :scrollbar-thumb-color="tSelectx0x1x3x1ComputedData.scrollbarThumbColor" :scrollbar-track-color="tSelectx0x1x3x1ComputedData.scrollbarTrackColor" :scrollbar-width="tSelectx0x1x3x1ComputedData.scrollbarWidth" :data="tSelectx0x1x3x1ComputedData.data" @change="onchange1768895242556">` +
`</t-select>` +
`<t-text-common id="t-text-common-df98.301ad4b5" class="round2SDPetitionPopup-t-text-common-0-1-3-2"  :label="tTextCommonx0x1x3x2ComputedData.label" :editable="tTextCommonx0x1x3x2ComputedData.editable" :c-style="tTextCommonx0x1x3x2ComputedData.cStyle">` +
`</t-text-common>` +
`<t-select id="t-select-085e.2622074cf" class="round2SDPetitionPopup-t-select-0-1-3-3"  :active-value="tSelectx0x1x3x3ComputedData.activeValue" :options="replaceCssVariables(getApiData('t-select-085e.2622074cf', 'options').value, global?.theme || global?.activeTheme || '默认主题')" :alias="tSelectx0x1x3x3ComputedData.alias" :multiple="tSelectx0x1x3x3ComputedData.multiple" :placeholder="tSelectx0x1x3x3ComputedData.placeholder" :clearable="tSelectx0x1x3x3ComputedData.clearable" :disabled="tSelectx0x1x3x3ComputedData.disabled" :name="tSelectx0x1x3x3ComputedData.name" :autocomplete="tSelectx0x1x3x3ComputedData.autocomplete" :filterable="tSelectx0x1x3x3ComputedData.filterable" :no-match-text="tSelectx0x1x3x3ComputedData.no-match-text" :no-data-text="tSelectx0x1x3x3ComputedData.no-data-text" :c-style="tSelectx0x1x3x3ComputedData.cStyle" :scrollbar-thumb-color="tSelectx0x1x3x3ComputedData.scrollbarThumbColor" :scrollbar-track-color="tSelectx0x1x3x3ComputedData.scrollbarTrackColor" :scrollbar-width="tSelectx0x1x3x3ComputedData.scrollbarWidth" @change="onchange1768895261261">` +
`</t-select>` +
`</t-col>` +
`<t-col id="t-col-2c6a.74feee5ba" class="round2SDPetitionPopup-t-col-0-1-4"  :span="tColx0x1x4ComputedData.span" :offset="tColx0x1x4ComputedData.offset" :push="tColx0x1x4ComputedData.push" :pull="tColx0x1x4ComputedData.pull" :c-style="tColx0x1x4ComputedData.cStyle">` +
`<t-table id="t-table-f003.d7f83acc9" class="round2SDPetitionPopup-t-table-0-1-4-0"  :height="tTablex0x1x4x0ComputedData.height" :stripe="tTablex0x1x4x0ComputedData.stripe" :border="tTablex0x1x4x0ComputedData.border" :auto-scroll="tTablex0x1x4x0ComputedData.autoScroll" :speed="tTablex0x1x4x0ComputedData.speed" :columns="tTablex0x1x4x0ComputedData.columns" :data="replaceCssVariables(getApiData('t-table-f003.d7f83acc9', 'data').value, global?.theme || global?.activeTheme || '默认主题')" :default-sort="tTablex0x1x4x0ComputedData.defaultSort" :c-style="tTablex0x1x4x0ComputedData.cStyle" @cell-click="oncellClick1768951951777_0_0">` +
`</t-table>` +
`</t-col>` +
`</t-row>` +
`<t-rect id="t-rect-a8a9.fc41473dc" class="round2SDPetitionPopup-t-rect-0-2"  :tip="tRectx0x2ComputedData.tip" :label="tRectx0x2ComputedData.label" :active="tRectx0x2ComputedData.active" :c-style="tRectx0x2ComputedData.cStyle">` +
`</t-rect>` +
`<t-text-common id="t-text-common-ca9f.dc31701be" class="round2SDPetitionPopup-t-text-common-0-3"  :label="tTextCommonx0x3ComputedData.label" :editable="tTextCommonx0x3ComputedData.editable" :c-style="tTextCommonx0x3ComputedData.cStyle">` +
`</t-text-common>` +
`<t-date-picker id="t-date-picker-ee2c.6140a0b9" class="round2SDPetitionPopup-t-date-picker-0-4"  :placeholder="tDatePickerx0x4ComputedData.placeholder" :start-placeholder="tDatePickerx0x4ComputedData.startPlaceholder" :end-placeholder="tDatePickerx0x4ComputedData.endPlaceholder" :type="tDatePickerx0x4ComputedData.type" :clearable="tDatePickerx0x4ComputedData.clearable" :range-separator="tDatePickerx0x4ComputedData.rangeSeparator" :default-date="replaceCssVariables(filterData(state.registerTime, componentPropBindingMap?.['t-date-picker-ee2c.6140a0b9']['default-date'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :separator="tDatePickerx0x4ComputedData.separator" :readonly="tDatePickerx0x4ComputedData.readonly" :editable="tDatePickerx0x4ComputedData.editable" :c-style="tDatePickerx0x4ComputedData.cStyle" @date-change="ondateChange1768895207616">` +
`</t-date-picker>` +
`<t-text id="t-text-3d06.338e868" class="round2SDPetitionPopup-t-text-0-5"  :label="tTextx0x5ComputedData.label" :editable="tTextx0x5ComputedData.editable" :c-style="tTextx0x5ComputedData.cStyle">` +
`</t-text>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-rect-dae6.d47069d7c":{"attributeName":"tRectx0x0","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-row-af64.0cebdc19c":{"attributeName":"tRowx0x1","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-4545.8a0b271e3":{"attributeName":"tColx0x1x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-157d.c98910ce9":{"attributeName":"tComponentx0x1x0x0","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-unit-1a48.8f9535674":{"attributeName":"tTextUnitx0x1x0x1","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-col-4604.1933b244a":{"attributeName":"tColx0x1x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-3636.5d114c08c":{"attributeName":"tRowx0x1x1x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-e487.deadac10c":{"attributeName":"tColx0x1x1x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-chart-bar-simple-4e5f.d04a1aaee":{"attributeName":"tChartBarSimplex0x1x1x0x0x0","cStyle":{"filters":[]},"options":{"filters":[]},"data":{"filters":[],"name":"getBarChartData","id":"e255fd0670904407a0caf6031e780b55","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_LIMIT":"state.endTime","START_TIME_LIMIT":"state.startTime","interfaceId":"a7ddf5e9be022ea8e381342e2a0ea147"}},"seriesSetting":{"filters":[]}},"t-col-033d.65db80e3e":{"attributeName":"tColx0x1x1x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-chart-pie-doughnut-data-7cff.b647dcb52":{"attributeName":"tChartPieDoughnutDatax0x1x1x0x1x0","data":{"filters":[],"name":"getPieChartData","id":"396d7959624c4e1584f19668f741444c","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"REGION_PATH":"global.REGION_CODE","TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_LIMIT":"state.endTime","START_TIME_LIMIT":"state.startTime","interfaceId":"dec1f111ccf38de3bd2ceefa008bbbfc"}},"alias":{"filters":[]},"unit":{"filters":[]},"innerText":{"filters":[]},"radius":{"filters":[]},"separation":{"filters":[]},"shadowRadius":{"filters":[]},"shadowStyle":{"filters":[]},"showInner":{"filters":[]},"showList":{"filters":[]},"listStyle":{"filters":[]},"options":{"filters":[]},"cStyle":{"filters":[]},"innerStyle":{"filters":[]},"showCenterTime":{"filters":[]}},"t-col-7f2a.9c96a3c38":{"attributeName":"tColx0x1x2","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-74de.35a9aca38":{"attributeName":"tComponentx0x1x2x0","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-unit-3ed3.5912d66df":{"attributeName":"tTextUnitx0x1x2x1","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-col-1bba.bd1706eb1":{"attributeName":"tColx0x1x3","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-9f96.85b2e168d":{"attributeName":"tTextCommonx0x1x3x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-select-14eb.d890d32b2":{"attributeName":"tSelectx0x1x3x1","activeValue":{"filters":[]},"options":{"filters":[{"name":"regionSelectOptionAddAll"}],"name":"getRegioData","id":"3dbb9999878a41acb72c899db8eaa7e0","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"IS_SELF":"1","PARENT_REGION_CODE":"global.REGION_CODE","interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"}},"alias":{"filters":[]},"multiple":{"filters":[]},"placeholder":{"filters":[]},"clearable":{"filters":[]},"disabled":{"filters":[]},"name":{"filters":[]},"autocomplete":{"filters":[]},"filterable":{"filters":[]},"no-match-text":{"filters":[]},"no-data-text":{"filters":[]},"cStyle":{"filters":[]},"scrollbarThumbColor":{"filters":[]},"scrollbarTrackColor":{"filters":[]},"scrollbarWidth":{"filters":[]},"data":{"filters":[{"name":"regionSelectOptionAddAll"}]}},"t-text-common-df98.301ad4b5":{"attributeName":"tTextCommonx0x1x3x2","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-select-085e.2622074cf":{"attributeName":"tSelectx0x1x3x3","activeValue":{"filters":[]},"options":{"filters":[{"name":"pollutionTypeSelectOptionAddAll"}],"name":"getPieChartData","id":"29c2fd3553734167b5647890968c3ac1","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"REGION_PATH":"global.REGION_CODE","TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":"state.endTime","START_TIME_ALTER":"state.startTime","interfaceId":"dec1f111ccf38de3bd2ceefa008bbbfc"}},"alias":{"filters":[]},"multiple":{"filters":[]},"placeholder":{"filters":[]},"clearable":{"filters":[]},"disabled":{"filters":[]},"name":{"filters":[]},"autocomplete":{"filters":[]},"filterable":{"filters":[]},"no-match-text":{"filters":[]},"no-data-text":{"filters":[]},"cStyle":{"filters":[]},"scrollbarThumbColor":{"filters":[]},"scrollbarTrackColor":{"filters":[]},"scrollbarWidth":{"filters":[]}},"t-col-2c6a.74feee5ba":{"attributeName":"tColx0x1x4","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-table-f003.d7f83acc9":{"attributeName":"tTablex0x1x4x0","height":{"filters":[]},"stripe":{"filters":[]},"border":{"filters":[]},"autoScroll":{"filters":[]},"speed":{"filters":[]},"columns":{"filters":[]},"data":{"filters":[{"name":"filterTableList"}],"name":"getTableListData","id":"b01f7f43c58d4d29a665202b1c65c3e9","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"REGION_CODE":"state.regionCode","PROBLEM_TYPE":"state.pollutionType","COMPANY":" ","PARENT_REGION_CODE":"global.REGION_CODE","TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_LIMIT":"state.endTime","START_TIME_LIMIT":"state.startTime","interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"}},"defaultSort":{"filters":[]},"cStyle":{"filters":[]}},"t-rect-a8a9.fc41473dc":{"attributeName":"tRectx0x2","tip":{"filters":[]},"label":{"filters":[]},"active":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-ca9f.dc31701be":{"attributeName":"tTextCommonx0x3","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-date-picker-ee2c.6140a0b9":{"attributeName":"tDatePickerx0x4","placeholder":{"filters":[]},"startPlaceholder":{"filters":[]},"endPlaceholder":{"filters":[]},"type":{"filters":[]},"clearable":{"filters":[]},"rangeSeparator":{"filters":[]},"default-date":{"filters":[]},"separator":{"filters":[]},"readonly":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3d06.338e868":{"attributeName":"tTextx0x5","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}}};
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
   pollutionOptions: [],
   regionOptions: [],
   pollutionType: "",
   regionCode: "",
   registerTime: [],
   endTime: "",
   startTime: "",
   listData: [],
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
            default: {"width":"100%","height":"760px","borderLeft":"1px solid var(--t-point-pop-border)","borderTop":"1px solid var(--t-point-pop-border)","borderRight":"1px solid var(--t-point-pop-border)","borderBottom":"1px solid var(--t-point-pop-border)","left":"0.599974862782858px","top":"0.20285094192638553px","backgroundColor":"var(--t-point-pop-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomLeftRadius":"16px","borderBottomRightRadius":"16px","position":"unset","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"760px","borderLeft":"1px solid var(--t-point-pop-border)","borderTop":"1px solid var(--t-point-pop-border)","borderRight":"1px solid var(--t-point-pop-border)","borderBottom":"1px solid var(--t-point-pop-border)","left":"0.599974862782858px","top":"0.20285094192638553px","backgroundColor":"var(--t-point-pop-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderBottomLeftRadius":"16px","borderBottomRightRadius":"16px","position":"unset","animationName":""}}}, 
 },
},
tRowx0x1: {
defaultStyle: {
            default: {"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"12px","top":"102px","paddingLeft":"0px","paddingRight":"0px","paddingTop":"10px","paddingBottom":"10px","gap":"10px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"12px","top":"102px","paddingLeft":"0px","paddingRight":"0px","paddingTop":"10px","paddingBottom":"10px","gap":"10px"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"40px","display":"flex","justifyContent":"left","alignItems":"start","position":"relative"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"40px","display":"flex","justifyContent":"left","alignItems":"start","position":"relative"}}}, 
 },
},
tComponentx0x1x0x0: {
defaultStyle: {
            default: {"width":"98%","height":"34px","margin":"0 auto","position":"absolute","left":"0px","top":"0px","animationName":""},
            
            },
 default: { 
 
name:"dialogTitleComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"98%","height":"34px","margin":"0 auto","position":"absolute","left":"0px","top":"0px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/dialogTitle",
componentName:"dialogTitleComponent",
pageId:"051aca1b22bc4dbeb1baf06b72818d98",
pageCode:"dialogTitle", 
 },
},
tTextUnitx0x1x0x1: {
defaultStyle: {
            default: {"width":"auto","height":"auto","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"absolute","left":"0px","top":"0px","zIndex":999,"paddingLeft":"60px","paddingTop":"9px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"absolute","left":"0px","top":"0px","zIndex":999,"paddingLeft":"60px","paddingTop":"9px"}},"unit":{"default":{"fontSize":"17px","fontFamily":"方正综艺","lineHeight":"20px"}},"text":{"default":{"lineHeight":"20px","fontSize":"17px"}}},
content:"信访件统计",
unit:"",
showOverflowTooltip:true, 
 },
},
tColx0x1x1: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","flexDirection":"column"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","flexDirection":"column"}}}, 
 },
},
tRowx0x1x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"-378px","top":"274px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"-378px","top":"274px"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x1x1x0x0: {
defaultStyle: {
            default: {"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"},
            
            },
 default: { 
 
span:12,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"}}}, 
 },
},
tChartBarSimplex0x1x1x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"333px","position":"unset","left":"57px","top":"108px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""},
            
            },
bar: computed(() => activeChartTheme.value?.bar),
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"333px","position":"unset","left":"57px","top":"108px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""}},"emptyText":{"default":{"fontSize":"var(--text-size-14)","color":"var(--t-white)"}}},
options: computed(() => _.merge({}, activeChartThemeOptions.value, {"grid":{"containLabel":true,"top":"16%"},"yAxis":{"name":"","splitLine":{"lineStyle":{"color":"rgba(255, 255, 255, 0.2)","type":"dashed"},"show":true},"nameTextStyle":{"color":"#B7E3FF","fontSize":22,"align":"center","padding":[0,46,11,0]},"axisLabel":{"margin":8,"color":"rgba(237, 237, 237, 1)","fontSize":14},"nameLocation":"end","axisLine":{"show":false}},"xAxis":{"axisLabel":{"fontSize":14,"margin":18,"rotate":45},"axisLine":{"show":false}},"legend":{"orient":"horizontal","textStyle":{"color":"rgba(255, 255, 255, 1)","fontSize":12},"show":true,"icon":"roundRect","itemGap":16,"itemWidth":14,"itemHeight":14},"tooltip":{"backgroundColor":"var(--business-dialog-bg)","borderColor":"rgba(255, 255, 255, 0)","textStyle":{"color":"var(--t-white)"}}})),
data:[{"region_code":"350702000000","region_name":"延平区","problem_number":"1","problem_number_zero":"0","problem_number_one":"1","problem_number_two":"0","problem_number_three":"0"}],
seriesSetting:{"xAxisLabel":"region_name","data":[{"name":"受理总数","dataKey":"problem_number","style":{"barWidth":14,"itemStyle":{"color":{"colorStops":[{"offset":0,"color":"rgba(47,191,247,0.5)"},{"offset":1,"color":"rgba(126,219,255,1)"}]},"barBorderColor":"rgba(126, 219, 255, 1)","borderRadius":1,"barBorderWidth":1}}},{"name":"已办结","dataKey":"problem_number_one","style":{"barWidth":14,"itemStyle":{"color":{"colorStops":[{"offset":0.0045045045045045045,"color":"rgba(244,220,0,0.54)"},{"offset":1,"color":"rgba(255,245,153,1)"}]},"barBorderColor":"rgba(255, 245, 153, 1)","borderRadius":1,"barBorderWidth":1}}}]}, 
 },
},
tColx0x1x1x0x1: {
defaultStyle: {
            default: {"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"},
            
            },
 default: { 
 
span:12,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100px","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"}}}, 
 },
},
tChartPieDoughnutDatax0x1x1x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"322px","position":"unset","left":"752px","top":"155px","color":"","animationName":""},
            
            },
 default: { 
 
data:[{"problem_type":"0002","problem_type_name":"收复日本","total_number":1}],
alias:{"value":"total_number","name":"problem_type_name"},
unit:"件",
innerText:"",
radius:["64%","85%"],
separation:{"width":2},
shadowRadius:["50%","98%"],
shadowStyle:{"color":"rgba(83, 189, 255, 0.1)","opacity":1},
showInner:true,
showList:true,
listStyle:{"align":"right","value":true,"fontSize":14,"iconSize":12,"col":1},
options: computed(() => _.merge({}, activeChartThemeOptions.value, {"legend":{"show":false},"color":["#2FBFF7","#FF632F","#F4DC00","#89D137","#8d98b3","#e5cf0d","#97b552","#95706d","#dc69aa","#07a2a4","#9a7fd1","#588dd5","#f5994e","#c05050","#59678c","#c9ab00","#7eb00a","#6f5553","#c14089"],"innerSeries":{"itemStyle":{"color":" rgba(1, 14, 21, 0.5)"}}})),
cStyle:{"wrapper":{"default":{"width":"100%","height":"322px","position":"unset","left":"752px","top":"155px","color":"","animationName":""}},"innerText":{"default":{"color":"#fff"}},"legendItem":{"default":{"width":"160PX","height":"50PX"}},"legendName":{"default":{"color":"#B7E3FF","fontSize":"14PX"}},"legendValue":{"default":{"color":"#fff","fontSize":"14PX"}},"chart":{"default":{"width":"241px"}},"legendUnit":{"default":{"fontSize":14,"color":"rgba(255, 255, 255, 0.8)"}},"emptyText":{"default":{"fontSize":"var(--text-size-14)","color":"var(--t-white)"}}},
innerStyle:{"numberFontsize":22,"numberColor":"#fff","numberFontWeight":"normal","align":"top","textColor":"#fff","textFontSize":22,"unitFontSize":14,"unitColor":"#fff"},
showCenterTime:2000, 
 },
},
tColx0x1x2: {
defaultStyle: {
            default: {"width":"100%","height":"40px","display":"flex","justifyContent":"left","alignItems":"start","position":"relative","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"40px","display":"flex","justifyContent":"left","alignItems":"start","position":"relative","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tComponentx0x1x2x0: {
defaultStyle: {
            default: {"width":"98%","height":"34px","margin":"0 auto","position":"absolute","left":"0px","top":"0px","animationName":""},
            
            },
 default: { 
 
name:"dialogTitleComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"98%","height":"34px","margin":"0 auto","position":"absolute","left":"0px","top":"0px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/dialogTitle",
componentName:"dialogTitleComponent",
pageId:"051aca1b22bc4dbeb1baf06b72818d98",
pageCode:"dialogTitle", 
 },
},
tTextUnitx0x1x2x1: {
defaultStyle: {
            default: {"width":"auto","height":"auto","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"absolute","left":"0px","top":"0px","zIndex":999,"paddingLeft":"60px","paddingTop":"9px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"absolute","left":"0px","top":"0px","zIndex":999,"paddingLeft":"60px","paddingTop":"9px","animationName":""}},"unit":{"default":{"fontSize":"17px","fontFamily":"方正综艺","lineHeight":"20px"}},"text":{"default":{"lineHeight":"20px","fontSize":"17px"}}},
content:"任务详情",
unit:"",
showOverflowTooltip:true, 
 },
},
tColx0x1x3: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"left","alignItems":"center","paddingLeft":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"left","alignItems":"center","paddingLeft":"10px"}}}, 
 },
},
tTextCommonx0x1x3x0: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px"},
            
            },
 default: { 
 
label:"行政区域",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px"}}}, 
 },
},
tSelectx0x1x3x1: {
defaultStyle: {
            default: {"width":"268px","height":"32px","fontSize":"14px","color":"var(--business-white)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","position":"unset","left":"179px","top":"514px"},
            
            },
 default: { 
 
activeValue:"",
options:[{"region_name":"全部","region_code":""},{"key_region_code":"3d0203a9-bcd5-4bfb-8eb6-e4310ddfb1f6","region_code":"350700000000","point_code":"350700","region_name":"南平市","parent_region_code":"350000000000","province_code":"350000000000","city_code":"350700000000","county_code":"350700000000","region_allname":"福建省\\南平市","area_code":"b0009","longitude":"118.144","latitude":"27.3391","tree_path":"福建省$南平市$350000000000$350700000000","version":"201903","short_name":"南平市","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"NPS","region_level":"3","town_code":"350700000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"8","REGION_TYPE":""},{"key_region_code":"a7ab9c49-d105-442f-8e41-72b11e6ec433","region_code":"350701000000","point_code":"350701","region_name":"市辖区","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350701000000","region_allname":"福建省\\南平市\\市辖区","area_code":"b0020","longitude":"","latitude":"","tree_path":"福建省$南平市$市辖区$350000000000$350700000000$350701000000","version":"201903","short_name":"市辖区","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SXQ","region_level":"4","town_code":"350701000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":""},{"key_region_code":"946391da-8793-4626-9690-4efabf85ef3c","region_code":"350702000000","point_code":"350702","region_name":"延平区","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350702000000","region_allname":"福建省\\南平市\\延平区","area_code":"b0020","longitude":"118.245","latitude":"26.5876","tree_path":"福建省$南平市$延平区$350000000000$350700000000$350702000000","version":"201903","short_name":"延平区","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"YPQ","region_level":"4","town_code":"350702000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":""},{"key_region_code":"b4af36a1-c1e4-44ec-a084-24b23f466de1","region_code":"350703000000","point_code":"350703","region_name":"建阳区","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350703000000","region_allname":"福建省\\南平市\\建阳区","area_code":"","longitude":"118.057","latitude":"27.4071","tree_path":"福建省$南平市$建阳区$350000000000$350700000000$350703000000","version":"201903","short_name":"","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"JYQ","region_level":"4","town_code":"350703000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"},{"key_region_code":"1e470806-5a9f-45be-bf12-b029ad001389","region_code":"350721000000","point_code":"350721","region_name":"顺昌县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350721000000","region_allname":"福建省\\南平市\\顺昌县","area_code":"b0020","longitude":"117.864","latitude":"26.9063","tree_path":"福建省$南平市$顺昌县$350000000000$350700000000$350721000000","version":"201903","short_name":"顺昌县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SCX","region_level":"4","town_code":"350721000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"6422a664-1a42-46a5-8a36-89da79af9db6","region_code":"350722000000","point_code":"350722","region_name":"浦城县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350722000000","region_allname":"福建省\\南平市\\浦城县","area_code":"b0020","longitude":"118.514","latitude":"27.941","tree_path":"福建省$南平市$浦城县$350000000000$350700000000$350722000000","version":"201903","short_name":"浦城县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"PCX","region_level":"4","town_code":"350722000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"8cda87ed-5186-4027-b2fc-5fe86e0dc95d","region_code":"350723000000","point_code":"350723","region_name":"光泽县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350723000000","region_allname":"福建省\\南平市\\光泽县","area_code":"b0020","longitude":"117.344","latitude":"27.6537","tree_path":"福建省$南平市$光泽县$350000000000$350700000000$350723000000","version":"201903","short_name":"光泽县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"GZX","region_level":"4","town_code":"350723000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"28d7d0c9-2a99-4a7b-94ab-382398fd8f4d","region_code":"350724000000","point_code":"350724","region_name":"松溪县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350724000000","region_allname":"福建省\\南平市\\松溪县","area_code":"b0020","longitude":"118.755","latitude":"27.6088","tree_path":"福建省$南平市$松溪县$350000000000$350700000000$350724000000","version":"201903","short_name":"松溪县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SXX","region_level":"4","town_code":"350724000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"5d14174e-2a82-46bb-bf89-0a27d0166ccf","region_code":"350725000000","point_code":"350725","region_name":"政和县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350725000000","region_allname":"福建省\\南平市\\政和县","area_code":"b0020","longitude":"118.965","latitude":"27.3216","tree_path":"福建省$南平市$政和县$350000000000$350700000000$350725000000","version":"201903","short_name":"政和县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"ZHX","region_level":"4","town_code":"350725000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"c4a061f7-1d47-4328-878e-bdec912bcae8","region_code":"350781000000","point_code":"350781","region_name":"邵武市","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350781000000","region_allname":"福建省\\南平市\\邵武市","area_code":"b0020","longitude":"117.47","latitude":"27.2338","tree_path":"福建省$南平市$邵武市$350000000000$350700000000$350781000000","version":"201903","short_name":"邵武市","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SWS","region_level":"4","town_code":"350781000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"},{"key_region_code":"47f74a7f-3425-4867-b45f-ec0e2a1ea4d9","region_code":"350782000000","point_code":"350782","region_name":"武夷山市","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350782000000","region_allname":"福建省\\南平市\\武夷山市","area_code":"b0020","longitude":"118.002","latitude":"27.7451","tree_path":"福建省$南平市$武夷山市$350000000000$350700000000$350782000000","version":"201903","short_name":"武夷山市","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"WYSS","region_level":"4","town_code":"350782000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"},{"key_region_code":"9bb7bf15-d8c7-4088-a3ca-ce6ac35a9a63","region_code":"350783000000","point_code":"350783","region_name":"建瓯市","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350783000000","region_allname":"福建省\\南平市\\建瓯市","area_code":"b0020","longitude":"118.472","latitude":"27.0439","tree_path":"福建省$南平市$建瓯市$350000000000$350700000000$350783000000","version":"201903","short_name":"建瓯市","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"JOS","region_level":"4","town_code":"350783000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"}],
alias:{"label":"region_name","value":"region_code","disabled":"disabled"},
multiple:false,
placeholder:"请选择",
clearable:false,
disabled:false,
name:"",
autocomplete:"off",
filterable:false,
'no-match-text':"无匹配数据",
'no-data-text':"无数据",
cStyle:{"wrapper":{"default":{"width":"268px","height":"32px","fontSize":"14px","color":"var(--business-white)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","position":"unset","left":"179px","top":"514px"},"hover":{"borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--t-select-fill-bg-hover)","borderLeft":"1px solid var(--business-select-border-hover)","borderTop":"1px solid var(--business-select-border-hover)","borderRight":"1px solid var(--business-select-border-hover)","borderBottom":"1px solid var(--business-select-border-hover)"},"focus":{"borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--t-select-fill-bg-hover)","borderLeft":"1px solid var(--business-select-border-hover)","borderTop":"1px solid var(--business-select-border-hover)","borderRight":"1px solid var(--business-select-border-hover)","borderBottom":"1px solid var(--business-select-border-hover)","box-shadow":"var(--business-select-shadow) 0px 0px 0px 2px "}},"placeholder":{"default":{"color":"#fff"}},"arrow":{"default":{"color":"rgba(255, 255, 255, 0.9)","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","marginLeft":"0px","right":"0","position":"relative","left":"7px"}},"dropdownArrow":{"default":{"backgroundColor":"rgba(69, 87, 163, 0)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}},"dropdownWrapper":{"default":{"backgroundColor":"var(--business-select-drop-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"6px","borderTopRightRadius":"6px","borderBottomLeftRadius":"6px","borderBottomRightRadius":"6px","width":"268px","paddingLeft":"6px","paddingRight":"6px"}},"dropdownItem":{"default":{"fontSize":"14px","color":"rgba(255, 255, 255, 0.9)","height":"28px","lineHeight":"28px","width":"254px","marginBottom":"4px","paddingLeft":"8px","paddingRight":"8px"},"hover":{"color":"#fff","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"active":{"color":"var(--business-text-hover)","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"disabledWrapper":{"default":{"borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}},
scrollbarThumbColor:"rgb(193,193,193)",
scrollbarTrackColor:"rgb(241,241,241)",
scrollbarWidth:"6px",
data:[{"REGION_NAME":"全部","REGION_CODE":""}], 
 },
},
tTextCommonx0x1x3x2: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"492px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px","marginLeft":"40px"},
            
            },
 default: { 
 
label:"污染类型",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"492px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px","marginLeft":"40px"}}}, 
 },
},
tSelectx0x1x3x3: {
defaultStyle: {
            default: {"width":"268px","height":"32px","fontSize":"14px","color":"var(--t-text)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","animationName":"","position":"unset","left":"632px","top":"514px"},
            
            },
 default: { 
 
activeValue:"",
options:[{"problem_type_name":"全部","problem_type":""},{"problem_type":"W003","problem_type_name":"大气","total_number":"58"},{"problem_type":"W002","problem_type_name":"水","total_number":"41"},{"problem_type":"W004","problem_type_name":"噪声","total_number":"30"},{"problem_type":"W001","problem_type_name":"生态破坏","total_number":"15"},{"problem_type":"W005","problem_type_name":"其他","total_number":"11"}],
alias:{"label":"problem_type_name","value":"problem_type","disabled":"disabled"},
multiple:false,
placeholder:"请选择",
clearable:false,
disabled:false,
name:"",
autocomplete:"off",
filterable:false,
'no-match-text':"无匹配数据",
'no-data-text':"无数据",
cStyle:{"wrapper":{"default":{"width":"268px","height":"32px","fontSize":"14px","color":"var(--t-text)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","animationName":"","position":"unset","left":"632px","top":"514px"},"hover":{"borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--t-select-fill-bg-hover)","borderLeft":"1px solid var(--business-select-border-hover)","borderTop":"1px solid var(--business-select-border-hover)","borderRight":"1px solid var(--business-select-border-hover)","borderBottom":"1px solid var(--business-select-border-hover)"},"focus":{"borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","backgroundColor":"var(--t-select-fill-bg-hover)","borderLeft":"1px solid var(--business-select-border-hover)","borderTop":"1px solid var(--business-select-border-hover)","borderRight":"1px solid var(--business-select-border-hover)","borderBottom":"1px solid var(--business-select-border-hover)","box-shadow":"var(--business-select-shadow) 0px 0px 0px 2px "}},"placeholder":{"default":{"color":"var(--t-text)"}},"arrow":{"default":{"color":"var(--t-text)","-webkit-mask-image":"","backgroundRepeat":"","-webkit-mask-repeat":"","backgroundSize":"","-webkit-mask-size":"","backgroundPosition":"","-webkit-mask-position":"","marginLeft":"0px","right":"0","position":"relative","left":"7px"}},"dropdownArrow":{"default":{"backgroundColor":"rgba(69, 87, 163, 0)","borderLeft":"0px none rgb(23,62,228)","borderTop":"0px none rgb(23,62,228)","borderRight":"0px none rgb(23,62,228)","borderBottom":"0px none rgb(23,62,228)"}},"dropdownWrapper":{"default":{"backgroundColor":"var(--business-select-drop-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"6px","borderTopRightRadius":"6px","borderBottomLeftRadius":"6px","borderBottomRightRadius":"6px","width":"268px","paddingLeft":"6px","paddingRight":"6px"}},"dropdownItem":{"default":{"fontSize":"14px","color":"var(--t-text)","height":"28px","lineHeight":"28px","width":"254px","marginBottom":"4px","paddingLeft":"8px","paddingRight":"8px"},"hover":{"color":"var(--t-text)","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"active":{"color":"var(--business-theme)","backgroundColor":"var(--business-select-item-bg)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"disabledWrapper":{"default":{"borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px"}}},
scrollbarThumbColor:"rgb(193,193,193)",
scrollbarTrackColor:"rgb(241,241,241)",
scrollbarWidth:"6px", 
 },
},
tColx0x1x4: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"10px","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"10px","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tTablex0x1x4x0: {
defaultStyle: {
            default: {"width":"100%","height":"140px","position":"unset","left":"37px","top":"573px","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","animationName":"","--el-text-color-secondary":"var(--business-show-bg60)"},
            
            },
 default: { 
 
height:"240px",
stripe:true,
border:false,
autoScroll:"null",
speed:6,
columns:[{"label":"序号","key":"number","align":"center","operationList":[],"stateList":[{"name":"true","fontStyle":{"color":"","fontSize":"","fontWeight":"normal","padding":"","margin":"","width":"","height":"","lineHeight":"","borderRadius":"","borderWidth":"0PX","borderStyle":"solid","background":"","backgroundImage":"","backgroundSize":"100%"},"imageStyle":{"backgroundImage":"var(--business-position)","marginRight":"","borderRadius":"","width":"14PX","height":"16PX"},"cellStyle":{"background":""}},{"name":"false","fontStyle":{"color":"","fontSize":"","fontWeight":"normal","padding":"","margin":"","width":"","height":"","lineHeight":"","borderRadius":"","borderWidth":"0PX","borderStyle":"solid","background":"","backgroundImage":"","backgroundSize":"100%"},"imageStyle":{"backgroundImage":"assets/images/2024-12-16/d38cb22aa4624c52888764962d9eb259.svg","marginRight":"","borderRadius":"","width":"14PX","height":"16PX"},"cellStyle":{"background":""}}],"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"0","vertical-align":"-3px"},"fontStyle":{"padding":"","background":""}},"width":"50px","type":"default","stateKey":"iconStatus"},{"label":"行政区域","type":"default","key":"region_name","stateKey":"","width":"120px","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"0 2px","padding":"","fontWeight":"normal","fontSize":"14PX"}}},{"label":"交办问题基本情况","type":"default","key":"problem_content","stateKey":"","width":"auto","minWidth":"","align":"left","headerAlign":"center","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"display":"block","margin":"4px 0 0 0","padding":"","fontWeight":"normal","fontSize":"14PX","color":"rgba(255, 255, 255, 1)"}},"stateList":[]},{"label":"污染类型","type":"default","key":"problem_type_name","stateKey":"","width":"100px","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":false,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"4px 0 0 0","padding":"","fontWeight":"normal","fontSize":"14PX","color":"var(--t-white)"}},"stateList":[],"fixed":false,"operationList":[]},{"label":"是否办结","type":"default","key":"finish_status_name","stateKey":"","width":"100px","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":false,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"4px 0 0 0","padding":"","fontWeight":"normal","fontSize":"14PX","color":"var(--t-white)"}},"stateList":[],"fixed":false,"operationList":[]}],
data:[{"number":1,"pkid":"2025_2_2_00062","problem_name":"1.建阳下水南财富广场早上6-9时，垃圾清运车噪声扰民；途径长途客车喇叭噪声扰民。2.建阳环保局对面公园河边排污口长年堵塞，污水外溢。","problem_content":"1.建阳下水南财富广场早上6-9时，垃圾清运车噪声扰民；途径长途客车喇叭噪声扰民。2.建阳环保局对面公园河边排污口长年堵塞，污水外溢。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00278","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":2,"pkid":"2025_2_2_00067","problem_name":"1.福建力鹏羽绒制品有限公司不定期排放羽绒洗涤水，腥臭刺鼻；生化池等治污设施沦为摆设。2.福建诚安蓝盾实业有限公司经常排放“油漆排放物”，空气存在明显异味。3.福建远翔新材料股份有限公司常年排放大量酸碱性白色浑浊污水，间断性排放大量淤泥状污水；污水出口未安装监控探头，脱硝设施未运行，厂区内部自来水厂无配套污水处理设施。","problem_content":"1.福建力鹏羽绒制品有限公司不定期排放羽绒洗涤水，腥臭刺鼻；生化池等治污设施沦为摆设。2.福建诚安蓝盾实业有限公司经常排放“油漆排放物”，空气存在明显异味。3.福建远翔新材料股份有限公司常年排放大量酸碱性白色浑浊污水，间断性排放大量淤泥状污水；污水出口未安装监控探头，脱硝设施未运行，厂区内部自来水厂无配套污水处理设施。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00283","zg_sszt":"邵武","zg_company":"邵武","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350781000000","region_name":"邵武市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":3,"pkid":"2025_2_2_00105","problem_name":"1.荣华山工业园区皮革厂生产臭气无序排放，秋冬季节臭气扩散至下风向城区，影响居民生活。2.怡源西区附近经常闻到养猪场（位于西岩山与吕处坞交接处）猪粪臭气。","problem_content":"1.荣华山工业园区皮革厂生产臭气无序排放，秋冬季节臭气扩散至下风向城区，影响居民生活。2.怡源西区附近经常闻到养猪场（位于西岩山与吕处坞交接处）猪粪臭气。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00321","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":4,"pkid":"2025_2_2_00084","problem_name":"1、建瓯市竹海商贸城D区环城路，过往车辆多，交通噪声扰民。2、建瓯市竹海商贸城D区马路对面星际酒吧，夜间营业噪声扰民。","problem_content":"1、建瓯市竹海商贸城D区环城路，过往车辆多，交通噪声扰民。2、建瓯市竹海商贸城D区马路对面星际酒吧，夜间营业噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00300","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W005","problem_type_name":"其他","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":5,"pkid":"2025_2_2_00114","problem_name":"1）浦城县石陂镇申明村污水处理厂污水直排河里；2)石陂镇申明村污水处理厂附近路边5亩地，垃圾长期堆放，无人清理。","problem_content":"1）浦城县石陂镇申明村污水处理厂污水直排河里；2)石陂镇申明村污水处理厂附近路边5亩地，垃圾长期堆放，无人清理。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00330","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003,W004","problem_type_name":"大气,噪声","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":6,"pkid":"2025_2_2_00087","problem_name":"2019年曾向中央督察组反映建瓯市东游镇党口村洗沙场破坏河道、影响生产的问题，目前该洗沙场已整改关闭，但河道仍未恢复，影响村民农业生产。","problem_content":"2019年曾向中央督察组反映建瓯市东游镇党口村洗沙场破坏河道、影响生产的问题，目前该洗沙场已整改关闭，但河道仍未恢复，影响村民农业生产。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00303","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W001,W002","problem_type_name":"生态破坏,水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":7,"pkid":"2025_2_2_00035","problem_name":"2020年9月24日向延平生态环境局举报南平市恒富纸业有限公司废水直排闽江，烟囱排放黑烟。延平生态环境局回复已立案，但该公司仍在生产，投诉人对延平生态环境局办理进度存在质疑，并希望得到回复。","problem_content":"2020年9月24日向延平生态环境局举报南平市恒富纸业有限公司废水直排闽江，烟囱排放黑烟。延平生态环境局回复已立案，但该公司仍在生产，投诉人对延平生态环境局办理进度存在质疑，并希望得到回复。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00251","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":8,"pkid":"2025_2_2_00034","problem_name":"下午3-4点左右，延平区水东街道美众针织厂厂区1号值班室附近经常出现难闻刺鼻气味，影响厂区住户。","problem_content":"下午3-4点左右，延平区水东街道美众针织厂厂区1号值班室附近经常出现难闻刺鼻气味，影响厂区住户。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00250","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W002,W003","problem_type_name":"水,大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":9,"pkid":"2025_2_2_00112","problem_name":"东正炭业公司污染环境，受污染空气和水体影响南岸、葛墩、歧山等周边村庄村民生产生活。","problem_content":"东正炭业公司污染环境，受污染空气和水体影响南岸、葛墩、歧山等周边村庄村民生产生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00328","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W005","problem_type_name":"其他","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":10,"pkid":"2025_2_2_00107","problem_name":"东正炭业公司污染环境，受污染空气和水体影响南岸、葛墩、歧山等周边村庄村民生产生活。2010年起村民不断向石陂镇政府和县环保局上访投诉，问题至今未解决。","problem_content":"东正炭业公司污染环境，受污染空气和水体影响南岸、葛墩、歧山等周边村庄村民生产生活。2010年起村民不断向石陂镇政府和县环保局上访投诉，问题至今未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00323","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":11,"pkid":"2025_2_2_00031","problem_name":"位于延平区马坑路148号的串意十足烧烤店夜晚通宵占道经营，油烟乱排，噪声扰民，严重影响周边居民休息。曾多次向110、生态环境局、居委会反映，效果甚微；中央督察期间也曾反映问题，但烧烤店仅暂停关闭几天。投诉人希望彻底关闭这家店或责令搬迁。","problem_content":"位于延平区马坑路148号的串意十足烧烤店夜晚通宵占道经营，油烟乱排，噪声扰民，严重影响周边居民休息。曾多次向110、生态环境局、居委会反映，效果甚微；中央督察期间也曾反映问题，但烧烤店仅暂停关闭几天。投诉人希望彻底关闭这家店或责令搬迁。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00247","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":12,"pkid":"2025_2_2_00125","problem_name":"位于政和石屯镇马面村的第二污水处理厂，污水未经处理直排河道，污水呈现黑色。","problem_content":"位于政和石屯镇马面村的第二污水处理厂，污水未经处理直排河道，污水呈现黑色。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00341","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":13,"pkid":"2025_2_2_00130","problem_name":"位于政和石屯镇马面村第二污水处理厂，污水未经处理，直排周边河流。","problem_content":"位于政和石屯镇马面村第二污水处理厂，污水未经处理，直排周边河流。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00346","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":14,"pkid":"2025_2_2_00094","problem_name":"农商小区与冠达山庄之间（农山北路）建筑施工噪声扰民、存在扬尘污染。","problem_content":"农商小区与冠达山庄之间（农山北路）建筑施工噪声扰民、存在扬尘污染。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00310","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W002,W003,W004","problem_type_name":"水,大气,噪声","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":15,"pkid":"2025_2_2_00033","problem_name":"凌晨1-3点左右，渔民在剑州大桥市标附近至教师公寓区间开船捕鱼，鱼船马达噪声扰民。","problem_content":"凌晨1-3点左右，渔民在剑州大桥市标附近至教师公寓区间开船捕鱼，鱼船马达噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00249","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":16,"pkid":"2025_2_2_00103","problem_name":"制砖厂生产烧煤，气味扰民。","problem_content":"制砖厂生产烧煤，气味扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00319","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":17,"pkid":"2025_2_2_00124","problem_name":"北大路老地方烧烤店每天晚上营业时间直排油烟，气味影响周边居民的生活。曾投诉过12345市民投诉热线转住建未受理。","problem_content":"北大路老地方烧烤店每天晚上营业时间直排油烟，气味影响周边居民的生活。曾投诉过12345市民投诉热线转住建未受理。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00340","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":18,"pkid":"2025_2_2_00038","problem_name":"南平市万源丰纸制业有限公司常年偷排生产污水，仅少量污水进入污水池处理，总厂进水量和出水量不匹配。投诉人称若将1~7个车间到厂区污水处理池管道堵住，生产污水仍不会溢出（已从暗管排放）。投诉人称各车间暗管主要分布在厂外村庄道路下挖1~3米左右。","problem_content":"南平市万源丰纸制业有限公司常年偷排生产污水，仅少量污水进入污水池处理，总厂进水量和出水量不匹配。投诉人称若将1~7个车间到厂区污水处理池管道堵住，生产污水仍不会溢出（已从暗管排放）。投诉人称各车间暗管主要分布在厂外村庄道路下挖1~3米左右。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00254","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":19,"pkid":"2025_2_2_00042","problem_name":"南平市水利局纵容延平砂霸以一证多户形式，盗采超采闽江河沙，囤积砂石，垄断砂石市场，哄抬砂价。","problem_content":"南平市水利局纵容延平砂霸以一证多户形式，盗采超采闽江河沙，囤积砂石，垄断砂石市场，哄抬砂价。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00258","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":20,"pkid":"2025_2_2_00077","problem_name":"南雅镇黄园村建瓯市莲花生态养殖场存在养殖废水污染问题。","problem_content":"南雅镇黄园村建瓯市莲花生态养殖场存在养殖废水污染问题。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00293","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W002,W003","problem_type_name":"水,大气","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":21,"pkid":"2025_2_2_00073","problem_name":"反映建瓯丰乐园区有人长期电鱼。","problem_content":"反映建瓯丰乐园区有人长期电鱼。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00289","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W002,W005","problem_type_name":"水,其他","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":22,"pkid":"2025_2_2_00037","problem_name":"延平区316国道旁建发集团夜间施工，噪声扰民。","problem_content":"延平区316国道旁建发集团夜间施工，噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00253","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":23,"pkid":"2025_2_2_00029","problem_name":"延平区三元路广宇新城2#楼一层均为餐馆，油烟直排，影响居民生活。","problem_content":"延平区三元路广宇新城2#楼一层均为餐馆，油烟直排，影响居民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00245","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":24,"pkid":"2025_2_2_00044","problem_name":"延平区南山镇多家养猪场长年臭气污染，导致南山镇林场上万亩树木死亡。","problem_content":"延平区南山镇多家养猪场长年臭气污染，导致南山镇林场上万亩树木死亡。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00260","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W002,W003","problem_type_name":"水,大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":25,"pkid":"2025_2_2_00030","problem_name":"延平区大横镇埂埕村天富化工厂，厂址建于饮用水源二级保护区内，经过205国道附近，可闻到臭气。曾向当地政府和环保部门反映，回复该厂具备相关手续。","problem_content":"延平区大横镇埂埕村天富化工厂，厂址建于饮用水源二级保护区内，经过205国道附近，可闻到臭气。曾向当地政府和环保部门反映，回复该厂具备相关手续。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00246","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003,W004","problem_type_name":"大气,噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":26,"pkid":"2025_2_2_00039","problem_name":"延平区大横镇大横奶牛厂，把牛粪堆在高速路边，臭气扰民。","problem_content":"延平区大横镇大横奶牛厂，把牛粪堆在高速路边，臭气扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00255","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":27,"pkid":"2025_2_2_00046","problem_name":"延平区来舟镇开发区元力化工在生产活性炭过程中将未经处理的废水直排，污染地下水，来舟镇建设工业路79号水井受到影响，影响周边居民生活。","problem_content":"延平区来舟镇开发区元力化工在生产活性炭过程中将未经处理的废水直排，污染地下水，来舟镇建设工业路79号水井受到影响，影响周边居民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00262","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":28,"pkid":"2025_2_2_00045","problem_name":"延平区梅山街道739号供销综合楼粮顺大厦边上的化粪池水外流，流经居民住宅，臭气扰民。","problem_content":"延平区梅山街道739号供销综合楼粮顺大厦边上的化粪池水外流，流经居民住宅，臭气扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00261","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":29,"pkid":"2025_2_2_00024","problem_name":"延平区水东桥往南平纸厂方向300米方向（明翠阁正对面），有不明黄色脏水排出。多次投诉，经常不定时排放。投诉人表示投诉时仍然在排放。","problem_content":"延平区水东桥往南平纸厂方向300米方向（明翠阁正对面），有不明黄色脏水排出。多次投诉，经常不定时排放。投诉人表示投诉时仍然在排放。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00240","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":30,"pkid":"2025_2_2_00043","problem_name":"延平区江景天城三山柏悦酒店空调外机存在噪声扰民现象，曾向有关部门反映过，但整改效果不理想。","problem_content":"延平区江景天城三山柏悦酒店空调外机存在噪声扰民现象，曾向有关部门反映过，但整改效果不理想。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00259","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003,W001","problem_type_name":"大气,生态破坏","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":31,"pkid":"2025_2_2_00026","problem_name":"延平区火车站新大桥一直到中野大厦之间河边，多人长期种地，施肥时臭气扰民。投诉人反映向当地居委会反映未解决。","problem_content":"延平区火车站新大桥一直到中野大厦之间河边，多人长期种地，施肥时臭气扰民。投诉人反映向当地居委会反映未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00242","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":32,"pkid":"2025_2_2_00041","problem_name":"延平区炉下镇斜溪村小溪和闽江河交界处，夜间（晚上7点至次日早晨5点之间）河里经常飘来臭气（猪粪鸭粪的味道），影响村民生活。","problem_content":"延平区炉下镇斜溪村小溪和闽江河交界处，夜间（晚上7点至次日早晨5点之间）河里经常飘来臭气（猪粪鸭粪的味道），影响村民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00257","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":33,"pkid":"2025_2_2_00040","problem_name":"延平区炉下镇洋洧村国道（以前公路局）旁边破布加工厂，污水流出来很臭，影响周边村民生活。","problem_content":"延平区炉下镇洋洧村国道（以前公路局）旁边破布加工厂，污水流出来很臭，影响周边村民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00256","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":34,"pkid":"2025_2_2_00036","problem_name":"延平区赤门乡尤山村石矿厂（长期停产，今年8月重新启用）位于乡镇饮用水源上方，开采切割时加药，影响当地饮用水源。","problem_content":"延平区赤门乡尤山村石矿厂（长期停产，今年8月重新启用）位于乡镇饮用水源上方，开采切割时加药，影响当地饮用水源。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00252","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":35,"pkid":"2025_2_2_00027","problem_name":"延平区赤门乡往茶洋方向一公里非法加工沙石料，污水乱排。","problem_content":"延平区赤门乡往茶洋方向一公里非法加工沙石料，污水乱排。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00243","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":36,"pkid":"2025_2_2_00048","problem_name":"延平区金福名苑6号楼203室噪声、油烟扰民；厨余垃圾随意倾倒在楼道。","problem_content":"延平区金福名苑6号楼203室噪声、油烟扰民；厨余垃圾随意倾倒在楼道。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00264","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":37,"pkid":"2025_2_2_00047","problem_name":"延平星光社区星光超市与山园果业生鲜超市营业期间使用高音喇叭，噪声扰民。","problem_content":"延平星光社区星光超市与山园果业生鲜超市营业期间使用高音喇叭，噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00263","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004,W003,W005","problem_type_name":"噪声,大气,其他","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":38,"pkid":"2025_2_2_00099","problem_name":"建瓯宏业家园4号楼牛大哥餐饮店制作牛骨汤时气味难闻，影响周边居民生活。","problem_content":"建瓯宏业家园4号楼牛大哥餐饮店制作牛骨汤时气味难闻，影响周边居民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00315","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":39,"pkid":"2025_2_2_00098","problem_name":"建瓯小松镇中心小学附近交易亭，集市噪声扰民，运菜车尾气大，集市交易结束后垃圾无人清理。","problem_content":"建瓯小松镇中心小学附近交易亭，集市噪声扰民，运菜车尾气大，集市交易结束后垃圾无人清理。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00314","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":40,"pkid":"2025_2_2_00085","problem_name":"建瓯川石乡省道边有一家废旧轮胎冶炼点，长期非法冶炼，污染环境，老百姓苦不堪言。","problem_content":"建瓯川石乡省道边有一家废旧轮胎冶炼点，长期非法冶炼，污染环境，老百姓苦不堪言。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00301","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":41,"pkid":"2025_2_2_00081","problem_name":"建瓯市东峰镇政府大肆发展养猪、养牛蛙、养红虫等项目，严重污染环境，导致村民每天都喝“污水”。","problem_content":"建瓯市东峰镇政府大肆发展养猪、养牛蛙、养红虫等项目，严重污染环境，导致村民每天都喝“污水”。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00297","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":42,"pkid":"2025_2_2_00079","problem_name":"建瓯市东游村和顺阳交界处马鞍水电站附近，有几家工厂夜晚生产臭气扰民，烟尘严重。周边还有养鸡养鸭，污水直排河道。","problem_content":"建瓯市东游村和顺阳交界处马鞍水电站附近，有几家工厂夜晚生产臭气扰民，烟尘严重。周边还有养鸡养鸭，污水直排河道。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00295","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W004,W003","problem_type_name":"噪声,大气","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":43,"pkid":"2025_2_2_00096","problem_name":"建瓯市南雅镇白水源村新瑞食品厂生产化工产品，废气影响周边环境。","problem_content":"建瓯市南雅镇白水源村新瑞食品厂生产化工产品，废气影响周边环境。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00312","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":44,"pkid":"2025_2_2_00095","problem_name":"建瓯市川石乡凤冠砂场占用农田，污水直排，还存在噪声和粉尘污染。","problem_content":"建瓯市川石乡凤冠砂场占用农田，污水直排，还存在噪声和粉尘污染。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00311","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":45,"pkid":"2025_2_2_00082","problem_name":"建瓯市川石乡桔园（友谊新村）去年开始每晚均能闻到臭气（疑似焚烧塑料和垃圾的气味、猪粪的气味），臭气来源不明。","problem_content":"建瓯市川石乡桔园（友谊新村）去年开始每晚均能闻到臭气（疑似焚烧塑料和垃圾的气味、猪粪的气味），臭气来源不明。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00298","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":46,"pkid":"2025_2_2_00088","problem_name":"建瓯市徐墩镇岭头村上游树木砍伐过界，水土流失严重；有十几家养猪场，污水呈现绿色，臭味严重；非法捞沙，沙子藏在高速汉板桥下面。投诉人反映现场检查人员检查点位错误，要求重新核查。","problem_content":"建瓯市徐墩镇岭头村上游树木砍伐过界，水土流失严重；有十几家养猪场，污水呈现绿色，臭味严重；非法捞沙，沙子藏在高速汉板桥下面。投诉人反映现场检查人员检查点位错误，要求重新核查。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00304","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":47,"pkid":"2025_2_2_00089","problem_name":"建瓯市房道镇生活污水直排，河水很臭（黑色），受污染河水流到下游顺昌县高阳乡，影响村民生活。","problem_content":"建瓯市房道镇生活污水直排，河水很臭（黑色），受污染河水流到下游顺昌县高阳乡，影响村民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00305","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003","problem_type_name":"大气 ","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":48,"pkid":"2025_2_2_00093","problem_name":"建瓯市水岸蓝桥旁中晟华庭建筑工地，正常施工期间打桩声影响居民（孩子）休息。希望有关部门帮忙协调，尽量错开白天孩子在家时间，等到孩子上学后再施工。","problem_content":"建瓯市水岸蓝桥旁中晟华庭建筑工地，正常施工期间打桩声影响居民（孩子）休息。希望有关部门帮忙协调，尽量错开白天孩子在家时间，等到孩子上学后再施工。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00309","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W004,W003","problem_type_name":"噪声,大气","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":49,"pkid":"2025_2_2_00080","problem_name":"建瓯市水西汽车站清醒酒吧每晚半夜播放DJ音乐，噪声扰民；烧烤油烟污染严重，油烟机噪声很大。曾通过12369等反映，处理当天效果较好，第二天问题依旧存在。","problem_content":"建瓯市水西汽车站清醒酒吧每晚半夜播放DJ音乐，噪声扰民；烧烤油烟污染严重，油烟机噪声很大。曾通过12369等反映，处理当天效果较好，第二天问题依旧存在。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00296","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":50,"pkid":"2025_2_2_00083","problem_name":"建瓯市竹海商贸城原属于小区的道路现改成环城路，过往车辆多，交通噪声扰民。","problem_content":"建瓯市竹海商贸城原属于小区的道路现改成环城路，过往车辆多，交通噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00299","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":51,"pkid":"2025_2_2_00078","problem_name":"建瓯市龙村乡周厝巷1号有人养猪，粪污乱排，臭气扰民。已向当地生态部门反映，目前仍未处理。","problem_content":"建瓯市龙村乡周厝巷1号有人养猪，粪污乱排，臭气扰民。已向当地生态部门反映，目前仍未处理。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00294","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":52,"pkid":"2025_2_2_00086","problem_name":"建瓯松溪流域慈口村段非法采砂长期存在，屡禁不止，生态破坏严重。","problem_content":"建瓯松溪流域慈口村段非法采砂长期存在，屡禁不止，生态破坏严重。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00302","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":53,"pkid":"2025_2_2_00090","problem_name":"建瓯水岸蓝桥旁芝星活性炭厂排放浓烟（傍晚5点特别明显），烟气呈黄白色，周边居民阳台经常覆盖黑灰色粉尘；排放的废气有轮胎烧焦刺鼻气味，影响周边居民生活。","problem_content":"建瓯水岸蓝桥旁芝星活性炭厂排放浓烟（傍晚5点特别明显），烟气呈黄白色，周边居民阳台经常覆盖黑灰色粉尘；排放的废气有轮胎烧焦刺鼻气味，影响周边居民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00306","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":54,"pkid":"2025_2_2_00091","problem_name":"建瓯红岩水电站最小生态下泄流量不到位，导致河道长期没有水，生态破坏极其严重。","problem_content":"建瓯红岩水电站最小生态下泄流量不到位，导致河道长期没有水，生态破坏极其严重。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00307","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":55,"pkid":"2025_2_2_00092","problem_name":"建瓯芝山街道豪栋村豪栋街的城市污水长期排放至豪栋村村民鱼塘，影响村民生产生活。曾向当地建瓯市政府反映，问题未解决。","problem_content":"建瓯芝山街道豪栋村豪栋街的城市污水长期排放至豪栋村村民鱼塘，影响村民生产生活。曾向当地建瓯市政府反映，问题未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00308","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":56,"pkid":"2025_2_2_00054","problem_name":"建阳五里樟建新佳苑小区6号楼边上拐角处有个饭店，每晚凌晨油烟机噪声扰民。","problem_content":"建阳五里樟建新佳苑小区6号楼边上拐角处有个饭店，每晚凌晨油烟机噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00270","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":57,"pkid":"2025_2_2_00060","problem_name":"建阳区中山北路华龙金座、潭夏花苑小区周边市政工程建筑垃圾无人清理，车辆经过造成扬尘，影响周边居民生活。","problem_content":"建阳区中山北路华龙金座、潭夏花苑小区周边市政工程建筑垃圾无人清理，车辆经过造成扬尘，影响周边居民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00276","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003,W004","problem_type_name":"大气,噪声","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":58,"pkid":"2025_2_2_00063","problem_name":"建阳区大潭映象小区靠河边楼下几家酒店（武夷众味、福阳湾海鲜），烟油和厨余垃圾臭气扰民。","problem_content":"建阳区大潭映象小区靠河边楼下几家酒店（武夷众味、福阳湾海鲜），烟油和厨余垃圾臭气扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00279","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":59,"pkid":"2025_2_2_00056","problem_name":"建阳区小湖镇小湖村河道存在违法采沙，破坏生态，污染河水。平时主要两条船进行采沙，一条船长期贴近小湖村菜地作业，另一条船长期贴近伊宅村田地作业，河面经常漂浮一层柴油。","problem_content":"建阳区小湖镇小湖村河道存在违法采沙，破坏生态，污染河水。平时主要两条船进行采沙，一条船长期贴近小湖村菜地作业，另一条船长期贴近伊宅村田地作业，河面经常漂浮一层柴油。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00272","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W002,W005","problem_type_name":"水,其他","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":60,"pkid":"2025_2_2_00053","problem_name":"建阳区崇雒乡横源村官田自然村有大型非法养猪，未审批，破坏生态公益林，污染河流。投诉人称从宁武高速2号桥上可看到养猪厂。","problem_content":"建阳区崇雒乡横源村官田自然村有大型非法养猪，未审批，破坏生态公益林，污染河流。投诉人称从宁武高速2号桥上可看到养猪厂。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00269","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":61,"pkid":"2025_2_2_00052","problem_name":"建阳区童游火车站对面金桥小区的蓝天汽车检测站噪声污染、尾气（黑烟）污染严重，车流量大，有安全隐患。","problem_content":"建阳区童游火车站对面金桥小区的蓝天汽车检测站噪声污染、尾气（黑烟）污染严重，车流量大，有安全隐患。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00268","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W001,W002","problem_type_name":"生态破坏,水","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":62,"pkid":"2025_2_2_00059","problem_name":"建阳区童游街道石墩村开往建阳城区方向贵华洗矿厂尾矿运输过程扬尘严重，影响空气。","problem_content":"建阳区童游街道石墩村开往建阳城区方向贵华洗矿厂尾矿运输过程扬尘严重，影响空气。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00275","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003,W005","problem_type_name":"大气,其他","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":63,"pkid":"2025_2_2_00061","problem_name":"建阳嘉禾北路金桥小区的天蓝汽车检测站，尾气检测时产生的臭气、噪声扰民。","problem_content":"建阳嘉禾北路金桥小区的天蓝汽车检测站，尾气检测时产生的臭气、噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00277","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W004,W002","problem_type_name":"噪声,水","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":64,"pkid":"2025_2_2_00064","problem_name":"建阳林产工贸城庄禾竹业门口的钢化玻璃厂厂房内，违规生产塑料粒，生产过程（主要是夜晚）产生臭气，影响周边居民生活。","problem_content":"建阳林产工贸城庄禾竹业门口的钢化玻璃厂厂房内，违规生产塑料粒，生产过程（主要是夜晚）产生臭气，影响周边居民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00280","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":65,"pkid":"2025_2_2_00097","problem_name":"徐墩镇归崇古楼自然村76号大板厂锅炉冒黑烟，每天傍晚5-6点排放废气。废气治理产生的废水直排农田。","problem_content":"徐墩镇归崇古楼自然村76号大板厂锅炉冒黑烟，每天傍晚5-6点排放废气。废气治理产生的废水直排农田。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00313","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W004,W003,W005","problem_type_name":"噪声,大气,其他","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":66,"pkid":"2025_2_2_00128","problem_name":"投诉人反映政和怡和家园小区距离政和县高铁站轨道距离较近（横向距离约6米），动车经过时，房屋有明显震感，噪声扰民。","problem_content":"投诉人反映政和怡和家园小区距离政和县高铁站轨道距离较近（横向距离约6米），动车经过时，房屋有明显震感，噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00344","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W005","problem_type_name":"其他","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":67,"pkid":"2025_2_2_00065","problem_name":"投诉人小区距垃圾填埋场直线距离不到1公里，垃圾填埋场承诺2018年搬迁，2019年底封场，至今未履行承诺；2020年，未征求周边居民意见，又进行扩容并延长服务年限5年。周边十几个居民小区，曾与市政府反映，但市政回复函未提扩容内容，也未征求周边居民意见。投诉人反映曾在闽政通随手拍上反映垃圾填埋场问题的视频。目前，张三丰大道受臭气影响（早晚、下雨天特别明显），附近又将新建幼儿园，投诉人担心对孩子造成影响。","problem_content":"投诉人小区距垃圾填埋场直线距离不到1公里，垃圾填埋场承诺2018年搬迁，2019年底封场，至今未履行承诺；2020年，未征求周边居民意见，又进行扩容并延长服务年限5年。周边十几个居民小区，曾与市政府反映，但市政回复函未提扩容内容，也未征求周边居民意见。投诉人反映曾在闽政通随手拍上反映垃圾填埋场问题的视频。目前，张三丰大道受臭气影响（早晚、下雨天特别明显），附近又将新建幼儿园，投诉人担心对孩子造成影响。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00281","zg_sszt":"邵武","zg_company":"邵武","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350781000000","region_name":"邵武市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":68,"pkid":"2025_2_2_00057","problem_name":"投诉人怀疑建阳辖区所有中石化加油站洗车点无环评、洗车废水磷超标、洗车淤泥未规范处理，希望调查处理。","problem_content":"投诉人怀疑建阳辖区所有中石化加油站洗车点无环评、洗车废水磷超标、洗车淤泥未规范处理，希望调查处理。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00273","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":69,"pkid":"2025_2_2_00025","problem_name":"投诉居民区油烟污染问题，延平区胜利街国富饭店油烟管道影响居民正常生活。","problem_content":"投诉居民区油烟污染问题，延平区胜利街国富饭店油烟管道影响居民正常生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00241","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":70,"pkid":"2025_2_2_00075","problem_name":"投诉陈理乐家族，村代表全是他的人，像没有解放一样监听别人，包场非法捞沙，个人养猪包庇，以公谋私。","problem_content":"投诉陈理乐家族，村代表全是他的人，像没有解放一样监听别人，包场非法捞沙，个人养猪包庇，以公谋私。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00291","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W001,W002","problem_type_name":"生态破坏,水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":71,"pkid":"2025_2_2_00136","problem_name":"政和县东平御竹竹业有限公司竹木生产粉尘严重，污水乱排，厂区脏乱，厂区出租多个车间无环评手续。","problem_content":"政和县东平御竹竹业有限公司竹木生产粉尘严重，污水乱排，厂区脏乱，厂区出租多个车间无环评手续。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00352","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"","problem_type_name":"","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":72,"pkid":"2025_2_2_00133","problem_name":"政和县东平镇金峰村碗厂自然村附近的养猪场废水（黑色）排入小溪，影响农田灌溉。","problem_content":"政和县东平镇金峰村碗厂自然村附近的养猪场废水（黑色）排入小溪，影响农田灌溉。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00349","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":73,"pkid":"2025_2_2_00135","problem_name":"政和县城关东大路（原县化工厂旧厂房）一家胶带加工作坊违规经营，臭气、噪音扰民，影响周边居民休息。","problem_content":"政和县城关东大路（原县化工厂旧厂房）一家胶带加工作坊违规经营，臭气、噪音扰民，影响周边居民休息。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00351","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W003,W002,W005","problem_type_name":"大气,水,其他","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":74,"pkid":"2025_2_2_00126","problem_name":"政和县石屯镇同心园区屠宰场，杀鸡废水直排河流。曾多次向政和环保局举报，未解决。","problem_content":"政和县石屯镇同心园区屠宰场，杀鸡废水直排河流。曾多次向政和环保局举报，未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00342","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":75,"pkid":"2025_2_2_00122","problem_name":"政和县石屯镇石门村河对岸非法养鸭场（几万只），每天晚上冲洗鸭舍，养殖废水直接排放到村小河，废水呈黑色有臭气。曾向政和生态环境局和城建部门反映。","problem_content":"政和县石屯镇石门村河对岸非法养鸭场（几万只），每天晚上冲洗鸭舍，养殖废水直接排放到村小河，废水呈黑色有臭气。曾向政和生态环境局和城建部门反映。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00338","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":76,"pkid":"2025_2_2_00134","problem_name":"政和县美食城油烟污染严重。","problem_content":"政和县美食城油烟污染严重。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00350","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W004,W003","problem_type_name":"噪声,大气","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":77,"pkid":"2025_2_2_00123","problem_name":"政和县美食城（解放街81号）油烟、鞭炮噪声扰民，曾向政府、环保部门反映过，未得到解决。","problem_content":"政和县美食城（解放街81号）油烟、鞭炮噪声扰民，曾向政府、环保部门反映过，未得到解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00339","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":78,"pkid":"2025_2_2_00127","problem_name":"政和县西大街303号后面的福建艾尚化妆品有限公司排风系统正对居民楼，废气影响居民生活。","problem_content":"政和县西大街303号后面的福建艾尚化妆品有限公司排风系统正对居民楼，废气影响居民生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00343","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":79,"pkid":"2025_2_2_00132","problem_name":"政和县西门环岛海洋之星大酒店（公路局旁边）油烟排放，影响居民生活，风机噪声扰民。曾向当地生态环境局投诉。","problem_content":"政和县西门环岛海洋之星大酒店（公路局旁边）油烟排放，影响居民生活，风机噪声扰民。曾向当地生态环境局投诉。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00348","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":80,"pkid":"2025_2_2_00129","problem_name":"政和县际下村源鑫矿业将尾矿渣（金矿的矿渣）违规运往圆鸿木业，倾倒在厂区内的湖中进行填埋。","problem_content":"政和县际下村源鑫矿业将尾矿渣（金矿的矿渣）违规运往圆鸿木业，倾倒在厂区内的湖中进行填埋。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00345","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":81,"pkid":"2025_2_2_00131","problem_name":"政和新东泰农业养猪场侵占村民农田建设猪场。猪粪未经处理偷排到筠竹坑村到何山村山头。富坂村、茶林村、筠竹坑村、岭头村均能闻到明显猪粪臭气。猪场臭气污水影响周边村庄村民生产生活。","problem_content":"政和新东泰农业养猪场侵占村民农田建设猪场。猪粪未经处理偷排到筠竹坑村到何山村山头。富坂村、茶林村、筠竹坑村、岭头村均能闻到明显猪粪臭气。猪场臭气污水影响周边村庄村民生产生活。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00347","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W004,W003","problem_type_name":"噪声,大气","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":82,"pkid":"2025_2_2_00051","problem_name":"有人将建筑垃圾倒在西城国际二期1号楼楼下（机关幼儿园隔壁）人行道上。12345平台上投诉过,投诉的编码FJ20071100069。","problem_content":"有人将建筑垃圾倒在西城国际二期1号楼楼下（机关幼儿园隔壁）人行道上。12345平台上投诉过,投诉的编码FJ20071100069。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00267","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W004,W003","problem_type_name":"噪声,大气","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":83,"pkid":"2025_2_2_00106","problem_name":"李仕银在浦城县富岭镇双同村匡山国家森林公园破坏生态，盗砍公园林木150多立方米；未经审批擅自以建设或拓宽公路为名破坏林地250亩，毁林1270多立方米。2019年曾向中央环保督察组举报，福建日报刊登举报情况基本属实，但至今未整改。","problem_content":"李仕银在浦城县富岭镇双同村匡山国家森林公园破坏生态，盗砍公园林木150多立方米；未经审批擅自以建设或拓宽公路为名破坏林地250亩，毁林1270多立方米。2019年曾向中央环保督察组举报，福建日报刊登举报情况基本属实，但至今未整改。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00322","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":84,"pkid":"2025_2_2_00117","problem_name":"松溪县下畲街水龙头出水浑蚀。","problem_content":"松溪县下畲街水龙头出水浑蚀。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00333","zg_sszt":"松溪","zg_company":"松溪","zg_target":"","problem_type":"W004,W003","problem_type_name":"噪声,大气","region_code":"350724000000","region_name":"松溪县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":85,"pkid":"2025_2_2_00116","problem_name":"松溪县下畲街水龙头出水浑蚀，有明显沉积物。前两年均在12345平台反映，回复说正在协调，但目前问题未解决。","problem_content":"松溪县下畲街水龙头出水浑蚀，有明显沉积物。前两年均在12345平台反映，回复说正在协调，但目前问题未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00332","zg_sszt":"松溪","zg_company":"松溪","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350724000000","region_name":"松溪县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":86,"pkid":"2025_2_2_00119","problem_name":"松溪县工农东路147号平阳黄牛骨餐饮店散发难闻气味，影响周边居民。","problem_content":"松溪县工农东路147号平阳黄牛骨餐饮店散发难闻气味，影响周边居民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00335","zg_sszt":"松溪","zg_company":"松溪","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350724000000","region_name":"松溪县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":87,"pkid":"2025_2_2_00118","problem_name":"松溪县政府实施的城区路改工程工期拖沓，扬尘大，噪声扰民。","problem_content":"松溪县政府实施的城区路改工程工期拖沓，扬尘大，噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00334","zg_sszt":"松溪","zg_company":"松溪","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350724000000","region_name":"松溪县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":88,"pkid":"2025_2_2_00070","problem_name":"武夷山市北门街139号雪龙冻品厂制冰机噪声扰民。曾向武夷山环保局投诉，问题未解决。","problem_content":"武夷山市北门街139号雪龙冻品厂制冰机噪声扰民。曾向武夷山环保局投诉，问题未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00286","zg_sszt":"武夷山","zg_company":"武夷山","zg_target":"","problem_type":"W004,W003","problem_type_name":"噪声,大气","region_code":"350782000000","region_name":"武夷山市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":89,"pkid":"2025_2_2_00069","problem_name":"武夷山市武夷大道市立医院对面66号小院（餐饮馆）晚上11点以后噪声扰民。","problem_content":"武夷山市武夷大道市立医院对面66号小院（餐饮馆）晚上11点以后噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00285","zg_sszt":"武夷山","zg_company":"武夷山","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350782000000","region_name":"武夷山市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":90,"pkid":"2025_2_2_00072","problem_name":"武夷山林业局大安龙空三场国有林场2014年被毁林，当时已向有关部门反映情况，2020年林业部门作出行政处罚，但至今仍未执行；2018年毁林地又出现违规建设，2019年公安机关作了行政处罚，要求拆除房屋，但至今未拆除；2018年建房时将电源引入林场，至今未拆除，存在风险隐患。","problem_content":"武夷山林业局大安龙空三场国有林场2014年被毁林，当时已向有关部门反映情况，2020年林业部门作出行政处罚，但至今仍未执行；2018年毁林地又出现违规建设，2019年公安机关作了行政处罚，要求拆除房屋，但至今未拆除；2018年建房时将电源引入林场，至今未拆除，存在风险隐患。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00288","zg_sszt":"武夷山","zg_company":"武夷山","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350782000000","region_name":"武夷山市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":91,"pkid":"2025_2_2_00049","problem_name":"武夷悦酒店在楼顶及外围安装风机，风机到西城国际小区的外围墙仅3-4米，投诉人反映她的房子在十层，与宴会厅高度差不多，一年以来全天受到噪声影响；投诉人声称曾经向12369投诉，酒店有整改，但当地环保部门监测还是超标，噪声扰民问题仍然存在。","problem_content":"武夷悦酒店在楼顶及外围安装风机，风机到西城国际小区的外围墙仅3-4米，投诉人反映她的房子在十层，与宴会厅高度差不多，一年以来全天受到噪声影响；投诉人声称曾经向12369投诉，酒店有整改，但当地环保部门监测还是超标，噪声扰民问题仍然存在。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00265","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":92,"pkid":"2025_2_2_00071","problem_name":"武夷水秀项目表演期间噪音超标、水雾漫天，影响附近居民生活。曾向环保部及当地环保部门举报，问题仍未整改。希望有关部门督促水秀项目严格按照环保要求进行分贝控制，采取有效措施阻隔水雾。","problem_content":"武夷水秀项目表演期间噪音超标、水雾漫天，影响附近居民生活。曾向环保部及当地环保部门举报，问题仍未整改。希望有关部门督促水秀项目严格按照环保要求进行分贝控制，采取有效措施阻隔水雾。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00287","zg_sszt":"武夷山","zg_company":"武夷山","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350782000000","region_name":"武夷山市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":93,"pkid":"2025_2_2_00032","problem_name":"江景天城3号楼楼下酒店空调外机噪声扰民。","problem_content":"江景天城3号楼楼下酒店空调外机噪声扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00248","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":94,"pkid":"2025_2_2_00110","problem_name":"浦城县和平路115号的西门公园绿化园地存在违规搭建厨房，污染空气。","problem_content":"浦城县和平路115号的西门公园绿化园地存在违规搭建厨房，污染空气。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00326","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W002,W003,W001","problem_type_name":"水,大气,生态破坏","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":95,"pkid":"2025_2_2_00109","problem_name":"浦城县武夷山路新华小学对面实验幼儿园，高音喇叭扰民，影响周边居民（学生）生活学习。","problem_content":"浦城县武夷山路新华小学对面实验幼儿园，高音喇叭扰民，影响周边居民（学生）生活学习。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00325","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":96,"pkid":"2025_2_2_00102","problem_name":"浦城县水北街镇裴墩村赵泉水非法开采加工砂石。点位两处：（1）临江镇高速路口往867县道水北街镇方向，顺发再生造纸厂对面，灰色围挡物内。（2）867县道进入裴墩村方向，圣农养鸡场对面，灰色围挡物内。2015年曾向县纪委举报。","problem_content":"浦城县水北街镇裴墩村赵泉水非法开采加工砂石。点位两处：（1）临江镇高速路口往867县道水北街镇方向，顺发再生造纸厂对面，灰色围挡物内。（2）867县道进入裴墩村方向，圣农养鸡场对面，灰色围挡物内。2015年曾向县纪委举报。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00318","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":97,"pkid":"2025_2_2_00101","problem_name":"浦城县石陂镇岐山前村东业木炭臭气扰民，污水直排河中，导致死鱼。从205国道经过厂房，眼睛都睁不开。","problem_content":"浦城县石陂镇岐山前村东业木炭臭气扰民，污水直排河中，导致死鱼。从205国道经过厂房，眼睛都睁不开。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00317","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":98,"pkid":"2025_2_2_00113","problem_name":"浦城县石陂镇鸭母弄22号隔壁农田渣土随意堆放。","problem_content":"浦城县石陂镇鸭母弄22号隔壁农田渣土随意堆放。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00329","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W002,W005","problem_type_name":"水,其他","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":99,"pkid":"2025_2_2_00104","problem_name":"浦城县贝林小区烧烤店每晚营业期间油烟直排，影响周边居民。","problem_content":"浦城县贝林小区烧烤店每晚营业期间油烟直排，影响周边居民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00320","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":100,"pkid":"2025_2_2_00055","problem_name":"翁成福经常在夜晚和周末破坏河道非法采砂，用于猪场建设。主要地点：（1）竹口村往赖屯村方向的河道边。（2）郭村(自然村)的水电站到外屯村方向的河道边。投诉人称已向当地河长办反映，河长办工作人员已到现场处理，但该问题尚未解决。","problem_content":"翁成福经常在夜晚和周末破坏河道非法采砂，用于猪场建设。主要地点：（1）竹口村往赖屯村方向的河道边。（2）郭村(自然村)的水电站到外屯村方向的河道边。投诉人称已向当地河长办反映，河长办工作人员已到现场处理，但该问题尚未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00271","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W002,W001","problem_type_name":"水,生态破坏","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":101,"pkid":"2025_2_2_00050","problem_name":"考亭建盏创意园（园区里）炉窑烧窑时的烟尘很大，烟尘呈黑色。","problem_content":"考亭建盏创意园（园区里）炉窑烧窑时的烟尘很大，烟尘呈黑色。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00266","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W005","problem_type_name":"其他","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":102,"pkid":"2025_2_2_00120","problem_name":"该公司离居民楼距离不足10米，存在噪音扰民，影响居民正常生活，举报人反映企业主要从事笋和椎栗加工工作。","problem_content":"该公司离居民楼距离不足10米，存在噪音扰民，影响居民正常生活，举报人反映企业主要从事笋和椎栗加工工作。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00336","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":103,"pkid":"2025_2_2_00068","problem_name":"邵武市水北镇故县村中森（实业）集团有限公司厂区内有多个小作坊，无规律排放刺鼻气体（类似甲醛气味），同时存在噪声污染，晚上尤其严重。曾多次向邵武环保部门反映。","problem_content":"邵武市水北镇故县村中森（实业）集团有限公司厂区内有多个小作坊，无规律排放刺鼻气体（类似甲醛气味），同时存在噪声污染，晚上尤其严重。曾多次向邵武环保部门反映。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00284","zg_sszt":"邵武","zg_company":"邵武","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350781000000","region_name":"邵武市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":104,"pkid":"2025_2_2_00066","problem_name":"邵武白渚路61号开元新苑小区通泰宝贝艺术幼儿园楼下何氏禽苗孵化场，鸡鸭粪便和饲料残渣臭气扰民。","problem_content":"邵武白渚路61号开元新苑小区通泰宝贝艺术幼儿园楼下何氏禽苗孵化场，鸡鸭粪便和饲料残渣臭气扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00282","zg_sszt":"邵武","zg_company":"邵武","zg_target":"","problem_type":"W002,W003","problem_type_name":"水,大气","region_code":"350781000000","region_name":"邵武市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":105,"pkid":"2025_2_2_00028","problem_name":"长期以来，八一路2号新世纪金色梦之都每晚凌晨仍在营业，对楼上住户晚间休息造成极大影响，投诉人反映长期以来每晚都打110和12369电话，执法人员到场后声音会降低，但执法人员离开后噪声仍然很大，问题至今未解决。","problem_content":"长期以来，八一路2号新世纪金色梦之都每晚凌晨仍在营业，对楼上住户晚间休息造成极大影响，投诉人反映长期以来每晚都打110和12369电话，执法人员到场后声音会降低，但执法人员离开后噪声仍然很大，问题至今未解决。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00244","zg_sszt":"延平","zg_company":"延平","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350702000000","region_name":"延平区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":106,"pkid":"2025_2_2_00121","problem_name":"长期有反映养猪场污染问题，得不到处理。离村从沿河道4－5公里地方有个新东泰农业养猪场，经常晚上污水直排。5月5日，本村3个村民在排污口看到污水直排（污水呈黑色、还有红色）被他们抓到并殴打，后与猪场协商，该猪场为村庄做了公益事业（补偿10多万元）。事后对方告我们是敲诈勒索，导致村民现被拘留。投诉人称本人现处于取保候审中；该问题曾多次向政和环保局反映，政和环保局有安装监控设备，我们每次发现都有举报。","problem_content":"长期有反映养猪场污染问题，得不到处理。离村从沿河道4－5公里地方有个新东泰农业养猪场，经常晚上污水直排。5月5日，本村3个村民在排污口看到污水直排（污水呈黑色、还有红色）被他们抓到并殴打，后与猪场协商，该猪场为村庄做了公益事业（补偿10多万元）。事后对方告我们是敲诈勒索，导致村民现被拘留。投诉人称本人现处于取保候审中；该问题曾多次向政和环保局反映，政和环保局有安装监控设备，我们每次发现都有举报。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00337","zg_sszt":"政和","zg_company":"政和","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350725000000","region_name":"政和县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":107,"pkid":"2025_2_2_00100","problem_name":"顺昌县郑坊镇峰岭村周边有几个工厂（神农菇业，楚瑞竹制品厂，百家能源，迎昌竹木），锅炉烟气较大，粉尘扰民。","problem_content":"顺昌县郑坊镇峰岭村周边有几个工厂（神农菇业，楚瑞竹制品厂，百家能源，迎昌竹木），锅炉烟气较大，粉尘扰民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00316","zg_sszt":"顺昌","zg_company":"顺昌","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350721000000","region_name":"顺昌县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":108,"pkid":"2025_2_2_00115","problem_name":"（1）三信食品公司生产锅炉未经过改造，生产时冒黑烟，产生的气味难闻。（2）瑞丰文具公司生产过程产生噪音，偶尔粉尘严重、有气味。两家公司都均离投诉人所在小区较近。","problem_content":"（1）三信食品公司生产锅炉未经过改造，生产时冒黑烟，产生的气味难闻。（2）瑞丰文具公司生产过程产生噪音，偶尔粉尘严重、有气味。两家公司都均离投诉人所在小区较近。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00331","zg_sszt":"松溪","zg_company":"松溪","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350724000000","region_name":"松溪县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":109,"pkid":"2025_2_2_00074","problem_name":"（1）徐墩镇污水处理厂设施造假，偷工减料，未实际开展污水处理工作，污水从污水处理厂往205国道的小溪河方向进行偷排，水呈黑黄色，气味难闻，现在偷排问题仍存在，排放未达到排放标准。投诉人称前几天有进行拍照，现存有相关视频和照片；投诉人还反映如果有检查组来就停止偷排，用纯净水稀释污水（污水大池实际无污水，小池使用纯净水稀释），平时持续进行偷排。（2）2020年3月疫情期间，有人将房道村、吉阳村、徐墩村3个镇7个月的生活废物垃圾倾倒在徐墩村到浦建村建设高铁站搅拌站附近的空地上,气味难闻，有向当地政府和环保局反映。5月，镇里买了油将废品垃圾烧毁，用工具将剩下的垃圾进行填埋，附近就是饮用水源地，填埋之后未进一步处理。","problem_content":"（1）徐墩镇污水处理厂设施造假，偷工减料，未实际开展污水处理工作，污水从污水处理厂往205国道的小溪河方向进行偷排，水呈黑黄色，气味难闻，现在偷排问题仍存在，排放未达到排放标准。投诉人称前几天有进行拍照，现存有相关视频和照片；投诉人还反映如果有检查组来就停止偷排，用纯净水稀释污水（污水大池实际无污水，小池使用纯净水稀释），平时持续进行偷排。（2）2020年3月疫情期间，有人将房道村、吉阳村、徐墩村3个镇7个月的生活废物垃圾倾倒在徐墩村到浦建村建设高铁站搅拌站附近的空地上,气味难闻，有向当地政府和环保局反映。5月，镇里买了油将废品垃圾烧毁，用工具将剩下的垃圾进行填埋，附近就是饮用水源地，填埋之后未进一步处理。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00290","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W001","problem_type_name":"生态破坏","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":110,"pkid":"2025_2_2_00111","problem_name":"（1）浦城县水北街镇裴墩村非法采沙洗沙。（2）临江溪上游福能三爱富（浦城）矿业、顺发再生造纸厂、乔宝陶瓷厂、仁宏医药、硫铁矿厂等企业偷排污水、废气，污染环境，导致下游村庄农作物重金属超标。","problem_content":"（1）浦城县水北街镇裴墩村非法采沙洗沙。（2）临江溪上游福能三爱富（浦城）矿业、顺发再生造纸厂、乔宝陶瓷厂、仁宏医药、硫铁矿厂等企业偷排污水、废气，污染环境，导致下游村庄农作物重金属超标。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00327","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W003,W002","problem_type_name":"大气,水","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":111,"pkid":"2025_2_2_00108","problem_name":"（1）浦城紫兴新城小区对面的竹制品加工厂每日傍晚6-7点烟囱冒浓烟，厂门排水口经常有类似农药的气味。（2）紫兴新城小区下水道冒黑水。（3）小区内晚上7-8点左右经常有难闻气味（疑似从荣华山工业园飘出）。","problem_content":"（1）浦城紫兴新城小区对面的竹制品加工厂每日傍晚6-7点烟囱冒浓烟，厂门排水口经常有类似农药的气味。（2）紫兴新城小区下水道冒黑水。（3）小区内晚上7-8点左右经常有难闻气味（疑似从荣华山工业园飘出）。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00324","zg_sszt":"浦城","zg_company":"浦城","zg_target":"","problem_type":"W004","problem_type_name":"噪声","region_code":"350722000000","region_name":"浦城县","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":112,"pkid":"2025_2_2_00058","problem_name":"（1）近期建阳西区建发悦城二区夜间常有难闻臭气（烧焦味），10月24日晚上22时尤其明显，臭气来源不明。（2）九龙湾小区施工期间臭气扰民（类似油漆的气味），影响周边小区居民。","problem_content":"（1）近期建阳西区建发悦城二区夜间常有难闻臭气（烧焦味），10月24日晚上22时尤其明显，臭气来源不明。（2）九龙湾小区施工期间臭气扰民（类似油漆的气味），影响周边小区居民。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00274","zg_sszt":"建阳","zg_company":"建阳","zg_target":"","problem_type":"W003","problem_type_name":"大气","region_code":"350703000000","region_name":"建阳区","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"},{"number":113,"pkid":"2025_2_2_00076","problem_name":"（1）陈善君村干部（书记）砍伐树木造成水土流失，导致小溪很多沙，村干部违规采砂，隐藏在那汉板高铁桥下。向督查组反映过，他们就把沙换个地方藏起来。（2）那里现有15家猪场，污水流出来很臭。","problem_content":"（1）陈善君村干部（书记）砍伐树木造成水土流失，导致小溪很多沙，村干部违规采砂，隐藏在那汉板高铁桥下。向督查组反映过，他们就把沙换个地方藏起来。（2）那里现有15家猪场，污水流出来很臭。","time_limit":"","longitude":"","latitude":"","doc_alter_time":"2026-01-20","round_no":"3","finish_status":"1","problem_source":"2","is_xfts":"1","problem_id":"T2025_00292","zg_sszt":"建瓯","zg_company":"建瓯","zg_target":"","problem_type":"W002","problem_type_name":"水","region_code":"350783000000","region_name":"建瓯市","round_name":"第3轮","finish_status_name":"已办结","problem_source_name":"省督","type_name":"信访投诉","opt":"view"}],
defaultSort:{"prop":"number","order":"ascending"},
cStyle:{"wrapper":{"default":{"width":"100%","height":"140px","position":"unset","left":"37px","top":"573px","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","animationName":"","--el-text-color-secondary":"var(--business-show-bg60)"}},"headerCell":{"default":{"borderBottom":"1px solid rgba(26,27,31,0)","borderLeft":"0px solid ","borderRight":"0px solid ","borderTop":"0px solid ","color":"var(--t-white)","width":"418px","height":"32px","backgroundColor":"var(--business-show-bg30)","fontSize":"14px","fontWeight":"600","marginRight":"0px","paddingTop":"4px","paddingBottom":"4px","marginBottom":"2px"}},"bodyCell":{"default":{"backgroundColor":"var(--business-show-bg10)","borderBottom":"2px solid rgba(26,27,31,0)","borderLeft":"0px solid ","borderRight":"0px solid ","borderTop":"2px solid rgba(26,27,31,0)","color":"rgba(255, 255, 255, 1)","height":"40px","paddingTop":"8px","paddingBottom":"8px"},"hover":{"backgroundColor":"var(--business-show-bg10)","cursor":"pointer"}},"stripeBodyCell":{"default":{"backgroundColor":"rgba(24, 37, 64, 0)","marginTop":"2px","marginBottom":"2px","borderLeft":"0px solid rgba(23,62,228,0)","borderTop":"0px solid rgba(23,62,228,0)","borderRight":"0px solid rgba(23,62,228,0)","borderBottom":"2px solid rgba(23,62,228,0)"}},"stripeBodyRow":{"default":{"backgroundColor":"rgba(24, 37, 64, 0)"},"hover":{"backgroundColor":"var(--business-show-bg10)"}},"rowWrapper":{"hover":{"backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tRectx0x2: {
defaultStyle: {
            default: {"width":"100%","height":"46px","backgroundColor":"var(--t-point-pop-header-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px solid var(--t-point-pop-border)","position":"unset","left":"0.599974862782858px","top":"-1.7600040810974633px","animationName":""},
            
            },
 default: { 
 
tip:false,
label:"",
active:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"46px","backgroundColor":"var(--t-point-pop-header-bg)","borderTopLeftRadius":"16px","borderTopRightRadius":"16px","borderLeft":"1px none rgb(23,62,228)","borderTop":"1px none rgb(23,62,228)","borderRight":"1px none rgb(23,62,228)","borderBottom":"1px solid var(--t-point-pop-border)","position":"unset","left":"0.599974862782858px","top":"-1.7600040810974633px","animationName":""}}}, 
 },
},
tTextCommonx0x3: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"22px","top":"70px","background":"unset","backgroundClip":"unset"},
            
            },
 default: { 
 
label:"登记时间",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"22px","top":"70px","background":"unset","backgroundClip":"unset"}}}, 
 },
},
tDatePickerx0x4: {
defaultStyle: {
            default: {"width":"507px","height":"31px","--t-date-picker-input-placeholder-color":"var(--business-text-avianize) !important","--t-date-picker-splitline-color":"var(--business-show-bg50) !important","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","overflow":"hidden","animationName":"","position":"unset","left":"107px","top":"67px"},
            
            },
 default: { 
 
placeholder:"请选择日期",
startPlaceholder:"开始日期",
endPlaceholder:"结束日期",
type:"daterange",
clearable:false,
rangeSeparator:"-",
'default-date':[],
separator:"-",
readonly:false,
editable:false,
cStyle:{"wrapper":{"default":{"width":"507px","height":"31px","--t-date-picker-input-placeholder-color":"var(--business-text-avianize) !important","--t-date-picker-splitline-color":"var(--business-show-bg50) !important","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","overflow":"hidden","animationName":"","position":"unset","left":"107px","top":"67px"},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)"}},"inputWrapper":{"default":{"backgroundColor":"var(--business-show-bg30)","borderLeft":"1px none var(--business-show-bg50)","borderTop":"1px none var(--business-show-bg50)","borderRight":"1px none var(--business-show-bg50)","borderBottom":"1px none var(--business-show-bg50)","color":"#fff","fontSize":"14px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","height":"100%"}},"inputDateIcons":{"default":{"color":"var(--business-text-avianize)"}},"dateWrapper":{"default":{"backgroundColor":"var(--business-dialog-bg)","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)"}},"prevAndNextMonthDate":{"default":{"color":"rgba(255, 255, 255, 0.4)"}},"todayWrapper":{"default":{"color":"var(--business-theme)","backgroundColor":"var(--business-show-bg15)","borderTopLeftRadius":"18px","borderTopRightRadius":"18px","borderBottomLeftRadius":"18px","borderBottomRightRadius":"18px"}},"currentDateWrapper":{"default":{"color":"rgba(255, 255, 255, 0.8)"},"hover":{"color":"var(--business-theme)"},"active":{"color":"rgba(255, 255, 255, 1)","backgroundColor":"var(--business-btn-default)","borderTopLeftRadius":"18px","borderTopRightRadius":"18px","borderBottomLeftRadius":"18px","borderBottomRightRadius":"18px"}},"selCurrentDateWrapper":{"default":{"backgroundColor":"var(--business-btn-default)","color":"rgba(255, 255, 255, 1)"}},"operatorArrow":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)"}},"dateHeaderWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)"}},"weekWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"}},"textBtnWrapper":{"default":{"borderLeft":"1px none rgba(253,9,1,0)","borderTop":"1px none rgba(253,9,1,0)","borderRight":"1px none rgba(253,9,1,0)","borderBottom":"1px none rgba(253,9,1,0)","color":"var(--business-btn-default)"},"hover":{"color":"var(--business-theme)"}},"okWrapper":{"default":{"color":"rgba(255, 255, 255, 1)","borderLeft":"1px solid rgba(255,255,255,1)","borderTop":"1px solid rgba(255,255,255,1)","borderRight":"1px solid rgba(255,255,255,1)","borderBottom":"1px solid rgba(255,255,255,1)"},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)","color":"var(--business-theme)","backgroundColor":"rgba(255, 255, 255, 0)"}},"timePanelWrapper":{"default":{"backgroundColor":"var(--business-dialog-bg)","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","color":"rgba(239, 0, 0, 1)"}},"timePanelNumWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)","backgroundColor":"rgba(255, 255, 255, 0)"}},"currentWeekWrapper":{"default":{"backgroundColor":"var(--business-show-bg15)"},"hover":{"backgroundColor":"var(--business-show-bg15)","color":"rgba(255, 255, 255, 1)"}},"rangeInputWrapper":{"default":{"backgroundColor":"rgba(255, 255, 255, 0)","fontSize":"14px","height":"100%"}},"rangeTimeWrapper":{"default":{"backgroundColor":"var(--business-show-bg15)"}}}, 
 },
},
tTextx0x5: {
defaultStyle: {
            default: {"width":"589.1863536005435px","height":"29.078477400062727px","color":"rgba(255, 255, 255, 1)","lineHeight":"22px","fontSize":"20px","fontFamily":"方正综艺","top":"12px","left":"22px","position":"unset","animationName":""},
            
            },
 default: { 
 
label:"第二轮省生态环境保护督察信访件进展",
editable:false,
cStyle:{"wrapper":{"default":{"width":"589.1863536005435px","height":"29.078477400062727px","color":"rgba(255, 255, 255, 1)","lineHeight":"22px","fontSize":"20px","fontFamily":"方正综艺","top":"12px","left":"22px","position":"unset","animationName":""}}}, 
 },
},
});
const handleTableClick = (row,column) => {
console.log(row, column)
if (column.property === 'opt') {
  if (column.label === '详情') {
    // global.dashboardGlobalVariables.dailyComplaint.complaintListItemId = row.id
    // const { longitude, latitude } = row;
    rootData.rootSocket.emit(
      'message',  // 固定的消息名称，不能修改
      {
        room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
        type: 'createDialog',  // 消息类型名称
        data: {
          headerComName: "",
          contentName: "dailyComplaintPopupDetailComponent",
          maxWidth: "1600px",
          maxHeight: "930px",
          minWidth: "1000px",
          minHeight: "500px",
          isScalse: false,
          title: "详情"
        }
      }
    );
  }

} else {
  // rootData.rootSocket.emit(
  //   'message',  // 固定的消息名称，不能修改
  //   {
  //     room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
  //     type: 'switchRightContainerName',  // 消息类型名称
  //     data: 'controlManagementComponent'
  //   }
  // );
}
};
const setStartAndEndTimes = (data) => {
if (data?.length) {
  state.startTime = data[0];
  state.endTime = data[1];
}
};
const onchange1768895242556 = (value,selectValueArr,selectValueItem) => {
// 设置变量值
state.regionCode = value;
};
const onchange1768895261261 = (value,selectValueArr,selectValueItem) => {
// 设置变量值
state.pollutionType = value;
};
const oncellClick1768951951777_0_0 = (row,column,cell,event) => {
// 执行自定义方法
handleTableClick(row,column);
};
const ondateChange1768895207616 = (data) => {
// 执行自定义方法
setStartAndEndTimes(data);
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getMonitorTime: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: true, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.serviceBaseUrl","params":{"interfaceId":"aa44fe463a0379a43f155edd7671a2a4"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.serviceBaseUrl,"params":{"interfaceId":"aa44fe463a0379a43f155edd7671a2a4"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.serviceBaseUrl-global.serviceBasePath',  {"interfaceId":"aa44fe463a0379a43f155edd7671a2a4"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getMonitorTime'] = res.data;
                
     state.startTime = res?.data?.data?.start_alter_time;
state.endTime = res?.data?.data?.end_alter_time;

state.registerTime = [state.startTime, state.endTime];
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      
      reject(error);
    });
  });
},
              },
// 接口函数
 getBarChartData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [{"componentId":"t-chart-bar-simple-4e5f.d04a1aaee","componentName":"基础柱状图-t-chart-bar-simple","dataRefId":"6d64d9cb95524dcc8f9e8cf223102348","datasourceId":"2bcc13ae9813477896a53793bf7372f7","datasourceName":"getBarChartData","pageId":"fed25586a8f34169bbc53962a7f07789"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":"state.endTime","START_TIME_ALTER":"state.startTime","interfaceId":"a7ddf5e9be022ea8e381342e2a0ea147"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":state.endTime,"START_TIME_ALTER":state.startTime,"interfaceId":"a7ddf5e9be022ea8e381342e2a0ea147"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":state.endTime,"START_TIME_ALTER":state.startTime,"interfaceId":"a7ddf5e9be022ea8e381342e2a0ea147"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getBarChartData'] = res.data;
                
     // state.tableList = [];
// if (res.data.head.statusCode === '200' && res.data?.data?.length) {
//   // 定义关系映射
//   const progressMap = {
//     '1': '已完成',
//     '2': '序时任务', 
//     '3': '滞后任务'
//   };
  
//   // 处理数据，添加映射字段
//   state.tableList = res.data.data.map((item,index) => {
//     return {
//       ...item,
//       progress_evaluation_value: progressMap[item.progress_evaluation_code] || '-',
//       sort_num:index+1,
//       operation:"detail"
//     };
//   });
// } else {
//   state.tableList = [];
// }
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.tableList = [];
      reject(error);
    });
  });
},
              },
// 接口函数
 getTableListData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [{"componentId":"t-table-f003.d7f83acc9","componentName":"表格-t-table","dataRefId":"22170769b2f7456c91f33e6c7d729ebf","datasourceId":"f08ed15dd8fe43408efd17b885b998fc","datasourceName":"getTableListData","pageId":"fed25586a8f34169bbc53962a7f07789"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"REGION_CODE":"state.regionCode","PROBLEM_TYPE":"state.pollutionType","COMPANY":" ","PARENT_REGION_CODE":"global.REGION_CODE","TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":"state.endTime","START_TIME_ALTER":"state.startTime","interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"REGION_CODE":state.regionCode,"PROBLEM_TYPE":state.pollutionType,"COMPANY":" ","PARENT_REGION_CODE":global.REGION_CODE,"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":state.endTime,"START_TIME_ALTER":state.startTime,"interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"REGION_CODE":state.regionCode,"PROBLEM_TYPE":state.pollutionType,"COMPANY":" ","PARENT_REGION_CODE":global.REGION_CODE,"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":state.endTime,"START_TIME_ALTER":state.startTime,"interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getTableListData'] = res.data;
                
     // state.tableList = [];
// if (res.data.head.statusCode === '200' && res.data?.data?.length) {
//   // 定义关系映射
//   const progressMap = {
//     '1': '已完成',
//     '2': '序时任务', 
//     '3': '滞后任务'
//   };
  
//   // 处理数据，添加映射字段
//   state.tableList = res.data.data.map((item,index) => {
//     return {
//       ...item,
//       progress_evaluation_value: progressMap[item.progress_evaluation_code] || '-',
//       sort_num:index+1,
//       operation:"detail"
//     };
//   });
// } else {
//   state.tableList = [];
// }
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.tableList = [];
      reject(error);
    });
  });
},
              },
// 接口函数
 getPieChartData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [{"componentId":"t-chart-pie-doughnut-data-7cff.b647dcb52","componentName":"甜甜圈饼图-t-chart-pie-doughnut-data","dataRefId":"6d0db616e13a4038b2a8653aa4b8bb40","datasourceId":"29c2fd3553734167b5647890968c3ac1","datasourceName":"getPieChartData","pageId":"fed25586a8f34169bbc53962a7f07789"},{"componentId":"t-select-085e.2622074cf","componentName":"单项选择器-t-select","dataRefId":"869fdadb426f4164a59883d90ed03185","datasourceId":"29c2fd3553734167b5647890968c3ac1","datasourceName":"getPieChartData","pageId":"fed25586a8f34169bbc53962a7f07789"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"REGION_PATH":"global.REGION_CODE","TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":"state.endTime","START_TIME_ALTER":"state.startTime","interfaceId":"dec1f111ccf38de3bd2ceefa008bbbfc"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"REGION_PATH":global.REGION_CODE,"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":state.endTime,"START_TIME_ALTER":state.startTime,"interfaceId":"dec1f111ccf38de3bd2ceefa008bbbfc"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"REGION_PATH":global.REGION_CODE,"TYPE":"1","SOURCE":"2","FINISH_STATUS":"1","END_TIME_ALTER":state.endTime,"START_TIME_ALTER":state.startTime,"interfaceId":"dec1f111ccf38de3bd2ceefa008bbbfc"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getPieChartData'] = res.data;
                
     // state.tableList = [];
// if (res.data.head.statusCode === '200' && res.data?.data?.length) {
//   // 定义关系映射
//   const progressMap = {
//     '1': '已完成',
//     '2': '序时任务', 
//     '3': '滞后任务'
//   };
  
//   // 处理数据，添加映射字段
//   state.tableList = res.data.data.map((item,index) => {
//     return {
//       ...item,
//       progress_evaluation_value: progressMap[item.progress_evaluation_code] || '-',
//       sort_num:index+1,
//       operation:"detail"
//     };
//   });
// } else {
//   state.tableList = [];
// }
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.tableList = [];
      reject(error);
    });
  });
},
              },
// 接口函数
 getRegioData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [{"componentId":"t-select-14eb.d890d32b2","componentName":"区域单项选择器-t-select","dataRefId":"fa0d287e06074b9f8b46541e4a146945","datasourceId":"3dbb9999878a41acb72c899db8eaa7e0","datasourceName":"getRegioData","pageId":"fed25586a8f34169bbc53962a7f07789"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"IS_SELF":"1","PARENT_REGION_CODE":"global.REGION_CODE","interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"IS_SELF":"1","PARENT_REGION_CODE":global.REGION_CODE,"interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"IS_SELF":"1","PARENT_REGION_CODE":global.REGION_CODE,"interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getRegioData'] = res.data;
                
     
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      state.tableList = [];
      reject(error);
    });
  });
},
              },
};
// 监听变量，调取接口
watch(() => ["1",state.startTime], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getBarChartData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
// 监听变量，调取接口
watch(() => [state.regionCode,state.pollutionType,"1",state.endTime,state.startTime], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getTableListData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
// 监听变量，调取接口
watch(() => ["1",state.endTime,state.startTime], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getPieChartData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-round2SDPetitionPopup', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
onMounted(() => {
setPageScale('t-l-c-round2SDPetitionPopup', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tRectx0x0ComputedData = computed(() => _.merge({}, componentState.tRectx0x0.default, componentState.tRectx0x0?.[state.screenSize]));

 const tRowx0x1ComputedData = computed(() => _.merge({}, componentState.tRowx0x1.default, componentState.tRowx0x1?.[state.screenSize]));

 const tColx0x1x0ComputedData = computed(() => _.merge({}, componentState.tColx0x1x0.default, componentState.tColx0x1x0?.[state.screenSize]));

 const tComponentx0x1x0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1x0x0.default, componentState.tComponentx0x1x0x0?.[state.screenSize]));

 const tTextUnitx0x1x0x1ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x1x0x1.default, componentState.tTextUnitx0x1x0x1?.[state.screenSize]));

 const tColx0x1x1ComputedData = computed(() => _.merge({}, componentState.tColx0x1x1.default, componentState.tColx0x1x1?.[state.screenSize]));

 const tRowx0x1x1x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x1x1x0.default, componentState.tRowx0x1x1x0?.[state.screenSize]));

 const tColx0x1x1x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x1x1x0x0.default, componentState.tColx0x1x1x0x0?.[state.screenSize]));

 const tChartBarSimplex0x1x1x0x0x0ComputedData = computed(() => replaceCssVariables(_.merge({}, componentState.tChartBarSimplex0x1x1x0x0x0.default, componentState.tChartBarSimplex0x1x1x0x0x0?.[state.screenSize]), global?.theme || global?.activeTheme || '默认主题'));

 const tColx0x1x1x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x1x1x0x1.default, componentState.tColx0x1x1x0x1?.[state.screenSize]));

 const tChartPieDoughnutDatax0x1x1x0x1x0ComputedData = computed(() => replaceCssVariables(_.merge({}, componentState.tChartPieDoughnutDatax0x1x1x0x1x0.default, componentState.tChartPieDoughnutDatax0x1x1x0x1x0?.[state.screenSize]), global?.theme || global?.activeTheme || '默认主题'));

 const tColx0x1x2ComputedData = computed(() => _.merge({}, componentState.tColx0x1x2.default, componentState.tColx0x1x2?.[state.screenSize]));

 const tComponentx0x1x2x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1x2x0.default, componentState.tComponentx0x1x2x0?.[state.screenSize]));

 const tTextUnitx0x1x2x1ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x1x2x1.default, componentState.tTextUnitx0x1x2x1?.[state.screenSize]));

 const tColx0x1x3ComputedData = computed(() => _.merge({}, componentState.tColx0x1x3.default, componentState.tColx0x1x3?.[state.screenSize]));

 const tTextCommonx0x1x3x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x1x3x0.default, componentState.tTextCommonx0x1x3x0?.[state.screenSize]));

 const tSelectx0x1x3x1ComputedData = computed(() => _.merge({}, componentState.tSelectx0x1x3x1.default, componentState.tSelectx0x1x3x1?.[state.screenSize]));

 const tTextCommonx0x1x3x2ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x1x3x2.default, componentState.tTextCommonx0x1x3x2?.[state.screenSize]));

 const tSelectx0x1x3x3ComputedData = computed(() => _.merge({}, componentState.tSelectx0x1x3x3.default, componentState.tSelectx0x1x3x3?.[state.screenSize]));

 const tColx0x1x4ComputedData = computed(() => _.merge({}, componentState.tColx0x1x4.default, componentState.tColx0x1x4?.[state.screenSize]));

 const tTablex0x1x4x0ComputedData = computed(() => _.merge({}, componentState.tTablex0x1x4x0.default, componentState.tTablex0x1x4x0?.[state.screenSize]));

 const tRectx0x2ComputedData = computed(() => _.merge({}, componentState.tRectx0x2.default, componentState.tRectx0x2?.[state.screenSize]));

 const tTextCommonx0x3ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x3.default, componentState.tTextCommonx0x3?.[state.screenSize]));

 const tDatePickerx0x4ComputedData = computed(() => _.merge({}, componentState.tDatePickerx0x4.default, componentState.tDatePickerx0x4?.[state.screenSize]));

 const tTextx0x5ComputedData = computed(() => _.merge({}, componentState.tTextx0x5.default, componentState.tTextx0x5?.[state.screenSize]));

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
tRowx0x1ComputedData,
tColx0x1x0ComputedData,
tComponentx0x1x0x0ComputedData,
tTextUnitx0x1x0x1ComputedData,
tColx0x1x1ComputedData,
tRowx0x1x1x0ComputedData,
tColx0x1x1x0x0ComputedData,
tChartBarSimplex0x1x1x0x0x0ComputedData,
tColx0x1x1x0x1ComputedData,
tChartPieDoughnutDatax0x1x1x0x1x0ComputedData,
tColx0x1x2ComputedData,
tComponentx0x1x2x0ComputedData,
tTextUnitx0x1x2x1ComputedData,
tColx0x1x3ComputedData,
tTextCommonx0x1x3x0ComputedData,
tSelectx0x1x3x1ComputedData,
tTextCommonx0x1x3x2ComputedData,
tSelectx0x1x3x3ComputedData,
tColx0x1x4ComputedData,
tTablex0x1x4x0ComputedData,
tRectx0x2ComputedData,
tTextCommonx0x3ComputedData,
tDatePickerx0x4ComputedData,
tTextx0x5ComputedData,
onchange1768895242556,
onchange1768895261261,
oncellClick1768951951777_0_0,
ondateChange1768895207616,
};
},
};
