/**
 * 应用入口
 */
import {
  createApp, reactive, ref, watch, watchEffect, provide, inject,
  toRefs, nextTick, onMounted,
} from 'vue';
import { useRoute, createWebHashHistory, createRouter } from 'vue-router';
import ElementPlus from 'element-plus';
import ElementPlusLocaleZhCn from 'element-plus/es/locale/lang/zh-cn';
import { createI18n } from 'vue-i18n';
import mitt from 'mitt';
import { routes } from './route.js';
import http from './http.js';
import { replaceCssVariables, guid, getUrlParam, getQueryParam } from './utils.js';
import { initSocket } from './websocket.js';
import { loadGlobalVariables, loadGlobalFunctions } from './globals/index.js';
import { themes } from './theme.js';
import './pages/root/index.css';

// 导入 ths-design 组件库
// import ThsDesign from '@ths/design';
// import '@ths/design/lib/index.css';

// i18n 初始化
import i18nMessages from './resources/lang.js';
const i18n = createI18n({
  legacy: false,
  locale: 'zh-cn',
  fallbackLocale: 'zh-cn',
  messages: i18nMessages,
});

// 路由创建
const router = createRouter({
  history: createWebHashHistory('/'),
  routes,
});

// 将 router 挂载到 window（兼容部分组件的 window.router 引用）
window.router = router;

