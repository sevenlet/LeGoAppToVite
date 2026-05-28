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

import { TCol, TComponent, TRow, TText, TextUnit } from '@ths/design';
export default {components: {
  TCol,
  TComponent,
  TRow,
  TText,
  TTextUnit: TextUnit,
},


template: 
`<div id="t-l-c-dailyComplaintPopupDetail" class="t-l-c-dailyComplaintPopupDetail" >` +
`<t-row id="t-row-4726.26c377488" class="dailyComplaintPopupDetail-t-row-0-0"  :c-style="tRowx0x0ComputedData.cStyle" :gutter="tRowx0x0ComputedData.gutter" :justify="tRowx0x0ComputedData.justify" :align="tRowx0x0ComputedData.align">` +
`<t-col id="t-col-d6ce.5e39a7186" class="dailyComplaintPopupDetail-t-col-0-0-0"  :span="tColx0x0x0ComputedData.span" :offset="tColx0x0x0ComputedData.offset" :push="tColx0x0x0ComputedData.push" :pull="tColx0x0x0ComputedData.pull" :c-style="tColx0x0x0ComputedData.cStyle">` +
`<t-row id="t-row-ca25.12cd4aefa" class="dailyComplaintPopupDetail-t-row-0-0-0-0"  :c-style="tRowx0x0x0x0ComputedData.cStyle" :gutter="tRowx0x0x0x0ComputedData.gutter" :justify="tRowx0x0x0x0ComputedData.justify" :align="tRowx0x0x0x0ComputedData.align">` +
`<t-col id="t-col-496b.9d2bc12f4" class="dailyComplaintPopupDetail-t-col-0-0-0-0-0"  :span="tColx0x0x0x0x0ComputedData.span" :offset="tColx0x0x0x0x0ComputedData.offset" :push="tColx0x0x0x0x0ComputedData.push" :pull="tColx0x0x0x0x0ComputedData.pull" :c-style="tColx0x0x0x0x0ComputedData.cStyle">` +
`<t-text id="t-text-3969.09744f8e4" class="dailyComplaintPopupDetail-t-text-0-0-0-0-0-0"  :label="tTextx0x0x0x0x0x0ComputedData.label" :editable="tTextx0x0x0x0x0x0ComputedData.editable" :c-style="tTextx0x0x0x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-9d4f.c9da9acb1" class="dailyComplaintPopupDetail-t-col-0-0-0-0-1"  :span="tColx0x0x0x0x1ComputedData.span" :offset="tColx0x0x0x0x1ComputedData.offset" :push="tColx0x0x0x0x1ComputedData.push" :pull="tColx0x0x0x0x1ComputedData.pull" :c-style="tColx0x0x0x0x1ComputedData.cStyle">` +
`<t-text id="t-text-7be7.6fbf83fa4" class="dailyComplaintPopupDetail-t-text-0-0-0-0-1-0"  :label="replaceCssVariables(getApiData('t-text-7be7.6fbf83fa4', 'label').value, global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x0x0x0x1x0ComputedData.editable" :c-style="tTextx0x0x0x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-8bfe.a1bb67618" class="dailyComplaintPopupDetail-t-col-0-0-1"  :span="tColx0x0x1ComputedData.span" :offset="tColx0x0x1ComputedData.offset" :push="tColx0x0x1ComputedData.push" :pull="tColx0x0x1ComputedData.pull" :c-style="tColx0x0x1ComputedData.cStyle">` +
`<t-row id="t-row-9818.e6682b6b6" class="dailyComplaintPopupDetail-t-row-0-0-1-0"  :c-style="tRowx0x0x1x0ComputedData.cStyle" :gutter="tRowx0x0x1x0ComputedData.gutter" :justify="tRowx0x0x1x0ComputedData.justify" :align="tRowx0x0x1x0ComputedData.align">` +
`<t-col id="t-col-f566.83ecf77ea" class="dailyComplaintPopupDetail-t-col-0-0-1-0-0"  :span="tColx0x0x1x0x0ComputedData.span" :offset="tColx0x0x1x0x0ComputedData.offset" :push="tColx0x0x1x0x0ComputedData.push" :pull="tColx0x0x1x0x0ComputedData.pull" :c-style="tColx0x0x1x0x0ComputedData.cStyle">` +
`<t-text id="t-text-e341.af1678059" class="dailyComplaintPopupDetail-t-text-0-0-1-0-0-0"  :label="tTextx0x0x1x0x0x0ComputedData.label" :editable="tTextx0x0x1x0x0x0ComputedData.editable" :c-style="tTextx0x0x1x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-a9a5.bdb769b2c" class="dailyComplaintPopupDetail-t-col-0-0-1-0-1"  :span="tColx0x0x1x0x1ComputedData.span" :offset="tColx0x0x1x0x1ComputedData.offset" :push="tColx0x0x1x0x1ComputedData.push" :pull="tColx0x0x1x0x1ComputedData.pull" :c-style="tColx0x0x1x0x1ComputedData.cStyle">` +
`<t-text id="t-text-7197.aeada77ec" class="dailyComplaintPopupDetail-t-text-0-0-1-0-1-0"  :label="replaceCssVariables(getApiData('t-text-7197.aeada77ec', 'label').value, global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x0x1x0x1x0ComputedData.editable" :c-style="tTextx0x0x1x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-0aed.8042d51ee" class="dailyComplaintPopupDetail-t-col-0-0-2"  :span="tColx0x0x2ComputedData.span" :offset="tColx0x0x2ComputedData.offset" :push="tColx0x0x2ComputedData.push" :pull="tColx0x0x2ComputedData.pull" :c-style="tColx0x0x2ComputedData.cStyle">` +
`<t-row id="t-row-af00.3171f1cb" class="dailyComplaintPopupDetail-t-row-0-0-2-0"  :c-style="tRowx0x0x2x0ComputedData.cStyle" :gutter="tRowx0x0x2x0ComputedData.gutter" :justify="tRowx0x0x2x0ComputedData.justify" :align="tRowx0x0x2x0ComputedData.align">` +
`<t-col id="t-col-bd87.0d1117caa" class="dailyComplaintPopupDetail-t-col-0-0-2-0-0"  :span="tColx0x0x2x0x0ComputedData.span" :offset="tColx0x0x2x0x0ComputedData.offset" :push="tColx0x0x2x0x0ComputedData.push" :pull="tColx0x0x2x0x0ComputedData.pull" :c-style="tColx0x0x2x0x0ComputedData.cStyle">` +
`<t-text id="t-text-3841.0bae6b6e3" class="dailyComplaintPopupDetail-t-text-0-0-2-0-0-0"  :label="tTextx0x0x2x0x0x0ComputedData.label" :editable="tTextx0x0x2x0x0x0ComputedData.editable" :c-style="tTextx0x0x2x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-0035.e31508b26" class="dailyComplaintPopupDetail-t-col-0-0-2-0-1"  :span="tColx0x0x2x0x1ComputedData.span" :offset="tColx0x0x2x0x1ComputedData.offset" :push="tColx0x0x2x0x1ComputedData.push" :pull="tColx0x0x2x0x1ComputedData.pull" :c-style="tColx0x0x2x0x1ComputedData.cStyle">` +
`<t-text id="t-text-56bb.2ae36cdf1" class="dailyComplaintPopupDetail-t-text-0-0-2-0-1-0"  :label="replaceCssVariables(getApiData('t-text-56bb.2ae36cdf1', 'label').value, global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x0x2x0x1x0ComputedData.editable" :c-style="tTextx0x0x2x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-a69b.71d6f54f6" class="dailyComplaintPopupDetail-t-col-0-0-3"  :span="tColx0x0x3ComputedData.span" :offset="tColx0x0x3ComputedData.offset" :push="tColx0x0x3ComputedData.push" :pull="tColx0x0x3ComputedData.pull" :c-style="tColx0x0x3ComputedData.cStyle">` +
`<t-row id="t-row-8895.c7d937b25" class="dailyComplaintPopupDetail-t-row-0-0-3-0"  :c-style="tRowx0x0x3x0ComputedData.cStyle" :gutter="tRowx0x0x3x0ComputedData.gutter" :justify="tRowx0x0x3x0ComputedData.justify" :align="tRowx0x0x3x0ComputedData.align">` +
`<t-col id="t-col-dc17.ade43219a" class="dailyComplaintPopupDetail-t-col-0-0-3-0-0"  :span="tColx0x0x3x0x0ComputedData.span" :offset="tColx0x0x3x0x0ComputedData.offset" :push="tColx0x0x3x0x0ComputedData.push" :pull="tColx0x0x3x0x0ComputedData.pull" :c-style="tColx0x0x3x0x0ComputedData.cStyle">` +
`<t-text id="t-text-3805.f2d90f652" class="dailyComplaintPopupDetail-t-text-0-0-3-0-0-0"  :label="tTextx0x0x3x0x0x0ComputedData.label" :editable="tTextx0x0x3x0x0x0ComputedData.editable" :c-style="tTextx0x0x3x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-3f91.23b7061d2" class="dailyComplaintPopupDetail-t-col-0-0-3-0-1"  :span="tColx0x0x3x0x1ComputedData.span" :offset="tColx0x0x3x0x1ComputedData.offset" :push="tColx0x0x3x0x1ComputedData.push" :pull="tColx0x0x3x0x1ComputedData.pull" :c-style="tColx0x0x3x0x1ComputedData.cStyle">` +
`<t-text id="t-text-162b.e0237e651" class="dailyComplaintPopupDetail-t-text-0-0-3-0-1-0"  :label="replaceCssVariables(getApiData('t-text-162b.e0237e651', 'label').value, global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x0x3x0x1x0ComputedData.editable" :c-style="tTextx0x0x3x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-9d49.8af461c4f" class="dailyComplaintPopupDetail-t-col-0-0-4"  :span="tColx0x0x4ComputedData.span" :offset="tColx0x0x4ComputedData.offset" :push="tColx0x0x4ComputedData.push" :pull="tColx0x0x4ComputedData.pull" :c-style="tColx0x0x4ComputedData.cStyle">` +
`<t-row id="t-row-3d3b.b2fafd4ac" class="dailyComplaintPopupDetail-t-row-0-0-4-0"  :c-style="tRowx0x0x4x0ComputedData.cStyle" :gutter="tRowx0x0x4x0ComputedData.gutter" :justify="tRowx0x0x4x0ComputedData.justify" :align="tRowx0x0x4x0ComputedData.align">` +
`<t-col id="t-col-0242.d744617f" class="dailyComplaintPopupDetail-t-col-0-0-4-0-0"  :span="tColx0x0x4x0x0ComputedData.span" :offset="tColx0x0x4x0x0ComputedData.offset" :push="tColx0x0x4x0x0ComputedData.push" :pull="tColx0x0x4x0x0ComputedData.pull" :c-style="tColx0x0x4x0x0ComputedData.cStyle">` +
`<t-text id="t-text-132d.3a58a880b" class="dailyComplaintPopupDetail-t-text-0-0-4-0-0-0"  :label="tTextx0x0x4x0x0x0ComputedData.label" :editable="tTextx0x0x4x0x0x0ComputedData.editable" :c-style="tTextx0x0x4x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-0e5e.963e62e72" class="dailyComplaintPopupDetail-t-col-0-0-4-0-1"  :span="tColx0x0x4x0x1ComputedData.span" :offset="tColx0x0x4x0x1ComputedData.offset" :push="tColx0x0x4x0x1ComputedData.push" :pull="tColx0x0x4x0x1ComputedData.pull" :c-style="tColx0x0x4x0x1ComputedData.cStyle">` +
`<t-text id="t-text-6483.b4f3e02c6" class="dailyComplaintPopupDetail-t-text-0-0-4-0-1-0"  :label="replaceCssVariables(getApiData('t-text-6483.b4f3e02c6', 'label').value, global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x0x4x0x1x0ComputedData.editable" :c-style="tTextx0x0x4x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-62b7.aa10d57b5" class="dailyComplaintPopupDetail-t-col-0-0-5"  :span="tColx0x0x5ComputedData.span" :offset="tColx0x0x5ComputedData.offset" :push="tColx0x0x5ComputedData.push" :pull="tColx0x0x5ComputedData.pull" :c-style="tColx0x0x5ComputedData.cStyle">` +
`<t-row id="t-row-a7f3.fb438fcd4" class="dailyComplaintPopupDetail-t-row-0-0-5-0"  :c-style="tRowx0x0x5x0ComputedData.cStyle" :gutter="tRowx0x0x5x0ComputedData.gutter" :justify="tRowx0x0x5x0ComputedData.justify" :align="tRowx0x0x5x0ComputedData.align">` +
`<t-col id="t-col-0ea5.2197c224a" class="dailyComplaintPopupDetail-t-col-0-0-5-0-0"  :span="tColx0x0x5x0x0ComputedData.span" :offset="tColx0x0x5x0x0ComputedData.offset" :push="tColx0x0x5x0x0ComputedData.push" :pull="tColx0x0x5x0x0ComputedData.pull" :c-style="tColx0x0x5x0x0ComputedData.cStyle">` +
`<t-text id="t-text-6cba.818bd81fe" class="dailyComplaintPopupDetail-t-text-0-0-5-0-0-0"  :label="tTextx0x0x5x0x0x0ComputedData.label" :editable="tTextx0x0x5x0x0x0ComputedData.editable" :c-style="tTextx0x0x5x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-3d5c.debe869f6" class="dailyComplaintPopupDetail-t-col-0-0-5-0-1"  :span="tColx0x0x5x0x1ComputedData.span" :offset="tColx0x0x5x0x1ComputedData.offset" :push="tColx0x0x5x0x1ComputedData.push" :pull="tColx0x0x5x0x1ComputedData.pull" :c-style="tColx0x0x5x0x1ComputedData.cStyle">` +
`<t-text id="t-text-585d.de137753b" class="dailyComplaintPopupDetail-t-text-0-0-5-0-1-0"  :label="replaceCssVariables(getApiData('t-text-585d.de137753b', 'label').value, global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x0x5x0x1x0ComputedData.editable" :c-style="tTextx0x0x5x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`</t-row>` +
`<t-component id="t-component-fbb0.fe0c5eddc" class="dailyComplaintPopupDetail-t-component-0-1"  :name="tComponentx0x1ComputedData.name" :loading="tComponentx0x1ComputedData.loading" :c-style="tComponentx0x1ComputedData.cStyle" :src="tComponentx0x1ComputedData.src" :component-name="tComponentx0x1ComputedData.componentName" :page-id="tComponentx0x1ComputedData.pageId" :page-code="tComponentx0x1ComputedData.pageCode">` +
`</t-component>` +
`<t-text-unit id="t-text-unit-9461.aeaf3d708" class="dailyComplaintPopupDetail-t-text-unit-0-2"  :c-style="tTextUnitx0x2ComputedData.cStyle" :content="tTextUnitx0x2ComputedData.content" :unit="tTextUnitx0x2ComputedData.unit" :show-overflow-tooltip="tTextUnitx0x2ComputedData.showOverflowTooltip">` +
`</t-text-unit>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-row-4726.26c377488":{"attributeName":"tRowx0x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-d6ce.5e39a7186":{"attributeName":"tColx0x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-ca25.12cd4aefa":{"attributeName":"tRowx0x0x0x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-496b.9d2bc12f4":{"attributeName":"tColx0x0x0x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3969.09744f8e4":{"attributeName":"tTextx0x0x0x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-9d4f.c9da9acb1":{"attributeName":"tColx0x0x0x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-7be7.6fbf83fa4":{"attributeName":"tTextx0x0x0x0x1x0","label":{"filters":[{"name":"setDefaultValue"}],"name":"getTableListDataCopy","id":"28a95533fa4b4117a49f5a5f1d09eef5","returnDataPath":"data[0].time","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"ID":"global.dashboardGlobalVariables.dailyComplaint.complaintListItemId","REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"}},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-8bfe.a1bb67618":{"attributeName":"tColx0x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-9818.e6682b6b6":{"attributeName":"tRowx0x0x1x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-f566.83ecf77ea":{"attributeName":"tColx0x0x1x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-e341.af1678059":{"attributeName":"tTextx0x0x1x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-a9a5.bdb769b2c":{"attributeName":"tColx0x0x1x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-7197.aeada77ec":{"attributeName":"tTextx0x0x1x0x1x0","label":{"filters":[{"name":"setDefaultValue"}],"name":"getTableListDataCopy","id":"28a95533fa4b4117a49f5a5f1d09eef5","returnDataPath":"data[0].casesource","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"ID":"global.dashboardGlobalVariables.dailyComplaint.complaintListItemId","REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"}},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-0aed.8042d51ee":{"attributeName":"tColx0x0x2","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-af00.3171f1cb":{"attributeName":"tRowx0x0x2x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-bd87.0d1117caa":{"attributeName":"tColx0x0x2x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3841.0bae6b6e3":{"attributeName":"tTextx0x0x2x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-0035.e31508b26":{"attributeName":"tColx0x0x2x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-56bb.2ae36cdf1":{"attributeName":"tTextx0x0x2x0x1x0","label":{"filters":[{"name":"setDefaultValue"}],"name":"getTableListDataCopy","id":"28a95533fa4b4117a49f5a5f1d09eef5","returnDataPath":"data[0].acceptperson","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"ID":"global.dashboardGlobalVariables.dailyComplaint.complaintListItemId","REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"}},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-a69b.71d6f54f6":{"attributeName":"tColx0x0x3","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-8895.c7d937b25":{"attributeName":"tRowx0x0x3x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-dc17.ade43219a":{"attributeName":"tColx0x0x3x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3805.f2d90f652":{"attributeName":"tTextx0x0x3x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-3f91.23b7061d2":{"attributeName":"tColx0x0x3x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-162b.e0237e651":{"attributeName":"tTextx0x0x3x0x1x0","label":{"filters":[{"name":"setDefaultValue"}],"name":"getTableListDataCopy","id":"28a95533fa4b4117a49f5a5f1d09eef5","returnDataPath":"data[0].originalcontent","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"ID":"global.dashboardGlobalVariables.dailyComplaint.complaintListItemId","REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"}},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-9d49.8af461c4f":{"attributeName":"tColx0x0x4","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-3d3b.b2fafd4ac":{"attributeName":"tRowx0x0x4x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-0242.d744617f":{"attributeName":"tColx0x0x4x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-132d.3a58a880b":{"attributeName":"tTextx0x0x4x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-0e5e.963e62e72":{"attributeName":"tColx0x0x4x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-6483.b4f3e02c6":{"attributeName":"tTextx0x0x4x0x1x0","label":{"filters":[{"name":"setDefaultValue"}],"name":"getTableListDataCopy","id":"28a95533fa4b4117a49f5a5f1d09eef5","returnDataPath":"data[0].sysenddate","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"ID":"global.dashboardGlobalVariables.dailyComplaint.complaintListItemId","REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"}},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-62b7.aa10d57b5":{"attributeName":"tColx0x0x5","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-a7f3.fb438fcd4":{"attributeName":"tRowx0x0x5x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-0ea5.2197c224a":{"attributeName":"tColx0x0x5x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-6cba.818bd81fe":{"attributeName":"tTextx0x0x5x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-3d5c.debe869f6":{"attributeName":"tColx0x0x5x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-585d.de137753b":{"attributeName":"tTextx0x0x5x0x1x0","label":{"filters":[{"name":"setDefaultValue"}],"name":"getTableListDataCopy","id":"28a95533fa4b4117a49f5a5f1d09eef5","returnDataPath":"data[0].suggestion","requestUrl":"global.npServiceBaseUrl-global.serviceBasePath","requestParams":{"ID":"global.dashboardGlobalVariables.dailyComplaint.complaintListItemId","REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"}},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-component-fbb0.fe0c5eddc":{"attributeName":"tComponentx0x1","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-unit-9461.aeaf3d708":{"attributeName":"tTextUnitx0x2","cStyle":{"filters":[]},"content":{"filters":[]},"unit":{"filters":[]},"showOverflowTooltip":{"filters":[]}}};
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
            default: {"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"1%","top":"70px","gap":"4px","paddingBottom":"15px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"98%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"1%","top":"70px","gap":"4px","paddingBottom":"15px"}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center"}}}, 
 },
},
tRowx0x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"24px","top":"45px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"24px","top":"45px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x0x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"108px","top":"-272px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"108px","top":"-272px"}}}, 
 },
},
tTextx0x0x0x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"128px","top":"-259px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"投诉时间",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"128px","top":"-259px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x0x0x0x1: {
defaultStyle: {
            default: {"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"108px","top":"-272px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"108px","top":"-272px"}}}, 
 },
},
tTextx0x0x0x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"},
            
            },
 default: { 
 
label:"2025-12-24",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"}}}, 
 },
},
tColx0x0x1: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tRowx0x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"34px","top":"55px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"34px","top":"55px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x1x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x0x1x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"来源渠道",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x0x1x0x1: {
defaultStyle: {
            default: {"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x0x1x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px","left":"260px","top":"-249px"},
            
            },
 default: { 
 
label:"省信访平台",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px","left":"260px","top":"-249px"}}}, 
 },
},
tColx0x0x2: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"20px","top":"20px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"20px","top":"20px"}}}, 
 },
},
tRowx0x0x2x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"44px","top":"65px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"44px","top":"65px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x2x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x0x2x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"经办人",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x0x2x0x1: {
defaultStyle: {
            default: {"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x0x2x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px","left":"270px","top":"-239px"},
            
            },
 default: { 
 
label:"陆义文",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px","left":"270px","top":"-239px"}}}, 
 },
},
tColx0x0x3: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"10px","top":"10px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"10px","top":"10px"}}}, 
 },
},
tRowx0x0x3x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"34px","top":"55px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"34px","top":"55px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x3x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x0x3x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"主要内容",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x0x3x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x0x3x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"},
            
            },
 default: { 
 
label:"该公司非法填埋生产中的发酵菌渣2000多吨，本人实名举报多次，初次向当地福建南平市浦城县生态环境局投诉，投诉时间（2025年4月12日，2025年5月12日），都以虚假未处理回复举报人已处理完。2025年5月30日由国家信访局转交福建南平市生态环境局处理，6月4日市生态环境局到绿康生化现场执法勘查挖掘，填埋点位4个属实，直到两个月过去也没有给举报人一个答复。同年8月5日举报人再次赶往福建省生态环境厅实名举报，8月8日省，市，县，三大生态环境部门联合现场执法，现场挖掘取样，后果非常严重，严重污染周边农田，水源，村庄等环境，并当天立案监察。结果至今过去4个多月之久，也没有对非法企业进行处理，依然填埋在地下严重污染，也没有给予举报人一个回复意见，多次向县，市生态环境局反映处理意见，县生态环境局只是告知举报人，绿康生化是县里唯一一家上市公司，县的龙头企业，县里的纳税大户等。难道这些就是允许企业违法行为的前提吗？恳请国家信访局依法监督，查处企业非法行为，并协同有关部门调查相关执法部门不作为，包庇等违法行为，还百姓一个青山绿水的生态环境。",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"}}}, 
 },
},
tColx0x0x4: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"20px","top":"20px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"20px","top":"20px"}}}, 
 },
},
tRowx0x0x4x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"44px","top":"65px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"44px","top":"65px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x4x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x0x4x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"反馈时间",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x0x4x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x0x4x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"}}}, 
 },
},
tColx0x0x5: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"30px","top":"30px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"30px","top":"30px"}}}, 
 },
},
tRowx0x0x5x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"54px","top":"75px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"54px","top":"75px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x0x5x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"138px","top":"-242px"},
            
            },
 default: { 
 
span:3,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"138px","top":"-242px"}}}, 
 },
},
tTextx0x0x5x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"158px","top":"-229px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"反馈内容",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"158px","top":"-229px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","padding":"5px, 10px","lineHeight":1.8,"fontSize":"20px","animationName":"","paddingLeft":"10px","paddingRight":"10px","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x0x5x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"138px","top":"-242px","paddingTop":"unset"},
            
            },
 default: { 
 
span:21,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"138px","top":"-242px","paddingTop":"unset"}}}, 
 },
},
tTextx0x0x5x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"280px","top":"-229px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"280px","top":"-229px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"20px","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","min-height":"36px"}}}, 
 },
},
tComponentx0x1: {
defaultStyle: {
            default: {"width":"1848px","height":"33px","margin":"0 auto","top":"21px","left":"10px","position":"unset"},
            
            },
 default: { 
 
name:"dialogTitleComponent",
loading:true,
cStyle:{"wrapper":{"default":{"width":"1848px","height":"33px","margin":"0 auto","top":"21px","left":"10px","position":"unset"}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/dialogTitle",
componentName:"dialogTitleComponent",
pageId:"051aca1b22bc4dbeb1baf06b72818d98",
pageCode:"dialogTitle", 
 },
},
tTextUnitx0x2: {
defaultStyle: {
            default: {"width":"282px","height":"20px","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"unset","left":"59px","top":"26px"},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"282px","height":"20px","fontSize":"17px","fontFamily":"方正综艺","color":"var(--t-white)","lineHeight":"20px","position":"unset","left":"59px","top":"26px"}},"unit":{"default":{"fontSize":"17px","fontFamily":"方正综艺","lineHeight":"20px"}},"text":{"default":{"lineHeight":"20px","fontSize":"17px"}}},
content:"信访件详情",
unit:"",
showOverflowTooltip:true, 
 },
},
});
const setDom = () => {

if (global.isFrame) {
  const styleDom = document.createElement('style');
  styleDom.innerHTML = `

.t-dialog .dialog {
  background-color: rgba(0, 53, 134, 0.95)  !important;
    width: calc(100% - 40px) !important;
    height: 940px !important;
    left: 20px !important;
    top: 20px !important;

}
  `;
  document.head.appendChild(styleDom);
} else {
  const styleDom = document.createElement('style');
  styleDom.innerHTML = `

.t-dialog .dialog {
  background-color: #04386f !important;
    width: 1600px !important;
    height: 930px !important;
    left: calc(50% - 800px) !important;
    top: calc(50% - 450px) !important;
  `;
  document.head.appendChild(styleDom);
}
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getTableListDataCopy: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: true, // 自动请求
              bindComponents: [{"componentId":"t-text-585d.de137753b","componentName":"反馈内容值-t-text","dataRefId":"5de2dca33c354b118f57a453f9cec3ac","datasourceId":"28a95533fa4b4117a49f5a5f1d09eef5","datasourceName":"getTableListDataCopy","pageId":"e53e159f4106419a85195fedf1084475"},{"componentId":"t-text-6483.b4f3e02c6","componentName":"反馈时间值-t-text","dataRefId":"8c3ddb2e888e459a8cfb6e23deeff261","datasourceId":"28a95533fa4b4117a49f5a5f1d09eef5","datasourceName":"getTableListDataCopy","pageId":"e53e159f4106419a85195fedf1084475"},{"componentId":"t-text-162b.e0237e651","componentName":"主要内容值-t-text","dataRefId":"e2929f614462471cbe7c4d18607ab25b","datasourceId":"28a95533fa4b4117a49f5a5f1d09eef5","datasourceName":"getTableListDataCopy","pageId":"e53e159f4106419a85195fedf1084475"},{"componentId":"t-text-7be7.6fbf83fa4","componentName":"投诉时间值-t-text","dataRefId":"b344619c4ebe42f29a54c36b6e408d34","datasourceId":"28a95533fa4b4117a49f5a5f1d09eef5","datasourceName":"getTableListDataCopy","pageId":"e53e159f4106419a85195fedf1084475"},{"componentId":"t-text-7197.aeada77ec","componentName":"来源渠道值-t-text","dataRefId":"266b9a1c6243430db4282cbaa7ef1c10","datasourceId":"28a95533fa4b4117a49f5a5f1d09eef5","datasourceName":"getTableListDataCopy","pageId":"e53e159f4106419a85195fedf1084475"},{"componentId":"t-text-56bb.2ae36cdf1","componentName":"经办人值-t-text","dataRefId":"3851c1e035c84b8995781e84bc18cd41","datasourceId":"28a95533fa4b4117a49f5a5f1d09eef5","datasourceName":"getTableListDataCopy","pageId":"e53e159f4106419a85195fedf1084475"}], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"ID":"global.dashboardGlobalVariables.dailyComplaint.complaintListItemId","REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":"global.REGION_CODE","END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"ID":global.dashboardGlobalVariables.dailyComplaint.complaintListItemId,"REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":global.REGION_CODE,"END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"ID":global.dashboardGlobalVariables.dailyComplaint.complaintListItemId,"REGION_CODE":"","PROBLEM_TYPE":"","PARENT_REGION_CODE":global.REGION_CODE,"END_TIME_LIMIT":"","START_TIME_LIMIT":"","interfaceId":"a5fc4ee46eaa5c8c393c7b13caa4d705"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getTableListDataCopy'] = res.data;
                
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
};
// 监听变量，调取接口
watch(() => ["","","",""], async () => {
                await requestApi(apiRegistry, apiDataCache, componentState, componentPropBindingMap, 'getTableListDataCopy', function(cacheKey, data, apiName) {
                    // 更新缓存
                    apiDataCache[cacheKey] = data;
                    apiDataMap[apiName] = data;
                });
                
},{
deep: true, // 深度监听
});
 function handleWindowResize() {
                            setPageScale('t-l-c-dailyComplaintPopupDetail', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
setDom();
onMounted(() => {
setPageScale('t-l-c-dailyComplaintPopupDetail', global.appScaleMode, 'normal');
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

 const tRowx0x0x0x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0x0x0.default, componentState.tRowx0x0x0x0?.[state.screenSize]));

 const tColx0x0x0x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x0x0x0.default, componentState.tColx0x0x0x0x0?.[state.screenSize]));

 const tTextx0x0x0x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x0x0x0x0.default, componentState.tTextx0x0x0x0x0x0?.[state.screenSize]));

 const tColx0x0x0x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x0x0x1.default, componentState.tColx0x0x0x0x1?.[state.screenSize]));

 const tTextx0x0x0x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x0x0x1x0.default, componentState.tTextx0x0x0x0x1x0?.[state.screenSize]));

 const tColx0x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x1.default, componentState.tColx0x0x1?.[state.screenSize]));

 const tRowx0x0x1x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0x1x0.default, componentState.tRowx0x0x1x0?.[state.screenSize]));

 const tColx0x0x1x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x1x0x0.default, componentState.tColx0x0x1x0x0?.[state.screenSize]));

 const tTextx0x0x1x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x1x0x0x0.default, componentState.tTextx0x0x1x0x0x0?.[state.screenSize]));

 const tColx0x0x1x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x1x0x1.default, componentState.tColx0x0x1x0x1?.[state.screenSize]));

 const tTextx0x0x1x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x1x0x1x0.default, componentState.tTextx0x0x1x0x1x0?.[state.screenSize]));

 const tColx0x0x2ComputedData = computed(() => _.merge({}, componentState.tColx0x0x2.default, componentState.tColx0x0x2?.[state.screenSize]));

 const tRowx0x0x2x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0x2x0.default, componentState.tRowx0x0x2x0?.[state.screenSize]));

 const tColx0x0x2x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x2x0x0.default, componentState.tColx0x0x2x0x0?.[state.screenSize]));

 const tTextx0x0x2x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x2x0x0x0.default, componentState.tTextx0x0x2x0x0x0?.[state.screenSize]));

 const tColx0x0x2x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x2x0x1.default, componentState.tColx0x0x2x0x1?.[state.screenSize]));

 const tTextx0x0x2x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x2x0x1x0.default, componentState.tTextx0x0x2x0x1x0?.[state.screenSize]));

 const tColx0x0x3ComputedData = computed(() => _.merge({}, componentState.tColx0x0x3.default, componentState.tColx0x0x3?.[state.screenSize]));

 const tRowx0x0x3x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0x3x0.default, componentState.tRowx0x0x3x0?.[state.screenSize]));

 const tColx0x0x3x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x3x0x0.default, componentState.tColx0x0x3x0x0?.[state.screenSize]));

 const tTextx0x0x3x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x3x0x0x0.default, componentState.tTextx0x0x3x0x0x0?.[state.screenSize]));

 const tColx0x0x3x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x3x0x1.default, componentState.tColx0x0x3x0x1?.[state.screenSize]));

 const tTextx0x0x3x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x3x0x1x0.default, componentState.tTextx0x0x3x0x1x0?.[state.screenSize]));

 const tColx0x0x4ComputedData = computed(() => _.merge({}, componentState.tColx0x0x4.default, componentState.tColx0x0x4?.[state.screenSize]));

 const tRowx0x0x4x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0x4x0.default, componentState.tRowx0x0x4x0?.[state.screenSize]));

 const tColx0x0x4x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x4x0x0.default, componentState.tColx0x0x4x0x0?.[state.screenSize]));

 const tTextx0x0x4x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x4x0x0x0.default, componentState.tTextx0x0x4x0x0x0?.[state.screenSize]));

 const tColx0x0x4x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x4x0x1.default, componentState.tColx0x0x4x0x1?.[state.screenSize]));

 const tTextx0x0x4x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x4x0x1x0.default, componentState.tTextx0x0x4x0x1x0?.[state.screenSize]));

 const tColx0x0x5ComputedData = computed(() => _.merge({}, componentState.tColx0x0x5.default, componentState.tColx0x0x5?.[state.screenSize]));

 const tRowx0x0x5x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x0x5x0.default, componentState.tRowx0x0x5x0?.[state.screenSize]));

 const tColx0x0x5x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x0x5x0x0.default, componentState.tColx0x0x5x0x0?.[state.screenSize]));

 const tTextx0x0x5x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x5x0x0x0.default, componentState.tTextx0x0x5x0x0x0?.[state.screenSize]));

 const tColx0x0x5x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x0x5x0x1.default, componentState.tColx0x0x5x0x1?.[state.screenSize]));

 const tTextx0x0x5x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x0x5x0x1x0.default, componentState.tTextx0x0x5x0x1x0?.[state.screenSize]));

 const tComponentx0x1ComputedData = computed(() => _.merge({}, componentState.tComponentx0x1.default, componentState.tComponentx0x1?.[state.screenSize]));

 const tTextUnitx0x2ComputedData = computed(() => _.merge({}, componentState.tTextUnitx0x2.default, componentState.tTextUnitx0x2?.[state.screenSize]));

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
tRowx0x0x0x0ComputedData,
tColx0x0x0x0x0ComputedData,
tTextx0x0x0x0x0x0ComputedData,
tColx0x0x0x0x1ComputedData,
tTextx0x0x0x0x1x0ComputedData,
tColx0x0x1ComputedData,
tRowx0x0x1x0ComputedData,
tColx0x0x1x0x0ComputedData,
tTextx0x0x1x0x0x0ComputedData,
tColx0x0x1x0x1ComputedData,
tTextx0x0x1x0x1x0ComputedData,
tColx0x0x2ComputedData,
tRowx0x0x2x0ComputedData,
tColx0x0x2x0x0ComputedData,
tTextx0x0x2x0x0x0ComputedData,
tColx0x0x2x0x1ComputedData,
tTextx0x0x2x0x1x0ComputedData,
tColx0x0x3ComputedData,
tRowx0x0x3x0ComputedData,
tColx0x0x3x0x0ComputedData,
tTextx0x0x3x0x0x0ComputedData,
tColx0x0x3x0x1ComputedData,
tTextx0x0x3x0x1x0ComputedData,
tColx0x0x4ComputedData,
tRowx0x0x4x0ComputedData,
tColx0x0x4x0x0ComputedData,
tTextx0x0x4x0x0x0ComputedData,
tColx0x0x4x0x1ComputedData,
tTextx0x0x4x0x1x0ComputedData,
tColx0x0x5ComputedData,
tRowx0x0x5x0ComputedData,
tColx0x0x5x0x0ComputedData,
tTextx0x0x5x0x0x0ComputedData,
tColx0x0x5x0x1ComputedData,
tTextx0x0x5x0x1x0ComputedData,
tComponentx0x1ComputedData,
tTextUnitx0x2ComputedData,
};
},
};
