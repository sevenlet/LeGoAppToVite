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

import { TCol, TComponent, TRow, TText, TTextCommon } from '@ths/design';
export default {components: {
  TCol,
  TComponent,
  TRow,
  TText,
  TTextCommon,
},


template: 
`<div id="t-l-c-rectificationTaskBaseInfo" class="t-l-c-rectificationTaskBaseInfo" >` +
`<t-component id="t-component-6557.bcd154e8d" class="rectificationTaskBaseInfo-t-component-0-0"  :name="tComponentx0x0ComputedData.name" :loading="tComponentx0x0ComputedData.loading" :c-style="tComponentx0x0ComputedData.cStyle" :src="tComponentx0x0ComputedData.src" :component-name="tComponentx0x0ComputedData.componentName" :page-id="tComponentx0x0ComputedData.pageId" :page-code="tComponentx0x0ComputedData.pageCode">` +
`</t-component>` +
`<t-text-common id="t-text-common-1d9a.f14f3d665" class="rectificationTaskBaseInfo-t-text-common-0-1"  :label="tTextCommonx0x1ComputedData.label" :editable="tTextCommonx0x1ComputedData.editable" :c-style="tTextCommonx0x1ComputedData.cStyle">` +
`</t-text-common>` +
`<t-row id="t-row-c4c7.2ebd8ed9a" class="rectificationTaskBaseInfo-t-row-0-2"  :c-style="tRowx0x2ComputedData.cStyle" :gutter="tRowx0x2ComputedData.gutter" :justify="tRowx0x2ComputedData.justify" :align="tRowx0x2ComputedData.align">` +
`<t-col id="t-col-e647.8b7b82a9a" class="rectificationTaskBaseInfo-t-col-0-2-0"  :span="tColx0x2x0ComputedData.span" :offset="tColx0x2x0ComputedData.offset" :push="tColx0x2x0ComputedData.push" :pull="tColx0x2x0ComputedData.pull" :c-style="tColx0x2x0ComputedData.cStyle">` +
`<t-row id="t-row-3d84.523e09cd" class="rectificationTaskBaseInfo-t-row-0-2-0-0"  :c-style="tRowx0x2x0x0ComputedData.cStyle" :gutter="tRowx0x2x0x0ComputedData.gutter" :justify="tRowx0x2x0x0ComputedData.justify" :align="tRowx0x2x0x0ComputedData.align">` +
`<t-col id="t-col-e255.a6732c25b" class="rectificationTaskBaseInfo-t-col-0-2-0-0-0"  :span="tColx0x2x0x0x0ComputedData.span" :offset="tColx0x2x0x0x0ComputedData.offset" :push="tColx0x2x0x0x0ComputedData.push" :pull="tColx0x2x0x0x0ComputedData.pull" :c-style="tColx0x2x0x0x0ComputedData.cStyle">` +
`<t-text id="t-text-f51d.3c55994f9" class="rectificationTaskBaseInfo-t-text-0-2-0-0-0-0"  :label="tTextx0x2x0x0x0x0ComputedData.label" :editable="tTextx0x2x0x0x0x0ComputedData.editable" :c-style="tTextx0x2x0x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-72ef.2ccb4f7ae" class="rectificationTaskBaseInfo-t-col-0-2-0-0-1"  :span="tColx0x2x0x0x1ComputedData.span" :offset="tColx0x2x0x0x1ComputedData.offset" :push="tColx0x2x0x0x1ComputedData.push" :pull="tColx0x2x0x0x1ComputedData.pull" :c-style="tColx0x2x0x0x1ComputedData.cStyle">` +
`<t-text id="t-text-c064.328f2cc3e" class="rectificationTaskBaseInfo-t-text-0-2-0-0-1-0"  :label="replaceCssVariables(filterData(state.baseInfo.problem_content, componentPropBindingMap?.['t-text-c064.328f2cc3e']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x0x0x1x0ComputedData.editable" :c-style="tTextx0x2x0x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-79fe.1196eaad4" class="rectificationTaskBaseInfo-t-col-0-2-1"  :span="tColx0x2x1ComputedData.span" :offset="tColx0x2x1ComputedData.offset" :push="tColx0x2x1ComputedData.push" :pull="tColx0x2x1ComputedData.pull" :c-style="tColx0x2x1ComputedData.cStyle">` +
`<t-row id="t-row-bcdb.b80a838f8" class="rectificationTaskBaseInfo-t-row-0-2-1-0"  :c-style="tRowx0x2x1x0ComputedData.cStyle" :gutter="tRowx0x2x1x0ComputedData.gutter" :justify="tRowx0x2x1x0ComputedData.justify" :align="tRowx0x2x1x0ComputedData.align">` +
`<t-col id="t-col-5180.65294b5c1" class="rectificationTaskBaseInfo-t-col-0-2-1-0-0"  :span="tColx0x2x1x0x0ComputedData.span" :offset="tColx0x2x1x0x0ComputedData.offset" :push="tColx0x2x1x0x0ComputedData.push" :pull="tColx0x2x1x0x0ComputedData.pull" :c-style="tColx0x2x1x0x0ComputedData.cStyle">` +
`<t-text id="t-text-d92b.2868e107e" class="rectificationTaskBaseInfo-t-text-0-2-1-0-0-0"  :label="tTextx0x2x1x0x0x0ComputedData.label" :editable="tTextx0x2x1x0x0x0ComputedData.editable" :c-style="tTextx0x2x1x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-2ea1.894c1500e" class="rectificationTaskBaseInfo-t-col-0-2-1-0-1"  :span="tColx0x2x1x0x1ComputedData.span" :offset="tColx0x2x1x0x1ComputedData.offset" :push="tColx0x2x1x0x1ComputedData.push" :pull="tColx0x2x1x0x1ComputedData.pull" :c-style="tColx0x2x1x0x1ComputedData.cStyle">` +
`<t-text id="t-text-9e07.92d31a907" class="rectificationTaskBaseInfo-t-text-0-2-1-0-1-0"  :label="replaceCssVariables(filterData(state.baseInfo.zg_sszt, componentPropBindingMap?.['t-text-9e07.92d31a907']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x1x0x1x0ComputedData.editable" :c-style="tTextx0x2x1x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-361d.430d7601c" class="rectificationTaskBaseInfo-t-col-0-2-2"  :span="tColx0x2x2ComputedData.span" :offset="tColx0x2x2ComputedData.offset" :push="tColx0x2x2ComputedData.push" :pull="tColx0x2x2ComputedData.pull" :c-style="tColx0x2x2ComputedData.cStyle">` +
`<t-row id="t-row-cd45.92cabe2e2" class="rectificationTaskBaseInfo-t-row-0-2-2-0"  :c-style="tRowx0x2x2x0ComputedData.cStyle" :gutter="tRowx0x2x2x0ComputedData.gutter" :justify="tRowx0x2x2x0ComputedData.justify" :align="tRowx0x2x2x0ComputedData.align">` +
`<t-col id="t-col-1b1f.5fc08fe73" class="rectificationTaskBaseInfo-t-col-0-2-2-0-0"  :span="tColx0x2x2x0x0ComputedData.span" :offset="tColx0x2x2x0x0ComputedData.offset" :push="tColx0x2x2x0x0ComputedData.push" :pull="tColx0x2x2x0x0ComputedData.pull" :c-style="tColx0x2x2x0x0ComputedData.cStyle">` +
`<t-text id="t-text-480a.e13ca08e4" class="rectificationTaskBaseInfo-t-text-0-2-2-0-0-0"  :label="tTextx0x2x2x0x0x0ComputedData.label" :editable="tTextx0x2x2x0x0x0ComputedData.editable" :c-style="tTextx0x2x2x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-2cc2.66ffafe33" class="rectificationTaskBaseInfo-t-col-0-2-2-0-1"  :span="tColx0x2x2x0x1ComputedData.span" :offset="tColx0x2x2x0x1ComputedData.offset" :push="tColx0x2x2x0x1ComputedData.push" :pull="tColx0x2x2x0x1ComputedData.pull" :c-style="tColx0x2x2x0x1ComputedData.cStyle">` +
`<t-text id="t-text-1282.a4ec94228" class="rectificationTaskBaseInfo-t-text-0-2-2-0-1-0"  :label="replaceCssVariables(filterData(state.baseInfo.zg_company, componentPropBindingMap?.['t-text-1282.a4ec94228']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x2x0x1x0ComputedData.editable" :c-style="tTextx0x2x2x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-1f57.52b4b1a1" class="rectificationTaskBaseInfo-t-col-0-2-3"  :span="tColx0x2x3ComputedData.span" :offset="tColx0x2x3ComputedData.offset" :push="tColx0x2x3ComputedData.push" :pull="tColx0x2x3ComputedData.pull" :c-style="tColx0x2x3ComputedData.cStyle">` +
`<t-row id="t-row-ed7e.d57a03339" class="rectificationTaskBaseInfo-t-row-0-2-3-0"  :c-style="tRowx0x2x3x0ComputedData.cStyle" :gutter="tRowx0x2x3x0ComputedData.gutter" :justify="tRowx0x2x3x0ComputedData.justify" :align="tRowx0x2x3x0ComputedData.align">` +
`<t-col id="t-col-5225.d54018574" class="rectificationTaskBaseInfo-t-col-0-2-3-0-0"  :span="tColx0x2x3x0x0ComputedData.span" :offset="tColx0x2x3x0x0ComputedData.offset" :push="tColx0x2x3x0x0ComputedData.push" :pull="tColx0x2x3x0x0ComputedData.pull" :c-style="tColx0x2x3x0x0ComputedData.cStyle">` +
`<t-text id="t-text-794d.778c2c502" class="rectificationTaskBaseInfo-t-text-0-2-3-0-0-0"  :label="tTextx0x2x3x0x0x0ComputedData.label" :editable="tTextx0x2x3x0x0x0ComputedData.editable" :c-style="tTextx0x2x3x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-f024.c3b698e9a" class="rectificationTaskBaseInfo-t-col-0-2-3-0-1"  :span="tColx0x2x3x0x1ComputedData.span" :offset="tColx0x2x3x0x1ComputedData.offset" :push="tColx0x2x3x0x1ComputedData.push" :pull="tColx0x2x3x0x1ComputedData.pull" :c-style="tColx0x2x3x0x1ComputedData.cStyle">` +
`<t-text id="t-text-cc42.588a57507" class="rectificationTaskBaseInfo-t-text-0-2-3-0-1-0"  :label="replaceCssVariables(filterData(state.baseInfo.zg_target, componentPropBindingMap?.['t-text-cc42.588a57507']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x3x0x1x0ComputedData.editable" :c-style="tTextx0x2x3x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-5317.342f6945a" class="rectificationTaskBaseInfo-t-col-0-2-4"  :span="tColx0x2x4ComputedData.span" :offset="tColx0x2x4ComputedData.offset" :push="tColx0x2x4ComputedData.push" :pull="tColx0x2x4ComputedData.pull" :c-style="tColx0x2x4ComputedData.cStyle">` +
`<t-row id="t-row-d786.336c95f8" class="rectificationTaskBaseInfo-t-row-0-2-4-0"  :c-style="tRowx0x2x4x0ComputedData.cStyle" :gutter="tRowx0x2x4x0ComputedData.gutter" :justify="tRowx0x2x4x0ComputedData.justify" :align="tRowx0x2x4x0ComputedData.align">` +
`<t-col id="t-col-9c6e.9231ffae2" class="rectificationTaskBaseInfo-t-col-0-2-4-0-0"  :span="tColx0x2x4x0x0ComputedData.span" :offset="tColx0x2x4x0x0ComputedData.offset" :push="tColx0x2x4x0x0ComputedData.push" :pull="tColx0x2x4x0x0ComputedData.pull" :c-style="tColx0x2x4x0x0ComputedData.cStyle">` +
`<t-text id="t-text-6fe2.1e4815358" class="rectificationTaskBaseInfo-t-text-0-2-4-0-0-0"  :label="tTextx0x2x4x0x0x0ComputedData.label" :editable="tTextx0x2x4x0x0x0ComputedData.editable" :c-style="tTextx0x2x4x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-ac93.52be3f4e3" class="rectificationTaskBaseInfo-t-col-0-2-4-0-1"  :span="tColx0x2x4x0x1ComputedData.span" :offset="tColx0x2x4x0x1ComputedData.offset" :push="tColx0x2x4x0x1ComputedData.push" :pull="tColx0x2x4x0x1ComputedData.pull" :c-style="tColx0x2x4x0x1ComputedData.cStyle">` +
`<t-text id="t-text-0765.e388299de" class="rectificationTaskBaseInfo-t-text-0-2-4-0-1-0"  :label="replaceCssVariables(filterData(state.baseInfo.time_limit, componentPropBindingMap?.['t-text-0765.e388299de']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x4x0x1x0ComputedData.editable" :c-style="tTextx0x2x4x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`<t-col id="t-col-f3e8.d6c91a44a" class="rectificationTaskBaseInfo-t-col-0-2-5"  :span="tColx0x2x5ComputedData.span" :offset="tColx0x2x5ComputedData.offset" :push="tColx0x2x5ComputedData.push" :pull="tColx0x2x5ComputedData.pull" :c-style="tColx0x2x5ComputedData.cStyle">` +
`<t-row id="t-row-5ecb.1af878d3" class="rectificationTaskBaseInfo-t-row-0-2-5-0"  :c-style="tRowx0x2x5x0ComputedData.cStyle" :gutter="tRowx0x2x5x0ComputedData.gutter" :justify="tRowx0x2x5x0ComputedData.justify" :align="tRowx0x2x5x0ComputedData.align">` +
`<t-col id="t-col-2d40.df00c68b6" class="rectificationTaskBaseInfo-t-col-0-2-5-0-0"  :span="tColx0x2x5x0x0ComputedData.span" :offset="tColx0x2x5x0x0ComputedData.offset" :push="tColx0x2x5x0x0ComputedData.push" :pull="tColx0x2x5x0x0ComputedData.pull" :c-style="tColx0x2x5x0x0ComputedData.cStyle">` +
`<t-text id="t-text-3f1d.86992cf56" class="rectificationTaskBaseInfo-t-text-0-2-5-0-0-0"  :label="tTextx0x2x5x0x0x0ComputedData.label" :editable="tTextx0x2x5x0x0x0ComputedData.editable" :c-style="tTextx0x2x5x0x0x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`<t-col id="t-col-bb56.f1521743d" class="rectificationTaskBaseInfo-t-col-0-2-5-0-1"  :span="tColx0x2x5x0x1ComputedData.span" :offset="tColx0x2x5x0x1ComputedData.offset" :push="tColx0x2x5x0x1ComputedData.push" :pull="tColx0x2x5x0x1ComputedData.pull" :c-style="tColx0x2x5x0x1ComputedData.cStyle">` +
`<t-text id="t-text-dd1a.00b2a26ae" class="rectificationTaskBaseInfo-t-text-0-2-5-0-1-0"  :label="replaceCssVariables(filterData(state.baseInfo.finish_status_name, componentPropBindingMap?.['t-text-dd1a.00b2a26ae']['label'].filters || []), global?.theme || global?.activeTheme || '默认主题')" :editable="tTextx0x2x5x0x1x0ComputedData.editable" :c-style="tTextx0x2x5x0x1x0ComputedData.cStyle">` +
`</t-text>` +
`</t-col>` +
`</t-row>` +
`</t-col>` +
`</t-row>` +
`</div>` +
'',
setup() {
const componentPropBindingMap = {"body":{"attributeName":"tBodyx0x0"},"t-component-6557.bcd154e8d":{"attributeName":"tComponentx0x0","name":{"filters":[]},"loading":{"filters":[]},"cStyle":{"filters":[]},"src":{"filters":[]},"componentName":{"filters":[]},"pageId":{"filters":[]},"pageCode":{"filters":[]}},"t-text-common-1d9a.f14f3d665":{"attributeName":"tTextCommonx0x1","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-row-c4c7.2ebd8ed9a":{"attributeName":"tRowx0x2","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-e647.8b7b82a9a":{"attributeName":"tColx0x2x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-3d84.523e09cd":{"attributeName":"tRowx0x2x0x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-e255.a6732c25b":{"attributeName":"tColx0x2x0x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-f51d.3c55994f9":{"attributeName":"tTextx0x2x0x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-72ef.2ccb4f7ae":{"attributeName":"tColx0x2x0x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-c064.328f2cc3e":{"attributeName":"tTextx0x2x0x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-79fe.1196eaad4":{"attributeName":"tColx0x2x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-bcdb.b80a838f8":{"attributeName":"tRowx0x2x1x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-5180.65294b5c1":{"attributeName":"tColx0x2x1x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-d92b.2868e107e":{"attributeName":"tTextx0x2x1x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-2ea1.894c1500e":{"attributeName":"tColx0x2x1x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-9e07.92d31a907":{"attributeName":"tTextx0x2x1x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-361d.430d7601c":{"attributeName":"tColx0x2x2","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-cd45.92cabe2e2":{"attributeName":"tRowx0x2x2x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-1b1f.5fc08fe73":{"attributeName":"tColx0x2x2x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-480a.e13ca08e4":{"attributeName":"tTextx0x2x2x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-2cc2.66ffafe33":{"attributeName":"tColx0x2x2x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-1282.a4ec94228":{"attributeName":"tTextx0x2x2x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-1f57.52b4b1a1":{"attributeName":"tColx0x2x3","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-ed7e.d57a03339":{"attributeName":"tRowx0x2x3x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-5225.d54018574":{"attributeName":"tColx0x2x3x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-794d.778c2c502":{"attributeName":"tTextx0x2x3x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-f024.c3b698e9a":{"attributeName":"tColx0x2x3x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-cc42.588a57507":{"attributeName":"tTextx0x2x3x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-5317.342f6945a":{"attributeName":"tColx0x2x4","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-d786.336c95f8":{"attributeName":"tRowx0x2x4x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-9c6e.9231ffae2":{"attributeName":"tColx0x2x4x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-6fe2.1e4815358":{"attributeName":"tTextx0x2x4x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-ac93.52be3f4e3":{"attributeName":"tColx0x2x4x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-0765.e388299de":{"attributeName":"tTextx0x2x4x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-f3e8.d6c91a44a":{"attributeName":"tColx0x2x5","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-row-5ecb.1af878d3":{"attributeName":"tRowx0x2x5x0","cStyle":{"filters":[]},"gutter":{"filters":[]},"justify":{"filters":[]},"align":{"filters":[]}},"t-col-2d40.df00c68b6":{"attributeName":"tColx0x2x5x0x0","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-3f1d.86992cf56":{"attributeName":"tTextx0x2x5x0x0x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}},"t-col-bb56.f1521743d":{"attributeName":"tColx0x2x5x0x1","span":{"filters":[]},"offset":{"filters":[]},"push":{"filters":[]},"pull":{"filters":[]},"cStyle":{"filters":[]}},"t-text-dd1a.00b2a26ae":{"attributeName":"tTextx0x2x5x0x1x0","label":{"filters":[]},"editable":{"filters":[]},"cStyle":{"filters":[]}}};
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
   SOURCE: "",
   PKID: "",
   baseInfo: {"problem_name":"--","problem_content":"--","zg_sszt":"--","zg_company":"--","zg_target":"--","time_limit":"--","finish_status_name":"--"},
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
            default: {"width":"831px","height":"35px","margin":"0 auto","position":"unset","left":"1px","top":"1px","animationName":""},
            
            },
 default: { 
 
name:"level2DialogTitleComponent",
loading:false,
cStyle:{"wrapper":{"default":{"width":"831px","height":"35px","margin":"0 auto","position":"unset","left":"1px","top":"1px","animationName":""}}},
src:"/lego-generated-apps/lego_file/app/src/f70da7e9289c4ab6841c6d9e318837e1_7/index.html#/level2DialogTitle",
componentName:"level2DialogTitleComponent",
pageId:"37a7dcf5b0aa4af5946815e6a8106d8a",
pageCode:"level2DialogTitle", 
 },
},
tTextCommonx0x1: {
defaultStyle: {
            default: {"width":"113px","height":"20px","color":"var(--business-white)","fontFamily":"方正综艺","fontWeight":"400","fontSize":"20px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"49px","top":"6px","background":"unset","backgroundClip":"unset","animationName":""},
            
            },
 default: { 
 
label:"基本信息",
editable:false,
cStyle:{"wrapper":{"default":{"width":"113px","height":"20px","color":"var(--business-white)","fontFamily":"方正综艺","fontWeight":"400","fontSize":"20px","lineHeight":"20px","letterSpacing":"0px","textAlign":"left","whiteSpace":"wrap","textOverflow":"unset","overflow":"unset","display":"inline-block","filter":"unset","border":"unset","position":"unset","left":"49px","top":"6px","background":"unset","backgroundClip":"unset","animationName":""}}}, 
 },
},
tRowx0x2: {
defaultStyle: {
            default: {"width":"825px","height":"269px","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"7px","top":"45px","gap":"4px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"825px","height":"269px","display":"flex","justifyContent":"center","alignItems":"center","position":"unset","left":"7px","top":"45px","gap":"4px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x0: {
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
tRowx0x2x0x0: {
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
tColx0x2x0x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:4,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x2x0x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"整改任务",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"138px","top":"-249px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x0x0x1: {
defaultStyle: {
            default: {"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"},
            
            },
 default: { 
 
span:20,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"backgroundColor":"rgba(23, 62, 228, 0)","width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"118px","top":"-262px"}}}, 
 },
},
tTextx0x2x0x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","left":"260px","top":"-249px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","left":"260px","top":"-249px"}}}, 
 },
},
tColx0x2x1: {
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
tRowx0x2x1x0: {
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
tColx0x2x1x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:4,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x2x1x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","marginTop":"0px","paddingBottom":"5px","paddingTop":"5px"},
            
            },
 default: { 
 
label:"整改实施主体",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"148px","top":"-239px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","marginTop":"0px","paddingBottom":"5px","paddingTop":"5px"}}}, 
 },
},
tColx0x2x1x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"},
            
            },
 default: { 
 
span:20,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"128px","top":"-252px"}}}, 
 },
},
tTextx0x2x1x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","left":"270px","top":"-239px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","left":"270px","top":"-239px"}}}, 
 },
},
tColx0x2x2: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"30px","top":"30px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","animationName":"","left":"30px","top":"30px"}}}, 
 },
},
tRowx0x2x2x0: {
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
tColx0x2x2x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"138px","top":"-242px"},
            
            },
 default: { 
 
span:4,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"138px","top":"-242px"}}}, 
 },
},
tTextx0x2x2x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"158px","top":"-229px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"整改验收牵头单位",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"158px","top":"-229px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x2x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"138px","top":"-242px"},
            
            },
 default: { 
 
span:20,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"138px","top":"-242px"}}}, 
 },
},
tTextx0x2x2x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","left":"280px","top":"-229px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px","left":"280px","top":"-229px"}}}, 
 },
},
tColx0x2x3: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"40px","top":"40px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"40px","top":"40px"}}}, 
 },
},
tRowx0x2x3x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"64px","top":"85px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"64px","top":"85px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x3x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"148px","top":"-232px"},
            
            },
 default: { 
 
span:4,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"148px","top":"-232px"}}}, 
 },
},
tTextx0x2x3x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"168px","top":"-219px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"整改目标",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"168px","top":"-219px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x3x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"148px","top":"-232px","paddingTop":"unset"},
            
            },
 default: { 
 
span:20,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"148px","top":"-232px","paddingTop":"unset"}}}, 
 },
},
tTextx0x2x3x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"290px","top":"-219px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"290px","top":"-219px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x4: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"50px","top":"50px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"50px","top":"50px"}}}, 
 },
},
tRowx0x2x4x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"74px","top":"95px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"74px","top":"95px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x4x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"158px","top":"-222px"},
            
            },
 default: { 
 
span:4,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"158px","top":"-222px"}}}, 
 },
},
tTextx0x2x4x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"178px","top":"-209px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","marginTop":"0px","paddingBottom":"5px","paddingTop":"5px"},
            
            },
 default: { 
 
label:"整改时限",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"178px","top":"-209px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","marginTop":"0px","paddingBottom":"5px","paddingTop":"5px"}}}, 
 },
},
tColx0x2x4x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"158px","top":"-222px","paddingTop":"unset"},
            
            },
 default: { 
 
span:20,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"158px","top":"-222px","paddingTop":"unset"}}}, 
 },
},
tTextx0x2x4x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"300px","top":"-209px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"300px","top":"-209px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
tColx0x2x5: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"60px","top":"60px"},
            
            },
 default: { 
 
span:24,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","animationName":"","left":"60px","top":"60px"}}}, 
 },
},
tRowx0x2x5x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"84px","top":"105px","gap":"0px","animationName":""},
            
            },
 default: { 
 
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","display":"flex","justifyContent":"center","alignItems":"start","position":"unset","left":"84px","top":"105px","gap":"0px","animationName":""}}},
gutter:0,
justify:"space-between",
align:"middle", 
 },
},
tColx0x2x5x0x0: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"168px","top":"-212px"},
            
            },
 default: { 
 
span:4,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","gap":"unset","marginRight":"0px","paddingRight":"0px","animationName":"","left":"168px","top":"-212px"}}}, 
 },
},
tTextx0x2x5x0x0x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"188px","top":"-199px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","marginTop":"0px","paddingBottom":"5px","paddingTop":"5px"},
            
            },
 default: { 
 
label:"进度评价",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--business-text-avianize)","position":"unset","left":"188px","top":"-199px","backgroundColor":"var(--business-show-bg15)","textAlign":"right","paddingRight":"10px","lineHeight":"180%","fontSize":"var(--text-size-14)","animationName":"","marginTop":"0px","paddingBottom":"5px","paddingTop":"5px"}}}, 
 },
},
tColx0x2x5x0x1: {
defaultStyle: {
            default: {"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"168px","top":"-212px","paddingTop":"unset"},
            
            },
 default: { 
 
span:20,
offset:0,
push:0,
pull:0,
cStyle:{"wrapper":{"default":{"width":"unset","height":"auto","display":"flex","justifyContent":"center","alignItems":"center","paddingLeft":"5px","paddingRight":"5px","animationName":"","left":"168px","top":"-212px","paddingTop":"unset"}}}, 
 },
},
tTextx0x2x5x0x1x0: {
defaultStyle: {
            default: {"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"310px","top":"-199px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"},
            
            },
 default: { 
 
label:"--",
editable:false,
cStyle:{"wrapper":{"default":{"width":"100%","height":"auto","color":"var(--t-white)","position":"unset","left":"310px","top":"-199px","backgroundColor":"var(--business-show-bg30)","lineHeight":1.8,"fontSize":"var(--text-size-14)","paddingLeft":"10px","whiteSpace":"normal","textOverflow":"ellipsis","overflow":"visible","paddingRight":"10px","animationName":"","textAlign":"left","paddingTop":"5px","paddingBottom":"5px"}}}, 
 },
},
});
const initData = () => {
const {pkid,SOURCE} = global.supervisorPopParams

state.PKID = pkid;
state.SOURCE = SOURCE;

(async()=>{
  await apiRegistry.getBaseInfo.request();
})()
};let apiRegistry = {}; 

        // 添加接口数据管理
        const apiDataMap = reactive({});
        // 接口数据缓存
        const apiDataCache = reactive({});
        
        // 接口注册表
        apiRegistry = {
// 接口函数
 getBaseInfo: {
              funcParamsOptions: '[]', // 参数选项 用于请求接口调用函数时使用
              autoLoad: false, // 自动请求
              bindComponents: [], // 依赖的组件ID列表，可能多个组件绑定一个接口的数据
              config: {"url":"global.serviceBasePath","method":"get","baseURL":"global.npServiceBaseUrl","params":{"PKID":"state.PKID","interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"}},
              request: function ( componentId) {
return new Promise((resolve, reject) => {
  
                http({"url":global.serviceBasePath,"method":"get","baseURL":global.npServiceBaseUrl,"params":{"PKID":state.PKID,"interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"},}).then((res) => {
 
                   // 成功的操作
                   const cacheKey = generateCacheKey('global.npServiceBaseUrl-global.serviceBasePath',  {"PKID":state.PKID,"interfaceId":"fbb8261794dfaea02ff6c119ea5f1b9a"});
                   
                   apiDataMap[cacheKey] = res.data;
                   apiDataMap['getBaseInfo'] = res.data;
                
     if (res.data.head.statusCode === '200' && res.data?.data?.length) {
  const data = res.data.data[0]
  // 空值补为‘--’
  Object.assign(state.baseInfo, Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v || '--'])));
} else {
  Object.assign(state.baseInfo, Object.fromEntries(Object.entries(state.baseInfo).map(([k, v]) => [k, v || '--'])));
}
      resolve(_.get(res, "data"));
    }).catch((error) => {
      // 失败的操作
      Object.assign(state.baseInfo, Object.fromEntries(Object.entries(state.baseInfo).map(([k, v]) => [k, v || '--'])));
      reject(error);
    });
  });
},
              },
};
 function handleWindowResize() {
                            setPageScale('t-l-c-rectificationTaskBaseInfo', global.appScaleMode, 'normal');
                           
                            // 获取窗口的宽度和高度
                            var windowWidth = window.innerWidth;

}
// 执行自定义方法
initData();
onMounted(() => {
setPageScale('t-l-c-rectificationTaskBaseInfo', global.appScaleMode, 'normal');
window.addEventListener('resize', handleWindowResize);
handleWindowResize();
});
// 页面离开时的操作
onUnmounted(() => {
// 移除监听事件
window.removeEventListener('resize', handleWindowResize);
});
 const tComponentx0x0ComputedData = computed(() => _.merge({}, componentState.tComponentx0x0.default, componentState.tComponentx0x0?.[state.screenSize]));

 const tTextCommonx0x1ComputedData = computed(() => _.merge({}, componentState.tTextCommonx0x1.default, componentState.tTextCommonx0x1?.[state.screenSize]));

 const tRowx0x2ComputedData = computed(() => _.merge({}, componentState.tRowx0x2.default, componentState.tRowx0x2?.[state.screenSize]));

 const tColx0x2x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x0.default, componentState.tColx0x2x0?.[state.screenSize]));

 const tRowx0x2x0x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x0x0.default, componentState.tRowx0x2x0x0?.[state.screenSize]));

 const tColx0x2x0x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x0x0x0.default, componentState.tColx0x2x0x0x0?.[state.screenSize]));

 const tTextx0x2x0x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x0x0x0x0.default, componentState.tTextx0x2x0x0x0x0?.[state.screenSize]));

 const tColx0x2x0x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x0x0x1.default, componentState.tColx0x2x0x0x1?.[state.screenSize]));

 const tTextx0x2x0x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x0x0x1x0.default, componentState.tTextx0x2x0x0x1x0?.[state.screenSize]));

 const tColx0x2x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x1.default, componentState.tColx0x2x1?.[state.screenSize]));

 const tRowx0x2x1x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x1x0.default, componentState.tRowx0x2x1x0?.[state.screenSize]));

 const tColx0x2x1x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x1x0x0.default, componentState.tColx0x2x1x0x0?.[state.screenSize]));

 const tTextx0x2x1x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x1x0x0x0.default, componentState.tTextx0x2x1x0x0x0?.[state.screenSize]));

 const tColx0x2x1x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x1x0x1.default, componentState.tColx0x2x1x0x1?.[state.screenSize]));

 const tTextx0x2x1x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x1x0x1x0.default, componentState.tTextx0x2x1x0x1x0?.[state.screenSize]));

 const tColx0x2x2ComputedData = computed(() => _.merge({}, componentState.tColx0x2x2.default, componentState.tColx0x2x2?.[state.screenSize]));

 const tRowx0x2x2x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x2x0.default, componentState.tRowx0x2x2x0?.[state.screenSize]));

 const tColx0x2x2x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x2x0x0.default, componentState.tColx0x2x2x0x0?.[state.screenSize]));

 const tTextx0x2x2x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x2x0x0x0.default, componentState.tTextx0x2x2x0x0x0?.[state.screenSize]));

 const tColx0x2x2x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x2x0x1.default, componentState.tColx0x2x2x0x1?.[state.screenSize]));

 const tTextx0x2x2x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x2x0x1x0.default, componentState.tTextx0x2x2x0x1x0?.[state.screenSize]));

 const tColx0x2x3ComputedData = computed(() => _.merge({}, componentState.tColx0x2x3.default, componentState.tColx0x2x3?.[state.screenSize]));

 const tRowx0x2x3x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x3x0.default, componentState.tRowx0x2x3x0?.[state.screenSize]));

 const tColx0x2x3x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x3x0x0.default, componentState.tColx0x2x3x0x0?.[state.screenSize]));

 const tTextx0x2x3x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x3x0x0x0.default, componentState.tTextx0x2x3x0x0x0?.[state.screenSize]));

 const tColx0x2x3x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x3x0x1.default, componentState.tColx0x2x3x0x1?.[state.screenSize]));

 const tTextx0x2x3x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x3x0x1x0.default, componentState.tTextx0x2x3x0x1x0?.[state.screenSize]));

 const tColx0x2x4ComputedData = computed(() => _.merge({}, componentState.tColx0x2x4.default, componentState.tColx0x2x4?.[state.screenSize]));

 const tRowx0x2x4x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x4x0.default, componentState.tRowx0x2x4x0?.[state.screenSize]));

 const tColx0x2x4x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x4x0x0.default, componentState.tColx0x2x4x0x0?.[state.screenSize]));

 const tTextx0x2x4x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x4x0x0x0.default, componentState.tTextx0x2x4x0x0x0?.[state.screenSize]));

 const tColx0x2x4x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x4x0x1.default, componentState.tColx0x2x4x0x1?.[state.screenSize]));

 const tTextx0x2x4x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x4x0x1x0.default, componentState.tTextx0x2x4x0x1x0?.[state.screenSize]));

 const tColx0x2x5ComputedData = computed(() => _.merge({}, componentState.tColx0x2x5.default, componentState.tColx0x2x5?.[state.screenSize]));

 const tRowx0x2x5x0ComputedData = computed(() => _.merge({}, componentState.tRowx0x2x5x0.default, componentState.tRowx0x2x5x0?.[state.screenSize]));

 const tColx0x2x5x0x0ComputedData = computed(() => _.merge({}, componentState.tColx0x2x5x0x0.default, componentState.tColx0x2x5x0x0?.[state.screenSize]));

 const tTextx0x2x5x0x0x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x5x0x0x0.default, componentState.tTextx0x2x5x0x0x0?.[state.screenSize]));

 const tColx0x2x5x0x1ComputedData = computed(() => _.merge({}, componentState.tColx0x2x5x0x1.default, componentState.tColx0x2x5x0x1?.[state.screenSize]));

 const tTextx0x2x5x0x1x0ComputedData = computed(() => _.merge({}, componentState.tTextx0x2x5x0x1x0.default, componentState.tTextx0x2x5x0x1x0?.[state.screenSize]));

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
tTextCommonx0x1ComputedData,
tRowx0x2ComputedData,
tColx0x2x0ComputedData,
tRowx0x2x0x0ComputedData,
tColx0x2x0x0x0ComputedData,
tTextx0x2x0x0x0x0ComputedData,
tColx0x2x0x0x1ComputedData,
tTextx0x2x0x0x1x0ComputedData,
tColx0x2x1ComputedData,
tRowx0x2x1x0ComputedData,
tColx0x2x1x0x0ComputedData,
tTextx0x2x1x0x0x0ComputedData,
tColx0x2x1x0x1ComputedData,
tTextx0x2x1x0x1x0ComputedData,
tColx0x2x2ComputedData,
tRowx0x2x2x0ComputedData,
tColx0x2x2x0x0ComputedData,
tTextx0x2x2x0x0x0ComputedData,
tColx0x2x2x0x1ComputedData,
tTextx0x2x2x0x1x0ComputedData,
tColx0x2x3ComputedData,
tRowx0x2x3x0ComputedData,
tColx0x2x3x0x0ComputedData,
tTextx0x2x3x0x0x0ComputedData,
tColx0x2x3x0x1ComputedData,
tTextx0x2x3x0x1x0ComputedData,
tColx0x2x4ComputedData,
tRowx0x2x4x0ComputedData,
tColx0x2x4x0x0ComputedData,
tTextx0x2x4x0x0x0ComputedData,
tColx0x2x4x0x1ComputedData,
tTextx0x2x4x0x1x0ComputedData,
tColx0x2x5ComputedData,
tRowx0x2x5x0ComputedData,
tColx0x2x5x0x0ComputedData,
tTextx0x2x5x0x0x0ComputedData,
tColx0x2x5x0x1ComputedData,
tTextx0x2x5x0x1x0ComputedData,
};
},
};