// RootComponent
const MainComponent = {
  template: '<router-view></router-view>',
  components: {
    rootComponent: () => import('./pages/root/index.js'),
  },
  setup() {
    const internalKey = ref(0);
    window.internalKeyRef = internalKey;

    // 注意：路由已在 route.js 中通过 () => import() 懒加载注册，
    // 无需在 beforeEach 中再通过 ComponentLoader 动态加载

    const rootEmitter = mitt();

    let global = reactive({});

    // 全局变量初始化
    function initGlobal() {
      const mergedVars = {
        ...(window.publicGlobalVariables || {}),
        ...(window.legoGlobalVariables || {}),
      };
      // 深度合并到 global
      Object.assign(global, mergedVars);
      global = reactive(global);
      console.log('全局变量初始化完成', global);
    }

    if (window.globalFilesLoaded) {
      initGlobal();
    } else {
      document.addEventListener('globalFilesLoaded', initGlobal, { once: true });
    }

    // 加载全局变量和函数
    loadGlobalVariables();
    loadGlobalFunctions();

    const setSocketRoomId = () => {
      let roomId = getUrlParam('roomId');
      if (!roomId) {
        roomId = guid(true, 'lego');
      }
      global.socketRoom = roomId;
      return roomId;
    };
    setSocketRoomId();

    // Socket
    let socket = ref(null);
    // socket.io 动态导入
    async function initSocketIO() {
      const { io } = await import('socket.io-client');
      return io;
    }

    if (global.socketIp) {
      initSocketIO().then(io => {
        const options = {};
        if (global?.socketPath) options.path = global.socketPath;
        socket.value = io(global.socketIp, options);
      });
    }

    function sendMessage(obj) {
      if (!global.webSocketUrl) return;
      let message = new FormData();
      message.append('message', JSON.stringify(obj));
      http.post(global.webSocketUrl + "/interact/" + global.socketRoom + "_/message", message);
    }

    let webSocket = null;
    const createWebSocket = (newValue) => {
      if (global.webSocketUrl && window?.ths) {
        webSocket = window.ths.initSocket(global.webSocketUrl, global.socketRoom, function (messageStr) {
          const message = JSON.parse(messageStr);
          if (message.type.toLowerCase() === "runinteractive" && message.data) {
            const data = message.data;
            console.log('接收到webSocket消息了', data);
            rootEmitter.emit('rootSocket:change', {
              type: 'runInteractiveChange',
              data: data?.data || data,
            });
          }
        });
      }
    };

    // 监听房间号
    watch(() => global.socketRoom, (newValue, oldValue) => {
      if (global.socketRoom) {
        sessionStorage.setItem('customClientCode', global.socketRoom);
        createWebSocket(global.socketRoom);
      }
    }, { immediate: true });

    rootEmitter.on('rootData:change', async (obj) => {
      // lodash set
      const _ = await import('lodash').then(m => m.default || m);
      global = _.set(global, obj.key, obj.value);
      if (global.socketIp && global.socketRoom && socket.value) {
        socket.value.emit('message', {
          room: global.socketRoom,
          type: 'internalType:ChangeGlobalValue',
          data: obj,
        });
      }
    });

    // 监听 socketIp
    watch(() => global.socketIp, async (val) => {
      const io = await initSocketIO();
      if (socket.value) socket.value.close();
      if (val) {
        const options = {};
        if (global?.socketPath) options.path = global.socketPath;
        socket.value = io(val, options);
      } else {
        socket.value = null;
      }
    });

    watch(() => global.socketRoom, (val, oldVal) => {
      if (socket.value) {
        socket.value.emit('leave-room', oldVal);
        socket.value.emit('join-room', val);
      }
    });

    watchEffect(async (onCleanup) => {
      if (socket.value) {
        const _ = await import('lodash').then(m => m.default || m);
        const messageHandler = (data) => {
          if (data.type === 'internalType:ChangeGlobalValue') {
            global = _.set(global, data.data.key, data.data.value);
          } else {
            rootEmitter.emit('rootSocket:change', data);
          }
        };
        const connectHandler = () => {
          if (global.socketRoom) socket.value.emit('join-room', global.socketRoom);
        };
        const disconnectHandler = () => console.log('Socket disconnected');
        socket.value.on('message', messageHandler);
        socket.value.on('connect', connectHandler);
        socket.value.on('disconnect', disconnectHandler);
        onCleanup(() => {
          socket.value?.off('message', messageHandler);
          socket.value?.off('connect', connectHandler);
          socket.value?.off('disconnect', disconnectHandler);
        });
      }
    });

    // 主题切换
    watch(() => global.activeTheme, (val) => {
      if (val) document.getElementsByTagName('body')[0].className = val;
    }, { immediate: true });

    // CAS SSO
    const getUserToken = (casut, casLoginUrl) => {
      try {
        const getUserTokenUrl = global.loginByCasConfig?.getUserTokenUrl;
        http.get(getUserTokenUrl, { params: { casut } }).then((res) => {
          if (res.status === 200 && res.data.status === '1') {
            const { user, userToken } = res.data;
            localStorage.setItem('token', userToken);
            localStorage.setItem('lastUserName', user.userName);
            localStorage.setItem('lastLoginName', user.loginName);
            localStorage.setItem('lastUserId', user.userId);
            sessionStorage.setItem('userToken', userToken);
            global.userId = user.userId;
          } else {
            localStorage.removeItem('token');
            sessionStorage.removeItem('userToken');
            window.location.href = casLoginUrl;
          }
        });
      } catch (error) {
        console.error('单点登录失败', error);
        localStorage.removeItem('token');
        sessionStorage.removeItem('userToken');
        window.location.href = casLoginUrl;
      }
    };

    if (global.loginByCasConfig?.open) {
      const token = localStorage.getItem('token');
      const userToken = sessionStorage.getItem('userToken');
      const casUrl = global.loginByCasConfig?.casUrl;
      const serviceUrl = global.loginByCasConfig?.serviceUrl;
      const goToUrl = window.location.href;
      if (casUrl && serviceUrl && goToUrl) {
        const casLoginUrl = casUrl + '?service=' + serviceUrl + '?gotourl=' + goToUrl;
        const casUt = getQueryParam('casut');
        if (token && userToken) {
          console.log('已经登录了');
        } else if (casUt) {
          getUserToken(casUt, casLoginUrl);
        } else {
          window.location.href = casLoginUrl;
        }
      } else {
        console.error('单点登录配置错误');
      }
    }

    const rootValue = {
      ...toRefs(global),
      rootEmit: rootEmitter.emit,
      rootOn: rootEmitter.on,
      rootOff: rootEmitter.off,
      get rootSocket() { return socket.value; },
      setSocketRoomId,
      sendMessage,
    };
    provide('root', rootValue);
    window.__lego_root = rootValue;
  },
};

// 启动应用
const app = createApp(MainComponent);
app.use(i18n).use(router)
  .use(ElementPlus, {
    size: 'small',
    locale: ElementPlusLocaleZhCn,
    i18n: (key, value) => i18n.global.t(key, value),
  })
  // .use(ThsDesign)
  .mount('#app');
window.app = app;

// 将 ths-design 的 registerComponent 挂载到 window，供 ComponentLoader 使用
// window.registerComponent = ThsDesign.registerComponent;
