//@ sourceURL=一张图-专题与图层目录树处理模块.js

/*
 * @Description: 一张图-专题与图层目录树处理模块
 * @Author: suyp
 * @Date: 2022-07-05 18:07:38
 * @LastEditors: suyp
 * @LastEditTime: 2024-08-15 17:19:24
 */

// socket 相关常量
const SOCKET_CONSTANT = {
  // 消息类型
  MESSAGE_TYPE: {
    /**
     * 设置专题叠加，实际逻辑是添加或删除图层
     * 参数
     * @param {Object[]} params
     * @param {string} params[].resCode 专题唯一标识
     * @param {string} params[].resName 专题名称
     * @param {string} params[].appURL 专题地址
     * @param {string} params[].highlight 当前是否高亮
     * @param {string} params[].opType 操作类型，可选值：add、remove
     */
    SET_APP_ADD_REMOVE: 'setAppAR',
    /**
     * 设置图层叠加，实际逻辑是添加、删除或控制显隐藏图层
     * 通过判断当前专题中是否包含当前图层，包含则控制隐藏；否则添加、删除
     * 参数
     * @param {Object[]} params
     * @param {string} params[].layerId 图层 id
     * @param {string} params[].libraryId 图层在图层库中的唯一标识
     * @param {string} params[].opType 操作类型，可选值：add、remove
     */
    SET_LAYERS_ADD_REMOVE: 'setLayersAR',
    /**
     * 获取当前所有图层的状态
     * 目前仅返回了可见性，返回消息使用 layerStatus
     */
    GET_LAYER_STATUS_ALL: 'getLayerStatusALL',
    /**
     * 图层有变化时，反回图层状态（在有图层加载、销毁、图层可见性改变时也主动返回）
     * 用于同步前端界面的图层可见性
     * 返回参数:
     * @param {Object[]} layersStatus
     * @param {string} layersStatus[].id 图层 id
     * @param {boolean} layersStatus[].visible 图层可见性
     */
    LAYER_STATUS: 'layerStatus',
    /**
     * 设置图层排序 -- 暂未实现
     * @param {Object} params
     * @param {string} params.layerId 图层 id
     * @param {number} params.index 图层顺序
     */
    SET_LAYER_ORDER: 'setLayerOrder',
  },
}

// 操作类型
const OPERATION_TYPE = {
  ADD: 'add',
  REMOVE: 'remove',
}
// 设置图层添加和移除消息参数中 opType 的枚举
const SET_LAYERS_ADD_REMOVE_OPTYPE = OPERATION_TYPE
// 设置专题添加和移除消息参数中 opType 的枚举
const SET_APP_ADD_REMOVE_OPTYPE = OPERATION_TYPE
// 微件地址类型
const WIDGET_URI_TYPE = {
  // 时间轴微件
  E_TIMELINE: 'widgets/ETimeline/Widget',
}

// mapgo 图层库信息，需要根据环境来配置
const mapgoLayerLibraryInfo = {
  isOnlineLibrary: false, // 图层库地址指向的是否是线上有平台配置的图层库
  isSpatialResourceLayer: true, // 是否是空间资源图层
  isRemoveLayerLegend: false, // 移除图层时是否删除图层图例，如果为 false 的话，仅控制可见性并且在添加图例时也会在图例中没有该图层图例的时候才会添加图例
  requestBasePath: 'https://stfs.sthj.fs.gdgov.cn/mapgo5.0/', // 请求地址的基础路径
  // 修改可见性和是否加载数据来保证通过这种方式加载出来的图层在配置上一定可见
  processLayerJSON: function (layerConfig) {
    layerConfig.visible = true;
    layerConfig.isLoadData = true;
    // 去设置对应图例的可见性，因为图例可能已经存在了
    Control.setLayerLegendVisibility({
      showLayers: [layerConfig.id]
    });
    return layerConfig
  },
  // 保证图例的可见性和图层的可见性一致
  processLegendJSON: function (legendConfig) {
    if (Array.isArray(legendConfig)) {
      // 图例中可能同时包含多个场景的配置，这里仅加载默认显示场景中的图例数据
      let defaultVisibleView = legendConfig.find(
        (legendView) => legendView.defaultVisible === true
      )
      // 如果配置中没有默认显示的，这里默认加载第一个
      if (!defaultVisibleView) {
        defaultVisibleView = legendConfig[0]
      }
      if (
        Array.isArray(defaultVisibleView.options) &&
        defaultVisibleView.options.length
      ) {
        defaultVisibleView.options.forEach((layerLegendConfig) => {
          layerLegendConfig.visible = true;
        })
      }
    }
  }
}

// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams[SOCKET_CONSTANT.ROOM_ID_KEY]
// socket 的地址
const socketUrl = windowUrlParams[SOCKET_CONSTANT.URL_KEY]

// mapgo 图层库工具
let MapGoLayerLibraryTool = getMapGoLayerLibraryTool()
// 框架提供的场景整合类
const sceneIntegration = window.MultiSceneIntegration({
  processLayerIndexType: 'bigLayerType',
  isRemoveLayerLegendInSceneDestroy: false,
})
window.sceneIntegration = sceneIntegration;
// 消息实例
const messageInstance = generateMessageInstance();
// 图层最大索引工具
const layerMaxIndexTool = generateGetLayerMaxIndexByTypeTool();

/**
 * 场景管理对象
 */
