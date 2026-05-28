/**
 * Vue 和 VueRouter 模块导出
 * 统一从这里导入 Vue 相关的 API
 */
export {
  createApp, createSSRApp, version,
  reactive, ref, computed, readonly, watch, watchEffect, watchPostEffect, watchSyncEffect,
  isRef, unref, toRef, toRefs, isProxy, isReactive, isReadonly, shallowRef, triggerRef,
  customRef, shallowReactive, shallowReadonly, markRaw, toRaw, renderList,
  onBeforeMount, onMounted, onBeforeUpdate, onUpdated, onBeforeUnmount, onUnmounted,
  onActivated, onDeactivated, onErrorCaptured, onRenderTracked, onRenderTriggered,
  onServerPrefetch, provide, inject, defineComponent, defineAsyncComponent,
  getCurrentInstance, resolveComponent, resolveDynamicComponent,
  h, createVNode, createTextVNode, createCommentVNode, createElementVNode,
  createElementBlock, createStaticVNode, openBlock, createBlock, withCtx,
  withDirectives, withModifiers, mergeProps, normalizeProps, normalizeClass, normalizeStyle,
  vShow, vModelText, vModelCheckbox, vModelRadio, vModelSelect, vModelDynamic, withModels,
  KeepAlive, Teleport, Transition, TransitionGroup, Suspense, Fragment,
  render, hydrate, renderToString, defineProps, defineEmits, defineExpose, defineSlots,
  defineOptions, defineModel, withDefaults, toDisplayString, nextTick, isVNode
} from 'vue';

export {
  useRoute, createWebHashHistory, createRouter
} from 'vue-router';
