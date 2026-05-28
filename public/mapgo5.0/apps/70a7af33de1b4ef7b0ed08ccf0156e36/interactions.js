//@ sourceURL=鹿小图与新版综合查询处理主体.js

/**
 * 1. 和LeGo通过socket建立连接后，向LeGo发送地图加载完成的消息
 * 2. 接收 closePopup 消息去关闭当前地图中的弹窗
 * 3. 接收 foldPanel 消息，处理地图两侧（或者单侧）页面收起展开时地图微件的位置和地图中心点位置的变化
 * （微件位置需要在下方代码的合适位置自行通过 Control.setWidgetPosition、Control.setWidgetPanelPosition等方法实现）
 * 参数：
 * {
 *  status（String）：面板状态（open-打开 | close-收起）
 *  leftWidth（Number）：左侧变化的宽度（一般是前端左侧面板的右边框到地图页面左边框的距离，单位：px）
 *  rightWidth（Number）：右侧变化的宽度（一般是前端右侧面板的左边框到地图页面右边框的距离，单位：px）
 *  customParams：自定义参数，参数的数据结构自己定义
 * }
 * 4. 接收 setMapCenterPosition 消息，处理地图两侧（或者单侧）页面收起展开时地图中心点位置的变化
 * 参数：
 *  {
 *  status（String）：面板状态（open-打开 | close-收起）
 *  leftWidth（Number）：左侧变化的宽度（一般是前端左侧面板的右边框到地图页面左边框的距离，单位：px）
 *  rightWidth（Number）：右侧变化的宽度（一般是前端右侧面板的左边框到地图页面右边框的距离，单位：px）
 * }
 */
// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId']
// socket 的地址
const socketUrl = windowUrlParams['socketUrl']

const EVENT_NAMES_LXT = {
  //图层组件的消息，组件的输入输出
  UPDATE_INTERNAL_GLOBAL_PARAMS: 'update-internal-global-params', //更新组件内参数
  UPDATE_LAYERCOMPONENT_COMMON_PARAMS: 'update-layercomponent-common-params', //更新组件数据源的公共参数
  LAYERCOMPONENT_STATE_CHANGED: 'layercomponent-state-changed', // 图层状态改变
  // 发送socket消息，主要用于与大屏通讯
  SEND_SOCKET_MSG: 'send-socket-msg',
  // 清理高亮相关图层（带具体图层ID）
  CLEAR_HIGHT_LIGHT_LAYER: 'clearHightLightLayer',
  // 定位图层
  GOTO_LAYER_POINT: 'goto-layer-point',
  //定位图层更新后
  LAYER_GOTO_UPDATE: 'layer-goto-update',
  // 图层动态更新
  UPDATE_DYNAMIC_LAYER: 'update-dynamic-layer',
  // 加载或更新图层
  UPDATE_ZHCX_LAYER: 'update-zhcx-layer',
  //更新综合查询面图层
  UPDATE_ZHCX_SPATIAL_LAYER: 'update-zhcx-spatial-layer',
  // 移除图层
  REMOVE_ZHCX_LAYER: 'remove-zhcx-layer',
  // 移除所有图层（周边查询相关的）
  REMOVE_ALL_ZHCX_LAYER: 'remove-all-zhcx-layer',
  // 移除缓冲区
  REMOVE_ZHCX_BUFFER: 'remove-zhcx-buffer',
  // 绘画缓冲区
  DRAW_ZHCX_BUFFER: 'draw-zhcx-buffer',
  // 回显缓冲区
  RELOAD_ZHCX_BUFFER: 'reload-zhcx-buffer',
  // 定位
  GOTO_ZHCX_POINT: 'goto-zhcx-point',
  // 回显缓冲区组合数据
  REVIEW_ZHCX_BUFFER_DATA: 'review-zhcx-buffer-data',
  /*
  // 移除兴趣点图层
  REMOVE_INTEREST_POINT_LAYER: 'removeInterestPointLayer',
  // 加载兴趣点图层
  UPDATE_INTEREST_POINT_LAYER: 'updateInterestPointLayer',
  // 兴趣点定位
  GOTO_ZHCX_INTEREST_POINT: 'gotoInterestPoint',*/
}

//GIS框架内部的消息（mapgo已经定义，我们直接发布）