const sceneManager = {
  /**
   * 获取场景
   * @param {string} id 场景 id
   * @returns
   */
  getScene(id) {
    return sceneIntegration.getScene(id);
  },

  /**
   * 设置自定义交互代码执行函数
   * @param {Function} func 
   */
  setCustomInteractionCodeExecFunc(func) {
    sceneIntegration.setCustomInteractionCodeExecFunc(func);
  },

  /**
   * 判断一个图层是否在某个场景中
   * @param {string} layerId
   * @returns {boolean}
   */
  isLayerInScenes(layerId) {
    if (!Tool.isString(layerId)) {
      return
    }
    return Object.values(sceneIntegration.getAllScene()).every((sceneInfo) => {
      if (Array.isArray(sceneInfo.customData?.usingLayerIds)) {
        return sceneInfo.customData.usingLayerIds.includes(layerId)
      }
      return false
    })
  },

  /**
   * 校验并初始化场景中使用的图层
   * @param {string} id 场景 id
   * @returns {SceneObj|undefined} 场景中使用的图层是否可以使用
   */
  _checkAndInitSceneUsingLayerIds(id) {
    const sceneInfo = this.getScene(id)
    if (!sceneInfo) {
      return
    }

    if (!Tool.isObject(sceneInfo.customData)) {
      sceneInfo.customData = {}
    }

    if (!Array.isArray(sceneInfo.customData.usingLayerIds)) {
      sceneInfo.customData.usingLayerIds = []
    }
    return sceneInfo
  },

  /**
   * 向场景中添加会使用到的图层
   * @param {string} id 场景 id
   * @param {string} layerId 图层 id
   */
  addUsingLayerId(id, layerId) {
    const sceneInfo = this._checkAndInitSceneUsingLayerIds(id)
    if (!sceneInfo) {
      return
    }
    if (!sceneInfo.customData.usingLayerIds.includes(layerId)) {
      sceneInfo.customData.usingLayerIds.push(layerId)
    }
  },

  /**
   * 向场景中添加会使用到的图层
   * @param {string} id 场景 id
   * @param {string[]} layerId 图层 id 集合
   */
  addUsingLayerIds(id, layerIds) {
    if (!Array.isArray(layerIds)) {
      return
    }
    const sceneInfo = this._checkAndInitSceneUsingLayerIds(id)
    if (!sceneInfo) {
      return
    }
    layerIds.forEach((layerId) => {
      if (!sceneInfo.customData.usingLayerIds.includes(layerId)) {
        sceneInfo.customData.usingLayerIds.push(layerId)
      }
    })
  },
}


// 拦截图层移除接口，当图层移除时，根据图层id去记录从空间资源库中添加的图层集合中查找是否存在，
// 如果存在，则在空间资源库工具实例记录的图层集合中去除，从而处理城市级场景销毁时会删除所用的业务图层导致
// 图层的实际存在情况与空间资源库工具实例中记录的情况不相符的问题
TMap.registerEvent({
  'layer-remove': ({ layer: layerInstance } = {}) => {
    if (!layerInstance) {
      return
    }
    const layerId = layerInstance.id
    if (!layerId) {
      return
    }
    // 在空间资源库工具实例记录的图层集合中去除，不会影响图层的实际存在情况及其图例
    MapGoLayerLibraryTool.removeLayerInLayerKeysByLayerID(layerId)
  }
});

/**
 * 处理设置图层添加和移除消息
 * @param {Object[]} layerOperationInfos
 * @param {string} layerOperationInfos[].layerId 图层 id
 * @param {string} layerOperationInfos[].libraryId 图层在图层库中的唯一标识
 * @param {string} layerOperationInfos[].opType 操作类型，可选值：add、remove
 */
function handleSetLayersARMessage(layerOperationInfos) {
  if (!Array.isArray(layerOperationInfos)) {
    return
  }

  layerOperationInfos.forEach((layerOperationInfo) => {
    const { layerId, libraryId, opType } = layerOperationInfo
    // 图层是否在某个场景中，目前该状态获取不到，因为所有的图层都在主体里面配置的
    // 因此，这里先根据图层是否存在来判断是否去图层库请求
    const isLayerInScene = true
    switch (opType) {
      // 添加
      case SET_LAYERS_ADD_REMOVE_OPTYPE.ADD:
        if (TMap.getLayer(layerId)) {
          // 仅控制显隐
          Layer.setVisibility(layerId, true);
          const geometryType = TMap.getLayer(layerId)?.config?.geometryType;
          if (geometryType === 'point') {
            const polygonLayers = tmap.getLayersByGeometryType(['polygon']);
            let maxLayerIndex = 0;
            polygonLayers.forEach((layer) => {
              const layerIndex = TMap.getLayer(layer)?.index;
              if (layerIndex > maxLayerIndex) {
                maxLayerIndex = layerIndex;
              }
            })
            TMap.reorderLayer(layerId, maxLayerIndex + 1);
          }
        } else {
          // 不在场景中，从图层库中读取配置添加图层
          MapGoLayerLibraryTool.addLayers({
            layerIds: [libraryId],
            ...mapgoLayerLibraryInfo,
          })
        }
        break;
      case SET_LAYERS_ADD_REMOVE_OPTYPE.REMOVE:
        // 确定图层是否在已加载的某个场景中
        if (sceneManager.isLayerInScenes(layerId) || !MapGoLayerLibraryTool.hasLayerKey(libraryId)) {
          // 在某个场景中或者可能是公共图层，仅控制可见性即可
          Layer.setVisibility(layerId, false)
        } else {
          // 不在某个场景中，那可能是公共图层或者其他场景的图层
          // 如果该图层是通过图层库添加的，那么就移除，因为如果这个图层会在某个场景
          // 中使用，该图层应该在场景的代码中去重新加载
          MapGoLayerLibraryTool.removeLayersByLayerKeys([libraryId]);
        }
        break;
      default:
        break;
    }
  })
}

/* layerStatus 功能实现 */
/**
 * 1. 监听图层可见性改变和销毁事件并在改变时对外发送图层可见性改变的消息
 * 2. 因为这里有对所有图层可见性和销毁的监听，所以图例也就在这统一处理了
 * @param {string} id 图层 id
 */
