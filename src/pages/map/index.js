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
import {
  ComponentLoader, watchComponentVisible, generateCacheKey, requestApi, ResourceLoader,
  replaceCssVariables, getUrlParam, getQueryParam, guid, runAnimation, setPageScale,
  mountDynamicComponent, loadInitialApis, fetchApiData, getDataValue, applyFilter,
  filterData
} from '@/utils.js';
import { themes } from '@/theme.js';

// 移除 TIframe 依赖，改用全局加载的 WAB 地图
// import { TComponent, TIframe } from '@ths/design';

export default {
  // components: {
  //   TComponent,
  //   TIframe,
  // },

  template:
    `<div id="t-l-c-map" class="t-l-c-map" style="width: 100%; height: 100%; position: relative;">` +
    // ========== WAB 地图容器 (全局加载，DOM 已存在于 index.html) ==========
    // WAB 的 #main-loading 和 #main-page 已在 index.html 中全局定义
    // 这里只负责与 WAB 交互
    `<div id="wab-map-wrapper" style="width: 100%; height: 100%;"></div>` +
    `</div>` +
    ``,

  setup() {
    // 页面内注入全局变量和事件
    const rootData = inject('root');
    const global = reactive({
      ...toRefs(rootData)
    });
    const route = useRoute();

    // 当前页面使用的变量
    const state = reactive({
      screenSize: "",
      // mapUrl 已不再使用，WAB 全局加载
      // mapUrl: "http://192.168.0.47:8888/nanping-three-map/index.html",
      wabLoaded: false,
    });

    // ========== WAB 加载状态控制 ==========
    const wabLoadingVisible = ref(true);

    // ========== 初始化 WAB 地图 ==========
    onMounted(async () => {
      // 等待 WAB 全局加载完成
      // WAB 的 index.js 已经在全局 script 中加载，会检测 DOM 并初始化
      // 我们通过监听 DOM 元素状态来判断初始化完成
      await new Promise((resolve) => {
        const checkWabReady = () => {
          // 检查 jimu-layout-manager 是否已经有内容
          const layoutManager = document.getElementById('jimu-layout-manager');
          if (layoutManager && layoutManager.children.length > 0) {
            state.wabLoaded = true;
            resolve();
          } else {
            // WAB 需要几毫秒时间初始化，用 setTimeout 轮询
            setTimeout(checkWabReady, 100);
          }
        };
        checkWabReady();
      });

      // WAB 加载完成后，隐藏全局 loading 页
      const mainLoading = document.getElementById('main-loading');
      if (mainLoading) {
        mainLoading.classList.add('hidden');
      }

      // 隐藏 WAB 自带的 main-page 的 display:none 状态
      const mainPage = document.getElementById('main-page');
      if (mainPage) {
        mainPage.style.display = '';
      }

      console.log('WAB 地图初始化完成');
    });

    // ========== 原有 LeGo 组件逻辑保留 ==========
    const componentPropBindingMap = {
      "body": { "attributeName": "tBodyx0x0" },
      "wab-map-wrapper": { "attributeName": "wabMapWrapperx0x0" }
    };

    // 选中的图表主题
    const activeChartTheme = computed(() => {
      const activeTheme = _.cloneDeep(themes.find((item) => item.name === global.activeTheme));
      return activeTheme.chartVariables;
    });

    // 选中的图表主题的 options
    const activeChartThemeOptions = computed(() => {
      if (activeChartTheme.value) {
        const themeConfig = {
          backgroundColor: activeChartTheme.value.backgroundColor,
          color: activeChartTheme.value.color,
          title: activeChartTheme.value.title,
          legend: activeChartTheme.value.legend,
          tooltip: activeChartTheme.value.tooltip,
          xAxis: activeChartTheme.value.categoryAxis,
          yAxis: activeChartTheme.value.valueAxis,
        };
        return themeConfig;
      } else {
        return {};
      }
    });

    // ========== 视图比例控制 ==========
    let apiRegistry = {};

    function handleWindowResize() {
      setPageScale('t-l-c-map', global.appScaleMode, 'normal');
    }

    const watchValues = () => {
      watch(() => global.REGION_CODE, (curVal, oldVal) => {
        console.log(curVal, oldVal);
        const curLevelText = getRegionLevel(curVal);
        const oldLevelText = getRegionLevel(oldVal);
        if (
          ((curLevelText === 'city' || curLevelText === 'county') && oldLevelText === 'province')
          || curLevelText === 'province'
        ) {
          rootData.rootSocket.emit('message', {
            type: 'setThreeMapVisibility',
            room: global.socketRoom,
            data: {},
          });
        }
      });
    };

    // 执行自定义方法
    watchValues();

    onMounted(() => {
      // 页面 resize 处理 (WAB 地图自适应)
      window.addEventListener('resize', handleWindowResize);
      handleWindowResize();
    });

    onUnmounted(() => {
      window.removeEventListener('resize', handleWindowResize);
    });

    // ========== API 数据加载 (保留原有 LeGo 能力) ==========
    const apiDataCache = {};
    const apiDataMap = {};

    if (apiRegistry && Object.keys(apiRegistry).length) {
      loadInitialApis(apiRegistry, apiDataCache, {}, componentPropBindingMap, (cacheKey, data, apiName) => {
        apiDataCache[cacheKey] = data;
        apiDataMap[apiName] = data;
      });

      watchComponentVisible(apiRegistry, apiDataCache, {}, componentPropBindingMap, (cacheKey, data, apiName) => {
        apiDataCache[cacheKey] = data;
        apiDataMap[apiName] = data;
      });
    }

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
      wabLoadingVisible,
      activeChartTheme,
      activeChartThemeOptions,
    };
  },
};
