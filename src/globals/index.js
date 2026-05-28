/**
 * 全局变量和函数统一导出
 */

// 先确保 window.moduleGlobalVariables 存在
if (!window.moduleGlobalVariables) {
  window.moduleGlobalVariables = {};
}

// 加载公共全局变量
import './variables/publicGlobalVariables.js';

// 加载模块全局变量
import './variables/dashboardGlobalVariables.js';
import './variables/leftWaterGlobalVariables.js';
import './variables/workBenchGlobalVariables.js';

// 加载公共全局函数
import './functions/publicGlobalFunctions.js';

// 加载 dashboard 全局函数
import './functions/dashboardGlobalFunctions.js';

// 加载过滤器
import './filters/builtin.js';
import './filters/custom.js';
import './filters/index.js';

// 将公共全局变量挂载到 window（兼容现有组件）
import { publicGlobalVariables } from './variables/publicGlobalVariables.js';
window.publicGlobalVariables = publicGlobalVariables;

// legoGlobalVariables 存储（兼容原有逻辑）
window.legoGlobalVariables = window.legoGlobalVariables || {};
if (window.moduleGlobalVariables.dashboardGlobalVariables) {
  window.legoGlobalVariables.dashboardGlobalVariables = window.moduleGlobalVariables.dashboardGlobalVariables;
}
if (window.moduleGlobalVariables.dashboardGlobalVariables) {
  window.legoGlobalVariables.dashboardGlobalVariables = window.moduleGlobalVariables.dashboardGlobalVariables;
}
if (window.moduleGlobalVariables.leftWaterGlobalVariables) {
  window.legoGlobalVariables.leftWaterGlobalVariables = window.moduleGlobalVariables.leftWaterGlobalVariables;
}
if (window.moduleGlobalVariables.workBenchGlobalVariables) {
  window.legoGlobalVariables.workBenchGlobalVariables = window.moduleGlobalVariables.workBenchGlobalVariables;
}

// 将全局函数挂载到 window
import { dashboardGlobalFunctions } from './functions/dashboardGlobalFunctions.js';
window.dashboardGlobalFunctions = dashboardGlobalFunctions;

export function loadGlobalVariables() {
  window.globalFilesLoaded = true;
  document.dispatchEvent(new Event('globalFilesLoaded'));
}

export function loadGlobalFunctions() {
  // 全局函数已通过 import 自动加载
}