INTERNAL_MESSAGE['CHANGE_LAYERS_VISIBILITY'] = 'change-layers-visibility'

// const CONSTANT_PARAMS = {
//   ZHCX_TAG: 'zhcx',
//   // TODO 接口地址和token，从url上获取，不在这里定义
//   // SERVICE_URL: "https://stfs.sthj.fs.gdgov.cn/service",
//   // SERVICE_TOKEN: 'dcp', q
// }

const ZHCX_PAGE = {
  ISOPEN: 'isOpenZhcx',
  FINISH_LXT_ORDER: 'finishLxtOrder',
  GET_QUERYLAYER_DETAILS: 'getQueryLayerDetails',
  BORDER_QUERY: 'borderQuery',
  KEY_WORD_SEARCH: 'keywordSearch',
  ZHCX_POLYGON_GOTO: 'goto',
  ZHCX_PRINT: 'eprint'
}

CONSTANT_PARAMS.SERVICE_URL =
  windowUrlParams.serviceUrl || 'https://stfs.sthj.fs.gdgov.cn/service'
CONSTANT_PARAMS.SERVICE_TOKEN = windowUrlParams.serviceToken || 'dcp'

// 发送socket消息的函数
var socketMessageFunc = generateMessageInstance()

//添加地图全局遮罩层
if (document.getElementById('zhongxin_touming_all') == null) {
  $('#map_root').after(
    '<div id="zhongxin_touming_all" style="position: absolute;width: 100%;height: 100%;top: 0;pointer-events: none;opacity: 80% !important;background: radial-gradient(38% 51% at 40% 50%, rgba(2, 15, 9, 0) 70%, rgba(2, 15, 9, 0.7) 100%);"></div>'
  )
}

//场景切换时不用移除的图层
const notRemoveLayers = ['zhcx-buffer', 'zhcx-around']

if (window.isMapMainFirstLoad !== false) {
  //开始扩展功能加载
  let urls = [
    //图层动态加载功能
    '/mapgo5.0/apps/74a63f06f23a4ee3b781b776c44f8eac/interactions.js',
    //综合查询-缓冲区功能
    '/mapgo5.0/apps/19f49107ad0d4b40a50037607e1ef20e/interactions.js',
    //综合查询-控制逻辑
    '/mapgo5.0/apps/899ef69ec4bb4c7aa0761f430c45e988/interactions.js',
    // 鹿小图相关监听功能
    '/mapgo5.0/apps/075a5767b81443faaaab7e4a2b1d7ee5/interactions.js',
    // 热点网格相关功能
    '/mapgo5.0/apps/f522096b4a114f918ca107ac1eed02b1/interactions.js',
    // 综合查询-大气网格渲染
    '/mapgo5.0/apps/bbbd683f29d74a459e56c495cea72acb/interactions.js',
    // 综合查询-兴趣点功能
    '/mapgo5.0/apps/85bf531f2fb147eba2b4d7d2ee98e0ba/interactions.js',
  ]
  console.log('开始加载扩展功能', urls)
  Tool.loadResources(
    urls,
    function () { },
    function () {
      if (window.isMapMainFirstLoad !== false) {
        window.isMapMainFirstLoad = false
        //进行初始图层加载
        console.log('进行初始图层加载')
        MapGoLayerLibraryTool.addLayers({
          layerConfigIds: [],
          requestBasePath: '/mapgo5.0/',
          processLayerJSON: function (layerConfig) {
            layerConfig.showInLayerList = false
            layerConfig.visible = false
            layerConfig.isLoadData = false

            return layerConfig
          },
          callback: function () { },
        })
        // 初始化综合查询-缓冲区功能
        initZhcxBufferModule()
        // 初始化综合查询-控制逻辑
        initZhcxAroundModule()
        // 初始化综合查询-兴趣点功能
        initZhcxInterestPointModule()
      }
    }
  )
}

const mainOptions = {
  curScene: '',
}
// 初始化场景整合对象
const sceneIntegration = window.SceneIntegration({
  notRemoveLayers: notRemoveLayers,
})

/**
 * 场景数据
 */
