//@ sourceURL=一张图主体.js


/*线上环境关系控制台打印*/
//console.log = function(){}
// 三维下，调整经纬度微件的位置
var windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
window.wsRoomId = windowUrlParams['roomId']
// socket 的地址
window.socketUrl = windowUrlParams['socketUrl']
//  socketPath 交互地址上下文
window.socketPath = windowUrlParams['socketPath'] || '/socketPath'
// webSocket 是否链接成功
let webSocketIsLinkSuccess = true
// 需要额外加载的模块是否加载完成
let modulesLoaded = false

// socketIO 实例
const socketIOInstance = {
  // socketIO 实例
  _instance: null,
  // 是否已连接成功
  isLinkSuccess: false,
  // socketIO 接收消息的回调集合
  _receiveCallbacks: [],
  /**
   * 初始化
   * @param {string} socketUrl socket 源地址
   * @param {string} wsRoomId 房间号
   */
  init: function (socketUrl, wsRoomId) {
    if (!socketUrl || !wsRoomId) {
      /*
      console.error(
        '错误,socket链接创建条件不满足，请提供链接地址及房间号参数！'
      )
      */
    }
    this._instance = Tool.initSocket({
      type: 'socketIO',
      customCode: wsRoomId,
      webSocketURL: socketUrl,
      receiveCallback: (msg) => {
        this._receiveCallbacks.forEach((receiveCallback) => {
          try {
            receiveCallback(msg)
          } catch (error) {
            console.error(error)
          }
        })
      },
      socketOptions: {
        path: socketPath, //socket交互地址的上下文
      },
      callback: () => {
        this.isLinkSuccess = true
        // 如果 socket.io 连接成功后并且模块加载成功后再发送地图加载完成的消息
        /*
        if (webSocketIsLinkSuccess && modulesLoaded) {
          sendMessage(sceneIntegration.mapLoadMessage, socketUrl, wsRoomId)
        }
        */
        if (modulesLoaded) {
          socketIOInstance.sendMessage({
            type: 'mapLoaded',//消息名称
            data: true//消息参数
          })
        }


        // 这里主体图例已经加载完成了，因此合并配置更新即可
        const { allLegend } = window.legend
        const newLegendConfig = {
          defaultVisible: true,
          isDefaultOpen: false,
          name: '全部图例',
          options: [],
        }
        allLegend.forEach((legendItem) => {
          newLegendConfig.options = newLegendConfig.options.concat(
            legendItem.options
          )
        })
        Control.updateLegend({
          content: newLegendConfig,
        })
      },
    })
  },

  /**
   * 监听接受消息的回调
   * @param {Function} receiveCallback 接收到消息的回调
   */
  onReceiveMessageCallback: function (receiveCallback) {
    if (Tool.isFunction(receiveCallback)) {
      this._receiveCallbacks.push(receiveCallback)
    }
  },

  /**
   * 发送消息
   * @param {*} msg 发送的消息
   */
  sendMessage: function (msg) {
    if (this._instance) {
      this._instance.sendMessage(msg)
    } else {
      console.error('错误,socket链接未建立！', msg)
    }
  },
}


socketIOInstance.init(socketUrl, wsRoomId)

//重构专题使用得socket实例
window.thsLxtSocketIOInstance = {
  //接收监听消息方法
  registerReceiveMessageCallback(func) {
    socketIOInstance._receiveCallbacks.push(func)
  },
  //销毁监听消息方法
  unRegisterReceiveMessageCallback(func) {
    const funcIndex = socketIOInstance._receiveCallbacks.findIndex(
      (receiveCallback) => receiveCallback === func
    )
    socketIOInstance._receiveCallbacks.splice(funcIndex, 1)
  },
  //发送交互消息
  sendMessage: socketIOInstance.sendMessage,

  //初始化配置信息
  _instance: socketIOInstance._instance
}

// 通用接口地址
let serviceURL = 'https://stfs.sthj.fs.gdgov.cn/service';



var arcgisURL = 'https://192.168.50.24:6443/arcgis' //arcgis服务URL，三线一单、自然保护区使用
var proviceLayer = 'https://stfs.sthj.fs.gdgov.cn/layers/province-polygon.pbf' // 省边界数据
var cityLayer = 'https://stfs.sthj.fs.gdgov.cn/layers/gis/json/city.pbf' // 市边界数据