const onLayerVisibilityChangedAndDestroyed = (id) => {
  if (!id) {
    return;
  }
  const layerInstance = TMap.getLayer(id)
  if (!layerInstance) {
    return
  }
  Layer.registerEvent(id, {
    // 图层可见性改变时发送
    'visibility-changed': ({ id, visible } = {}) => {
      messageInstance.sendMessage(SOCKET_CONSTANT.MESSAGE_TYPE.LAYER_STATUS, [
        {
          layerId: id, // 图层 id
          visible, // 图层可见性
        },
      ])
      // 修改图层图例的可见性
      setLayerLegendVisibility(id, visible);
    },
    // 销毁时发送
    destroyed: () => {
      messageInstance.sendMessage(SOCKET_CONSTANT.MESSAGE_TYPE.LAYER_STATUS, [
        {
          layerId: id, // 图层 id
          visible: false, // 图层可见性
        },
      ]);
      // 修改图层图例的可见性
      setLayerLegendVisibility(id, false);
    },
  })
}
// 对之前的所有图层的可见性改变和销毁进行监听
const allLayers = TMap.getLayersByGeometryType();
allLayers.forEach((id) => {
  onLayerVisibilityChangedAndDestroyed(id);
});
// 对以后添加的所有图层的可见性改变和销毁进行监听
const thsTMapAddLayerFunc = window.TMap.addLayer
window.TMap.addLayer = (...params) => {
  thsTMapAddLayerFunc(...params)
  // 获取图层可见性
  const [, layerConfig] = params
  if (!layerConfig) {
    return
  }
  const { id } = layerConfig
  onLayerVisibilityChangedAndDestroyed(id);
  // 添加时发送
  messageInstance.sendMessage(SOCKET_CONSTANT.MESSAGE_TYPE.LAYER_STATUS, [
    {
      layerId: id, // 图层 id
      visible: TMap.getLayer(id)?.visible, // 图层可见性
    },
  ])
}

/**
 * 处理获取所有图层状态的消息
 */
function handleGetAllLayerStatusMessage() {
  if (!socketInstance) {
    return
  }
  // 获取所有图层 id
  const allLayerIds = TMap.getLayerByGeometryType()
  if (!Array.isArray(allLayerIds)) {
    return
  }

  const layersStatus = []

  allLayerIds.forEach((layerId) => {
    const layerInstance = TMap.getLayer(layerId)
    if (layerInstance) {
      layersStatus.push({
        layerId,
        visible: layerInstance.visible,
      })
    } else {
      console.warn('图层目录树获取图层状态出错，未找到图层', layerId)
    }
  })
  socketInstance.messageInstance.sendMessage({
    type: SOCKET_CONSTANT.MESSAGE_TYPE.LAYER_STATUS,
    data: layersStatus,
  })
}

/**
 * 从图层列表配置中获取所有图层配置
 * @param {Object[]} layerManagerConfig 这里真正传入的是图层列表配置.layers
 * @returns {Object[]}
 */
function getAllLayerConfigInLayerManagerConfig(layerManagerConfig) {
  const layers = []
  if (!Array.isArray(layerManagerConfig)) {
    return layers
  }

  layerManagerConfig.forEach((itemConfig) => {
    if (itemConfig.children) {
      // 目录
      layers.push(...getAllLayerConfigInLayerManagerConfig(itemConfig.children))
    } else {
      // 图层
      layers.push(itemConfig)
    }
  })
  return layers
}

/**
 * 处理专题添加和移除消息
 * @param {Object[]} appOperationInfos
 * @param {string} appOperationInfos[].resCode 专题唯一标识
 * @param {string} appOperationInfos[].resName 专题名称
 * @param {string} appOperationInfos[].appURL 专题地址
 * @param {string} appOperationInfos[].highlight 当前是否高亮
 * @param {string} appOperationInfos[].opType 操作类型，可选值：add、remove
 */
function handleSetAppAddAndRemoveMessage(appOperationInfos) {
  if (!Array.isArray(appOperationInfos)) {
    return
  }

  const commands = []
  appOperationInfos.forEach((appOperationInfo) => {
    if (!Tool.isObject(appOperationInfo)) {
      return
    }
    const { resCode, resName, appURL, highlight, opType } = appOperationInfo
    if (
      !resCode ||
      !resName ||
      !appURL ||
      !Object.values(SET_APP_ADD_REMOVE_OPTYPE).includes(opType)
    ) {
      return
    }

    switch (opType) {
      case SET_APP_ADD_REMOVE_OPTYPE.ADD:
        // if (sceneManager.getScene(resCode)) {
        //   // 判断是否为专题高亮操作（在已勾选专题后，切换专题来作为当前专题）
        //   // if (highlight) {
        //   //   // 当前操作为高亮专题
        //   //   highlightSelectedScene(resCode)
        //   //   return
        //   // }
        //   console.log('场景已存在，不可重复添加', appOperationInfo)
        //   return
        // }
        // 添加专题
        commands.push({
          init: {
            id: resCode,
            name: resName,
            url: appURL,
            isAddTimeline: false, // 不添加时间轴
          },
        })

        break
      case SET_APP_ADD_REMOVE_OPTYPE.REMOVE:
        commands.push({
          destroy: {
            id: resCode,
          },
        })
        break
    }
  })

  // 处理场景命令
  if (commands.length) {
    commands.forEach((command) => {
      sceneIntegration.addProcessCommand(command)
    })
  }
}

// #region 场景切换时间轴的处理

// 监听场景加载完成后，解析图层配置中所使用到的图层并添加到场景自定义数据中
sceneIntegration.onSceneLoaded((sceneInfo) => {
  const { id, layerManager } = sceneInfo;

  /* 解析图层列表配置并把图层添加到场景 usingLayerIds 中 */
  if (!Array.isArray(layerManager?.layers) || !layerManager?.layers.length) {
    return
  }

  // 检查并初始化场景中使用的图层
  sceneManager._checkAndInitSceneUsingLayerIds(id)
  // 向场景中添加会使用到的图层
  const layerManagerLayerConfigs = getAllLayerConfigInLayerManagerConfig(layerManager.layers);
  const layerManagerLayerIds = [];
  layerManagerLayerConfigs.forEach((layerConfig) => {
    layerManagerLayerIds.push(layerConfig.id);
  });
  sceneInfo.customData.usingLayerIds.push(...layerManagerLayerIds);
})
// 监听场景销毁
sceneIntegration.onSceneDestroyed((sceneInfo) => {
  const { id } = sceneInfo
})

/**
 * 高亮已选中的场景
 * @param {string} sceneId 场景 id
 */
function highlightSelectedScene(sceneId) { }

/* 拦截时间轴的添加 */
const thsAddWidget = window.Control.addWidget
window.Control.addWidget = (options, callback, errorCallback) => {
  if (options?.uri === WIDGET_URI_TYPE.E_TIMELINE) {
  }
  thsAddWidget(options, callback, errorCallback)
}

// #endregion 场景切换时间轴的处理

// #region socket 消息处理