function switchScene(sceneData) {
  let sceneCode = sceneData.code
  let sceneUrl = sceneData.url
  let sceneOption = {
    destroy: {
      name: mainOptions.curScene,
    },
    init: {
      name: sceneCode,
      url: sceneUrl,
    },
  }
  //切换场景
  sceneIntegration.addProcessCommand(sceneOption)
  //记录当前场景
  mainOptions.curScene = sceneCode
}

/**
 * 判断状态
 * @param {string} status 状态（open-打开 | close-收起）
 * @returns {boolean|undefined} true 打开，false 收起，undefined 参数不对
 */
function judgeStatus(status) {
  // 如果面板状态不符合标准或者左右面板宽度都不对
  const statusIndex = ['close', 'open'].findIndex(
    (statusStr) => statusStr === status
  )
  // 面板状态参数不对
  if (statusIndex < 0) {
    return
  }
  return Boolean(statusIndex)
}

/**
 * 设置地图中心点位置
 * @param {Object} options
 * @param {string} options.status 面板状态（open-打开 | close-收起）
 * @param {number} options.screenWidth 屏幕宽度，单位：px
 * @param {number} [options.leftPanelWidth] 左侧面板的宽度，单位：px
 * @param {number} [options.rightPanelWidth] 右侧面板的宽度，单位：px
 */
function setMapCenterPosition(options) {
  if (Tool.isObject(options)) {
    const { status, leftWidth, rightWidth } = options
    // 是否是展开面板
    const isOpen = judgeStatus(status)
    // 面板状态参数不对
    if (isOpen === undefined) {
      return
    }
    // 获取当前的地图的范围，根据像素进行一定的偏移
    const mapExtent = TMap.getExtent()
    TMap.goTo({
      extent: mapExtent,
      factor: 1,
      offsetX: isOpen
        ? (leftWidth || 0) - (rightWidth || 0)
        : -(leftWidth || 0) + (rightWidth || 0),
    })
  }
}

/**
 * 因为两侧可折叠面板折叠或者展开时改变微件的位置
 * @param {Object} options
 * @param {string} options.status 面板状态（open-打开 | close-收起）
 * @param {number} options.screenWidth 屏幕宽度，单位：px
 * @param {number} [options.leftPanelWidth] 左侧面板的宽度，单位：px
 * @param {number} [options.rightPanelWidth] 右侧面板的宽度，单位：px
 * @param {*} [options.customParams] 自定义参数
 */
function changeWidgetPositionForFoldPanel(options) {
  if (Tool.isObject(options)) {
    const { status, leftWidth, rightWidth, customParams } = options

    // 是否是展开面板
    const isOpen = judgeStatus(status)
    // 面板状态参数不对
    if (isOpen === undefined) {
      return
    }

    // 调整地图位置
    setMapCenterPosition(options)

    // 获取当前所有微件
    const allWidgets = Control.getWidgets()
    // 遍历当前所有微件
    Object.values(allWidgets).forEach((widgetInstance) => {
      // 获取当前微件的位置
      const { id, uri } = widgetInstance
      // 根据微件的 uri 或者 id, 在这里根据左右侧面板的情况调整每个微件的位置或者微件面板的展示位置
      // 微件可以大致分为三种：受左侧面板的影响、受右侧面板的影响、受两侧面板的影响
      // 以下均为示例，具体根据项目实际情况修改
      // 受左侧面板影响的微件
      if (leftWidth > 0) {
        // ...
        // 调整主页微件的位置
        if (uri === 'widgets/HomeButton/Widget') {
          Control.setWidgetPosition({
            id,
            position: {
              left: isOpen ? 200 : 20,
            },
          })
        }
      }
      // 受右侧面板影响的微件
      if (rightWidth > 0) {
        // ...
        // 调整图例的位置
        if (uri === 'widgets/ELegend/Widget') {
          Control.setWidgetPosition({
            id,
            position: {
              right: isOpen ? 200 : 20,
            },
          })
        } else if (uri === 'widgets/LayerManager/Widget') {
          // 调整图层列表的位置
          Control.setWidgetPosition({
            id,
            position: {
              right: isOpen ? 180 : 20,
            },
          })
          // 有需要的话也可以调整图层列表面板的位置
          Control.setWidgetPanelPosition({
            id,
            position: {
              right: isOpen ? 220 : 40,
            },
          })
        }
      }
      // 受左右两侧面板的影响
      if (rightWidth > 0 || leftWidth > 0) {
        // 以时间轴为例，时间轴基本都是居中的，左右两侧面板中有一侧收起时，就可以调整时间轴大小
        if (uri === 'widgets/ETimeline/Widget') {
          // 获取当前的宽度
          const { position } = Control.getWidget(id)
          if (position) {
            // 这里获取的宽度为两侧有面板影响的宽度
            const { width } = position
            const newPosition = {
              // 时间轴的宽度
              width:
                width +
                (isOpen
                  ? (leftWidth || 0) + (rightWidth || 0)
                  : -((leftWidth || 0) + (rightWidth || 0))),
            }
            if (leftWidth > 0) {
              newPosition.left = isOpen ? 200 : 40
            }
            Control.setWidgetPosition({
              id,
              position: newPosition,
            })
          }
        }
      }
    })
  }
}

