/**
 * gztLeftCommonAppListEdit - 平台生成组件（待实现）
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, inject, toRefs, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import http from '@/http.js';
import * as echarts from 'echarts';

export default {
  name: 'gztLeftCommonAppListEdit',
  template: '<div class="t-l-c-gztLeftCommonAppListEdit"><!----></div>',
  setup() {
    const rootData = inject('root');
    const global = reactive({ ...toRefs(rootData) });
    const route = useRoute();
    const state = reactive({});

    return { state, global, route, ref, reactive, computed, watch, onMounted, onUnmounted, nextTick };
  },
};