function generateMessageInstance() {
  // 发送消息的方法
  let sendMessageFunc = null;
  // 各类消息的处理接口集合
  const msgFuncs = new Map()
    .set(
      SOCKET_CONSTANT.MESSAGE_TYPE.SET_APP_ADD_REMOVE,
      handleSetAppAddAndRemoveMessage
    )
    // 设置图层叠加，实际逻辑是添加、删除或控制显隐藏图层
    .set(
      SOCKET_CONSTANT.MESSAGE_TYPE.SET_LAYERS_ADD_REMOVE,
      handleSetLayersARMessage
    )
    // 获取所有图层状态的消息
    .set(
      SOCKET_CONSTANT.MESSAGE_TYPE.GET_LAYER_STATUS_ALL,
      handleGetAllLayerStatusMessage
    );

  return {
    /**
     * 接收消息的回调
     * @param {string} type 接收到的消息类型
     * @param {*} data 接收到的消息数据
     */
    receiveMessage(type, data) {
      if (msgFuncs.has(type)) {
        msgFuncs.get(type)(data)
      }
    },

    /**
     * 设置发送消息的方法
     * @param {Function} func 
     */
    setSendMessageFunc(func) {
      if (Tool.isFunction(func)) {
        sendMessageFunc = func;
      }
    },

    /**
     * 发送消息
     * @param {string} type 发送消息的类型
     * @param {*} data 发送消息的数据
     */
    sendMessage(type, data) {
      if (sendMessageFunc) {
        sendMessageFunc(type, data)
      } else {
        console.warn('没有设置发送消息的方法', type)
      }
    },
  }
}

// #endregion socket 消息处理

/**
 * 向外暴露的总对象
 * @param {Object} param
 * @param {Function} param.receiveMessageCallback 外面接受模块内部消息的回调
 * @param {Function} param.customInteractionCodeExecFunc 自定义开发者代码执行函数
 * @returns {Object}
 */
window.initSceneAndLayerListModule = ({
  receiveMessageCallback,
  customInteractionCodeExecFunc,
}) => {
  // 设置 socket 消息的处理函数
  messageInstance.setSendMessageFunc(receiveMessageCallback);
  if (customInteractionCodeExecFunc) {
    sceneManager.setCustomInteractionCodeExecFunc(customInteractionCodeExecFunc);
  }
  return {
    /**
     * 向模块内发送消息的方法
     * @param {*} type 
     * @param {*} data 
     */
    sendMessage(type, data) {
      messageInstance.receiveMessage(type, data);
    },
    /**
     * 向场景中补充该场景要使用的图层 id
     * @param {string} sceneId 场景 id
     * @param {string} layerId 图层 id
     */
    addSceneUsingLayerId: (sceneId, layerId) => {
      sceneManager.addUsingLayerId(sceneId, layerId)
    },
    /**
     * 向场景中补充该场景要使用的图层 id 集合
     * @param {string} sceneId 场景 id
     * @param {string[]} layerIds 图层 id 集合
     */
    addSceneUsingLayerIds: (sceneId, layerIds) => {
      sceneManager.addUsingLayerIds(sceneId, layerIds)
    },
  }
}

// #region 以下为一些辅助函数或者类，其他代码应该在这之上

/**
 * 获取 MapGoLayerLibraryTool 对象
 * @returns {
 *    addLayer: 添加 MapGo 图层库的图层（不支持向图层列表中添加目录）
 *    removeLayersByLayerKeys: 根据数据库图层唯一标识删除图层
 *    removeLayer: 删除图层
 *    removeLayers: 删除图层集合
 * }
 */