/**
 * 进行ajax请求
 * @param url
 * @param data
 * @param options
 * @returns {Promise<void>}
 */
async function doAjax(url, data, options = {}) {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: url,
      data: data,
      type: options.type || 'post',
      dataType: options.dataType || 'json',
      success: function (res) {
        if (options.success) {
          options.success(res)
        }
        resolve(res)
      },
      error: function (e) {
        if (options.error) {
          options.error()
        }
        reject(e)
      },
    })
  })
}

/**
 * 等候一段时间
 * @param millisecond 延后毫秒数
 * @returns {Promise<void>}
 */
async function waitTime(millisecond) {
  await new Promise((resolve) => {
    setTimeout(function () {
      resolve()
    }, millisecond)
  })
}

/**
 * 更新综合查询图层参数
 */
function changeZhcxMapParams(params) {
  for (let param of params) {
    Tool.publishEvent(param.type, param.params)
  }
}

//综合查询-图层相关交互
/* Tool.subscribeEvent("update-zhcx-layer1111", async function (params) {
  console.log("update-zhcx-layer1111", params);

}) */

/**
 * 更新图层相关参数（图层不存在时会尝试加载）
 * @param params 图层控制相关参数
 * @param isAdd 是否自动添加图层
 * @param layerPrefix 图层前缀
 * @returns {Promise<void>}
 */
async function updateLayerParams(params, isAdd, layerPrefix) {
  clearHightLightLayer()
  if (isAdd && params.id && !params.clearLayer) {
    await addLayerToLibrary(
      params.id,
      CONSTANT_PARAMS.SERVICE_URL,
      CONSTANT_PARAMS.SERVICE_TOKEN,
      null,
      layerPrefix
    )
    await waitTime(50)
  }
  Tool.publishEvent(EVENT_NAMES_LXT.UPDATE_INTERNAL_GLOBAL_PARAMS, params)
}

/**
 * 清理水波纹及定位相关图层
 */
function clearHightLightLayer(layerId) {
  TMap.removeLayer('hightLightLayer')
  //清理高亮相关图层
  if (layerId && hightLightDestLayerCache[layerId]) {
    Tool.publishEvent(EVENT_NAMES_LXT.UPDATE_INTERNAL_GLOBAL_PARAMS, {
      id: hightLightDestLayerCache[layerId],
      clearLayer: true,
    })
    delete hightLightDestLayerCache[layerId]
  }
}

//本次定位相关图层
let hightLightDestLayerCache = {}