var gfsService = 'https://stfs.sthj.fs.gdgov.cn/gfsdata/' // 气象风场地址（公网服务）
// 溯源服务（公网服务）
var sourceService =
  'http://222.212.88.209:8089/airservice/serviceinterface/search/run.action?interfaceId=836e6f38817b7fee388c09ecc372550e&token=thscityee_sanming&'

const serviceUrl = 'https://stfs.sthj.fs.gdgov.cn/service/serviceinterface/search/run.action?token=dcp&interfaceId=';

var region_code = getQueryVariable('REGION_CODE')
  ? getQueryVariable('REGION_CODE')
  : '' // 动态获取跨屏交互ID
var thsDefaultRegionCode = getQueryVariable('thsDefaultRegionCode')
  ? getQueryVariable('thsDefaultRegionCode')
  : '150000000000'
var int_thsDefaultRegionCode = parseInt(thsDefaultRegionCode.substr(0, 6));
var vsessionid = getQueryVariable('vsessionid')
  ? getQueryVariable('vsessionid')
  : '' // 动态获取跨屏交互ID
var wkid = 4326 //坐标系
var area_code = '' //当前选中的区域代码
var selected_layer = {} //当前图层列表选中的图层
var START_TIME = '' //时间轴初始化值
var airPointTypes = '' //空气站站点类型
var airPointName = '' //空气站站点名称

var allInitLayers = TMap.getLayersByGeometryType()

var enterRalatedLayer = ['废水排口', '废气排口'] //企业相关图层，可通过标准源id关联查询，固定源点位溯源功能使用
var extent = {
  //地图初始化范围
  xmin: proExtent[int_thsDefaultRegionCode]?.minX,
  xmax: proExtent[int_thsDefaultRegionCode]?.maxX,
  ymin: proExtent[int_thsDefaultRegionCode]?.minY,
  ymax: proExtent[int_thsDefaultRegionCode]?.maxY,
  spatialReference: {
    wkid: wkid,
  },
}
var publicLegend = {}
var layerNames = {
  centerLayer: 'temporaryCenterLayer',
  pointLayer: 'temporaryLayer',
  bufferLayer: 'drawLayer',
  hightLightLayer: 'hightLightLayer',
}
//公共参数设置
window.APIParams = {
  vsessionid: vsessionid,
  defaultTypeCode: 'region',
  REGION_CODE: region_code, //行政区编码
  regionCode: int_thsDefaultRegionCode,
  socketUrl: window.socketUrl,
  roomId: window.wsRoomId,
  WSYSTEM_CODE: null,
  WSYSTEM_NAME: null,
}
window.layersInfo = layersInfo

// 设置初始时间
TMap.setGlobalParams({
  time: new Promise((resolve, reject) => {
    Tool.ajax({
      url: `${serviceUrl}66ad2ebe9d660295568b05187f34e133&TIME_TYPE=hour`,
      success: (res) => {
        if (res.data?.MONITORTIME) {
          resolve(res.data.MONITORTIME);
        } else {
          reject(new Error('获取初始时间失败'));
        }
      },
      error: (err) => {
        console.error('地图获取初始时间失败!', err);
        reject();
      }
    })
  }),
});





