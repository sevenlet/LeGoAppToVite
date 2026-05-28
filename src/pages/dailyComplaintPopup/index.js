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

import { TChartBarSimple, TChartPieDoughnutData, TCol, TComponent, TDatePicker, TPaginationBase, TRow, TSelect, TTable, TTextCommon, TextUnit } from '@ths/design';
export default {components: {
  TChartBarSimple,
  TChartPieDoughnutData,
  TCol,
  TComponent,
  TDatePicker,
  TPaginationBase,
  TRow,
  TSelect,
  TTable,
  TTextCommon,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-dailyComplaintPopup" class="t-l-c-dailyComplaintPopup" >` +
`<t-row id="t-row-af64.0cebdc19c" class="dailyComplaintPopup-t-row-0-0"  :c-style="tRowx0x0ComputedData.cStyle" :gutter="tRowx0x0ComputedData.gutter" :justify="tRowx0x0ComputedData.justify" :align="tRowx0x0ComputedData.align">` +
`<t-col id="t-col-4545.8a0b271e3" class="dailyComplaintPopup-t-col-0-0-0"  :span="tColx0x0x0ComputedData.span" :offset="tColx0x0x0ComputedData.offset" :push="tColx0x0x0ComputedData.push" :pull="tColx0x0x0ComputedData.pull" :c-style="tColx0x0x0ComputedData.cStyle">` +
`<t-component id="t-component-157d.c98910ce9" class="dailyComplaintPopup-t-component-0-0-0-0"  :name="tComponentx0x0x0x0ComputedData.name" :loading="tComponentx0x0x0x0ComputedData.loading" :c-style="tComponentx0x0x0x0ComputedData.cStyle" :src="tComponentx0x0x0x0ComputedData.src" :component-name="tComponentx0x0x0x0ComputedData.componentName" :page-id="tComponentx0x0x0x0ComputedData.pageId" :page-code="tComponentx0x0x0x0ComputedData.pageCode">` +
`</t-component>` +
`<t-text-unit id="t-text-unit-1a48.8f9535674" class="dailyComplaintPopup-t-text-unit-0-0-0-1"  :c-style="tTextUnitx0x0x0x1ComputedData.cStyle" :content="tTextUnitx0x0x0x1ComputedData.content" :unit="tTextUnitx0x0x0x1ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x0x0x1ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</t-col>` +
`<t-col id="t-col-4604.1933b244a" class="dailyComplaintPopup-t-col-0-0-1"  :span="tColx0x0x1ComputedData.span" :offset="tColx0x0x1ComputedData.offset" :push="tColx0x0x1ComputedData.push" :pull="tColx0x0x1ComputedData.pull" :c-style="tColx0x0x1ComputedData.cStyle">` +
`<t-row id="t-row-3636.5d114c08c" class="dailyComplaintPopup-t-row-0-0-1-0"  :c-style="tRowx0x0x1x0ComputedData.cStyle" :gutter="tRowx0x0x1x0ComputedData.gutter" :justify="tRowx0x0x1x0ComputedData.justify" :align="tRowx0x0x1x0ComputedData.align">` +
`<t-col id="t-col-e487.deadac10c" class="dailyComplaintPopup-t-col-0-0-1-0-0"  :span="tColx0x0x1x0x0ComputedData.span" :offset="tColx0x0x1x0x0ComputedData.offset" :push="tColx0x0x1x0x0ComputedData.push" :pull="tColx0x0x1x0x0ComputedData.pull" :c-style="tColx0x0x1x0x0ComputedData.cStyle">` +
`<t-chart-bar-simple id="t-chart-bar-simple-4e5f.d04a1aaee" class="dailyComplaintPopup-t-chart-bar-simple-0-0-1-0-0-0"  :c-style="tChartBarSimplex0x0x1x0x0x0ComputedData.cStyle" :options="tChartBarSimplex0x0x1x0x0x0ComputedData.options" :data="replaceCssVariables(getApiData('t-chart-bar-simple-4e5f.d04a1aaee', 'data').value, global?.theme || global?.activeTheme || '默认主题')" :series-setting="tChartBarSimplex0x0x1x0x0x0ComputedData.seriesSetting" :bar="componentState.tChartBarSimplex0x0x1x0x0x0.bar">` +
`</t-chart-bar-simple>` +
`</t-col>` +
`<t-col id="t-col-033d.65db80e3e" class="dailyComplaintPopup-t-col-0-0-1-0-1"  :span="tColx0x0x1x0x1ComputedData.span" :offset="tColx0x0x1x0x1ComputedData.offset" :push="tColx0x0x1x0x1ComputedData.push" :pull="tColx0x0x1x0x1ComputedData.pull" :c-style="tColx0x0x1x0x1ComputedData.cStyle">` +
`<t-chart-pie-doughnut-data id="t-chart-pie-doughnut-data-7cff.b647dcb52" class="dailyComplaintPopup-t-chart-pie-doughnut-data-0-0-1-0-1-0"  :data="replaceCssVariables(getApiData('t-chart-pie-doughnut-data-7cff.b647dcb52', 'data').value, global?.theme || global?.activeTheme || '默认主题')" :alias="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.alias" :unit="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.unit" :inner-text="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.innerText" :radius="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.radius" :separation="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.separation" :shadow-radius="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.shadowRadius" :shadow-style="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.shadowStyle" :show-inner="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.showInner" :show-list="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.showList" :list-style="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.listStyle" :options="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.options" :c-style="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.cStyle" :inner-style="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.innerStyle" :show-center-time="tChartPieDoughnutDatax0x0x1x0x1x0ComputedData.showCenterTime">` +
`</t-chart-pie-doughnut-data>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-7f2a.9c96a3c38" class="dailyComplaintPopup-t-col-0-0-2"  :span="tColx0x0x2ComputedData.span" :offset="tColx0x0x2ComputedData.offset" :push="tColx0x0x2ComputedData.push" :pull="tColx0x0x2ComputedData.pull" :c-style="tColx0x0x2ComputedData.cStyle">` +
`<t-component id="t-component-74de.35a9aca38" class="dailyComplaintPopup-t-component-0-0-2-0"  :name="tComponentx0x0x2x0ComputedData.name" :loading="tComponentx0x0x2x0ComputedData.loading" :c-style="tComponentx0x0x2x0ComputedData.cStyle" :src="tComponentx0x0x2x0ComputedData.src" :component-name="tComponentx0x0x2x0ComputedData.componentName" :page-id="tComponentx0x0x2x0ComputedData.pageId" :page-code="tComponentx0x0x2x0ComputedData.pageCode">` +
`</t-component>` +
`<t-text-unit id="t-text-unit-31c5.ac7462016" class="dailyComplaintPopup-t-text-unit-0-0-2-1"  :c-style="tTextUnitx0x0x2x1ComputedData.cStyle" :content="tTextUnitx0x0x2x1ComputedData.content" :unit="tTextUnitx0x0x2x1ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x0x2x1ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</t-col>` +
`<t-col id="t-col-1bba.bd1706eb1" class="dailyComplaintPopup-t-col-0-0-3"  :span="tColx0x0x3ComputedData.span" :offset="tColx0x0x3ComputedData.offset" :push="tColx0x0x3ComputedData.push" :pull="tColx0x0x3ComputedData.pull" :c-style="tColx0x0x3ComputedData.cStyle">` +
`<t-text-common id="t-text-common-9f96.85b2e168d" class="dailyComplaintPopup-t-text-common-0-0-3-0"  :label="tTextCommonx0x0x3x0ComputedData.label" :editable="tTextCommonx0x0x3x0ComputedData.editable" :c-style="tTextCommonx0x0x3x0ComputedData.cStyle">` +
`</t-text-common>` +
`<t-select id="t-select-14eb.d890d32b2" class="dailyComplaintPopup-t-select-0-0-3-1"  :active-value="tSelectx0x0x3x1ComputedData.activeValue" :options="replaceCssVariables(getApiData('t-select-14eb.d890d32b2', 'options').value, global?.theme || global?.activeTheme || '默认主题')" :alias="tSelectx0x0x3x1ComputedData.alias" :multiple="tSelectx0x0x3x1ComputedData.multiple" :placeholder="tSelectx0x0x3x1ComputedData.placeholder" :clearable="tSelectx0x0x3x1ComputedData.clearable" :disabled="tSelectx0x0x3x1ComputedData.disabled" :name="tSelectx0x0x3x1ComputedData.name" :autocomplete="tSelectx0x0x3x1ComputedData.autocomplete" :filterable="tSelectx0x0x3x1ComputedData.filterable" :no-match-text="tSelectx0x0x3x1ComputedData.no-match-text" :no-data-text="tSelectx0x0x3x1ComputedData.no-data-text" :c-style="tSelectx0x0x3x1ComputedData.cStyle" :scrollbar-thumb-color="tSelectx0x0x3x1ComputedData.scrollbarThumbColor" :scrollbar-track-color="tSelectx0x0x3x1ComputedData.scrollbarTrackColor" :scrollbar-width="tSelectx0x0x3x1ComputedData.scrollbarWidth" :data="tSelectx0x0x3x1ComputedData.data" @change="onchange1768895242556">` +
`</t-select>` +
`<t-text-common id="t-text-common-df98.301ad4b5" class="dailyComplaintPopup-t-text-common-0-0-3-2"  :label="tTextCommonx0x0x3x2ComputedData.label" :editable="tTextCommonx0x0x3x2ComputedData.editable" :c-style="tTextCommonx0x0x3x2ComputedData.cStyle">` +
`</t-text-common>` +
`<t-select id="t-select-085e.2622074cf" class="dailyComplaintPopup-t-select-0-0-3-3"  :active-value="tSelectx0x0x3x3ComputedData.activeValue" :options="replaceCssVariables(getApiData('t-select-085e.2622074cf', 'options').value, global?.theme || global?.activeTheme || '默认主题')" :alias="tSelectx0x0x3x3ComputedData.alias" :multiple="tSelectx0x0x3x3ComputedData.multiple" :placeholder="tSelectx0x0x3x3ComputedData.placeholder" :clearable="tSelectx0x0x3x3ComputedData.clearable" :disabled="tSelectx0x0x3x3ComputedData.disabled" :name="tSelectx0x0x3x3ComputedData.name" :autocomplete="tSelectx0x0x3x3ComputedData.autocomplete" :filterable="tSelectx0x0x3x3ComputedData.filterable" :no-match-text="tSelectx0x0x3x3ComputedData.no-match-text" :no-data-text="tSelectx0x0x3x3ComputedData.no-data-text" :c-style="tSelectx0x0x3x3ComputedData.cStyle" :scrollbar-thumb-color="tSelectx0x0x3x3ComputedData.scrollbarThumbColor" :scrollbar-track-color="tSelectx0x0x3x3ComputedData.scrollbarTrackColor" :scrollbar-width="tSelectx0x0x3x3ComputedData.scrollbarWidth" :data="tSelectx0x0x3x3ComputedData.data" @change="onchange1768895261261">` +
`</t-select>` +
`</t-col>` +
`<t-col id="t-col-2405.583fb7f2a" class="dailyComplaintPopup-t-col-0-0-4"  :span="tColx0x0x4ComputedData.span" :offset="tColx0x0x4ComputedData.offset" :push="tColx0x0x4ComputedData.push" :pull="tColx0x0x4ComputedData.pull" :c-style="tColx0x0x4ComputedData.cStyle">` +
`<t-table id="t-table-2f9b.7c8dff12e" class="dailyComplaintPopup-t-table-0-0-4-0"  :height="tTablex0x0x4x0ComputedData.height" :stripe="tTablex0x0x4x0ComputedData.stripe" :border="tTablex0x0x4x0ComputedData.border" :auto-scroll="tTablex0x0x4x0ComputedData.autoScroll" :speed="tTablex0x0x4x0ComputedData.speed" :columns="tTablex0x0x4x0ComputedData.columns" :data="replaceCssVariables(getApiData('t-table-2f9b.7c8dff12e', 'data').value, global?.theme || global?.activeTheme || '默认主题')" :default-sort="tTablex0x0x4x0ComputedData.defaultSort" :c-style="tTablex0x0x4x0ComputedData.cStyle" @cell-click="oncellClick1768878058574_0_0">` +
`</t-table>` +
`</t-col>` +
`<t-col id="t-col-a065.67a78e58a" class="dailyComplaintPopup-t-col-0-0-5"  :span="tColx0x0x5ComputedData.span" :offset="tColx0x0x5ComputedData.offset" :push="tColx0x0x5ComputedData.push" :pull="tColx0x0x5ComputedData.pull" :c-style="tColx0x0x5ComputedData.cStyle">` +
`<t-pagination-base v-if="state.pageInfo.total !== 0" id="t-pagination-base-12da.a12b98d78" class="dailyComplaintPopup-t-pagination-base-0-0-5-0"  :total="replaceCssVariables(filterData(state.pageInfo.total, componentPropBindingMap?.['t-pagination-base-12da.a12b98d78']['total'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :small="tPaginationBasex0x0x5x0ComputedData.small" :page-size="replaceCssVariables(filterData(state.pageInfo.pageSize, componentPropBindingMap?.['t-pagination-base-12da.a12b98d78']['pageSize'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :pager-count="tPaginationBasex0x0x5x0ComputedData.pagerCount" :current-page="replaceCssVariables(filterData(state.pageInfo.pageNum, componentPropBindingMap?.['t-pagination-base-12da.a12b98d78']['currentPage'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :layout="tPaginationBasex0x0x5x0ComputedData.layout" :page-sizes="tPaginationBasex0x0x5x0ComputedData.pageSizes" :disabled="tPaginationBasex0x0x5x0ComputedData.disabled" :c-style="tPaginationBasex0x0x5x0ComputedData.cStyle" @current-change="oncurrentChange1769739131838_0_0">` +
`</t-pagination-base>` +
`</t-col>` +
`</t-row>` +
`<t-text-common id="t-text-common-ca9f.dc31701be" class="dailyComplaintPopup-t-text-common-0-1"  :label="tTextCommonx0x1ComputedData.label" :editable="tTextCommonx0x1ComputedData.editable" :c-style="tTextCommonx0x1ComputedData.cStyle">` +
`</t-text-common>` +
`<t-date-picker id="t-date-picker-ee2c.6140a0b9" class="dailyComplaintPopup-t-date-picker-0-2"  :placeholder="tDatePickerx0x2ComputedData.placeholder" :start-placeholder="tDatePickerx0x2ComputedData.startPlaceholder" :end-placeholder="tDatePickerx0x2ComputedData.endPlaceholder" :type="tDatePickerx0x2ComputedData.type" :clearable="tDatePickerx0x2ComputedData.clearable" :range-separator="tDatePickerx0x2ComputedData.rangeSeparator" :default-date="replaceCssVariables(filterData(state.registerTime, componentPropBindingMap?.['t-date-picker-ee2c.6140a0b9']['default-date'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :separator="tDatePickerx0x2ComputedData.separator" :readonly="tDatePickerx0x2ComputedData.readonly" :editable="tDatePickerx0x2ComputedData.editable" :c-style="tDatePickerx0x2ComputedData.cStyle" @date-change="ondateChange1768895207616">` +
`</t-date-picker>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-row-af64.0cebdc19c":{"attributeName":"tRowx0x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-4545.8a0b271e3":{"attributeName":"tColx0x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-157d.c98910ce9":{"attributeName":"tComponentx0x0x0x0","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-unit-1a48.8f9535674":{"attributeName":"tTextUnitx0x0x0x1","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-col-4604.1933b244a":{"attributeName":"tColx0x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-3636.5d114c08c":{"attributeName":"tRowx0x0x1x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-e487.deadac10c":{"attributeName":"tColx0x0x1x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-chart-bar-simple-4e5f.d04a1aaee":{"attributeName":"tChartBarSimplex0x0x1x0x0x0","cStyle":{"filters":[]},"options":{"filters":[]},"data":{"filters":[],"name":"getBarChartData","id":"e255fd0670904407a0caf6031e780b55","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"END_TIME":"state.endTime","START_TIME":"state.startTime","interfaceId":"b0dde9dc4adae98915c6bc79d9c35538"}},"seriesSetting":{"filters":[]}},"t-col-033d.65db80e3e":{"attributeName":"tColx0x0x1x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-chart-pie-doughnut-data-7cff.b647dcb52":{"attributeName":"tChartPieDoughnutDatax0x0x1x0x1x0","data":{"filters":[],"name":"getPieChartData","id":"396d7959624c4e1584f19668f741444c","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"PARENT_REGION_CODE":"global.REGION_CODE","REGION_PATH":"global.REGION_CODE","END_TIME":"state.endTime","START_TIME":"state.startTime","interfaceId":"b5cead1b7f3431f378f560574c209845"}},"alias":{"filters":[]},"unit":{"filters":[]},"innerText":{"filters":[]},"radius":{"filters":[]},"separation":{"filters":[]},"shadowRadius":{"filters":[]},"shadowStyle":{"filters":[]},"showInner":{"filters":[]},"showList":{"filters":[]},"listStyle":{"filters":[]},"options":{"filters":[]},"cStyle":{"filters":[]},"innerStyle":{"filters":[]},"showCenterTime":{"filters":[]}},"t-col-7f2a.9c96a3c38":{"attributeName":"tColx0x0x2","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-component-74de.35a9aca38":{"attributeName":"tComponentx0x0x2x0","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-unit-31c5.ac7462016":{"attributeName":"tTextUnitx0x0x2x1","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}},"t-col-1bba.bd1706eb1":{"attributeName":"tColx0x0x3","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-9f96.85b2e168d":{"attributeName":"tTextCommonx0x0x3x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-select-14eb.d890d32b2":{"attributeName":"tSelectx0x0x3x1","activeValue":{"filters":[]},"options":{"filters":[{"name":"regionSelectOptionAddAll"}],"name":"getRegioData","id":"9b6facea76a7445da8b435b127cfeaad","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"regionLevels":"3","PARENT_REGION_CODE":"global.REGION_CODE","interfaceId":"dbc171c05c6754e9bc26ad3678279d8d"}},"alias":{"filters":[]},"multiple":{"filters":[]},"placeholder":{"filters":[]},"clearable":{"filters":[]},"disabled":{"filters":[]},"name":{"filters":[]},"autocomplete":{"filters":[]},"filterable":{"filters":[]},"no-match-text":{"filters":[]},"no-data-text":{"filters":[]},"cStyle":{"filters":[]},"scrollbarThumbColor":{"filters":[]},"scrollbarTrackColor":{"filters":[]},"scrollbarWidth":{"filters":[]},"data":{"filters":[]}},"t-text-common-df98.301ad4b5":{"attributeName":"tTextCommonx0x0x3x2","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-select-085e.2622074cf":{"attributeName":"tSelectx0x0x3x3","activeValue":{"filters":[]},"options":{"filters":[{"name":"pollution2TypeSelectOptionAddAll"}],"name":"getPieChartData","id":"396d7959624c4e1584f19668f741444c","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"PARENT_REGION_CODE":"global.REGION_CODE","REGION_PATH":"global.REGION_CODE","END_TIME":"state.endTime","START_TIME":"state.startTime","interfaceId":"b5cead1b7f3431f378f560574c209845"}},"alias":{"filters":[]},"multiple":{"filters":[]},"placeholder":{"filters":[]},"clearable":{"filters":[]},"disabled":{"filters":[]},"name":{"filters":[]},"autocomplete":{"filters":[]},"filterable":{"filters":[]},"no-match-text":{"filters":[]},"no-data-text":{"filters":[]},"cStyle":{"filters":[]},"scrollbarThumbColor":{"filters":[]},"scrollbarTrackColor":{"filters":[]},"scrollbarWidth":{"filters":[]},"data":{"filters":[]}},"t-col-2405.583fb7f2a":{"attributeName":"tColx0x0x4","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-table-2f9b.7c8dff12e":{"attributeName":"tTablex0x0x4x0","height":{"filters":[]},"stripe":{"filters":[]},"border":{"filters":[]},"autoScroll":{"filters":[]},"speed":{"filters":[]},"columns":{"filters":[]},"data":{"filters":[{"name":"filterTableList"}],"name":"getTableListData","id":"b01f7f43c58d4d29a665202b1c65c3e9","returnDataPath":"data","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"pageSize":"state.pageInfo.pageSize","pageNum":"state.pageInfo.pageNum","TOTAL_COUNT":"3","REGION_CODE":"state.regionCode","POLLUTIONTG":"state.pollutionType","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME":"state.endTime","START_TIME":"state.startTime","interfaceId":"59742a52d7105fc17bd40ca9ec0f14d0"}},"defaultSort":{"filters":[]},"cStyle":{"filters":[]}},"t-col-a065.67a78e58a":{"attributeName":"tColx0x0x5","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-pagination-base-12da.a12b98d78":{"attributeName":"tPaginationBasex0x0x5x0","total":{"filters":[]},"small":{"filters":[]},"pageSize":{"filters":[]},"pagerCount":{"filters":[]},"currentPage":{"filters":[]},"layout":{"filters":[]},"pageSizes":{"filters":[]},"disabled":{"filters":[]},"cStyle":{"filters":[]}},"t-text-common-ca9f.dc31701be":{"attributeName":"tTextCommonx0x1","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-date-picker-ee2c.6140a0b9":{"attributeName":"tDatePickerx0x2","placeholder":{"filters":[]},"startPlaceholder":{"filters":[]},"endPlaceholder":{"filters":[]},"type":{"filters":[]},"clearable":{"filters":[]},"rangeSeparator":{"filters":[]},"default-date":{"filters":[]},"separator":{"filters":[]},"readonly":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}}};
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
   pageInfo: {"pageNum":1,"pageSize":10,"total":0,"pages":0},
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
tRowx0x0: {
defaultStyle: {
            default: {"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"1%","top":"50px","paddingLeft":"0px","paddingRight":"0px","paddingTop":"10px","paddingBottom":"10px","gap":"20px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"1%","top":"50px","paddingLeft":"0px","paddingRight":"0px","paddingTop":"10px","paddingBottom":"10px","gap":"20px"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x0: {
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
tComponentx0x0x0x0: {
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
tTextUnitx0x0x0x1: {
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
tColx0x0x1: {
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
tRowx0x0x1x0: {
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
tColx0x0x1x0x0: {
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
tChartBarSimplex0x0x1x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"333px","position":"unset","left":"57px","top":"108px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""},
            
            },
bar: computed(() => activeChartTheme.value?.bar),
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"333px","position":"unset","left":"57px","top":"108px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","animationName":""}},"emptyText":{"default":{"color":"var(--t-white)","fontSize":"var(--text-size-14)"}}},
options: computed(() => _.merge({}, activeChartThemeOptions.value, {"grid":{"containLabel":true,"top":"16%"},"yAxis":{"name":"","splitLine":{"lineStyle":{"color":"rgba(255, 255, 255, 0.2)","type":"dashed"},"show":true},"nameTextStyle":{"color":"#B7E3FF","fontSize":22,"align":"center","padding":[0,46,11,0]},"axisLabel":{"margin":8,"color":"rgba(237, 237, 237, 1)","fontSize":14},"nameLocation":"end","axisLine":{"show":false}},"xAxis":{"axisLabel":{"fontSize":14,"margin":18,"rotate":45},"axisLine":{"show":false}},"legend":{"orient":"horizontal","textStyle":{"color":"rgba(255, 255, 255, 1)","fontSize":12},"show":true,"icon":"roundRect","itemGap":16,"itemWidth":14,"itemHeight":14},"tooltip":{"backgroundColor":"var(--business-dialog-bg)","borderColor":"rgba(255, 255, 255, 0)","textStyle":{"color":"var(--t-white)"}},"color":["#2ec7c9","#b6a2de","#5ab1ef","#ffb980","#d87a80","#8d98b3","#e5cf0d","#97b552","#95706d","#dc69aa","#07a2a4","#9a7fd1","#588dd5","#f5994e","#c05050","#59678c","#c9ab00","#7eb00a","#6f5553","#c14089"]})),
data:[{"region_code":"350782000000","region_name":"武夷山市","total":"161","finish_number":"161"},{"region_code":"350721000000","region_name":"顺昌县","total":"65","finish_number":"65"},{"region_code":"350724000000","region_name":"松溪县","total":"134","finish_number":"134"},{"region_code":"350701000000","region_name":"市辖区","total":"3","finish_number":"3"},{"region_code":"350703000000","region_name":"建阳区","total":"207","finish_number":"207"},{"region_code":"350783000000","region_name":"建瓯市","total":"225","finish_number":"225"},{"region_code":"350723000000","region_name":"光泽县","total":"60","finish_number":"60"},{"region_code":"350722000000","region_name":"浦城县","total":"263","finish_number":"263"},{"region_code":"350702000000","region_name":"延平区","total":"249","finish_number":"249"},{"region_code":"350781000000","region_name":"邵武市","total":"255","finish_number":"255"},{"region_code":"350725000000","region_name":"政和县","total":"118","finish_number":"118"}],
seriesSetting:{"xAxisLabel":"region_name","data":[{"name":"受理总数","dataKey":"total","style":{"barWidth":14,"itemStyle":{"color":{"colorStops":[{"offset":0,"color":"rgba(47,191,247,0.68)"},{"offset":1,"color":"rgba(126,219,255,1)"}]},"barBorderColor":"rgba(126, 219, 255, 1)","borderRadius":1,"barBorderWidth":1}}},{"name":"已办结","dataKey":"finish_number","style":{"barWidth":14,"itemStyle":{"color":{"colorStops":[{"offset":0.0045045045045045045,"color":"rgba(244,220,0,0.51)"},{"offset":1,"color":"rgba(255,245,153,1)"}]},"barBorderColor":"rgba(255, 245, 153, 1)","borderRadius":1,"barBorderWidth":1}}}]}, 
 },
},
tColx0x0x1x0x1: {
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
tChartPieDoughnutDatax0x0x1x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"322px","position":"unset","left":"752px","top":"155px","color":"","animationName":""},
            
            },
 default: { 
 
data:[{"pollutionctg":"足球","number":"1"}],
alias:{"value":"number","name":"pollutionctg"},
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
cStyle:{"wrapper":{"default":{"width":"100%","height":"322px","position":"unset","left":"752px","top":"155px","color":"","animationName":""}},"innerText":{"default":{"color":"#fff"}},"legendItem":{"default":{"width":"218PX","height":"40PX"}},"legendName":{"default":{"color":"#B7E3FF","fontSize":"14PX"}},"legendValue":{"default":{"color":"#fff","fontSize":"14PX"}},"chart":{"default":{"width":"241px"}},"legendUnit":{"default":{"fontSize":14,"color":"rgba(255, 255, 255, 0.8)"}},"emptyText":{"default":{"color":"var(--t-white)","fontSize":"var(--text-size-14)"}}},
innerStyle:{"numberFontsize":22,"numberColor":"#fff","numberFontWeight":"normal","align":"top","textColor":"#fff","textFontSize":22,"unitFontSize":14,"unitColor":"#fff"},
showCenterTime:2000, 
 },
},
tColx0x0x2: {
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
tComponentx0x0x2x0: {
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
tTextUnitx0x0x2x1: {
defaultStyle: {
            default: {"width":"auto","height":"auto","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"absolute","left":"0px","top":"0px","zIndex":999,"paddingLeft":"60px","paddingTop":"9px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"auto","height":"auto","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"absolute","left":"0px","top":"0px","zIndex":999,"paddingLeft":"60px","paddingTop":"9px","animationName":""}},"unit":{"default":{"fontSize":"17px","fontFamily":"方正综艺","lineHeight":"20px"}},"text":{"default":{"lineHeight":"20px","fontSize":"17px"}}},
content:"3次以上仍重复投诉清单",
unit:"",
showOverflowTooltip:true, 
 },
},
tColx0x0x3: {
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
tTextCommonx0x0x3x0: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px"},
            
            },
 default: { 
 
label:"行政区域",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"39px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px"}}}, 
 },
},
tSelectx0x0x3x1: {
defaultStyle: {
            default: {"width":"268px","height":"32px","fontSize":"14px","color":"var(--business-white)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","position":"unset","left":"179px","top":"514px"},
            
            },
 default: { 
 
activeValue:"",
options:[{"region_name":"全部","region_code":""},{"key_region_code":"a7ab9c49-d105-442f-8e41-72b11e6ec433","region_code":"350701000000","point_code":"350701","region_name":"市辖区","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350701000000","region_allname":"福建省\\南平市\\市辖区","area_code":"b0020","longitude":"","latitude":"","tree_path":"福建省$南平市$市辖区$350000000000$350700000000$350701000000","version":"201903","short_name":"市辖区","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SXQ","region_level":"4","town_code":"350701000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":""},{"key_region_code":"946391da-8793-4626-9690-4efabf85ef3c","region_code":"350702000000","point_code":"350702","region_name":"延平区","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350702000000","region_allname":"福建省\\南平市\\延平区","area_code":"b0020","longitude":"118.245","latitude":"26.5876","tree_path":"福建省$南平市$延平区$350000000000$350700000000$350702000000","version":"201903","short_name":"延平区","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"YPQ","region_level":"4","town_code":"350702000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":""},{"key_region_code":"b4af36a1-c1e4-44ec-a084-24b23f466de1","region_code":"350703000000","point_code":"350703","region_name":"建阳区","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350703000000","region_allname":"福建省\\南平市\\建阳区","area_code":"","longitude":"118.057","latitude":"27.4071","tree_path":"福建省$南平市$建阳区$350000000000$350700000000$350703000000","version":"201903","short_name":"","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"JYQ","region_level":"4","town_code":"350703000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"},{"key_region_code":"1e470806-5a9f-45be-bf12-b029ad001389","region_code":"350721000000","point_code":"350721","region_name":"顺昌县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350721000000","region_allname":"福建省\\南平市\\顺昌县","area_code":"b0020","longitude":"117.864","latitude":"26.9063","tree_path":"福建省$南平市$顺昌县$350000000000$350700000000$350721000000","version":"201903","short_name":"顺昌县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SCX","region_level":"4","town_code":"350721000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"6422a664-1a42-46a5-8a36-89da79af9db6","region_code":"350722000000","point_code":"350722","region_name":"浦城县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350722000000","region_allname":"福建省\\南平市\\浦城县","area_code":"b0020","longitude":"118.514","latitude":"27.941","tree_path":"福建省$南平市$浦城县$350000000000$350700000000$350722000000","version":"201903","short_name":"浦城县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"PCX","region_level":"4","town_code":"350722000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"8cda87ed-5186-4027-b2fc-5fe86e0dc95d","region_code":"350723000000","point_code":"350723","region_name":"光泽县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350723000000","region_allname":"福建省\\南平市\\光泽县","area_code":"b0020","longitude":"117.344","latitude":"27.6537","tree_path":"福建省$南平市$光泽县$350000000000$350700000000$350723000000","version":"201903","short_name":"光泽县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"GZX","region_level":"4","town_code":"350723000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"28d7d0c9-2a99-4a7b-94ab-382398fd8f4d","region_code":"350724000000","point_code":"350724","region_name":"松溪县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350724000000","region_allname":"福建省\\南平市\\松溪县","area_code":"b0020","longitude":"118.755","latitude":"27.6088","tree_path":"福建省$南平市$松溪县$350000000000$350700000000$350724000000","version":"201903","short_name":"松溪县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SXX","region_level":"4","town_code":"350724000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"5d14174e-2a82-46bb-bf89-0a27d0166ccf","region_code":"350725000000","point_code":"350725","region_name":"政和县","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350725000000","region_allname":"福建省\\南平市\\政和县","area_code":"b0020","longitude":"118.965","latitude":"27.3216","tree_path":"福建省$南平市$政和县$350000000000$350700000000$350725000000","version":"201903","short_name":"政和县","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"ZHX","region_level":"4","town_code":"350725000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"2"},{"key_region_code":"c4a061f7-1d47-4328-878e-bdec912bcae8","region_code":"350781000000","point_code":"350781","region_name":"邵武市","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350781000000","region_allname":"福建省\\南平市\\邵武市","area_code":"b0020","longitude":"117.47","latitude":"27.2338","tree_path":"福建省$南平市$邵武市$350000000000$350700000000$350781000000","version":"201903","short_name":"邵武市","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"SWS","region_level":"4","town_code":"350781000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"},{"key_region_code":"47f74a7f-3425-4867-b45f-ec0e2a1ea4d9","region_code":"350782000000","point_code":"350782","region_name":"武夷山市","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350782000000","region_allname":"福建省\\南平市\\武夷山市","area_code":"b0020","longitude":"118.002","latitude":"27.7451","tree_path":"福建省$南平市$武夷山市$350000000000$350700000000$350782000000","version":"201903","short_name":"武夷山市","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"WYSS","region_level":"4","town_code":"350782000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"},{"key_region_code":"9bb7bf15-d8c7-4088-a3ca-ce6ac35a9a63","region_code":"350783000000","point_code":"350783","region_name":"建瓯市","parent_region_code":"350700000000","province_code":"350000000000","city_code":"350700000000","county_code":"350783000000","region_allname":"福建省\\南平市\\建瓯市","area_code":"b0020","longitude":"118.472","latitude":"27.0439","tree_path":"福建省$南平市$建瓯市$350000000000$350700000000$350783000000","version":"201903","short_name":"建瓯市","sys_create_time":"2019-03-20","sys_update_time":"2019-03-20","start_time":"1900-12-31","end_time":"9999-12-31","line_state":"生效","region_py":"JOS","region_level":"4","town_code":"350783000000","area_all_code":"","xmin":"","ymax":"","xmax":"","ymin":"","sort_num":"","REGION_TYPE":"1"}],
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
data:{"filters":[{"id":"8dc8b02cc32b4abbbeed2e69e95b87fb","name":"selectOptionAddAll"}],"data":[]}, 
 },
},
tTextCommonx0x0x3x2: {
defaultStyle: {
            default: {"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"492px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px","marginLeft":"40px"},
            
            },
 default: { 
 
label:"污染类型",
editable:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"492px","top":"520px","background":"unset","backgroundClip":"unset","animationName":"","marginRight":"20px","marginLeft":"40px"}}}, 
 },
},
tSelectx0x0x3x3: {
defaultStyle: {
            default: {"width":"268px","height":"32px","fontSize":"14px","color":"var(--t-text)","backgroundColor":"var(--t-select-fill-bg)","borderLeft":"1px solid var(--business-select-border)","borderTop":"1px solid var(--business-select-border)","borderRight":"1px solid var(--business-select-border)","borderBottom":"1px solid var(--business-select-border)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","paddingLeft":"10px","paddingRight":"0px","animationName":"","position":"unset","left":"632px","top":"514px"},
            
            },
 default: { 
 
activeValue:"",
options:[{"pollutionctgLabel":"全部","pollutionctg":""},{"pollutionctg":"大气污染","number":"1033","pollutionctgLabel":"大气污染"},{"pollutionctg":"噪声污染","number":"338","pollutionctgLabel":"噪声污染"},{"pollutionctg":"水污染","number":"286","pollutionctgLabel":"水污染"},{"pollutionctg":"固废污染","number":"101","pollutionctgLabel":"固废污染"},{"pollutionctg":"噪音污染","number":"9","pollutionctgLabel":"噪音污染"},{"pollutionctg":"生态破坏","number":"2","pollutionctgLabel":"生态破坏"},{"pollutionctg":"土壤污染","number":"2","pollutionctgLabel":"土壤污染"},{"pollutionctg":"其他","number":"93","pollutionctgLabel":"其他"}],
alias:{"label":"pollutionctgLabel","value":"pollutionctg","disabled":"disabled"},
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
data:{"filters":[{"id":"8dc8b02cc32b4abbbeed2e69e95b87fb","name":"selectOptionAddAll"}],"data":[]}, 
 },
},
tColx0x0x4: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"10px"}}}, 
 },
},
tTablex0x0x4x0: {
defaultStyle: {
            default: {"width":"100%","height":"230px","position":"unset","left":"27px","top":"563px","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","animationName":"","--el-text-color-secondary":"var(--business-show-bg60)"},
            
            },
 default: { 
 
height:"240px",
stripe:true,
border:false,
autoScroll:"null",
speed:6,
columns:[{"label":"序号","key":"number","align":"center","operationList":[],"stateList":[{"name":"true","fontStyle":{"color":"","fontSize":"","fontWeight":"normal","padding":"","margin":"","width":"","height":"","lineHeight":"","borderRadius":"","borderWidth":"0PX","borderStyle":"solid","background":"","backgroundImage":"","backgroundSize":"100%"},"imageStyle":{"backgroundImage":"var(--business-position)","marginRight":"","borderRadius":"","width":"14PX","height":"16PX"},"cellStyle":{"background":""}},{"name":"false","fontStyle":{"color":"","fontSize":"","fontWeight":"normal","padding":"","margin":"","width":"","height":"","lineHeight":"","borderRadius":"","borderWidth":"0PX","borderStyle":"solid","background":"","backgroundImage":"","backgroundSize":"100%"},"imageStyle":{"backgroundImage":"assets/images/2024-12-16/d38cb22aa4624c52888764962d9eb259.svg","marginRight":"","borderRadius":"","width":"14PX","height":"16PX"},"cellStyle":{"background":""}}],"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"0","vertical-align":"-3px"},"fontStyle":{"padding":"","background":""}},"width":"50px","type":"default","stateKey":"iconStatus"},{"label":"行政区域","type":"default","key":"region_name","stateKey":"","width":"162px","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"0 2px","padding":"","fontWeight":"normal","fontSize":"14PX"}}},{"label":"被投诉对象","type":"default","key":"enter_name","stateKey":"","width":"auto","minWidth":"","align":"left","headerAlign":"left","sortable":false,"showOverflowTooltip":true,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"4px 0 0 0","padding":"","fontWeight":"normal","fontSize":"14PX","color":"rgba(255, 255, 255, 1)"}},"stateList":[]},{"label":"污染类别","type":"default","key":"pollutionctg","stateKey":"","width":"300px","minWidth":"","align":"left","headerAlign":"left","sortable":false,"showOverflowTooltip":false,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"4px 0 0 0","padding":"","fontWeight":"normal","fontSize":"14PX","color":"var(--t-white)"}},"stateList":[],"fixed":false,"operationList":[]},{"label":"投诉次数","type":"default","key":"total_count","stateKey":"","width":"100px","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":false,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"4px 0 0 0","padding":"","fontWeight":"normal","fontSize":"14PX","color":"var(--t-white)"}},"stateList":[],"fixed":false,"operationList":[]},{"label":"详情","type":"operation","key":"opt","stateKey":"","width":"100px","minWidth":"","align":"center","headerAlign":"center","sortable":false,"showOverflowTooltip":false,"style":{"imageStyle":{"backgroundImage":"","width":"14PX","height":"16PX","margin":"4px 0 0 0"},"fontStyle":{"margin":"4px 0 0 0","padding":"","fontWeight":"normal","fontSize":"14PX","color":"var(--t-white)"}},"stateList":[],"fixed":false,"operationList":[{"name":"查看","id":"view","fontStyle":{"color":"rgba(5,245,251,1)"}}]}],
data:[{"number":1,"region_code":"350722000000","region_name":"浦城县","enter_name":"绿康生化股份有限公司","total_count":"31","pollutionctg":"大气污染、水污染、固废污染、其他","opt":"view"},{"number":2,"region_code":"350703000000","region_name":"建阳区","enter_name":"福建鑫志鸿生物科技有限公司","total_count":"21","pollutionctg":"大气污染、水污染、固废污染","opt":"view"},{"number":3,"region_code":"350724000000","region_name":"松溪县","enter_name":"福建常松新材料科技有限公司","total_count":"19","pollutionctg":"大气污染、噪声污染、其他","opt":"view"},{"number":4,"region_code":"350702000000","region_name":"延平区","enter_name":"南平市三田牧业有限公司","total_count":"17","pollutionctg":"大气污染、水污染","opt":"view"},{"number":5,"region_code":"350702000000","region_name":"延平区","enter_name":"福建省勇锋新材料科技有限公司","total_count":"13","pollutionctg":"大气污染、噪声污染、水污染、固废污染","opt":"view"},{"number":6,"region_code":"350722000000","region_name":"浦城县","enter_name":"福建省圣新环保股份有限公司","total_count":"12","pollutionctg":"大气污染、水污染","opt":"view"},{"number":7,"region_code":"350722000000","region_name":"浦城县","enter_name":"福建圣农发展（浦城）有限公司","total_count":"8","pollutionctg":"大气污染、水污染","opt":"view"},{"number":8,"region_code":"350781000000","region_name":"邵武市","enter_name":"福建省鑫森炭业股份有限公司","total_count":"7","pollutionctg":"大气污染","opt":"view"},{"number":9,"region_code":"350781000000","region_name":"邵武市","enter_name":"福建华电邵武能源有限公司","total_count":"7","pollutionctg":"噪声污染","opt":"view"},{"number":10,"region_code":"350783000000","region_name":"建瓯市","enter_name":"建瓯市恒丰农牧发展有限公司","total_count":"6","pollutionctg":"大气污染、水污染","opt":"view"}],
defaultSort:{"prop":"number","order":"ascending"},
cStyle:{"wrapper":{"default":{"width":"100%","height":"230px","position":"unset","left":"27px","top":"563px","borderBottom":"0px solid rgba(23,62,228,0)","fontWeight":"400","animationName":"","--el-text-color-secondary":"var(--business-show-bg60)"}},"headerCell":{"default":{"borderBottom":"1px solid rgba(26,27,31,0)","borderLeft":"0px solid ","borderRight":"0px solid ","borderTop":"0px solid ","color":"var(--t-white)","width":"418px","height":"32px","backgroundColor":"var(--business-show-bg30)","fontSize":"14px","fontWeight":"600","marginRight":"0px","paddingTop":"4px","paddingBottom":"4px","marginBottom":"2px"}},"bodyCell":{"default":{"backgroundColor":"var(--business-show-bg10)","borderBottom":"2px solid rgba(26,27,31,0)","borderLeft":"0px solid ","borderRight":"0px solid ","borderTop":"2px solid rgba(26,27,31,0)","color":"rgba(255, 255, 255, 1)","height":"40px","paddingTop":"8px","paddingBottom":"8px"},"hover":{"backgroundColor":"var(--business-show-bg10)","cursor":"pointer"}},"stripeBodyCell":{"default":{"backgroundColor":"rgba(24, 37, 64, 0)","marginTop":"2px","marginBottom":"2px","borderLeft":"0px solid rgba(23,62,228,0)","borderTop":"0px solid rgba(23,62,228,0)","borderRight":"0px solid rgba(23,62,228,0)","borderBottom":"2px solid rgba(23,62,228,0)"}},"stripeBodyRow":{"default":{"backgroundColor":"rgba(24, 37, 64, 0)"},"hover":{"backgroundColor":"var(--business-show-bg10)"}},"rowWrapper":{"hover":{"backgroundColor":"var(--business-show-bg10)"}}}, 
 },
},
tColx0x0x5: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"right","alignItems":"center"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"right","alignItems":"center"}}}, 
 },
},
tPaginationBasex0x0x5x0: {
defaultStyle: {
            default: {"width":"auto","height":"38px","position":"unset","left":"911px","top":"927px","justifyContent":"center","alignItems":"center","flexDirection":"row","display":"flex","marginRight":"20px","paddingRight":"0px","animationName":""},
            
            },
 default: { 
 
total:0,
small:false,
pageSize:15,
pagerCount:7,
currentPage:1,
layout:" total,prev, pager, next",
pageSizes:[10,20,30,40,50,100],
disabled:false,
cStyle:{"wrapper":{"default":{"width":"auto","height":"38px","position":"unset","left":"911px","top":"927px","justifyContent":"center","alignItems":"center","flexDirection":"row","display":"flex","marginRight":"20px","paddingRight":"0px","animationName":""}},"jumpInput":{"default":{"color":"var(--t-pagination-font-color)","background":"var(--t-input-background-color)","backgroundClip":"unset","border":"auto !important","borderDirection":"all","borderLeft":"1px Solid #366B92","borderTop":"1px Solid #366B92","borderRight":"1px Solid #366B92","borderBottom":"1px Solid #366B92","fillType":"color","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomRightRadius":"4px","borderBottomLeftRadius":"4px","fontSize":"12px"},"active":{"color":"var(--t-pagination-active-color)","background":"unset","backgroundClip":"unset"},"hover":{"color":"var(--t-pagination-hover-color)","background":"unset","backgroundClip":"unset","borderTop":"1px Solid var(--t-pager-hover-border-color)","borderLeft":"1px Solid var(--t-pager-hover-border-color)","borderBottom":"1px Solid var(--t-pager-hover-border-color)","borderRight":"1px Solid var(--t-pager-hover-border-color)","borderDirection":"all"}},"pagerItem":{"default":{"color":"#fff","background":"var(--t-pagination-button-bg-color)","backgroundClip":"unset","fillType":"color","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomRightRadius":"4px","borderBottomLeftRadius":"4px","border":"auto !important","borderDirection":"all","borderLeft":"1px solid #366B92","borderTop":"1px solid #366B92","borderRight":"1px solid #366B92","borderBottom":"1px solid #366B92","fontSize":"12px"},"active":{"fillType":"color","color":"var(--common-white1)","backgroundClip":"unset","background":"linear-gradient(180deg,rgba(50, 169, 255, 0.8) 0.6246480855855856%,rgba(61, 126, 255, 0.8) 100%)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","borderLeft":"1px solid var(--theme-btn-hover)","borderTop":"1px solid var(--theme-btn-hover)","borderRight":"1px solid var(--theme-btn-hover)","borderBottom":"1px solid var(--theme-btn-hover)"},"hover":{"color":"var(--common-white1)","backgroundClip":"unset","borderTop":"1px solid var(--theme-btn-hover)","borderLeft":"1px solid var(--theme-btn-hover)","borderBottom":"1px solid var(--theme-btn-hover)","borderRight":"1px solid var(--theme-btn-hover)","borderDirection":"all","background":"linear-gradient(180deg,rgba(50, 169, 255, 0.8) 0.6246480855855856%,rgba(61, 126, 255, 0.8) 100%)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"jumpWrapper":{"default":{"color":"var(--t-pagination-font-color)","background":"unset","backgroundClip":"unset","fontSize":"12px"}},"sizesWrapper":{"default":{"color":"var(--t-pagination-font-color)","background":"unset","backgroundClip":"unset","fontSize":"12px"},"active":{"color":"var(--t-pagination-active-color)","background":"unset","backgroundClip":"unset"},"hover":{"color":"var(--t-pagination-hover-color)","background":"unset","backgroundClip":"unset"}},"total":{"default":{"color":"#C9E7F5","background":"unset","backgroundClip":"unset","fontSize":"12px","marginRight":"20px"}},"more":{"default":{"color":"var(--t-pagination-font-color)","background":"unset","backgroundClip":"unset","border":"auto !important","borderDirection":"all","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomRightRadius":"4px","borderBottomLeftRadius":"4px","borderLeft":"1px Solid #366B92","borderTop":"1px Solid #366B92","borderRight":"1px Solid #366B92","borderBottom":"1px Solid #366B92","fontSize":"12px"},"active":{"color":"var(--t-pagination-active-color)","background":"unset","backgroundClip":"unset"},"hover":{"color":"var(--t-pagination-hover-color)","background":"unset","backgroundClip":"unset","borderTop":"1px Solid var(--t-pager-hover-border-color)","borderLeft":"1px Solid var(--t-pager-hover-border-color)","borderBottom":"1px Solid var(--t-pager-hover-border-color)","borderRight":"1px Solid var(--t-pager-hover-border-color)","borderDirection":"all"}},"sizesInput":{"default":{"color":"var(--t-pagination-font-color)","background":"unset","backgroundClip":"unset","border":"auto !important","borderDirection":"all","borderLeft":"1px Solid #366B92","borderTop":"1px Solid #366B92","borderRight":"1px Solid #366B92","borderBottom":"1px Solid #366B92","fontSize":"12px"},"active":{"color":"var(--t-pagination-active-color)","background":"unset","backgroundClip":"unset"},"hover":{"color":"var(--t-pagination-hover-color)","background":"unset","backgroundClip":"unset","borderTop":"1px Solid var(--t-pager-hover-border-color)","borderLeft":"1px Solid var(--t-pager-hover-border-color)","borderBottom":"1px Solid var(--t-pager-hover-border-color)","borderRight":"1px Solid var(--t-pager-hover-border-color)","borderDirection":"all"}},"pager":{"default":{"color":"#fff","background":"unset","backgroundClip":"unset","border":"auto !important","borderDirection":"all","borderLeft":"1px solid var(--theme-btn-default)","borderTop":"1px solid var(--theme-btn-default)","borderRight":"1px solid var(--theme-btn-default)","borderBottom":"1px solid var(--theme-btn-default)","backgroundColor":"#1B4293","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"},"active":{"color":"var(--t-pagination-active-color)","background":"unset","backgroundClip":"unset"},"hover":{"color":"var(--common-white1)","background":"unset","backgroundClip":"unset","borderTop":"1px Solid var(--t-pager-hover-border-color)","borderLeft":"1px Solid var(--t-pager-hover-border-color)","borderBottom":"1px Solid var(--t-pager-hover-border-color)","borderRight":"1px Solid var(--t-pager-hover-border-color)","borderDirection":"all","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px"}},"sizesDropdownItem":{"default":{"color":"var(--t-select-dropdown-font-color)","background":"unset","backgroundClip":"unset","fontSize":"12px","fillType":"color"},"active":{"color":"var(--t-select-dropdown-active-font-color)","background":"unset","backgroundClip":"unset","fillType":"color"},"hover":{"color":"var(--t-select-dropdown-hover-font-color)","background":"unset","backgroundClip":"unset","fillType":"color"}},"sizesDropdownWrapper":{"default":{"border":"auto !important","borderDirection":"all","borderLeft":"1px Solid #366B92","borderTop":"1px Solid #366B92","borderRight":"1px Solid #366B92","borderBottom":"1px Solid #366B92","background":"var(--t-select-popper-bg-color)","fillType":"color","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomRightRadius":"4px","borderBottomLeftRadius":"4px"}}}, 
 },
},
tTextCommonx0x1: {
defaultStyle: {
            default: {"width":"96px","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"22px","top":"19px","background":"unset","backgroundClip":"unset"},
            
            },
 default: { 
 
label:"登记时间",
editable:false,
cStyle:{"wrapper":{"default":{"width":"96px","height":"20px","color":"#ffffff","fontFamily":"微软雅黑","fontWeight":"400","fontSize":"14px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"22px","top":"19px","background":"unset","backgroundClip":"unset"}}}, 
 },
},
tDatePickerx0x2: {
defaultStyle: {
            default: {"width":"507px","height":"31px","--t-date-picker-input-placeholder-color":"var(--business-text-avianize) !important","--t-date-picker-splitline-color":"var(--business-show-bg50) !important","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","overflow":"hidden","animationName":"","position":"unset","left":"107px","top":"16px"},
            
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
cStyle:{"wrapper":{"default":{"width":"507px","height":"31px","--t-date-picker-input-placeholder-color":"var(--business-text-avianize) !important","--t-date-picker-splitline-color":"var(--business-show-bg50) !important","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","borderTopLeftRadius":"4px","borderTopRightRadius":"4px","borderBottomLeftRadius":"4px","borderBottomRightRadius":"4px","overflow":"hidden","animationName":"","position":"unset","left":"107px","top":"16px"},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)"}},"inputWrapper":{"default":{"backgroundColor":"var(--business-show-bg30)","borderLeft":"1px none var(--business-show-bg50)","borderTop":"1px none var(--business-show-bg50)","borderRight":"1px none var(--business-show-bg50)","borderBottom":"1px none var(--business-show-bg50)","color":"#fff","fontSize":"14px","borderTopLeftRadius":"0px","borderTopRightRadius":"0px","borderBottomLeftRadius":"0px","borderBottomRightRadius":"0px","height":"100%"}},"inputDateIcons":{"default":{"color":"var(--business-text-avianize)"}},"dateWrapper":{"default":{"backgroundColor":"var(--business-dialog-bg)","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)"}},"prevAndNextMonthDate":{"default":{"color":"rgba(255, 255, 255, 0.4)"}},"todayWrapper":{"default":{"color":"var(--business-theme)","backgroundColor":"var(--business-show-bg15)","borderTopLeftRadius":"18px","borderTopRightRadius":"18px","borderBottomLeftRadius":"18px","borderBottomRightRadius":"18px"}},"currentDateWrapper":{"default":{"color":"rgba(255, 255, 255, 0.8)"},"hover":{"color":"var(--business-theme)"},"active":{"color":"rgba(255, 255, 255, 1)","backgroundColor":"var(--business-btn-default)","borderTopLeftRadius":"18px","borderTopRightRadius":"18px","borderBottomLeftRadius":"18px","borderBottomRightRadius":"18px"}},"selCurrentDateWrapper":{"default":{"backgroundColor":"var(--business-btn-default)","color":"rgba(255, 255, 255, 1)"}},"operatorArrow":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)"}},"dateHeaderWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)"}},"weekWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"}},"textBtnWrapper":{"default":{"borderLeft":"1px none rgba(253,9,1,0)","borderTop":"1px none rgba(253,9,1,0)","borderRight":"1px none rgba(253,9,1,0)","borderBottom":"1px none rgba(253,9,1,0)","color":"var(--business-btn-default)"},"hover":{"color":"var(--business-theme)"}},"okWrapper":{"default":{"color":"rgba(255, 255, 255, 1)","borderLeft":"1px solid rgba(255,255,255,1)","borderTop":"1px solid rgba(255,255,255,1)","borderRight":"1px solid rgba(255,255,255,1)","borderBottom":"1px solid rgba(255,255,255,1)"},"hover":{"borderLeft":"1px solid var(--business-theme)","borderTop":"1px solid var(--business-theme)","borderRight":"1px solid var(--business-theme)","borderBottom":"1px solid var(--business-theme)","color":"var(--business-theme)","backgroundColor":"rgba(255, 255, 255, 0)"}},"timePanelWrapper":{"default":{"backgroundColor":"var(--business-dialog-bg)","borderLeft":"1px solid var(--business-show-bg50)","borderTop":"1px solid var(--business-show-bg50)","borderRight":"1px solid var(--business-show-bg50)","borderBottom":"1px solid var(--business-show-bg50)","color":"rgba(239, 0, 0, 1)"}},"timePanelNumWrapper":{"default":{"color":"rgba(255, 255, 255, 1)"},"hover":{"color":"var(--business-theme)","backgroundColor":"rgba(255, 255, 255, 0)"}},"currentWeekWrapper":{"default":{"backgroundColor":"var(--business-show-bg15)"},"hover":{"backgroundColor":"var(--business-show-bg15)","color":"rgba(255, 255, 255, 1)"}},"rangeInputWrapper":{"default":{"backgroundColor":"rgba(255, 255, 255, 0)","fontSize":"14px","height":"100%"}},"rangeTimeWrapper":{"default":{"backgroundColor":"var(--business-show-bg15)"}}}, 
 },
},
});
const handleTableClick = (row,column) => {
console.log(row, column)
if (column.property === 'opt') {
  if (column.label === '详情') {
    global.dashboardGlobalVariables.dailyComplaint.complaintListItemName = row.enter_name;
    global.dashboardGlobalVariables.dailyComplaint.startTime = state.startTime;
    global.dashboardGlobalVariables.dailyComplaint.endTime = state.endTime;
    // const { longitude, latitude } = row;
    rootData.rootSocket.emit(
      'message',  // 固定的消息名称，不能修改
      {
        room: global.socketRoom,  // 房间号，一般使用全局变量socketRoom
        type: 'createDialog',  // 消息类型名称
        data: {
          data: {
            headerComName: "",
            contentComName: "inquirySuesTablePopComponent",
            maxWidth: "1600px",
            maxHeight: "930px",
            minWidth: "1000px",
            minHeight: "500px",
            isScalse: false,
            title: "日常信访详情"
          }
        }
      }
    );
  }

}
};
const setStartAndEndTimes = (data) => {
if (data?.length) {
  state.startTime = data[0];
  state.endTime = data[1];
}
};
const initData = () => {
state.startTime = '2025-01-01';
state.endTime = new Date().toISOString().split('T')[0]

state.registerTime = [state.startTime, state.endTime];
};
const onchange1768895242556 = (value,selectValueArr,selectValueItem) => {
// 设置变量值
state.regionCode = value;
};
const onchange1768895261261 = (value,selectValueArr,selectValueItem) => {
// 设置变量值
state.pollutionType = value;
};
const oncellClick1768878058574_0_0 = (row,column,cell,event) => {
// 执行自定义方法
handleTableClick(row,column);
};
const ondateChange1768895207616 = (data) => {
// 执行自定义方法
setStartAndEndTimes(data);
};
const oncurrentChange1769498088091 = (currentPage) => {
// 设置变量值
state.pageInfo.pageNum = currentPage;
// 事件交互-请求调用接口
apiRegistry.getData.request().then((res) => {
// 接口调取成功
}).catch((error) => {
// 接口调取失败
});
};
const oncurrentChange1769739131838_0_0 = (currentPage) => {
// 设置变量值
state.pageInfo.pageNum = currentPage;
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getBarChartData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [{"componentId":"t-chart-bar-simple-4e5f.d04a1aaee","componentName":"基础柱状图-t-chart-bar-simple","dataRefId":"93a07224e6ad42b19834ea585c347359","datasourceId":"e255fd0670904407a0caf6031e780b55","datasourceName":"getBarChartData","pageId":"48bf4c0530b24909b475d7df18799a50"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"END_TIME":"state.endTime","START_TIME":"state.startTime","interfaceId":"b0dde9dc4adae98915c6bc79d9c35538"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"END_TIME":state.endTime,"START_TIME":state.startTime,"interfaceId":"b0dde9dc4adae98915c6bc79d9c35538"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"END_TIME":state.endTime,"START_TIME":state.startTime,"interfaceId":"b0dde9dc4adae98915c6bc79d9c35538"});
                   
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
              bindComponents: [{"componentId":"t-table-2f9b.7c8dff12e","componentName":"表格-t-table","dataRefId":"18827dff4f2a4d2dba2514670698bc42","datasourceId":"b01f7f43c58d4d29a665202b1c65c3e9","datasourceName":"getTableListData","pageId":"48bf4c0530b24909b475d7df18799a50"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"pageSize":"state.pageInfo.pageSize","pageNum":"state.pageInfo.pageNum","TOTAL_COUNT":"3","REGION_CODE":"state.regionCode","POLLUTIONTG":"state.pollutionType","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME":"state.endTime","START_TIME":"state.startTime","interfaceId":"59742a52d7105fc17bd40ca9ec0f14d0"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"pageSize":state.pageInfo.pageSize,"pageNum":state.pageInfo.pageNum,"TOTAL_COUNT":"3","REGION_CODE":state.regionCode,"POLLUTIONTG":state.pollutionType,"PARENT_REGION_CODE":global.REGION_CODE,"END_TIME":state.endTime,"START_TIME":state.startTime,"interfaceId":"59742a52d7105fc17bd40ca9ec0f14d0"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"pageSize":state.pageInfo.pageSize,"pageNum":state.pageInfo.pageNum,"TOTAL_COUNT":"3","REGION_CODE":state.regionCode,"POLLUTIONTG":state.pollutionType,"PARENT_REGION_CODE":global.REGION_CODE,"END_TIME":state.endTime,"START_TIME":state.startTime,"interfaceId":"59742a52d7105fc17bd40ca9ec0f14d0"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getTableListData'] = res.data;
                
     if (res?.data?.head?.pageInfo) {
  // state.pageInfo = res?.data?.head?.pageInfo;
  state.pageInfo.total = res?.data?.head?.pageInfo.total;
  state.pageInfo.pages = res?.data?.head?.pageInfo.pages;
} else {
  state.pageInfo = {
    "pageNum": 1,
    "pageSize": 20,
    "total": 0,
    "pages": 0
  }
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
 getPieChartData: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [{"componentId":"t-chart-pie-doughnut-data-7cff.b647dcb52","componentName":"甜甜圈饼图-t-chart-pie-doughnut-data","dataRefId":"b43ef2a81b99402490a0aa58da01a376","datasourceId":"396d7959624c4e1584f19668f741444c","datasourceName":"getPieChartData","pageId":"48bf4c0530b24909b475d7df18799a50"},{"componentId":"t-select-085e.2622074cf","componentName":"单项选择器-t-select","dataRefId":"c4d59becaef641bdbba5bb997fd15159","datasourceId":"396d7959624c4e1584f19668f741444c","datasourceName":"getPieChartData","pageId":"48bf4c0530b24909b475d7df18799a50"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"PARENT_REGION_CODE":"global.REGION_CODE","REGION_PATH":"global.REGION_CODE","END_TIME":"state.endTime","START_TIME":"state.startTime","interfaceId":"b5cead1b7f3431f378f560574c209845"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"PARENT_REGION_CODE":global.REGION_CODE,"REGION_PATH":global.REGION_CODE,"END_TIME":state.endTime,"START_TIME":state.startTime,"interfaceId":"b5cead1b7f3431f378f560574c209845"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"PARENT_REGION_CODE":global.REGION_CODE,"REGION_PATH":global.REGION_CODE,"END_TIME":state.endTime,"START_TIME":state.startTime,"interfaceId":"b5cead1b7f3431f378f560574c209845"});
                   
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
              bindComponents: [{"componentId":"t-select-14eb.d890d32b2","componentName":"单项选择器-t-select","dataRefId":"bd074651c6f34062af37df0551d5aa0d","datasourceId":"9b6facea76a7445da8b435b127cfeaad","datasourceName":"getRegioData","pageId":"48bf4c0530b24909b475d7df18799a50"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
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
watch(() => [state.startTime], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getBarChartData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
// 监听变量，调取接口
watch(() => [state.pageInfo.pageSize,state.pageInfo.pageNum,state.regionCode,state.pollutionType,state.endTime,state.startTime], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getTableListData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
// 监听变量，调取接口
watch(() => [state.endTime,state.startTime], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getPieChartData', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-dailyComplaintPopup', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
initData();
onMounted(() => {
setPageScale('t-l-c-dailyComplaintPopup', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tRowx0x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0.default, componentState.tRowx0x0?.[state.screenSize]));

 const tColx0x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x0.default, componentState.tColx0x0x0?.[state.screenSize]));

 const tComponentx0x0x0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0x0x0.default, componentState.tComponentx0x0x0x0?.[state.screenSize]));

 const tTextUnitx0x0x0x1ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x0x0x1.default, componentState.tTextUnitx0x0x0x1?.[state.screenSize]));

 const tColx0x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x1.default, componentState.tColx0x0x1?.[state.screenSize]));

 const tRowx0x0x1x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0x1x0.default, componentState.tRowx0x0x1x0?.[state.screenSize]));

 const tColx0x0x1x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x1x0x0.default, componentState.tColx0x0x1x0x0?.[state.screenSize]));

 const tChartBarSimplex0x0x1x0x0x0ComputedData = computed(() => replaceCssVariables(_.merge({}, componentState.tChartBarSimplex0x0x1x0x0x0.default, componentState.tChartBarSimplex0x0x1x0x0x0?.[state.screenSize]), global?.theme || global?.activeTheme || '默认主题'));

 const tColx0x0x1x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x1x0x1.default, componentState.tColx0x0x1x0x1?.[state.screenSize]));

 const tChartPieDoughnutDatax0x0x1x0x1x0ComputedData = computed(() => replaceCssVariables(_.merge({}, componentState.tChartPieDoughnutDatax0x0x1x0x1x0.default, componentState.tChartPieDoughnutDatax0x0x1x0x1x0?.[state.screenSize]), global?.theme || global?.activeTheme || '默认主题'));

 const tColx0x0x2ComputedData = computed(() => _.merge({}, componentState.tColx0x0x2.default, componentState.tColx0x0x2?.[state.screenSize]));

 const tComponentx0x0x2x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0x2x0.default, componentState.tComponentx0x0x2x0?.[state.screenSize]));

 const tTextUnitx0x0x2x1ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x0x2x1.default, componentState.tTextUnitx0x0x2x1?.[state.screenSize]));

 const tColx0x0x3ComputedData = computed(() => _.merge({}, componentState.tColx0x0x3.default, componentState.tColx0x0x3?.[state.screenSize]));

 const tTextCommonx0x0x3x0ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x0x3x0.default, componentState.tTextCommonx0x0x3x0?.[state.screenSize]));

 const tSelectx0x0x3x1ComputedData = computed(() => _.merge({}, componentState.tSelectx0x0x3x1.default, componentState.tSelectx0x0x3x1?.[state.screenSize]));

 const tTextCommonx0x0x3x2ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x0x3x2.default, componentState.tTextCommonx0x0x3x2?.[state.screenSize]));

 const tSelectx0x0x3x3ComputedData = computed(() => _.merge({}, componentState.tSelectx0x0x3x3.default, componentState.tSelectx0x0x3x3?.[state.screenSize]));

 const tColx0x0x4ComputedData = computed(() => _.merge({}, componentState.tColx0x0x4.default, componentState.tColx0x0x4?.[state.screenSize]));

 const tTablex0x0x4x0ComputedData = computed(() => _.merge({}, componentState.tTablex0x0x4x0.default, componentState.tTablex0x0x4x0?.[state.screenSize]));

 const tColx0x0x5ComputedData = computed(() => _.merge({}, componentState.tColx0x0x5.default, componentState.tColx0x0x5?.[state.screenSize]));

 const tPaginationBasex0x0x5x0ComputedData = computed(() => _.merge({}, componentState.tPaginationBasex0x0x5x0.default, componentState.tPaginationBasex0x0x5x0?.[state.screenSize]));

 const tTextCommonx0x1ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x1.default, componentState.tTextCommonx0x1?.[state.screenSize]));

 const tDatePickerx0x2ComputedData = computed(() => _.merge({}, componentState.tDatePickerx0x2.default, componentState.tDatePickerx0x2?.[state.screenSize]));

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
tRowx0x0ComputedData,
tColx0x0x0ComputedData,
tComponentx0x0x0x0ComputedData,
tTextUnitx0x0x0x1ComputedData,
tColx0x0x1ComputedData,
tRowx0x0x1x0ComputedData,
tColx0x0x1x0x0ComputedData,
tChartBarSimplex0x0x1x0x0x0ComputedData,
tColx0x0x1x0x1ComputedData,
tChartPieDoughnutDatax0x0x1x0x1x0ComputedData,
tColx0x0x2ComputedData,
tComponentx0x0x2x0ComputedData,
tTextUnitx0x0x2x1ComputedData,
tColx0x0x3ComputedData,
tTextCommonx0x0x3x0ComputedData,
tSelectx0x0x3x1ComputedData,
tTextCommonx0x0x3x2ComputedData,
tSelectx0x0x3x3ComputedData,
tColx0x0x4ComputedData,
tTablex0x0x4x0ComputedData,
tColx0x0x5ComputedData,
tPaginationBasex0x0x5x0ComputedData,
tTextCommonx0x1ComputedData,
tDatePickerx0x2ComputedData,
onchange1768895242556,
onchange1768895261261,
oncellClick1768878058574_0_0,
oncurrentChange1769739131838_0_0,
ondateChange1768895207616,
};
},
};