function getMapGoLayerLibraryTool() {
  /**
   * 向地图中添加图层库图层
   * 图层库数据支持使用在线（平台后端接口）和离线（把图层库图层下载下来并按照特定格式请求能访问到）两种数据源
   * 版本：1.0
   * 最后更新时间：2023-07-18
   */
  return (() => {
    // 用于存储图层唯一标识所对应的图层 id 和图层信息中图层 id 及对应图例图层名的对应关系（多存一次图例图层名主要是为了自定义转换中可能会误操作图例图层名）
    const layerKeys = {
      // '0b699273acde4d1c808c0ec14d7a85c0': {
      //   layerId: '图层1',
      //   legendLayerId: '图层1'
      // }
    }

    /**
     * @callback ProcessLayerJSONCallback 处理图层配置的回调说明
     * @param {Object} layerConfig 图层配置
     * @param {Object} layerInfo 加载过程中对该图图层所有的必要信息
     * @param {string} layerInfo.name 图层名称
     * @param {Object} layerInfo.layer 请求得到的图层配置
     * @param {Object} layerInfo.legend 请求得到的图例配置，具体请参考框架图例配置
     * @param {string} layerInfo.layerKey 图层在图层库中的唯一标识
     */

    /**
     * @callback ProcessLegendJSONCallback 处理图例配置的回调说明
     * @param {Object} legendConfig 图例配置
     * @param {Object} layerInfo 加载过程中对该图图层所有的必要信息
     * @param {string} layerInfo.name 图层名称
     * @param {Object} layerInfo.layer 请求得到的图层配置
     * @param {Object} layerInfo.legend 请求得到的图例配置，具体请参考框架图例配置
     * @param {string} layerInfo.layerKey 图层在图层库中的唯一标识
     */

    /**
     * 添加 MapGo 图层库的图层（不支持向图层列表中添加目录）
     * @param {Object} options
     * @param {string|string[]} options.layerIds 要加载的图层库图层 id（这里指的图层在图层库中的唯一标识）
     * @param {boolean} [options.isOnlineLibrary=true] 是否为线上的图层库
     * @param {boolean} [options.isSpatialResourceLayer=false] 是否为空间资源图层（目前该种情况下 layerIds 仅支持传单个图层id）
     * @param {boolean} [options.isRemoveLayerLegend=true] 移除图层时是否删除图层图例，如果为 false 的话，仅控制可见性并且在添加图例时也会在图例中没有该图层图例的时候才会添加图例
     * @param {string} [options.requestBasePath='http://192.168.24.250:7777/mapgo5.0/'] 请求地址的基础路径
     * （如果是在线的图层库为MapGo的基础路径，如果为离线部署的图层库，请求地址为`${requestBasePath}/${layerID}/*`）
     * @param {string} [options.token=localStorage.getItem('token')] MapGo 后端接口能识别的 token（仅为线上的图层库时需要）
     * @param {ProcessLayerJSONCallback} [options.processLayerJSON] 对每个图层配置处理的函数，返回处理后的图层配置
     * @param {ProcessLegendJSONCallback} [options.processLegendJSON] 对每个图例配置处理的函数，返回处理后的图例配置
     * @param {Function} [options.callback] 添加完成的回调函数
     * @param {Function} [options.errorCallback] 添加失败的回调函数
     * @example
     * MapGoLayerLibraryTool.addLayers({
     *   layerIds: ['a8d6f7856c4d43a4bed94d6e79979fbc','f710007eb9544ceab2447e046a73c89e'],
     *   isOnlineLibrary: true,
     *   requestBasePath: 'http://192.168.24.250:7777/mapgo5.0/',
     *   token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhcHBUb2tlbiI6IiIsImxvZ2luTmFtZSI6ImFkbWluIiwidXNlck5hbWUiOiLotoXnuqfnrqHnkIblkZgiLCJleHAiOjkyMjMzNzIwMzY4NTQ2NzUsInVzZXJJZCI6ImFkbWluIiwiaWF0IjoxNjg2MjkxMTk5fQ.FPR0sa1vqId9LSE-tcL_RuKUE68aBfSeY_vFJJu5VY8'
     * })
     */
    function addLayers({
      layerIds,
      isOnlineLibrary = false,
      isSpatialResourceLayer = false,
      isRemoveLayerLegend = true,
      requestBasePath = 'https://stfs.sthj.fs.gdgov.cn/mapgo5.0/',
      token = localStorage.getItem('token'),
      processLayerJSON,
      processLegendJSON,
      callback,
      errorCallback,
    }) {
      // 当是线上的图层库时，token 必须传
      if (Array.isArray(layerIds) && (isOnlineLibrary ? token : true)) {
        // 先请求图层信息
        requestLayersInfo(layerIds, isOnlineLibrary, isSpatialResourceLayer, requestBasePath, token)
          .then((layerInfos) => {
            if (Array.isArray(layerInfos)) {
              const needAddLayerConfigs = [] // 需要加载的图层
              const needAddLegendConfigs = [] // 需要加载的图例
              // 校验参数并对数据进行自定义处理
              layerInfos.forEach((layerInfo) => {
                const { name, layer, legend, layerKey } = layerInfo
                if (Tool.isObject(layer)) {
                  if (!layerKeys[layerKey]) {
                    layerKeys[layerKey] = {}
                  }
                  // 记录该图层移除时是否移除图例
                  layerKeys[layerKey].isRemoveLayerLegend = isRemoveLayerLegend;
                  /* 把图层放到同类图层的最上面（这里没处理一次添加多个图层的情况，因为目前界面用不到） */
                  const layerIndex = layerMaxIndexTool.getLayerMaxIndexByLayerConfig(layer);
                  if (layerIndex !== false && layerIndex !== undefined) {
                    layer.index = layerIndex;
                  } else {
                    layer.index = null;
                  }
		  //特殊处理【重要道路提升到最顶层】
		  // if(layerKeys[layerKey].layerId == '9114206655bd4746b9e3dc5e42e04061'){
		  //  layer.index = 99999;
		  // }
	          /*if (layer.id == '路网_实时30分钟') {
			  layer.index = 99999;
			  console.error('====', layer, layerKeys, layerKey);
		  }*/

                  needAddLayerConfigs.push(
                    Tool.isFunction(processLayerJSON)
                      ? processLayerJSON(layer, layerInfo)
                      : layer
                  )
                  // 记录数据库图层唯一标识和图层 id 的关系
                  layerKeys[layerKey].layerId =
                    needAddLayerConfigs[needAddLayerConfigs.length - 1].id
                }
                if (Array.isArray(legend) && legend.length > 0) {
                  if (!layerKeys[layerKey]) {
                    layerKeys[layerKey] = {}
                  }
                  needAddLegendConfigs.push(
                    Tool.isFunction(processLegendJSON)
                      ? processLayerJSON(legend, layerInfo)
                      : legend
                  )
                  // 记录数据库图层唯一标识和图例图层 id 的关系
                  layerKeys[layerKey].legendLayerId =
                    needAddLegendConfigs[
                      needAddLegendConfigs.length - 1
                    ].layerName
                }
              })
              // 加载图层
              const addCatalogsParams = []
              needAddLayerConfigs.forEach((layerConfig) => {
                addCatalogsParams.push({
                  path: undefined, // 可以在这里指定要添加到的目录，需要的话请按需更改，具体的参数请查阅图层列表的 add-catalogs 消息说明
                  config: layerConfig,
                })
              })
              // 通过图层列表去加载图层
              Tool.publishEvent('add-catalogs', addCatalogsParams)
              // 加载图例
              needAddLegendConfigs.forEach((legendConfig) => {
                // 图例中可能同时包含多个场景的配置，这里仅加载默认显示场景中的图例数据
                let defaultVisibleView = legendConfig.find(
                  (legendView) => legendView.defaultVisible === true
                )
                // 如果配置中没有默认显示的，这里默认加载第一个
                if (!defaultVisibleView) {
                  defaultVisibleView = legendConfig[0]
                }
                if (
                  Array.isArray(defaultVisibleView.options) &&
                  defaultVisibleView.options.length
                ) {
                  defaultVisibleView.options.forEach((layerLegendConfig) => {
                    // 添加图例
                    Control.updateLegend({
                      layerName: layerLegendConfig.layerName,
                      content: layerLegendConfig,
                    })
                  })
                }
              })
              if (callback) {
                callback()
              }
            } else {
              console.warn('获取到的图层库图层信息不是数组！', layerInfos)
            }
          })
          .catch((error) => {
            console.error(error)
            if (errorCallback) {
              errorCallback(error)
            }
          })
      } else {
        if (errorCallback) {
          errorCallback(
            new Error('图层id不是数组或者在为线上图层库时没传入 token!')
          )
        }
      }
    }

    /**
     * 请求图层信息
     * @param {string[]} layerIds 要加载的图层唯一标识
     * @param {boolean} [isOnlineLibrary=true] 是否为线上的图层库
     * @param {boolean} [isSpatialResourceLayer=false] 是否为空间资源图层
     * @param {string} requestBasePath 请求地址的基础路径
     * （如果是在线的图层库为MapGo的基础路径，如果为离线部署的图层库，请求地址为`${requestBasePath}/${layerID}/*`）
     * @param {string} token MapGo 后端接口能识别的 token（仅为线上的图层库时需要）
     * @returns
     */
    function requestLayersInfo(
      layerIds,
      isOnlineLibrary = false,
      isSpatialResourceLayer = false,
      requestBasePath,
      token
    ) {
      return new Promise((resolve, reject) => {
        // 图层库在线部署
        if (isOnlineLibrary) {
          Tool.ajax({
            url: `${requestBasePath}/api/${isSpatialResourceLayer ? 'spacelayer/info?spaceLayerId' : 'layer/config?layerId'}=${layerIds}&token=${token}`,
            method: 'GET',
            success: (layerData) => {
              if (isSpatialResourceLayer) {
                if (layerData.head?.state) {
                  const { data: { layerName, layerJson, legendJson } } = layerData;
                  resolve([{
                    name: layerName,
                    layer: JSON.parse(layerJson),
                    legend: JSON.parse(legendJson),
                    layerKey: layerIds,
                  }]);
                } else {
                  reject(new Error('接口异常！'));
                }
              } else {
                if (!Array.isArray(layerData)) {
                  reject(new Error('获取到的图层库图层信息不是数组！'))
                  return
                }
                // 建立数据库图层 id 和 图层 id 的关系
                layerData.forEach((layerInfo, layerIdIndex) => {
                  layerInfo.layerKey = layerIds[layerIdIndex]
                })
                resolve(layerData)
              }
            },
            error: (err) => {
              reject(err)
            },
          })
        } else {
          // 图层库离线部署
          const layersPromises = []
          layerIds.forEach((layerId) => {
            // 请求离线部署时的图层配置和对应图例配置
            layersPromises.push(
              requestOfflineLayerLibraryLayerInfo(requestBasePath, layerId)
            )
          })
          Promise.allSettled(layersPromises).then((layersData) => {
            const layerInfos = []
            layersData.forEach((layerData, layerIdIndex) => {
              // 建立数据库图层 id 和 图层 id 的关系
              layerData.value.layerKey = layerIds[layerIdIndex]
              layerInfos.push(layerData.value)
            })

            resolve(layerInfos)
          })
        }
      })
    }

    /**
     * 请求离线图层库图层信息
     * @param {string} requestBasePath 请求的基础地址
     * @param {string} layerId 图层唯一标识
     * @returns {Promise<Object>}
     */
    function requestOfflineLayerLibraryLayerInfo(requestBasePath, layerId) {
      return new Promise((resolve, reject) => {
        const layerInfoPromises = []
          ;['layer.json', 'legend.json'].forEach((dataSuffix) => {
            layerInfoPromises.push(
              new Promise((itemResolve, itemReject) => {
                Tool.ajax({
                  url: `${requestBasePath}/${layerId}/${dataSuffix}`,
                  method: 'GET',
                  success: (itemJSON) => {
                    itemResolve(itemJSON)
                  },
                  error: (err) => {
                    itemReject(err)
                  },
                })
              })
            )
          })
        Promise.allSettled(layerInfoPromises)
          .then((layerItems) => {
            const layerInfo = {
              layer: {},
              legend: {},
            }
            const [layer, legend] = layerItems
            if (layer.status === 'fulfilled') {
              layerInfo.layer = layer.value
            }
            if (legend.status === 'fulfilled') {
              layerInfo.legend = legend.value
            }
            resolve(layerInfo)
          })
          .catch((error) => {
            reject(error)
          })
      })
    }

    /**
     * 根据数据库图层唯一标识删除图层
     * @param {string[]} keys
     * @example
     * MapGoLayerLibraryTool.removeLayersByLayerKeys(['a8d6f7856c4d43a4bed94d6e79979fbc','f710007eb9544ceab2447e046a73c89e'])
     */
    function removeLayersByLayerKeys(keys) {
      if (Array.isArray(keys)) {
        const removeLayers = [] // 要删除的图层
        const removeLegendLayers = [] // 要删除的图例中的图层
        const hideLegendLayers = [] // 要隐藏的图例中的图层
        keys.forEach((key) => {
          if (layerKeys[key]) {
            removeLayers.push(layerKeys[key].layerId);
            if (layerKeys[key].isRemoveLayerLegend) {
              removeLegendLayers.push(
                layerKeys[key].legendLayerId || layerKeys[key].layerId
              )
            } else {
              hideLegendLayers.push(layerKeys[key].legendLayerId || layerKeys[key].layerId)
            }
            delete layerKeys[key];
          }
        })
        destroyLayers(removeLayers, removeLegendLayers, hideLegendLayers)
      }
    }

    /**
     * 删除图层
     * @param {string} id 要删除的图层 id
     * @param {string} [legendLayerId=id] 要删除的图例中的图层 id（如果图层 id 和图例中图层 id 一致，可以不传）
     * @example
     * MapGoLayerLibraryTool.removeLayer('a8d6f7856c4d43a4bed94d6e79979fbc')
     */
    function removeLayer(id, legendLayerId) {
      destroyLayers([id], [legendLayerId || id])
    }

    /**
     * 删除图层集合
     * @param {string[]} ids 要删除的图层 id 集合
     * @param {string[]} [legendLayerIds=ids] 要删除的图例中的图层 id 集合（如果不传，默认和 ids 一致）
     */
    function removeLayers(ids, legendLayerIds) {
      destroyLayers(ids, legendLayerIds || ids)
    }

    /**
     * 销毁图层
     * @param {string[]} removeLayers // 要删除的图层
     * @param {string[]} removeLegendLayers // 要删除的图例中的图层
     * @param {string[]} hideLegendLayers // 要隐藏的图例中的图层
     */
    function destroyLayers(removeLayers, removeLegendLayers, hideLegendLayers) {
      // 删除图层
      if (Array.isArray(removeLayers)) {
        Tool.publishEvent('remove-layers', removeLayers)
      }
      // 删除图例
      if (Array.isArray(removeLegendLayers)) {
        Control.removeLegend({
          legend: [
            {
              layers: removeLegendLayers,
            },
          ],
        })
      }
      // 隐藏图例
      if (Array.isArray(hideLegendLayers)) {
        Control.setLayerLegendVisibility({
          hideLayers: hideLegendLayers,
        })
      }
    }

    /**
     * 在 layerKeys 集合中根据图层 id 去除
     * @param {string} id 
     */
    function removeLayerInLayerKeysByLayerID(id) {
      Object.values(layerKeys).forEach((layerKeyInfo, index) => {
        if (!layerKeyInfo) {
          return;
        }
        const { layerId } = layerKeyInfo;
        if (layerId === id) {
          delete layerKeys[index];
        }
      });
    }

    /**
     * 是否存在图层
     * @param {string} layerKey 图层唯一标识
     * @returns 
     */
    function hasLayerKey(layerKey) {
      return layerKeys[layerKey];
    }

    return {
      addLayers,
      hasLayerKey,
      removeLayersByLayerKeys,
      removeLayer,
      removeLayers,
      removeLayerInLayerKeysByLayerID,
    }
  })()
}