//地图定位操作
async function gotoPoint(params) {

  clearHightLightLayer()
  await waitTime(10)

  let hightLightDestLayerId = null
  let layerPrefix = null
  if (params.layerId) {
    let originLayerId = params.layerPrefix
      ? params.layerId.replace(params.layerPrefix, '')
      : params.layerId
    layerPrefix = 'hightlight_' + (params.layerPrefix ? params.layerPrefix : '')
    hightLightDestLayerId = layerPrefix + originLayerId
    hightLightDestLayerCache[params.layerId] = hightLightDestLayerId
    //先保障主体图层已加载
    await addLayerToLibrary(
      originLayerId,
      CONSTANT_PARAMS.SERVICE_URL,
      CONSTANT_PARAMS.SERVICE_TOKEN,
      null,
      layerPrefix
    )
    await waitTime(50)
  }

  //判定并展示详情
  if (params.showDetail && hightLightDestLayerId) {

    await updateLayerParams(
      {
        id: hightLightDestLayerId,
        showDetail: { "DATA_PKID": params.params.DATA_PKID },
      },
      true,
      layerPrefix
    )

  }
  if (params.longitude && params.latitude) {
    //判定并更新相关图层
    /*
    if (params.params && hightLightDestLayerId) {
      await updateLayerParams(
          {
            id: hightLightDestLayerId,
            changeVisible: true,
            ...params.params,
          },
          true,
          layerPrefix
      )
    }
    */

    //定位到点
    const params1 = {
      center: { x: params.longitude, y: params.latitude }, // 必填，定位点的经度、纬度
      level: 13, // 可选，地图级别（和 factor 二选一）
      offsetX: -250, //定位横向偏移量
      offsetY: -100, //定位纵向偏移量
    }
    TMap.goTo(params1);

    /*弹出自定义的弹框方法开始，不需要可以注释*/
    /*
    let position = Layer.query(params.layerId, { where: "id = '" + params.params.DATA_PKID + "' " });
    Layer.showPopup(params.layerId, { feature: position[0] });
    */
    /*弹出自定义的弹框方法结束，不需要可以注释*/
    //定位水波纹
    let pointjson = [
      {
        geometry: {
          x: params.longitude,
          y: params.latitude,
          spatialReference: { wkid: 4326 },
        },
        attributes: {},
      },
    ]
    hightLightGraphics(pointjson)

    Tool.publishEvent(EVENT_NAMES_LXT.LAYER_GOTO_UPDATE, {
      layerId: params.layerId,
    })


    TMap.reorderLayer('hightLightLayer', 9)

  }
}

async function clearGotoPoint(params) {
  //清除定位图层前判断原图层有展示没有，没有清除原图层的图例
  if (params && params.layerId) {
    let layer = TMap.getLayer(params.layerId)
    if (!layer) {
      Control.setLayerLegendVisibility({
        hideLayers: [params.layerId],
      })
    }
  }
  clearHightLightLayer(params ? params.layerId : null)
}

/*start************监听地图事件，处理其他图层显影******************/
try {
  window.parent.addEventListener('message', (e) => {
    confirmMapSwitch(e)
  })
  window.parent.parent.addEventListener('message', (e) => {
    confirmMapSwitch(e)
  })
} catch (e) { }

async function confirmMapSwitch(e) {
  if (e.data && e.data.messageType === 'mapSwicher') {
    await waitTime(10)
    updateMapVisiblity()
    //通知其他基础图层做显影切换
    Tool.publishEvent('map-switch', {})
  }
}

function updateMapVisiblity() {
  let visible = TMap.getLayer('天地图-墨卡托（影像地图）').visible
  console.log('updateMapVisiblity', visible)
  if (visible) {
    let level = TMap.getLevel()
    if (level >= 11) {
      Layer.setVisibility('影像标注-墨卡托', true)
    } else {
      Layer.setVisibility('影像标注-墨卡托', false)
    }
    Layer.setVisibility('普通标注-墨卡托', false)
  } else {
    Layer.setVisibility('影像标注-墨卡托', false)
    Layer.setVisibility('普通标注-墨卡托', true)
  }
}

//注册的地图事件句柄（地图事件注销）
let mapEventHandles = []
TMap.registerEvent(
  {
    //监听地图缩放事件，进行图层显影控制
    'zoom-end': function (event) {
      // updateMapVisiblity()
    },
  },
  function (eventHandle) {
    mapEventHandles.push(eventHandle)
  }
)
/*end************监听地图事件，处理其他图层显影******************/

/*start************ajax请求遮罩层动画******************/
$(document).ajaxSend(function (event, request, settings) {
  if (settings.isShowLoader !== false) {
    window.top.postMessage(
      {
        type: 'openAjaxLoader',
      },
      '*'
    )
  }
})

$(document).ajaxComplete(function (event, request, settings) {
  if (settings.isShowLoader !== false) {
    window.top.postMessage(
      {
        type: 'closeAjaxLoader',
      },
      '*'
    )
  }
})
/*end************ajax请求遮罩层动画******************/
/**
 * 监听消息事件，实现socket消息发送
 * msg {object} 消息参数
 */