/**初始化调用********************************************************************************************************/
Tool.loadResources(
  [
    // 鹿小图与新版综合查询处理主体
    // {
    //   url: '/mapgo5.0/apps/21de0e47d7a740e09b564b20c5eee4ee/interactions.js',
    //   type: 'module',
    // },
    // 专题与图层目录树 处理
    {
      url: '/mapgo5.0/apps/1ceebc3effe44da2884e3ec9c7abe364/interactions.js',
      type: 'module',
    },
  ],
  null,
  function () {
    /* 在本项目中根据大类去添加专题图层有问题，因此暂时先直接使用添加的方式 */
    if (window.sceneIntegration && window.sceneIntegration.setProcessLayerIndexType) {
      window.sceneIntegration.setProcessLayerIndexType('superpose');
    }
    // 初始化鹿小图主体框架功能 -- 2024-07-11 13:50
    // const sceneAndLayerLXTModule = initSceneAndLayerLxt({
    //   receiveMessageCallback: (type, data) => {
    //     socketIOInstance.sendMessage({
    //       type,
    //       data,
    //     })
    //   },
    //   customInteractionCodeExecFunc: (codeStr) => {
    //     eval(codeStr)
    //   },
    // })
    // 转发到专题和图层目录树模块内部
    // socketIOInstance.onReceiveMessageCallback((msg) => {
    //   sceneAndLayerLXTModule.sendMessage(msg.type, msg.data)
    // })

    // 初始化专题和图层目录树功能 -- 2024-07-09 13:50
    const sceneAndLayerListModule = initSceneAndLayerListModule({
      receiveMessageCallback: (type, data) => {
        socketIOInstance.sendMessage({
          type,
          data,
        })
      },
      customInteractionCodeExecFunc: (codeStr) => {
        /**
         * suyp --- 2024-10-25
         * COMMON_LAYER_CONFIG 在之前单场景时可全局只用一个，因为每个场景在初始都会更新 toCloneLayers,
         * 但是在多场景情况下，全局使用一个会导致场景内调用COMMON_LAYER_CONFIG可能操作不是自己的图层（被别的场景更新了），
         * 因此在这里对子场景的开发者代码创建一个新的 COMMON_LAYER_CONFIG 对象来隔离
         * 注意：目前的方式要求 COMMON_LAYER_CONFIG 中的方法必须为 function 声明
         */
        const TOP_COMMON_LAYER_CONFIG = COMMON_LAYER_CONFIG;
        const TOP_COMMON_LAYERS_TOOLS = COMMON_LAYERS_TOOLS;
        eval(`
        const COMMON_LAYER_CONFIG = {
          ...TOP_COMMON_LAYER_CONFIG,
          toCloneLayers: [],
        };
        const COMMON_LAYERS_TOOLS = {
          ...TOP_COMMON_LAYERS_TOOLS,
          customLayers: [],
        };
        eval(codeStr)
        `);
      },
    })
    // 转发到专题和图层目录树模块内部
    socketIOInstance.onReceiveMessageCallback((msg) => {
      sceneAndLayerListModule.sendMessage(msg.type, msg.data)
    })

    // 走到这表示模块加载完毕
    modulesLoaded = true
    // 这时如果两个 socket 都链接成功，代表模块是最后加载完的，向前端发送地图加载完成的消息
    if (socketIOInstance.isLinkSuccess && webSocketIsLinkSuccess) {
      //sendMessage(sceneIntegration.mapLoadMessage, socketUrl, wsRoomId)
      socketIOInstance.sendMessage({
        type: 'mapLoaded',//消息名称
        data: true//消息参数
      })
    }



    window.gotoDefaultHomeExtent = function () {
      //地图回到默认
      TMap.goTo({
        extent: extent,
        fatcor: 1,
      })
    }


    //设定地图背景颜色
    $('#map').css({
      'background-color': 'rgb(22,53,112)',
    })

    /**
     *  页面大小发生变化后，地图居中
     */
    //---------------------------------------------
    var resize = false
    var centerX = null
    var centerY = null
    var level = null

    TMap.registerEvent({
      'extent-change': function (evt) {
        if (resize) {
          // 注意传入点位的坐标
          // 根据变化前的中心点和级别设置当前地图的中心点和级别
          setMapCenterPoint(centerX, centerY, level, wkid)
          resize = false
          centerX = null
          centerY = null
          level = null
          wkid = null
        }
      },
    })


    const pointLayers = TMap.getLayersByGeometryType(['point']);
    const defaultDialogNames = {
      hour: 'airOverviewSiteForHourDayComponent',
      day: 'airOverviewSiteForHourDayComponent',
      quarter: 'airOverviewSiteForMonQueYearComponent',
      month: 'airOverviewSiteForMonQueYearComponent',
      year: 'airOverviewSiteForMonQueYearComponent',
    }

    const notShowPopupLayers = [layerNames.airAllStation];
    pointLayers.forEach((layerName) => {
      if (!notShowPopupLayers.includes(layerName)) {
        Layer.registerEvent(layerName, {
          click: function (e) {

            const dialogName = e.id === '航拍点位' ? 'aerialPopComponent' : defaultDialogNames['hour'];
            console.log(e);
            socketInstance.sendMessage({
              type: 'showLegoDialog',
              data: {
                layerName: layerName,
                dialogName: dialogName,
                dialogParams: e.feature.properties,
              }
            })
          }
        }, function (handles) {
          if (handles) {
          }
        });

      }


    })

  }
)