/**
   * 设置图层图例可见性
   * @param {string|string[]} layerId 要设置图例可见性的图层 id 或者图层 id 集合
   * @param {boolean} visible 可见性
   */
function setLayerLegendVisibility(layerId, visible) {
  if (visible) {
    showLayerLegend(layerId);
  } else {
    hideLayerLegend(layerId);
  }
};

/**
 * 显示图层图例
 * @param {string|string[]} id 要显示图例的图层 id 或者图层 id 集合
 */
function showLayerLegend(id) {
  Control.setLayerLegendVisibility({
    showLayers: Array.isArray(id) ? id : [id],
  });
};

/**
 * 隐藏图层图例
 * @param {string|string[]} id 要隐藏图例的图层 id 或者图层 id 集合
 */
function hideLayerLegend(id) {
  Control.setLayerLegendVisibility({
    hideLayers: Array.isArray(id) ? id : [id],
  });
};

// #endregion 以下为一些辅助函数或者类，其他代码应该在这之上

// #region 获取当地图中某类图层的最大索引

/**
 * 生成根据类型获取图层最大索引的工具
 * 地图图层索引逻辑简述
 * 1. 地图图层索引从 0 开始（底图也算），连续不间断
 * 2. 图层索引配置 index 的有效值为 非负整数
 * 3. 添加图层时，如果 index 大于当前最大图层索引，图层最终 index 为最大图层索引 + 1
 * @returns {Object<Function>}
 */