Tool.subscribeEvent(EVENT_NAMES_LXT.SEND_SOCKET_MSG, function (msg) {
  socketMessageFunc.sendMessage(msg)
})
/**
 * 监听消息事件，实现图层高亮清理
 * msg {object} 消息参数
 */
Tool.subscribeEvent(EVENT_NAMES_LXT.CLEAR_HIGHT_LIGHT_LAYER, function (params) {
  clearHightLightLayer(params.layerId)
})

/**
 * 监听消息事件，实现图层定位
 * msg {object} 消息参数
 */
Tool.subscribeEvent(EVENT_NAMES_LXT.GOTO_LAYER_POINT, function (params) {
  gotoPoint(params)
})

/**
 * 监听消息事件，实现图层动态更新
 * msg {object} 消息参数
 */
Tool.subscribeEvent(EVENT_NAMES_LXT.UPDATE_DYNAMIC_LAYER, function (params) {
  updateLayerParams(params.params, params.isAdd !== false, params.layerPrefix)
})

/**
 * 地图全局参数变动
 * @param params 全局参数
 */
function changeCommonParams(params) {
  console.log('地图全局参数变动--', params)
  Tool.publishEvent(EVENT_NAMES_LXT.UPDATE_LAYERCOMPONENT_COMMON_PARAMS, params)
}

/**
 * 向外暴露的总对象
 * @param {Object} param
 * @param {Function} param.receiveMessageCallback 外面接受模块内部消息的回调
 * @param {Function} param.customInteractionCodeExecFunc 自定义开发者代码执行函数
 * @returns {Object}
 */
window.initSceneAndLayerLxt = ({
  receiveMessageCallback,
  customInteractionCodeExecFunc,
}) => {
  socketMessageFunc.setSendMessageFunc(receiveMessageCallback)
  if (customInteractionCodeExecFunc) {
  }
  return {
    /**
     * 向模块内发送消息的方法
     * @param {*} type
     * @param {*} data
     */
    sendMessage(type, data) {
      socketMessageFunc.receiveMessage(type, data)
    },
  }
}

/**
 * 接收到 socket 消息的回调
 */
// function receivedSocketMsgCallback(msg) {
//   console.log('地图 socket 接收到了消息', msg)
//   if (Tool.isObject(msg)) {
//     if (msg.type) {
//       let socketMsgFunc = socketMsgFuncs.get(msg.type)
//       if (socketMsgFunc) {
//         socketMsgFunc(msg.data)
//         return
//       }
//     }

//     // Object.keys(msg).forEach((msgKey) => {
//     //     const func = socketMsgFuncs.get(msgKey);
//     //     if (Tool.isFunction(func)) {
//     //         func(msg[msgKey]);
//     //     }
//     // });
//     // 如果需要多个类型的消息配合使用，可以等待单个类型处理完成后，在此处根据当前状态进行处理
//     // ...
//   }
// }