function generateGetLayerMaxIndexByTypeTool() {
  /**
   * 矢量图层配置的几何类型分类
   */
  const VECTOR_LAYER_CONFIG_GEOMETRY_TYPE = {
    POINT: 'point',
    LINE: 'line',
    POLYGON: 'polygon',
  };

  // 图层大类分类
  const BIG_LAYER_TYPE = {
    ...VECTOR_LAYER_CONFIG_GEOMETRY_TYPE,
    OTHER: 'other',
  };

  // 图层类型
  const LAYER_TYPE = {
    VECTOR: 'Vector', // 矢量图层
    VIDEO: 'Video', // 视频图层
    CLUSTER: 'Cluster', // 聚合图
    DYNAMIC_MASK: 'DYNAMIC_MASK', // 动态遮罩图层
    IDWLAYER: 'IDWLayer', // IDW 插值图层
    IMAGE: 'Image', // 图片图层
    WEATHER: 'Weather', // 气象图层（包含温度、湿度、风速、气压、风场）
    ARCGISDYNAMIC: 'ArcGISDynamic', // ArcGIS 动态地图服务图层
    ARCGISTILED: 'ArcGISTiled', // ArcGIS 切片地图服务图层
    WMS: 'WMS', // WMS 图层
    WMTS: 'WMTS', // WMTS 图层
    WEBTILED: 'WebTiled', // 网络切片图层
    VECTORTILE: 'VectorTile', // 矢量切片图层
  };

  // 一定属于 other 的图层
  const MUST_OTHER_LAYER_TYPE = [
    LAYER_TYPE.VIDEO,
    LAYER_TYPE.IDWLAYER,
    LAYER_TYPE.IMAGE,
    LAYER_TYPE.WEATHER,
    LAYER_TYPE.ARCGISDYNAMIC,
    LAYER_TYPE.ARCGISTILED,
    LAYER_TYPE.WMS,
    LAYER_TYPE.WMTS,
    LAYER_TYPE.WEBTILED,
    LAYER_TYPE.VECTORTILE,
  ];

  /**
   * 根据图层获取图层的大类
   * @param {Object} layerConfig 图层配置
   * @returns {BIG_LAYER_TYPE|false|undefined}
   */
  // eslint-disable-next-line consistent-return
  function getLayerBigType(layerConfig) {
    if (!Tool.isObject(layerConfig)) {
      return false;
    }
    // 一定属于其他的
    if (MUST_OTHER_LAYER_TYPE.includes(layerConfig.type)) {
      return BIG_LAYER_TYPE.OTHER;
    }
    // 聚合图层属于点
    if (layerConfig.type === LAYER_TYPE.CLUSTER) {
      return BIG_LAYER_TYPE.POINT;
    }
    // 动态遮罩属于面
    if (layerConfig.type === LAYER_TYPE.DYNAMIC_MASK) {
      return BIG_LAYER_TYPE.POLYGON;
    }
    // 矢量图层需要根据 geometryType 分
    if (layerConfig.type === LAYER_TYPE.VECTOR) {
      if (layerConfig.geometryType === VECTOR_LAYER_CONFIG_GEOMETRY_TYPE.POINT) {
        return BIG_LAYER_TYPE.POINT;
      }
      if (layerConfig.geometryType === VECTOR_LAYER_CONFIG_GEOMETRY_TYPE.LINE) {
        return BIG_LAYER_TYPE.LINE;
      }
      if (layerConfig.geometryType === VECTOR_LAYER_CONFIG_GEOMETRY_TYPE.POLYGON) {
        return BIG_LAYER_TYPE.POLYGON;
      }
    }
    console.warn('场景整合：未知的图层类型：', layerConfig);
  }

  /**
   * 根据图层类型获取当前类型中的最大图层索引
   * 如果 judgeFunc 不为函数，将返回 false
   * 如果当前地图中没有对应类型的图层，将返回 -1 （因为地图图层索引最小为0，不存在时最大值就为-1）
   * @param {Function} judgeFunc<{layer: 图层对象，layerConfig: 图层配置}> 判断函数
   * @returns {number|false}
   */
  function getMaxLayerIndex(judgeFunc) {
    if (!Tool.isFunction(judgeFunc)) {
      return false;
    }

    // 获取所有图层
    const allLayerIds = TMap.getLayersByGeometryType();
    // 符合条件并有效的图层索引
    const validLayerIndex = [];
    // 遍历所有图层
    allLayerIds.forEach((layerId) => {
      // 获取图层类型，因为从 TMap.getLayer 获取的图层类型不太对，因此目前先从图层配置上获取
      const layerInstance = window.tmap ? tmap.getLayer(layerId) : TMap.getLayer(layerId);
      if (!Tool.isObject(layerInstance)) {
        return;
      }
      // 获取内部存的图层配置
      const { config } = layerInstance;
      if (!Tool.isObject(config)) {
        return;
      }
      if (
        judgeFunc({ layer: layerInstance, layerConfig: config })
        && isNonnegativeInteger(config.index)
      ) {
        validLayerIndex.push(config.index);
      }
    });

    // 这里从添加时就保证了 validLayerIndex 为 非负整数，因此这里不需要处理可能不为数值的情况
    // 但是有可能一个图层也没有导致 Math.max 返回 Infinity
    return validLayerIndex.length ? Math.max(...validLayerIndex) : -1;
  }

  /**
   * 获取图层大类中 点 的图层的最大索引
   * @returns {number}
   */
  function getPointBigLayerTypeLayerMaxIndex() {
    return getMaxLayerIndex(({
      layer, layerConfig,
    } = {}) => {
      // 聚合图层一定是点
      if (layerConfig.type === LAYER_TYPE.CLUSTER) {
        return true;
      }
      // 图层为矢量图层时，需要判断 geometryType
      if (
        layerConfig.type === LAYER_TYPE.VECTOR
        && layerConfig.geometryType === VECTOR_LAYER_CONFIG_GEOMETRY_TYPE.POINT
      ) {
        return true;
      }
      return false;
    });
  }

  /**
   * 获取图层大类中 线 的图层的最大索引
   * @returns {number}
   */
  function getLineBigLayerTypeLayerMaxIndex() {
    return getMaxLayerIndex(({
      layer, layerConfig,
    } = {}) => {
      // 图层为矢量图层时，需要判断 geometryType
      if (
        layerConfig.type === LAYER_TYPE.VECTOR
        && layerConfig.geometryType === VECTOR_LAYER_CONFIG_GEOMETRY_TYPE.LINE
      ) {
        return true;
      }
      return false;
    });
  }
  /**
   * 获取图层大类中 面 的图层的最大索引
   * @returns {number}
   */
  function getPolygonBigLayerTypeLayerMaxIndex() {
    return getMaxLayerIndex(({
      layer, layerConfig,
    } = {}) => {
      // 动态遮罩图层一定是面
      if (layerConfig.type === LAYER_TYPE.DYNAMIC_MASK) {
        return true;
      }
      // 图层为矢量图层时，需要判断 geometryType
      if (
        layerConfig.type === LAYER_TYPE.VECTOR
        && layerConfig.geometryType === VECTOR_LAYER_CONFIG_GEOMETRY_TYPE.POLYGON
      ) {
        return true;
      }
      return false;
    });
  }

  /**
   * 获取图层大类中 其他 的图层的最大索引
   * @returns {number}
   */
  function getOtherBigLayerTypeLayerMaxIndex() {
    return getMaxLayerIndex(({
      layer, layerConfig,
    } = {}) => MUST_OTHER_LAYER_TYPE.includes(layerConfig.type));
  }

  /**
   * 判断一个数是否是非负数
   * @param {number} number 一个数
   * @returns {boolean}
   */
  function isNonnegativeInteger(number) {
    return !!new RegExp('^[1-9]d*|0$').exec(number);
  }

  function getLayerMaxIndexByLayerConfig(layerConfig) {
    // 先获取大类
    const bigLayerType = getLayerBigType(layerConfig);
    if (!bigLayerType) {
      return bigLayerType;
    }

    if (bigLayerType === BIG_LAYER_TYPE.POINT) {
      return getPointBigLayerTypeLayerMaxIndex();
    } else if (bigLayerType === BIG_LAYER_TYPE.LINE) {
      // return getLineBigLayerTypeLayerMaxIndex();
      const lineMaxIndex = getLineBigLayerTypeLayerMaxIndex();
      const polygonMaxIndex = getPolygonBigLayerTypeLayerMaxIndex();
      return Math.max(lineMaxIndex, polygonMaxIndex) + 1;
    } else if (bigLayerType === BIG_LAYER_TYPE.POLYGON) {
      return getPolygonBigLayerTypeLayerMaxIndex() + 1;
      //const lineMaxIndex = getLineBigLayerTypeLayerMaxIndex();
      //const polygonMaxIndex = getPolygonBigLayerTypeLayerMaxIndex();
      //return Math.min(lineMaxIndex, polygonMaxIndex) - 1;
    } else if (bigLayerType === BIG_LAYER_TYPE.OTHER) {
      return getOtherBigLayerTypeLayerMaxIndex();
    }
  }

  return {
    // 根据图层配置获取当前该类图层的最大索引
    getLayerMaxIndexByLayerConfig,
    // 获取点图层的最大索引
    getPointBigLayerTypeLayerMaxIndex,
    // 获取线图层的最大索引
    getLineBigLayerTypeLayerMaxIndex,
    // 获取面图层的最大索引
    getPolygonBigLayerTypeLayerMaxIndex,
    // 获取其他图层的最大索引
    getOtherBigLayerTypeLayerMaxIndex,
  };
}
// #endregion 获取当地图中某类图层的最大索引