//socket消息处理
function generateMessageInstance() {
  // 发送消息的方法
  let sendMessageFunc = null
  // 各类消息的处理接口集合
  const msgFuncs = new Map([
    // 关闭地图弹窗
    ['closePopup', () => TMap.hidePopup()],
    //切换场景
    ['switchScene', (params) => switchScene(params)],
    // 前端两侧（单侧）面板展开或者收起时，调整地图上相关微件的大小及位置
    ['foldPanel', (params) => changeWidgetPositionForFoldPanel(params)],
    // 调整当前地图的中心点
    ['setMapCenterPosition', (params) => setMapCenterPosition(params)],
    // 更新综合查询图层
    ['changeZhcxParams', (params) => changeZhcxParams(params)],
    // 更新全局公共变量
    ['changeCommonParams', (params) => changeCommonParams(params)],
    //将废弃，更新图层组件参数
    ['updateInternalGlobalParams', (params) => updateLayerParams(params, true)],
    //初始化图层
    [
      'initLayer',
      (params) =>
        updateLayerParams(
          { id: params.id, tag: params.tag, initLayer: params },
          true
        ),
    ],
    //更新图层
    ['updateLayer', (params) => updateLayerParams(params, true)],
    //初始化图层
    [
      'clearLayer',
      (params) =>
        updateLayerParams(
          { id: params.id, tag: params.tag, clearLayer: true },
          true
        ),
    ],
    //初始化图层
    ['gotoPoint', (params) => gotoPoint(params)],
    //清理定位图层
    ['clearGotoPoint', (params) => clearGotoPoint(params)],
    // 综合查询图层相关
    ['changeZhxcMapParams', (params) => changeZhcxMapParams(params)],
    [
      EVENT_NAMES_LXT.DRAW_ZHCX_BUFFER,
      (params) => Tool.publishEvent(EVENT_NAMES_LXT.DRAW_ZHCX_BUFFER, params),
    ],
    [
      EVENT_NAMES_LXT.RELOAD_ZHCX_BUFFER,
      (params) => Tool.publishEvent(EVENT_NAMES_LXT.RELOAD_ZHCX_BUFFER, params),
    ],
    [
      EVENT_NAMES_LXT.REMOVE_ZHCX_BUFFER,
      (params) => Tool.publishEvent(EVENT_NAMES_LXT.REMOVE_ZHCX_BUFFER, params),
    ],
    [
      EVENT_NAMES_LXT.UPDATE_ZHCX_LAYER,
      (params) => Tool.publishEvent(EVENT_NAMES_LXT.UPDATE_ZHCX_LAYER, params),
    ],
    [
      EVENT_NAMES_LXT.UPDATE_ZHCX_SPATIAL_LAYER,
      (params) => Tool.publishEvent(EVENT_NAMES_LXT.UPDATE_ZHCX_SPATIAL_LAYER, params),
    ],
    [
      EVENT_NAMES_LXT.REMOVE_ZHCX_LAYER,
      (params) => Tool.publishEvent(EVENT_NAMES_LXT.REMOVE_ZHCX_LAYER, params),
    ],
    [
      EVENT_NAMES_LXT.REMOVE_ALL_ZHCX_LAYER,
      (params) =>
        Tool.publishEvent(EVENT_NAMES_LXT.REMOVE_ALL_ZHCX_LAYER, params),
    ],
    [
      EVENT_NAMES_LXT.GOTO_ZHCX_POINT,
      (params) => Tool.publishEvent(EVENT_NAMES_LXT.GOTO_ZHCX_POINT, params),
    ],
    // 监听综合查询页面是否打开
    ['isOpenZhcx', (params) => Tool.publishEvent(ZHCX_PAGE.ISOPEN, params)],
    // 鹿小图指令处理完成消息转发
    [
      'finishLxtOrder',
      (params) => Tool.publishEvent(ZHCX_PAGE.FINISH_LXT_ORDER, params),
    ],
    [
      'getQueryLayerDetails',
      (params) => Tool.publishEvent(ZHCX_PAGE.GET_QUERYLAYER_DETAILS, params),
    ],
    [
      'borderQuery',
      (params) => Tool.publishEvent(ZHCX_PAGE.BORDER_QUERY, params),
    ],
    [
      'keywordSearch',
      (params) => Tool.publishEvent(ZHCX_PAGE.KEY_WORD_SEARCH, params),
    ],
    [
      'goto',
      (params) => Tool.publishEvent(ZHCX_PAGE.ZHCX_POLYGON_GOTO, params),
    ],
    [
      'eprint',
      (params) => Tool.publishEvent(ZHCX_PAGE.ZHCX_PRINT, params),
    ],
  ])

  return {
    /**
     * 接收消息的回调
     * @param {string} type 接收到的消息类型
     * @param {*} data 接收到的消息数据
     */
    receiveMessage(type, data) {
      if (msgFuncs.has(type)) {
        console.log('专题与图层目录模块-接收消息', type, data)
        msgFuncs.get(type)(data)
      }
    },

    /**
     * 设置发送消息的方法
     * @param {Function} func
     */
    setSendMessageFunc(func) {
      if (Tool.isFunction(func)) {
        sendMessageFunc = func
      }
    },

    /**
     * 发送消息
     * @param {*} msg 发送消息
     */
    sendMessage(msg) {
      console.log('鹿小图地图-发送消息', msg.type, msg.data)
      if (sendMessageFunc) {
        sendMessageFunc(msg.type, msg.data)
      } else {
        console.warn('鹿小图没有设置发送消息的方法', msg.type)
      }
    },
  }
}
