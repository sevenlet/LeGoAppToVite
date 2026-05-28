//@ sourceURL=一张图主体.js

/*
 * @Description:
 * @Author: suyp
 * @Date: 2024-07-12 10:05:48
 * @LastEditors: sundefined
uyp
undefined
 * @LastEditTime: 2024-08-15 16:11:06
 */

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
        // 福建演示使用，后变删掉-马文超加
        /*
        this._instance.sendMessage({
          type: 'mapLoadedFJ',
        });
        */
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


        // 在使用最新场景整合逻辑为了兼容之前的代码，在这里进行对应的特殊处理
        // 一张图主体原来图例是分了两个场景来配置的，然后在场景整合的逻辑中进行了合并
        // 现有场景整合逻辑抽离后，没有这个处理了，因此在这里处理下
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

if (windowUrlParams['appType'] === '3D') {
  Control.setWidgetPosition({
    id: 'Coordinate',
    position: {
      left: 600,
      bottom: 6,
    },
  })
}

// #start 换肤处理
const skinMap = {
  绿色版: 'green',
  蓝色版: 'blue',
}
const constantSkin = {
  layerName: '图层1',
  basemaps: [
    '普通地图',
    '影像地图',
    '地形地图',
  ],
  themes: {
    blue: {
      widgetClasses: ['ths-blue'],
      layerManagerStyle: `
        :root {
          --color: blue !important; // 按钮图标的颜色
          --text-color: blue !important; // 文本的颜色
          --border-color: #374364 !important; // 边框的颜色
          --bg-color: blue !important; // 背景色
          --first-bg-color: blue !important; // 一级图层/目录背景色
          --first-icon-color: #42527a !important; // 一级图层后的按钮颜色
          --second-bg-color: #222D4D !important; // 二级背景色
          --third-bg-color: #2d3959 !important; // 三级背景色
          --select-bg-color: #1b2540 !important; // 下拉框背景色
        }
      `,
      layerRendererTemplate: '蓝',
      basemap: '普通地图',
    },
    green: {
      widgetClasses: ['ths-green'],
      layerManagerStyle: `
        :root {
          --color: green !important; // 按钮图标的颜色
          --text-color: green !important; // 文本的颜色
          --border-color: #374364 !important; // 边框的颜色
          --bg-color: green !important; // 背景色
          --first-bg-color: green !important; // 一级图层/目录背景色
          --first-icon-color: #42527a !important; // 一级图层后的按钮颜色
          --second-bg-color: #222D4D !important; // 二级背景色
          --third-bg-color: #2d3959 !important; // 三级背景色
          --select-bg-color: #1b2540 !important; // 下拉框背景色
        }
      `,
      layerRendererTemplate: '绿',
      basemap: '影像地图',
    },
  },
}

function setTheme(theme) {
  if (constantSkin.themes[theme]) {
    // 设置微件的主题
    const allWidgets = Control.getWidgets()
    Object.keys(allWidgets).forEach((widgetID) => {
      Control.setWidgetTheme({
        id: widgetID,
        themeClasses: constantSkin.themes[theme].widgetClasses,
        iframeThemeStyles: constantSkin.themes[theme].layerManagerStyle,
      })
    })
    // 设置图层渲染
    Layer.switchRenderer(
      constantSkin.layerName,
      constantSkin.themes[theme].layerRendererTemplate
    )
    constantSkin.basemaps.forEach((basemapID) => {
      Layer.setVisibility(
        basemapID,
        basemapID === constantSkin.themes[theme].basemap
      )
    })
  }
}

if (windowUrlParams['theme']) {
  setTheme(skinMap[decodeURI(windowUrlParams['theme'])])
}

// #end 换肤处理

// #region 复写图层移除方法来实现移除图层时默认不移除对应图例从而保证目前图例都在主体里面配置的图例不会在场景加载和销毁时被移除掉
// lastUpdateTime: 2024-08-15 16:11:41
// lastUpdateAuthor: suyp
tmap.__removeLayer = tmap.removeLayer;
window.tmap.removeLayer = (...params) => {
  if (Tool.isObject(params[1])) {
    // 仅在明确removeLegend参数为真的时候才为真
    if (!params[1].removeLegend) {
      params[1].removeLegend = false;
    }
  } else {
    params[1] = { removeLegend: false };
  }
  tmap.__removeLayer(...params);
};
// #endregion 复写图层移除方法来实现移除图层时默认不移除对应图例从而保证目前图例都在主体里面配置的图例不会在场景加载和销毁时被移除掉

/**配置信息********************************************************************************************************/
let htmlTool = {
  /**
   * 获取全局参数
   */
  getParamFromGlobalParams: function (param) {
    var sessionGlobalParams = JSON.parse(
      sessionStorage.getItem('sessionGlobalParams')
    )
    if (!sessionGlobalParams) {
      sessionGlobalParams = {}
    }
    return sessionGlobalParams[param]
  },
  /**
   * 合并存储全局参数
   */
  setParamToGlobalParams: function (param, paramValue) {
    var oldSessionGlobalParams = JSON.parse(
      sessionStorage.getItem('sessionGlobalParams')
    )
    if (!oldSessionGlobalParams) {
      oldSessionGlobalParams = {}
    }
    oldSessionGlobalParams[param] = paramValue
    sessionStorage.setItem(
      'sessionGlobalParams',
      JSON.stringify(oldSessionGlobalParams)
    )
  },
  /**
   * 获取mapgo的url上的参数（通过window.parent）
   * @param key
   */
  getParamFromUrl(key) {
    let url = window.parent.location.href
    if (url.indexOf('?') > -1) {
      let params = url.split('?')[1].split('&')
      for (let i = 0; i < params.length; i++) {
        let splits = params[i].split('=')
        if (splits[0] === key) {
          return decodeURIComponent(splits[1])
        }
      }
    }
    return null
  },
  /**
   * 外部页面操作影响大屏交互
   * @param webSocketURL 通信地址
   * @param wsClientCode 房间号
   * @param  data 消息数据，推荐格式如下：
   * [{
   *       "shareCode": "content_iframe",
   *       "runtimeValue": "6c149b788efed16c406e4ed5d72ae805"
   *  }]
   */
  sendMessage(webSocketURL, wsClientCode, data) {
    $.ajax({
      url: webSocketURL + '/interact/' + wsClientCode + '/message',
      type: 'POST',
      data: {
        message: JSON.stringify({
          id: '',
          type: 'runInteractive',
          data: data,
        }),
      },
      cache: false,
    })
  },
}

// 大屏地址(用于websocket通信)
let webSocketURL = htmlTool.getParamFromGlobalParams('VIEW_URL')
if (!webSocketURL) {
  webSocketURL = '/view'
}
if (!webSocketURL.startsWith('http')) {
  webSocketURL =
    window.location.protocol + '//' + window.location.host + webSocketURL
}
//websocket通信对应房间号
let wsClientCode =
  htmlTool.getParamFromUrl('wsClientCode') || windowUrlParams['roomId'] + '_'
if (!wsClientCode) {
  wsClientCode = htmlTool.getParamFromGlobalParams('wsClientCode')
}
if (!wsClientCode) {
  wsClientCode = 'thsgis_'
}
var clientCode = wsClientCode // 获取大屏传过来的跨屏交互ID

// 通用接口地址
let serviceURL = 'https://stfs.sthj.fs.gdgov.cn/service';
/* let serviceURL = htmlTool.getParamFromGlobalParams('SERVICE_URL')
if (!serviceURL) {
  serviceURL =
    window.location.protocol + '//' + window.location.host + '/service'
} else if (!serviceURL.startsWith('http')) {
  serviceURL =
    window.location.protocol + '//' + window.location.host + serviceURL
} */

var arcgisURL = 'https://stfs.sthj.fs.gdgov.cn/arcgis' //arcgis服务URL，三线一单、自然保护区使用
var proviceLayer = 'https://stfs.sthj.fs.gdgov.cn/layers/province-polygon.pbf' // 省边界数据
var cityLayer = 'https://stfs.sthj.fs.gdgov.cn/layers/gis/json/city.pbf' // 市边界数据

var gfsService = 'https://stfs.sthj.fs.gdgov.cn/gfsdata/' // 气象风场地址（公网服务）
// 溯源服务（公网服务）
var sourceService =
  'https://stfs.sthj.fs.gdgov.cn/airservice/serviceinterface/search/run.action?interfaceId=836e6f38817b7fee388c09ecc372550e&token=thscityee_sanming&'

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
//木里矿区专用
if (window.APIParams.REGION_CODE.substr(0, 6) === '632200') {
  extent = {
    //地图初始化范围
    xmin: 96.65864236635134,
    ymin: 36.67276175700408,
    xmax: 101.84968240613618,
    ymax: 39.71980294417621,
    spatialReference: {
      wkid: wkid,
    },
  }
}
console.log('首次加载gis-region_code:' + region_code)

/**2d切换3d 发送消息给大屏发送消息*/
function send2D_3D_messageByGis(ftype) {
  let ths_2D_3D = '2D'
  //URL参数中带apptype为3D或这个点击地图3D按钮
  if (ftype == '3D') {
    ths_2D_3D = '3D'
  }
  var data = {
    id: 'id_2d_3d',
    type: 'runInteractive',
    data: [
      {
        code: 'THS_2D_3D_TIP',
        name: '',
        defaultValue: '',
        shareCode: 'THS_2D_3D_TIP',
        runtimeValue: ths_2D_3D,
      },
    ],
  }
  sendMessage(data, webSocketURL, wsClientCode)
}

/**创建2D和3D图标 */
function initCreate2D_3D_image() {
  //每次加载界面，移除之前的对象
  if ($('#id_2d_3d')) {
    $('#id_2d_3d').remove()
  }
  var div_2d_3d = document.createElement('div')
  div_2d_3d.id = 'id_2d_3d'
  div_2d_3d.style.top = '415px'
  div_2d_3d.style.left = '295px'
  div_2d_3d.style.position = 'absolute'
  div_2d_3d.style.width = '40px'
  div_2d_3d.style.height = '40px'
  div_2d_3d.style.cursor = 'pointer'
  div_2d_3d.style.zIndex = 99999
  //URL参数中带apptype为3D或这个点击地图3D按钮
  let tip = 2
  if (windowUrlParams['appType'] === '3D') {
    div_2d_3d.style.backgroundImage =
      "url('https://stfs.sthj.fs.gdgov.cn/ths_gis_js/common/images/2D.png')"
  } else {
    div_2d_3d.style.backgroundImage =
      "url('https://stfs.sthj.fs.gdgov.cn/ths_gis_js/common/images/3D.png')"
    tip = 3
  }
  //绑定点击事件
  div_2d_3d.onclick = function () {
    if (tip == 3) {
      //发送切换3D效果消息，同时将地图图标切换为2D
      div_2d_3d.style.backgroundImage =
        "url('https://stfs.sthj.fs.gdgov.cn/ths_gis_js/common/images/2D.png')"
      tip = 2
      send2D_3D_messageByGis('3D')
    } else {
      div_2d_3d.style.backgroundImage =
        "url('https://stfs.sthj.fs.gdgov.cn/ths_gis_js/common/images/3D.png')"
      tip = 3
      send2D_3D_messageByGis('2D')
    }
  }
  document.body.appendChild(div_2d_3d)
}

/**初始化调用********************************************************************************************************/
Tool.loadResources(
  [
    //综合查询
    // '/onemap/ths_gis_js/zhcx/map/zhcx.js',
    //综合查询-高值区网格
    // '/onemap/ths_gis_js/zhcx/map/zhcx_gzqwg.js',
    //大气环境相关
    '/onemap/ths_gis_js/air/OM_AIR_FUN.js',
    //大气环境相关-溯源
    '/onemap/ths_gis_js/air/airsource-fs.js',
    //大气环境-热点网格
    // '/onemap/ths_gis_js/hotspot-grid/map/map_hotspotgrid.js',
    //大气环境-走航观测-VOCs
    // '/onemap/ths_gis_js/hotspot-grid/map/map_zhgc_vocs.js',
    //大气环境-走航观测-颗粒物
    // '/onemap/ths_gis_js/hotspot-grid/map/map_zhgc_pm.js',
    /**
     * 扩展文件往下追加*********************************************************************************************
     */
    // 鹿小图与新版综合查询处理主体
    {
      url: '/mapgo5.0/apps/70a7af33de1b4ef7b0ed08ccf0156e36/interactions.js',
      type: 'module',
    },
    // 专题与图层目录树 处理
    {
      url: '/mapgo5.0/apps/0ba7d7271b1c40acb046ef35ae069607/interactions.js',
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
    const sceneAndLayerLXTModule = initSceneAndLayerLxt({
      receiveMessageCallback: (type, data) => {
        socketIOInstance.sendMessage({
          type,
          data,
        })
      },
      customInteractionCodeExecFunc: (codeStr) => {
        eval(codeStr)
      },
    })
    // 转发到专题和图层目录树模块内部
    socketIOInstance.onReceiveMessageCallback((msg) => {
      sceneAndLayerLXTModule.sendMessage(msg.type, msg.data)
    })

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

    //loadResources(['onemap/turf.min.js','zhcx.js','onemap/OM_AIR_FUN.js']);
    //设置地图默认范围
    // setHomeExtent(extent)

    window.gotoDefaultHomeExtent = function () {
      //地图回到默认
      TMap.goTo({
        extent: extent,
        fatcor: 1,
      })
    }

    // 地图放大不显示立体图片
    var mapZoomEnd_no = 0
    var default_level = 7
    mapZoomEnd(function (evt) {
      if (mapZoomEnd_no === 0) {
        default_level = evt.level + 5
      }
      mapZoomEnd_no++
      //地图放大缩小回调函数
      if (evt.level > default_level) {
        setLayerVisibility('imageLayer', false)
      } else {
        setLayerVisibility('imageLayer', true)
      }
    })

    //设定地图背景颜色
    $('#map').css({
      'background-color': 'rgb(22,53,112)',
    })
    //新疆演示临时使用
    //addImageMapXjys();

    //添加图片图层
    addImageMap()

    //添加2d或3d图标
    // initCreate2D_3D_image()

    // 过滤行政区图层
    var provinceCode = window.APIParams.REGION_CODE.substring(0, 2)

    /*Object.keys(map._layers).forEach(function(layerName){
        handelADLayer(layerName);
    })
    subscribeEvent('layer-updated', (layerConfig) => {
      handelADLayer(layerConfig.name);
    });*/

    /**私有方法********************************************************************************************************/

    /*新疆演示临时使用*/
    function addImageMapXjys() {
      //添加图片图层
      var mapImageConfig = {
        440306: {
          topValue: 22.8679326652821,
          leftValue: 113.741676913481,
          rightValue: 113.984539480629,
          bottomValue: 22.5062446360971,
        },
      }
      var imageRegionCode = '440306' + ''
      var thisImageConfig = mapImageConfig[imageRegionCode]
      if (thisImageConfig) {
        var imageLayerName = 'imageLayer_baoan'
        allInitLayers.push(imageLayerName)
        var layer = addImageLayer(
          imageLayerName, //图层对象或图层名
          '/layers/gis/image/' + imageRegionCode + '.png', //图片的url地址
          thisImageConfig.leftValue, // 103.19919110375200,//图片范围的最小经度值
          thisImageConfig.bottomValue, // 24.120274154235854,//图片范围的最小纬度值
          thisImageConfig.rightValue, //109.95258616909852,//图片范围的最大经度值
          thisImageConfig.topValue, //29.477916369622717,//图片范围的最大纬度值
          wkid, //空间参考wkid
          1, //不透明度，范围是0-1，数值越小越透明，
          true,
          'webMercator'
        )
        TMap.reorderLayer(imageLayerName, 4)
      }
    }

    /**
     *  叠加3D图片
     */
    function addImageMap() {
      //添加图片图层
      var mapImageConfig = {
        // '150000': {
        //     topValue: 53.7548823902259,
        //     leftValue: 88.6137897741075,
        //     rightValue: 136.882169954003,
        //     bottomValue: 36.3321124926222
        // },
        150000: {
          topValue: 53.6389584085,
          leftValue: 90.2889364542,
          rightValue: 133.947702824,
          bottomValue: 35.9610700516,
        },
        520000: {
          topValue: 29.497916369622717,
          leftValue: 103.219191103752,
          rightValue: 109.94258616909852,
          bottomValue: 24.120274154235854,
        },
        510000: {
          topValue: 34.9141161965736,
          leftValue: 92.4986079756358,
          rightValue: 113.637541080677,
          bottomValue: 25.486788633785,
        },
        510100: {
          topValue: 31.5123222512273,
          leftValue: 102.198773584741,
          rightValue: 105.659521220363,
          bottomValue: 29.975401626481,
        },
        440000: {
          topValue: 25.956779654639,
          leftValue: 107.083249688272,
          rightValue: 119.760469529976,
          bottomValue: 19.919732145392,
        },
        610000: {
          topValue: 39.9187112746677,
          leftValue: 98.4734615134647,
          rightValue: 119.015098810212,
          bottomValue: 31.280282188106,
        },
        632200: {
          topValue: 39.3475085225,
          leftValue: 95.8004566811,
          rightValue: 102.37664421,
          bottomValue: 36.669371702,
        },
        441300: {
          topValue: 24.0307482468721,
          leftValue: 113.015437130225,
          rightValue: 116.282946867644,
          bottomValue: 22.4642528747497,
        },
        440306: {
          topValue: 22.8679326652821,
          leftValue: 113.741676913481,
          rightValue: 113.984539480629,
          bottomValue: 22.5062446360971,
        },
      }
      var imageRegionCode = int_thsDefaultRegionCode + ''
      var thisImageConfig = mapImageConfig[imageRegionCode]
      if (thisImageConfig) {
        var imageLayerName = 'imageLayer'
        allInitLayers.push(imageLayerName)
        var layer = addImageLayer(
          imageLayerName, //图层对象或图层名
          '/layers/gis/image/' + imageRegionCode + '.png', //图片的url地址
          thisImageConfig.leftValue, // 103.19919110375200,//图片范围的最小经度值
          thisImageConfig.bottomValue, // 24.120274154235854,//图片范围的最小纬度值
          thisImageConfig.rightValue, //109.95258616909852,//图片范围的最大经度值
          thisImageConfig.topValue, //29.477916369622717,//图片范围的最大纬度值
          wkid, //空间参考wkid
          1, //不透明度，范围是0-1，数值越小越透明，
          true,
          'webMercator'
        )
        TMap.reorderLayer(imageLayerName, 5)
      }
    }

    /**
     *  页面大小发生变化后，地图居中
     */
    //---------------------------------------------
    var resize = false
    var centerX = null
    var centerY = null
    var level = null
    // 监听地图范围重置事件（比extent-change先触发）
    //map.on('resize', function (evt) {
    // 记录下当前地图的中心点信息和级别
    //    var center = evt.target.extent.getCenter();
    //   centerX = center.x;
    //   centerY = center.y;
    //   level = evt.target.getLevel();
    //   wkid = center.spatialReference.wkid;
    //    resize = true;
    //})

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
    /**
     *  遮罩
     */
    var dynamicMaskLayer = ''
    if (thsDefaultRegionCode.substr(2, 2) === '00') {
      dynamicMaskLayer = proviceLayer
    } else if (thsDefaultRegionCode.substr(4, 2) === '00') {
      dynamicMaskLayer = cityLayer
    }

    // 去掉三维默认的弹框样式
    function clear3DPopupDefaultStyle() {
      var styleCssStr =
        '#infowindow-custom { background: none !important; box-shadow: none !important; } '
      styleCssStr += '.info-window-title {  display: none !important; } '
      styleCssStr +=
        '.outer-pointer {background-color: rgba(5,20,85,1) !important;border: 0.2px solid !important;border-color: transparent transparent rgba(0,255,255,0.5) rgba(0,255,255,0.5) !important;'
      styleCssStr +=
        'width: 16px !important;height: 16px !important;transform: rotate(45deg) !important; }'
      var styleElement = document.createElement('style')
      styleElement.innerHTML = styleCssStr
      document.head.appendChild(styleElement)
    }

    clear3DPopupDefaultStyle()

    var geojson

    /**
     *
     */
    function getGeoJson() {
      $.ajax({
        url: dynamicMaskLayer,
        type: 'GET',
        async: false,
        cache: false,
        success: function (returnJson) {
          coordinates = []
          for (var i in returnJson.features) {
            if (
              returnJson.features[i].properties.XZQDM ==
              int_thsDefaultRegionCode
            ) {
              coordinates = returnJson.features[i].geometry.coordinates[0]
              if (coordinates.length < 4) {
                coordinates = returnJson.features[i].geometry.coordinates[0][0]
              }
            }
          }
          geojson = {
            //geojson文件
            type: 'FeatureCollection', //类型
            features: [
              {
                //要素
                type: 'Feature', //类型
                properties: {
                  Id: 0,
                }, //特征
                geometry: {
                  //几何信息
                  type: 'Polygon', //类型
                  coordinates: [coordinates], //坐标
                },
              },
            ],
          }
        },
      })
    }

    var symbol = {
      color: [101, 132, 235, 50],
      outline: {
        //边线信息
        color: [0, 216, 255, 0], //边线颜色
        width: 3, //边线线宽
      },
    }

    //遮罩结束
    //---------------------------------------------

    /**
     * 切换行政区或流域
     * @param {*} _defaultTypeCode
     */
    function toggleDefaultType(_defaultTypeCode) {
      window.APIParams.defaultTypeCode = _defaultTypeCode
      window.APIParams.REGION_CODE = thsDefaultRegionCode
      window.APIParams.WSYSTEM_CODE = ''
      window.APIParams.WSYSTEM_NAME = '全部'
    }

    /**公共方法********************************************************************************************************/
    /**
     * 固定源点位溯源查询
     */
    var ENTER_TRACE_LAYERS = {
      layerPrefix: 'ENTER-TRACE-',
      layers: enterRalatedLayer,
      //根据标准源ID更新相关图层，并显示
      ShowLayerByStandenterid: function (STANDENTERID) {
        this.removeLayer()
        this.layers.forEach(function (tempLayer) {
          const layer =
            layerManager.layerManagerInstance.layersConfigObj[tempLayer]
          const newLayerName = ENTER_TRACE_LAYERS.layerPrefix + tempLayer
          layer.apiInfo.params.STANDENTERID = STANDENTERID
          layer.visible = true
          layer.layerID = newLayerName
          layer.name = newLayerName
          layer.displayName = newLayerName
          layer.popup.layerName = newLayerName
          publishEvent('updateLayer', {
            controlLayer: layer,
            type: 'add',
            layers: [],
          })
        })
      },
      removeLayer: function () {
        this.layers.forEach(function (tempLayer) {
          removeLayer(ENTER_TRACE_LAYERS.layerPrefix + tempLayer)
          removeCustomLayer(ENTER_TRACE_LAYERS.layerPrefix + tempLayer)
        })
      },
    }
    /**
     *  处理行政区标注图层显示隐藏
     */
    var REGION_MARK_LAYERS = {
      //加载标注图层
      layers: [],
      addMarkLayers: function () {
        this.layers.forEach((layer) => {
          layer.visible = false
          if (getLayer(layer.name)) {
            return
          } else {
            const markLayer =
              layerManager.layerManagerInstance.layersConfigObj[layer.name]
            publishEvent('updateLayer', {
              controlLayer: markLayer,
              type: 'add',
              layers: [],
            })
          }
        })
      },
      //隐藏所有标注图层
      removeAllMarks: function (isNotSetLayerVisibility) {
        REGION_LAYERS.initRegionTypeByRegionCode(
          region_code,
          isNotSetLayerVisibility
        )
        let layser_name = REGION_LAYERS.layer_line_current
        const layer = getLayer(layser_name)
        if (layer) {
          layer.setShowLabels(false)
        }
        //const labelJson = layersInfo[layser_name].label.Info;
        //labelJson.where = "XZQDM = -1";
        //addLabelClass(layser_name, labelJson);
      },
      showMarkByMapLevel: function () {
        //已废弃该方法
      },
      //根据行政区代码控制显示标注（省、市、县、乡镇）
      showMarkByRegionCode: function (mark_region_code) {
        //如果传入行政区，则用传入的行政区控制标注显示，否则采用默认的行政区控制标注显示
        var tempRegion = mark_region_code
          ? mark_region_code
          : thsDefaultRegionCode
        REGION_LAYERS.initRegionTypeByRegionCode(tempRegion)
        let region_type = REGION_LAYERS.region_type
        tempRegion =
          region_type == 'community'
            ? tempRegion.substr(0, 9)
            : tempRegion.substr(0, 6)
        let layser_name = REGION_LAYERS.layer_line_current
        const labelJson = TMap.getLayer(layser_name)?.config?.label
        if (labelJson) {
          switch (region_type) {
            // 自定义代码区
            case 'provice':
              labelJson.where = 'SJXZQDM = ' + tempRegion
              break
            case 'country':
              labelJson.where = 'XZQDM = ' + tempRegion
              break
            case 'community':
              labelJson.where = 'jddm = ' + tempRegion
              break
            default:
              labelJson.where = 'DSJXZQDM = ' + tempRegion
          }
        }
        const layer = getLayer(layser_name)
        if (layer) {
          labelJson.show = true
          // layer.setShowLabels(true);
          //部署为区县项目时，显示所有标注
          if (
            region_type == 'provice' ||
            region_type == 'city' ||
            region_type == 'country' ||
            region_type == 'community'
          ) {
            addLabelClass(layser_name, labelJson)
          } else {
          }
        }
      },
    }

    //加载标注图层
    // REGION_MARK_LAYERS.addMarkLayers();

    //行政区图层渲染对象
    var REGION_LAYERS = {
      layers: [
        {
          code: 'layer_proviece', // 图层自定义编码
          visible: false,
          name: '省图层', // 图层名称
        },
        {
          code: 'layer_city', // 图层自定义编码
          visible: false,
          name: '市图层', // 图层名称
        },
        {
          code: 'layer_country', // 图层自定义编码
          visible: false,
          name: '区县图层', // 图层名称
        },
        {
          code: 'layer_town', // 图层自定义编码
          visible: false,
          name: '乡镇图层', // 图层名称
        },
        {
          code: 'layer_community', // 图层自定义编码
          visible: false,
          name: '社区图层', // 图层名称
        },
      ],
      layer_line_current: '市图层',
      legend_name: null,
      region_type: 'city',
      region_parent_length: 2,
      region_length: 6,
      is_region_end: false,
      initLevel: null, //初始化层级
      symbol: {
        type: 'esriSFS',
        style: 'esriSFSSolid',
        color: [23, 13, 210, 0],
        outline: {
          type: 'esriSLS',
          style: 'esriSLSSolid',
          color: [0, 255, 255, 255],
          width: 2,
        },
      },
      symbol_county: {
        type: 'esriSFS',
        style: 'esriSFSSolid',
        color: [255, 255, 255, 0],
        outline: {
          type: 'esriSLS',
          style: 'esriSLSSolid',
          color: [0, 216, 255, 255],
          width: 2,
        },
      },
      symbol_hidden: {
        type: 'esriSFS',
        style: 'esriSFSSolid',
        color: [0, 0, 0, 0],
        outline: {
          type: 'esriSLS',
          style: 'esriSLSSolid',
          color: [0, 0, 0, 0],
          width: 1,
        },
      },
      renderColor: {
        lineColor: [20, 220, 220, 255],
        defaultColor: [210, 210, 210, 153],
        levelColor: [
          [23, 212, 134, 153],
          [0, 246, 255, 153],
          [255, 210, 0, 153],
          [255, 110, 0, 153],
        ],
      },
      /**
       * 行政区代码补0成12位
       * @param {*} regionCode
       */
      buildRegionCode_12: function (regionCode) {
        switch (regionCode.length) {
          case 2:
            regionCode = regionCode + '0000000000'
            break
          case 4:
            regionCode = regionCode + '00000000'
            break
          case 6:
            regionCode = regionCode + '000000'
            break
          case 9:
            regionCode = regionCode + '000'
            break
          default:
            break
        }
        return regionCode
      },
      /**
       * 根据行政区做分级渲染（私有方法，不允许方法外调用）
       * @param {*} regionCode 行政区编码12位
       * @param {*} data [{},{}]
       * @param {*} nameKey 数据中对应行政区编码的字段key
       * @param {*} numKey  数据中对应行政区编码的字段key
       * @param {*} legendName 图例名称
       * @returns
       */
      changeLayerRendererByLevel: function (
        regionCode,
        data,
        nameKey,
        numKey,
        legendName
      ) {
        if (!data || data.length == 0) {
          return
        }
        if (this.legend_name && this.legend_name != legendName) {
          //图例名称发生变化，则隐藏原来的
          updateLegend({
            layerName: this.legend_name,
            visible: false,
          })
        }
        this.legend_name = legendName
        var that = this
        var timeHandler = setInterval(function () {
          var rendererInfo = {
            type: 'uniqueValue',
            field1: 'XZQDM',
            uniqueValueInfos: [],
          }
          //1.先摘除空值,同时设置排序字段值
          var numData = []
          var colorLevel = []
          for (var i in data) {
            if (data[i][numKey] && !isNaN(data[i][numKey])) {
              data[i].sort_num = data[i][numKey]
              numData.push(data[i])
            }
          }
          //2.先按数值从小到大排序
          numData.sort(function (a, b) {
            return a.sort_num - b.sort_num
          })

          //3.按定义的颜色级别截取数组区间边界值
          var levelCount = that.renderColor.levelColor.length
          if (numData.length > 0) {
            var step = numData.length / levelCount
            step = step < 1 ? 1 : step
            var i = step,
              j = 0
            while (i < numData.length) {
              colorLevel.push({
                lable:
                  (i == step ? 0 : colorLevel[j - 1].limitVal) +
                  '<X≤' +
                  parseInt(numData[Math.round(i)][numKey]),
                limitVal: parseInt(numData[Math.round(i)][numKey]),
                lineColor: that.renderColor.lineColor,
                color: that.renderColor.levelColor[j],
              })
              i = i + step
              j++
            }
            //追加最后一个颜色
            var lastColorIdx =
              colorLevel.length == levelCount - 1
                ? levelCount
                : colorLevel.length
            colorLevel.push({
              lable:
                (colorLevel[
                  colorLevel.length - 1 < 0 ? 0 : colorLevel.length - 1
                ] == undefined
                  ? 0
                  : colorLevel[
                    colorLevel.length - 1 < 0 ? 0 : colorLevel.length - 1
                  ].limitVal) + '<X',
              limitVal: null,
              lineColor: that.renderColor.lineColor,
              color:
                that.renderColor.levelColor[
                lastColorIdx - (colorLevel.length - 1 < 0 ? 0 : 1)
                ],
            })
          }

          //4.构造当前图层渲染配置
          if (colorLevel && colorLevel.length > 0) {
            var tempColor = null
            for (var i in numData) {
              var isMax = true
              for (var j in colorLevel) {
                if (
                  j < colorLevel.length &&
                  numData[i][numKey] - colorLevel[j].limitVal <= 0
                ) {
                  isMax = false
                  tempColor = colorLevel[j]
                  break
                }
              }
              if (isMax) {
                tempColor = colorLevel[colorLevel.length - 1]
              }
              rendererInfo.uniqueValueInfos.push({
                value: numData[i][nameKey].substring(0, that.region_length),
                symbol: {
                  type: 'esriSFS',
                  style: 'esriSFSSolid',
                  color: tempColor.color,
                  outline: {
                    type: 'esriSLS',
                    style: 'esriSLSSolid',
                    color: tempColor.lineColor,
                    width: 1,
                  },
                },
              })
            }
          }
          //5.色块图例创建
          var legends = []
          for (var j in colorLevel) {
            legends.push({
              name: colorLevel[j].lable,
              color:
                'rgba(' +
                colorLevel[j].color[0] +
                ', ' +
                colorLevel[j].color[1] +
                ', ' +
                colorLevel[j].color[2] +
                ', 1)',
              borderColor: 'rgba(255, 255, 255, 1)',
              borderWidth: 1,
              width: 26,
              height: 26,
            })
          }
          //6.调用地图API渲染
          var layer = getLayer(that.layer_line_current)
          if (layer && layer.features.length >= 1) {
            //console.log(colorLevel);
            var prefixLength = that.region_parent_length
            var tempRegionCode = ''
            var tempRegionCode_12 = ''
            var areaRegions = AREA_TOOL.getRegionArrayByAreaCode(area_code)
            for (var g in layer.features) {
              tempRegionCode = String(layer.features[g].properties.XZQDM)
              tempRegionCode_12 = that.buildRegionCode_12(tempRegionCode)
              if (areaRegions && !areaRegions.includes(tempRegionCode_12)) {
                //非重点区域下行政区设置为透明
                rendererInfo.uniqueValueInfos.push({
                  value: tempRegionCode,
                  symbol: that.symbol_hidden,
                })
              } else if (
                tempRegionCode.substring(0, prefixLength) ==
                regionCode.substring(0, prefixLength)
              ) {
                //循环图层行政区判断是否已有颜色渲染，无则用默认颜色渲染
                var flag = true
                for (var k in numData) {
                  if (
                    numData[k][nameKey].substr(0, that.region_length) ==
                    tempRegionCode
                  ) {
                    flag = false
                    break
                  }
                }
                if (flag) {
                  rendererInfo.uniqueValueInfos.push({
                    value: layer.features[g].properties.XZQDM,
                    symbol: {
                      type: 'esriSFS',
                      style: 'esriSFSSolid',
                      color: that.renderColor.defaultColor,
                      outline: {
                        type: 'esriSLS',
                        style: 'esriSLSSolid',
                        color: that.renderColor.lineColor,
                        width: 1,
                      },
                    },
                  })
                }
              }
            }
            updateLegendRender(that.legend_name, legends)
            updateLegend({
              layerName: that.legend_name,
              visible: true,
            })
            applyRenderer(that.layer_line_current, rendererInfo)
            setTimeout(function () {
              setLayerVisibility(that.layer_line_current, true)
            }, 500)
            clearInterval(timeHandler)
          }
        }, 500)
      },
      /**
       * 根据行政区做唯一值渲染（私有方法，不允许方法外调用）
       * @param {*} regionCode 行政区编码12位
       * @param {*} data [{},{}]
       * @param {*} nameKey 数据中对应行政区编码的字段key
       * @param {*} numKey  数据中对应行政区编码的字段key
       * @param {*} legendName 图例名称
       * @returns
       */
      changeLayerRendererByUniqueKey: function (
        regionCode,
        data,
        nameKey,
        numKey,
        gisRenderer
      ) {
        console.log('主体日志-开始执行行政区-面唯一值渲染...')
        // 因为目前唯一值渲染时没有根据数据重新处理图例，所以在这里隐藏图例避免显示和图层不符
        if (this.legend_name) {
          Control.setLayerLegendVisibility({
            hideLayers: [this.legend_name],
          })
        }
        if (!data || data.length == 0) {
          return
        }
        var that = this
        // TODO 关联图层数据
        //获取当前重点区域包含的行政区
        var areaRegions = AREA_TOOL.getRegionArrayByAreaCode(area_code)
        var timeHandler = setInterval(function () {
          var layer = getLayer(that.layer_line_current)
          if (layer && layer.features.length > 0) {
            // 三维暂时使用这个
            if (Layer.combineDbWithLayer) {
              Layer.combineDbWithLayer(that.layer_line_current, {
                layerField: 'XZQDM',
                dbField: nameKey,
                joinData: data,
                layerFieldProcess: (layerFieldValue) => {
                  const tempRegionCode = String(layerFieldValue)
                  const tempRegionCode_12 =
                    that.buildRegionCode_12(tempRegionCode)
                  if (areaRegions && !areaRegions.includes(tempRegionCode_12)) {
                    // 非重点区域下行政区设置为透明
                    return ''
                  }
                  // 判断当前要素是否是当前行政区内的子区域要素, 如果是的话，返回原值
                  if (
                    tempRegionCode.substring(0, that.region_parent_length) ==
                    regionCode.substring(0, that.region_parent_length)
                  ) {
                    return tempRegionCode
                  }
                  return ''
                  // return tempRegionCode_12;
                },
                relatedFieldProcess: (relatedFieldValue) => {
                  const relatedFieldStrValue = String(relatedFieldValue)
                  // 因为关联数据的行政区编码为 12 位，行政区数据中行政区编码为 6 位的，所以需要在这里处理下
                  return relatedFieldStrValue.substring(0, that.region_length)
                },
              })
            } else {
              var prefixLength = that.region_parent_length
              //获取当前重点区域包含的行政区
              var areaRegions = AREA_TOOL.getRegionArrayByAreaCode(area_code)
              var tempRegionCode = ''
              var tempRegionCode_12 = ''
              for (var g in layer.features) {
                tempRegionCode = String(layer.features[g].properties.XZQDM)
                tempRegionCode_12 = that.buildRegionCode_12(tempRegionCode)
                if (areaRegions && !areaRegions.includes(tempRegionCode_12)) {
                  //非重点区域下行政区设置为透明
                  layer.features[g].properties[numKey] = '-999'
                } else if (
                  tempRegionCode.substring(0, prefixLength) ==
                  regionCode.substring(0, prefixLength)
                ) {
                  //循环图层行政区判断是否已有颜色渲染，无则用默认颜色渲染
                  var noData = true
                  for (var k in data) {
                    if (
                      data[k][nameKey].substr(0, that.region_length) ==
                      tempRegionCode
                    ) {
                      layer.features[g].properties[numKey] = data[k][numKey]
                      noData = false
                      break
                    }
                  }
                  if (noData) {
                    layer.features[g].properties[numKey] = null
                  }
                } else {
                  //非选中的区域设置为透明
                  layer.features[g].properties[numKey] = '-999'
                }
              }
              // 更新图层数据
              Layer.setData(that.layer_line_current, {
                layer: {
                  data: layer.features,
                  isFeatures: true,
                },
              })
            }
            //非选中的区域的唯一值和透明样式设置
            gisRenderer.uniqueValueInfos.push(
              {
                symbol: gisRenderer.defaultSymbol,
                value: '',
              },
              {
                symbol: gisRenderer.defaultSymbol,
                value: '-1',
              }
            )
            gisRenderer.defaultSymbol = {
              color: [0, 0, 0, 0],
              outline: {
                color: [0, 0, 0, 0],
                style: 'esriSLSSolid',
                type: 'esriSLS',
                width: 1,
              },
              style: 'esriSFSSolid',
              type: 'esriSFS',
            }
            applyRenderer(that.layer_line_current, gisRenderer)
            setTimeout(function () {
              setLayerVisibility(that.layer_line_current, true)
            }, 500)
            clearInterval(timeHandler)
          }
        }, 500)

        return
        var timeHandler = setInterval(function () {
          //调用地图API渲染
          var layer = getLayer(that.layer_line_current)
          if (layer && layer.features.length >= 1) {
            var prefixLength = that.region_parent_length
            //获取当前重点区域包含的行政区
            var areaRegions = AREA_TOOL.getRegionArrayByAreaCode(area_code)
            var tempRegionCode = ''
            var tempRegionCode_12 = ''
            for (var g in layer.features) {
              tempRegionCode = String(layer.features[g].attributes.XZQDM)
              tempRegionCode_12 = that.buildRegionCode_12(tempRegionCode)
              if (areaRegions && !areaRegions.includes(tempRegionCode_12)) {
                //非重点区域下行政区设置为透明
                layer.features[g].attributes[numKey] = '-999'
              } else if (
                tempRegionCode.substring(0, prefixLength) ==
                regionCode.substring(0, prefixLength)
              ) {
                //循环图层行政区判断是否已有颜色渲染，无则用默认颜色渲染
                var noData = true
                for (var k in data) {
                  if (
                    data[k][nameKey].substr(0, that.region_length) ==
                    tempRegionCode
                  ) {
                    layer.features[g].attributes[numKey] = data[k][numKey]
                    noData = false
                    break
                  }
                }
                if (noData) {
                  layer.features[g].attributes[numKey] = null
                }
              } else {
                //非选中的区域设置为透明
                layer.features[g].attributes[numKey] = '-999'
              }
            }
            //非选中的区域的唯一值和透明样式设置
            gisRenderer.uniqueValueInfos.push({
              symbol: {
                color: [0, 0, 0, 0],
                outline: {
                  color: [0, 0, 0, 0],
                  style: 'esriSLSSolid',
                  type: 'esriSLS',
                  width: 1,
                },
                style: 'esriSFSSolid',
                type: 'esriSFS',
              },
              value: '-999',
            })
            applyRenderer(that.layer_line_current, gisRenderer)
            setTimeout(function () {
              setLayerVisibility(that.layer_line_current, true)
            }, 500)
            clearInterval(timeHandler)
          }
        }, 500)
      },
      /**
       * 根据行政区编码初始化行政区级别（省、市、县）和（当前要显示的行政区图层）
       * @param {*} regionCode
       * @param {boolean} isNotSetLayerVisibility 默认为空,控制行政区显隐
       */
      initRegionTypeByRegionCode: function (
        regionCode,
        isNotSetLayerVisibility
      ) {
        this.is_region_end = false
        if (regionCode.substr(2, 2) === '00') {
          this.region_type = 'provice'
          this.layer_line_current = this.findLayerByCode('layer_city').name
          if (!isNotSetLayerVisibility) {
            this.setLayerVisibilityByCode('layer_city')
          }
          this.region_parent_length = 2
          this.region_length = 6
        } else if (regionCode.substr(4, 2) === '00') {
          this.region_type = 'city'
          this.layer_line_current = this.findLayerByCode('layer_country').name
          if (!isNotSetLayerVisibility) {
            this.setLayerVisibilityByCode('layer_country')
          }
          this.region_parent_length = 4
          this.region_length = 6
        } else if (
          thsDefaultRegionCode.substr(4, 2) !== '00' &&
          regionCode.substr(6, 6) === '000000'
        ) {
          this.region_type = 'town'
          this.layer_line_current = this.findLayerByCode('layer_town').name
          if (!isNotSetLayerVisibility) {
            this.setLayerVisibilityByCode('layer_town')
          }
          this.region_parent_length = 6
          this.region_length = 9
        } else if (thsDefaultRegionCode.substr(4, 2) !== '00') {
          this.region_type = 'community'
          this.layer_line_current = this.findLayerByCode('layer_community').name
          if (!isNotSetLayerVisibility) {
            this.setLayerVisibilityByCode('layer_community')
          }
          this.region_parent_length = 9
          this.region_length = 12
        } else {
          this.region_type = 'country'
          this.layer_line_current = this.findLayerByCode('layer_country').name
          if (!isNotSetLayerVisibility) {
            this.setLayerVisibilityByCode('layer_country')
          }
          this.region_parent_length = 6
          this.region_length = 6
        }
        if (
          this.region_length == 12 ||
          this.region_parent_length == this.region_length
        ) {
          this.is_region_end = true
        }
      },

      /**
       * 根据行政区控制图层显示隐藏、并可选分级渲染（共有方法，供子体调用）
       * @param {*} regionCode 行政区编码12位
       * @param {*} data [{},{}]
       * @param {*} nameKey 数据中对应行政区编码的字段key
       * @param {*} numKey  数据中对应行政区编码的字段key
       * @param {*} legendName 图例名称
       * @returns
       */
      setLayerVisibilityByRegionCode: function (
        regionCode,
        data,
        nameKey,
        numKey,
        legendName
      ) {
        this.initRegionTypeByRegionCode(regionCode)
        if (data && data.length > 0) {
          //下级行政区分级颜色渲染
          this.changeLayerRendererByLevel(
            regionCode,
            data,
            nameKey,
            numKey,
            legendName
          )
        } else {
          if (this.legend_name) {
            updateLegend({
              layerName: this.legend_name,
              visible: false,
            })
          }
          //下级行政区颜色渲染
          this.changeLayerRenderer(regionCode)
        }
      },
      /**
       * 获取行政区图层名称，根据行政区图层编码
       * @param {*} layerCode
       * @returns
       */
      findLayerByCode: function (layerCode) {
        for (var i in this.layers) {
          if (this.layers[i].code == layerCode) {
            return this.layers[i]
          }
        }
      },
      /**
       * 根据行政区代码显示行政区边界
       * @param {*} regionCode
       */
      changeLayerRenderer: function (regionCode) {
        var rendererInfo = {
          type: 'uniqueValue',
          field1: 'XZQDM',
          uniqueValueInfos: [],
        }
        var tempSymbol = this.symbol
        if (this.region_type != 'provice') {
          tempSymbol = this.symbol_county
        }
        var that = this
        // var layer = getLayer(that.layer_line_current);
        // if (layer && layer.features.length >= 1) {
        //     var prefixLength = that.region_parent_length;
        //     //获取当前重点区域包含的行政区
        //     var areaRegions = AREA_TOOL.getRegionArrayByAreaCode(area_code);
        //     var tempRegionCode = '';
        //     var tempRegionCode_12 = '';
        //     for (var g in layer.features) {
        //         tempRegionCode = String(layer.features[g].properties.XZQDM);
        //         tempRegionCode_12 = that.buildRegionCode_12(tempRegionCode);
        //         if (areaRegions && !areaRegions.includes(tempRegionCode_12)) {
        //             //非重点区域下行政区设置为透明
        //             rendererInfo.uniqueValueInfos.push({
        //                 "value": tempRegionCode,
        //                 "symbol": that.symbol_hidden
        //             });
        //         } else if (tempRegionCode.substring(0, prefixLength) == regionCode.substring(0, prefixLength)) {
        //             rendererInfo.uniqueValueInfos.push({
        //                 "value": layer.features[g].properties.XZQDM,
        //                 "symbol": tempSymbol
        //             });
        //         }
        //     }
        //     applyRenderer(that.layer_line_current, rendererInfo);
        // }
        var timeHandler = setInterval(function () {
          var layer = getLayer(that.layer_line_current)
          if (layer && layer.features.length >= 1) {
            var prefixLength = that.region_parent_length
            //获取当前重点区域包含的行政区
            var areaRegions = AREA_TOOL.getRegionArrayByAreaCode(area_code)
            var tempRegionCode = ''
            var tempRegionCode_12 = ''
            for (var g in layer.features) {
              tempRegionCode = String(layer.features[g].properties.XZQDM)
              tempRegionCode_12 = that.buildRegionCode_12(tempRegionCode)
              if (areaRegions && !areaRegions.includes(tempRegionCode_12)) {
                //非重点区域下行政区设置为透明
                rendererInfo.uniqueValueInfos.push({
                  value: tempRegionCode,
                  symbol: that.symbol_hidden,
                })
              } else if (
                tempRegionCode.substring(0, prefixLength) ==
                regionCode.substring(0, prefixLength)
              ) {
                rendererInfo.uniqueValueInfos.push({
                  value: layer.features[g].properties.XZQDM,
                  symbol: tempSymbol,
                })
              }
            }
            applyRenderer(that.layer_line_current, rendererInfo)
            clearInterval(timeHandler)
          }
        }, 500)
      },
      /**
       * 控制行政区显示隐藏
       * @param {*} layerCode 图层编码
       */
      setLayerVisibilityByCode: function (layerCode) {
        //设置当前图层显示，其他隐藏
        this.layers.forEach(function (lay) {
          if (lay.code == layerCode) {
            lay.visible = true
          } else {
            lay.visible = false
          }
        })

        //原始api设置显隐
        this.layers.forEach(function (lay) {
          setLayerVisibility(lay.name, lay.visible)
        })
      },
      /**
       * 移除所有行政区图层
       */
      removeAllSceneLayer: function () {
        /**
         * 因为目前基本所有专题在销毁的时候都调用了该方法
         * 为了同时兼容 单多场景 叠加并且每个场景在初始化时都
         * 处理了行政区图层的数据和状态，因此该方法将不在
         * 有任何实际处理
         */
        this.layers.forEach(function (layer) {
          //removeLayer(layer.name);
          // 设置图层隐藏
          // setLayerVisibility(layer.name, false)
        })
      },
    }

    //获取地图默认层级
    setTimeout(function () {
      REGION_LAYERS.initLevel = getLevel()
    }, 5000)

    /**
     * 重点区域工具类
     */
    var AREA_TOOL = {
      areaRegions: {},
      init: function () {
        let that = this
        $.ajax({
          url:
            serviceURL +
            '/serviceinterface/search/run.action?interfaceId=5d8426d00ef77970d6a3a963cb3a744a&token=dcp&REGION_CODE=' +
            thsDefaultRegionCode,
          type: 'GET',
          data: {},
          async: false,
          cache: false,
          success: function (rsp) {
            //获取数据的年份范围，初始化图层列表
            if (rsp.data && rsp.data.length > 0) {
              rsp.data.forEach((element) => {
                if (that.areaRegions[element.AREA_CODE]) {
                  that.areaRegions[element.AREA_CODE].push(element.REGION_CODE)
                } else {
                  that.areaRegions[element.AREA_CODE] = []
                  that.areaRegions[element.AREA_CODE].push(element.REGION_CODE)
                }
              })
            }
          },
        })
      },
      getRegionArrayByAreaCode: function (areaCode) {
        return this.areaRegions[areaCode]
      },
      getAreaGraphicsByAreaCode: function (areaCode) {
        var graphics = []
        var regions = this.getRegionArrayByAreaCode(areaCode)
        if (regions && regions.length > 0) {
          var cityLayer = REGION_LAYERS.findLayerByCode('layer_city')
          getLayer(cityLayer.name).features.forEach((graphic) => {
            if (regions.includes(graphic.properties.XZQDM + '000000')) {
              graphics.push(graphic)
            }
          })
        }
        return graphics
      },
      hasRegion: function (regionCode) {
        if (area_code) {
          var regionArray = this.getRegionArrayByAreaCode(area_code)
          if (regionArray && regionArray.includes(regionCode)) {
            return true
          } else {
            return false
          }
        } else {
          //重点区域代码为空，则返回true
          return true
        }
      },
      zoomToArea: function (areaCode) {
        if (areaCode) {
          var graphics = this.getAreaGraphicsByAreaCode(areaCode)
          console.log('主体-区域定位渲染-图层信息：', graphics)
          //setTimeout(() => {
          zoomToGraphics(graphics, 1, wkid)
          //}, 500);
        }
      },
    }

    //区域工具类初始化
    AREA_TOOL.init()

    //流域图层控制对象
    var WSYSTEM_LAYERS = {
      layer: {
        code: 'wsystemLayer', // 图层自定义编码
        visible: false,
        name: '流域', // 图层名称},
        uniqueKey: 'LYMC',
        tempName: '临时流域高亮图层',
      },
      legend_name: null,
      selectSymbol: {
        type: 'esriSFS',
        style: 'esriSFSSolid', // 面填充
        color: [255, 255, 255, 50], // 面填充颜色
        outline: {
          type: 'esriSLS', //外边线
          style: 'esriSLS', // 外边线样式，此处为点线
          color: [0, 255, 255, 255], // 外边线颜色
          width: 3,
        },
      },
      renderColor: {
        lineColor: [20, 220, 220, 255],
        defaultColor: [210, 210, 210, 153],
        levelColor: [
          [23, 212, 134, 153],
          [0, 246, 255, 153],
          [255, 210, 0, 153],
          [255, 110, 0, 153],
        ],
      },
      /**
       * 根据流域名称高亮
       * @param {*} wsystemName
       */
      setLayerVisibilityByWsystemCode: function (wsystemName) {
        var _this = this
        var _layerName = _this.layer.name
        var _lyaerUniqueKey = _this.layer.uniqueKey
        //删除临时图层
        removeLayer(_this.layer.tempName)
        if (!wsystemName || wsystemName == '全部') {
          window.APIParams.REGION_CODE = thsDefaultRegionCode
        } else {
          var condition = _lyaerUniqueKey + "='" + wsystemName + "'"
          var graphics = queryLayers([_layerName], condition)[_layerName]
          if (graphics.length > 0) {
            var graphic = graphics[0]
            addGraphic(
              _this.layer.tempName,
              2,
              [
                {
                  geometry: {
                    paths: graphic.geometry.rings,
                    spatialReference: graphic.geometry.spatialReference,
                  },
                  attributes: graphic.attributes,
                  symbol: _this.selectSymbol,
                },
              ],
              null,
              true
            )
          }
        }
      },
      /**
       * 根据流域做分级渲染（私有方法，不允许方法外调用）
       * @param {*} data [{},{}]
       * @param {*} nameKey 数据中对应行政区编码的字段key
       * @param {*} numKey  数据中对应行政区编码的字段key
       * @param {*} legendName 图例名称
       * @returns
       */
      changeLayerRendererByLevel: function (data, nameKey, numKey, legendName) {
        var _this = this
        if (!data || data.length == 0) {
          return
        }
        if (_this.legend_name && _this.legend_name != legendName) {
          //图例名称发生变化，则隐藏原来的
          updateLegend({
            layerName: _this.legend_name,
            visible: false,
          })
        }
        _this.legend_name = legendName
        var timeHandler = setInterval(function () {
          var rendererInfo = {
            type: 'uniqueValue',
            field1: _this.layer.uniqueKey,
            uniqueValueInfos: [],
          }
          //1.先摘除空值,同时设置排序字段值
          var numData = []
          var colorLevel = []
          for (var i in data) {
            if (data[i][numKey] && !isNaN(data[i][numKey])) {
              data[i].sort_num = data[i][numKey]
              numData.push(data[i])
            }
          }
          //2.先按数值从小到大排序
          numData.sort(function (a, b) {
            return a.sort_num - b.sort_num
          })

          //3.按定义的颜色级别截取数组区间边界值
          var levelCount = _this.renderColor.levelColor.length
          if (numData.length > 0) {
            var step = numData.length / levelCount
            step = step < 1 ? 1 : step
            var i = step,
              j = 0
            while (i < numData.length) {
              colorLevel.push({
                lable:
                  (i == step ? 0 : colorLevel[j - 1].limitVal) +
                  '<X≤' +
                  parseInt(numData[Math.round(i)][numKey]),
                limitVal: parseInt(numData[Math.round(i)][numKey]),
                lineColor: _this.renderColor.lineColor,
                color: _this.renderColor.levelColor[j],
              })
              i = i + step
              j++
            }
            //追加最后一个颜色
            var lastColorIdx =
              colorLevel.length == levelCount - 1
                ? levelCount
                : colorLevel.length
            colorLevel.push({
              lable:
                (colorLevel[
                  colorLevel.length - 1 < 0 ? 0 : colorLevel.length - 1
                ] == undefined
                  ? 0
                  : colorLevel[
                    colorLevel.length - 1 < 0 ? 0 : colorLevel.length - 1
                  ].limitVal) + '<X',
              limitVal: null,
              lineColor: _this.renderColor.lineColor,
              color:
                _this.renderColor.levelColor[
                lastColorIdx - (colorLevel.length - 1 < 0 ? 0 : 1)
                ],
            })
          }

          //4.构造当前图层渲染配置
          if (colorLevel && colorLevel.length > 0) {
            var tempColor = null
            for (var i in numData) {
              var isMax = true
              for (var j in colorLevel) {
                if (
                  j < colorLevel.length &&
                  numData[i][numKey] - colorLevel[j].limitVal <= 0
                ) {
                  isMax = false
                  tempColor = colorLevel[j]
                  break
                }
              }
              if (isMax) {
                tempColor = colorLevel[colorLevel.length - 1]
              }
              rendererInfo.uniqueValueInfos.push({
                value: numData[i][nameKey],
                symbol: {
                  type: 'esriSFS',
                  style: 'esriSFSSolid',
                  color: tempColor.color,
                  outline: {
                    type: 'esriSLS',
                    style: 'esriSLSSolid',
                    color: tempColor.lineColor,
                    width: 1,
                  },
                },
              })
            }
          }
          //5.色块图例创建
          var legends = []
          for (var j in colorLevel) {
            legends.push({
              name: colorLevel[j].lable,
              color:
                'rgba(' +
                colorLevel[j].color[0] +
                ', ' +
                colorLevel[j].color[1] +
                ', ' +
                colorLevel[j].color[2] +
                ', 1)',
              borderColor: 'rgba(255, 255, 255, 1)',
              borderWidth: 1,
              width: 26,
              height: 26,
            })
          }
          //6.调用地图API渲染
          var layer = getLayer(_this.layer.name)
          if (layer && layer.features.length >= 1) {
            for (var g in layer.features) {
              var flag = true
              let tempUniqueKey =
                layer.features[g].properties[_this.layer.uniqueKey]
              for (var k in numData) {
                if (numData[k][nameKey] == tempUniqueKey) {
                  flag = false
                  break
                }
              }
              if (flag) {
                rendererInfo.uniqueValueInfos.push({
                  value: layer.features[g].properties[_this.layer.uniqueKey],
                  symbol: {
                    type: 'esriSFS',
                    style: 'esriSFSSolid',
                    color: _this.renderColor.defaultColor,
                    outline: {
                      type: 'esriSLS',
                      style: 'esriSLSSolid',
                      color: _this.renderColor.lineColor,
                      width: 1,
                    },
                  },
                })
              }
            }
            updateLegendRender(_this.legend_name, legends)
            updateLegend({
              layerName: _this.legend_name,
              visible: true,
            })
            applyRenderer(_this.layer.name, rendererInfo)
            setTimeout(function () {
              setLayerVisibility(_this.layer.name, true)
            }, 500)
            clearInterval(timeHandler)
          }
        }, 500)
      },
      /**
       * 缩放到流域位置
       * @param {*} wsystemName
       */
      zoomToWsystem: function (wsystemName) {
        var _this = this
        var _layerName = _this.layer.name
        var _lyaerUniqueKey = _this.layer.uniqueKey
        if (!wsystemName || wsystemName == '全部') {
          zoomToRegion()
        } else {
          var condition = _lyaerUniqueKey + "='" + wsystemName + "'"
          var graphics = queryLayers([_layerName], condition)[_layerName]
          if (graphics.length > 0) {
            zoomToGraphics(graphics)
          }
        }
      },
    }

    //地图的缩放级别与点位渲染图片大小映射定义
    var map_level_tool = {
      config: [
        {
          marks: ['province', 'city'],
          min: 0,
          max: 5,
          zoom: 0.7,
        },
        {
          marks: ['province', 'city'],
          min: 5,
          max: 7,
          zoom: 0.7,
        },
        {
          marks: ['province', 'city'],
          min: 7,
          max: 8,
          zoom: 0.7,
        },
        {
          marks: ['country', 'city'],
          min: 8,
          max: 9,
          zoom: 0.7,
        },
        {
          marks: ['country', 'city'],
          min: 9,
          max: 10,
          zoom: 0.7,
        },
        {
          marks: ['country'],
          min: 10,
          max: 999,
          zoom: 1,
        },
      ],
      /**
       * 根据当前地图级别，返回配置信息,用于图层级别、缩放级别
       * @returns
       */
      getConfigByCurrentLevel: function () {
        var level = getLevel()
        for (let i in this.config) {
          if (level >= this.config[i].min && level < this.config[i].max) {
            return this.config[i]
          }
        }
      },
    }
    //zoomToRegion()

    //定位到当前行政区
    function zoomToRegion() {
      //如果重点区域代码不为空且行政区为默认行政区，则定位到重点区域
      if (area_code && window.APIParams.REGION_CODE == thsDefaultRegionCode) {
        AREA_TOOL.zoomToArea(area_code)
        return
      }
      //木里矿区专用
      if (window.APIParams.REGION_CODE.substr(0, 6) === '632200') {
        zoomToExtent({
          xmin: extent.xmin,
          ymin: extent.ymin,
          xmax: extent.xmax,
          ymax: extent.ymax,
          spatialReference: {
            wkid: 4326,
          },
          expandFactor: 1,
        })
      } else if (window.APIParams.REGION_CODE.substr(9, 3) !== '000') {
        let layerName = REGION_LAYERS.findLayerByCode('layer_community').name
        let graphics = getLayer(layerName) ? getLayer(layerName).features : []
        if (graphics.length > 0) {
          for (var i in graphics) {
            if (
              graphics[i].properties.XZQDM ==
              window.APIParams.REGION_CODE.substr(0, 12)
            ) {
              var poi = graphics[i]._extent
              zoomToExtent({
                xmin: poi.xmin,
                ymin: poi.ymin,
                xmax: poi.xmax,
                ymax: poi.ymax,
                spatialReference: {
                  wkid: 4326,
                },
                expandFactor: 1,
              })
              break
            }
          }
        }
      } else if (window.APIParams.REGION_CODE.substr(6, 3) !== '000') {
        let layerName = REGION_LAYERS.findLayerByCode('layer_town').name
        let graphics = getLayer(layerName) ? getLayer(layerName).features : []
        if (graphics.length > 0) {
          for (var i in graphics) {
            if (
              graphics[i].properties.XZQDM ==
              window.APIParams.REGION_CODE.substr(0, 9)
            ) {
              var poi = graphics[i]._extent
              zoomToExtent({
                xmin: poi.xmin,
                ymin: poi.ymin,
                xmax: poi.xmax,
                ymax: poi.ymax,
                spatialReference: {
                  wkid: 4326,
                },
                expandFactor: 1,
              })
              break
            }
          }
        }
      } else {
        let length = 6
        if (window.APIParams.REGION_CODE.substr(6, 6) != '000000') {
          length = 12
        }
        var poi = proExtent[window.APIParams.REGION_CODE.substr(0, length)]
        if (poi) {
          zoomToExtent({
            xmin: poi.minX,
            ymin: poi.minY,
            xmax: poi.maxX,
            ymax: poi.maxY,
            spatialReference: {
              wkid: 4326,
            },
            expandFactor: 1.5,
          })
        }
      }
    }

    /**
     * 地图平移到指定坐标点上(点位居中)
     *
     * @param longitude 经度
     * @param latitude 纬度
     * @param wkid :wkid/102100
     */
    function setMapCenter(longitude, latitude) {
      if (
        (longitude < -180 || longitude > 180) &&
        (latitude < -90 || latitude > 90)
      ) {
        //转换成wkid
        var clickPoint = mercatorToWgs84(longitude, latitude)
        longitude = clickPoint.lon
        latitude = clickPoint.lat
      }
      setMapCenterPoint(longitude, latitude)
    }

    var infowindowStyleStr =
      '<style>.esriPopupWrapper{box-shadow:none !important;}.esriPopup .outerPointer.left{margin-top: -5px !important;}' +
      '.sizer.content{height: unset !important} .outerPointer{border: 0.2px solid;left: 10px !important;box-shadow:none !important;' +
      '-webkit-box-shadow:none !important;border-color: transparent transparent rgba(0,255,255,0.5) rgba(0,255,255,0.5);' +
      'background-color: rgba(5,20,85,1) !important;} .titlePane{display:none;}.contentPane{max-height: 10000px !important;' +
      'overflow:visible !important;padding:0px !important;background-color:transparent !important}' +
      '.esriPopup{padding:0px !important;background-color:rgb(0,2,124) !important}.actionsPane{background-color:transparent !important}' +
      '.esriPopup .maximize{display: none !important}</style>'

    /**
     *
     * @param {点位对象} point
     * @param {url地址} _url
     * @param {弹框宽度px} _width
     * @param {弹框高度px} _height
     */
    function addInfoWindowToMap(point, _url, _width, _height, _layerName) {
      if (_url.indexOf('vsessionid') <= -1) {
        _url = _url + '&vsessionid=' + vsessionid
      }
      // 显示弹框
      var option = {
        title: '', // 标题内容(这时标题和内容都不支持字段${field})
        url: _url, // iframe的地址
        width: _width, // 弹窗的高度
        height: _height, // 弹窗的宽度
        iframeWidth: _width, // iframe的宽度
        iframeHeight: _height, // iframe的高度
        customStyle: infowindowStyleStr, // 自定义弹窗样式
      }
      setTimeout(function () {
        showInfoWindow(
          '', //标题
          option.customStyle +
          '<iframe src="' +
          option.url +
          '"style="width: ' +
          option.iframeWidth +
          '; height:' +
          option.iframeHeight +
          ';" frameborder="no" border="0" marginwidth="0" marginheight="0" scrolling="no"></iframe>', // 内容
          // clickPoint.lon, //x坐标
          // clickPoint.lat, //y坐标
          point.geometry.x || point.geometry.coordinates[0],
          point.geometry.y || point.geometry.coordinates[1],
          {
            // wkid: point.geometry.spatialReference.wkid, //空间参考wkid
            width: option.width,
            height: option.height,
            layer: _layerName,
          }
        )
      }, 500)
    }

    /** 以下代码为gis场景整合代码，一般不用做修改--------------------------------------------------------------------------------------------- */
    //场景私有参数设置
    var SCENE_PARAMS = {}
    //上一个场景代码
    var SCENE_LAST = null
    var mapGoConstants = {
      // MapGo 平台相关常量
      userName: 'userName', // 应用文件路径中代表用户名的key
      appType: 'appType', // 应用文件路径中代表应用类型的key
      appID: 'appID', // 应用文件路径中代表应用在该用户该应用类型下唯一标识的key(旧版为appName)
      middleUrl: '/mapgo2.0/apps/', // 应用配置文件和IP端口中间路径部分
      configAddress: {
        // 平台-应用配置文件的固定地址片段
        layerManager: '/LayerManager/config.json', // 图层配置
        timeLine: '/ETimeline/config.json', // 时间轴配置
        legendManager: '/ELegend/config.json', // 图例配置
        interactions: '/interactions.js', // 开发者代码
      },
      interactions: {
        // 开发者代码相关
        // 新旧两个能提取用户开发者代码的关键字符串
        oldDefault:
          "subscribeEvent('allLayersLoaded',function(){unsubscribe(alllayerLoadedHandle);",
        newestDefault: "subscribeEvent('allLayersLoaded',function(){",
      },
    }
    var sceneIntegration = {
      // 场景整合相关常量
      init: 'scene_init', // 场景初始化的key
      destroy: 'scene_destroy', // 销毁场景的key
      closeWindow: 'close_map_window', //移除弹窗
      gisMessageKey: 'thsGis', // 标识是发给GIS的消息（如果不用可修改相关位置）
      mapLoadMessage: {
        // websocket连接后，通知大屏GIS已经准备好接收消息了
        type: 'runInteractive',
        data: [
          {
            shareCode: 'mapLoaded',
            runtimeValue: 'true',
          },
        ],
      },
      error: {
        // 相关错误提示
        initScene: '要加载的场景已存在或者场景地址不存在！',
        interactions: '开发者代码错误：',
        replaceJSONStr: 'JSON替换失败:',
      },
    }
    var topicEvents = {
      // 二维发布订阅的消息key集合
      layersUpdated: 'layers-updated', // 图层列表-复数图层添加/更新/移除完成
      customLayersUpdated: 'layers-updated-custom', // 自定义复数图层操作完成
    }
    var customWidgetType = {
      // 自定义微件的类型
      legend: 'legend', // 图例
      timeLine: 'time-line', // 时间轴
    }

    var allLayers = {} // 初始图层列表的图层
    var curScensePolygonLayers = [] // 要调整顺序的面图层数据，记得调整完清空
    var mapPolygonLayerLength = 0 // 当前地图面图层的数量
    var curSceneLayers = [] // 当前场景全部图层转为一级后的数组
    var isAdd = true // 第一次加载场景的时候，需要合并初始图层列表图层和场景图层，用来标识是否是第一次
    var initialLayer = [] // 初始地图所有图层id的数组，由开始时从 map._layers 获取
    // 用于替换场景配置文件的字符，适用于服务迁移时IP等改变、引用文件路径变更等
    // 因为在vue中也有替换字符的代码，所以这里的地址需要加上特定字符来保证不会被vue替换为新的地址（如果确定没有vue参与，可以不加特殊字符）
    var replaceResources = []
    var sceneList = [] // 场景对象集合
    var layers = [] // 所有的图层
    var sceneOb = null // 最新场景的配置
    var handlingScene = [] // 处理场景的命令缓冲区

    // 获取初始图层列表配置，用来和第一次加载的场景的图层合并配置
    // if (layerManager.layerMangerInstance && layerManager.layerMangerInstance.getLayersConfig) {
    //     var layerConfig = layerManager.layerMangerInstance.getLayersConfig();
    //     if (layerConfig && typeof layerConfig.layers === 'object') {
    //         allLayers = layerConfig.layers;
    //     }
    // }

    //根据shareCode获取接收消息参数数组中对应的参数值
    function getRuntimeValueByCode(socketMsgArray, shareCode) {
      if (socketMsgArray) {
        for (var i in socketMsgArray) {
          if (socketMsgArray[i].shareCode == shareCode) {
            return socketMsgArray[i].runtimeValue
          }
        }
      }
    }

    //!------------ 大屏消息处理 ------------!//
    /**
     * 在处理场景前，如果配置为自动还原，则先将地图还原后再处理场景
     */
    /**
     * 初始化webSocket连接
     * @param {string} clientCode 跨屏交互ID
     * @param {Function} receiveCallback 接受消息的回调
     * @param {Function} closeCallback 关闭连接的回调
     * @param {string} webSocketURL webSocket服务器地址
     * @description sceneCoordinate 为场景整合模块在webSocket中的ket
     */

    /*const thsMapSocket = ths.initSocket(
      clientCode,
      {
        sceneCoordinate(content) {
          content = JSON.parse(content.data).data
          // 先通过 { 初步判断是json格式
          if (content.indexOf('{') > -1) {
            // 和大屏人员确定过，给GIS发的消息中都会带有thsGis关键字，不是给gis发的消息，不处理（可以根据实际情况修改）
            const msg = JSON.parse(content)
            let sceneProArray = msg.data
            if (sceneProArray) {
              console.log('GIS主体应用开始处理消息：', sceneProArray)
              // 消息类型转换
              if (msg.type == 'setParameterVa1ue' && msg.data) {
                sceneProArray = []
                for (const key in msg.data) {
                  sceneProArray.push({
                    code: key,
                    shareCode: key,
                    defaultValue: msg.data[key],
                    runtimeValue: msg.data[key],
                  })
                }
              }
              // 公共参数设置
              for (var i in sceneProArray) {
                if (sceneProArray[i].shareCode == 'REGION_CODE') {
                  // 行政区代码设置
                  region_code = sceneProArray[i].runtimeValue
                  window.APIParams.REGION_CODE = region_code
                  area_code = ''
                } else if (sceneProArray[i].shareCode == 'SCENE_PARAMS') {
                  // 场景私有参数对象设置
                  SCENE_PARAMS = JSON.parse(sceneProArray[i].runtimeValue)
                } else if (
                  sceneProArray[i].shareCode == sceneIntegration.closeWindow
                ) {
                  // 移除弹窗
                  console.log('移除地图弹框...')
                  removeLayer(layerNames.centerLayer)
                  removeLayer(layerNames.pointLayer)
                  removeCustomLayer(layerNames.hightLightLayer)
                  removewPopupWindow()
                } else if (sceneProArray[i].shareCode == 'WSYSTEM_NAME') {
                  window.APIParams.WSYSTEM_NAME = sceneProArray[i].runtimeValue
                } else if (sceneProArray[i].shareCode == 'defaultTypeCode') {
                  window.APIParams.defaultTypeCode =
                    sceneProArray[i].runtimeValue
                } else if (sceneProArray[i].shareCode == 'WSYSTEM_CODE') {
                  window.APIParams.WSYSTEM_CODE = sceneProArray[i].runtimeValue
                } else if (sceneProArray[i].shareCode == 'ENTER_TRACE') {
                  ENTER_TRACE_LAYERS.ShowLayerByStandenterid(
                    sceneProArray[i].runtimeValue
                  )
                } else if (sceneProArray[i].shareCode == 'POINT_ZOOM') {
                  const pointXY = JSON.parse(sceneProArray[i].runtimeValue)
                  pointXY.push(0.02)
                  //zoomToExtent(pointXY, wkid);
                  TMap.goTo({
                    center: {
                      x: pointXY[0],
                      y: pointXY[1],
                    }, // 必填，定位点的经度、纬度
                    level: 9, // 可选，地图级别（和 factor 二选一）
                  })
                } else if (sceneProArray[i].shareCode == 'clearBuffer') {
                  //清楚综合查询缓冲图层
                  removeLayer(layerNames.pointLayer)
                  removeLayer(layerNames.bufferLayer)
                } else if (sceneProArray[i].shareCode == 'AREA_CODE') {
                  area_code = sceneProArray[i].runtimeValue
                  if (area_code) {
                    for (var j in sceneProArray) {
                      //如果区域代码不为空，且消息中行政区代码等于默认部署地行政区代码，则定位重点区域
                      if (
                        sceneProArray[j].shareCode == 'REGION_CODE' &&
                        sceneProArray[j].runtimeValue &&
                        sceneProArray[j].runtimeValue == thsDefaultRegionCode
                      ) {
                        AREA_TOOL.zoomToArea(area_code)
                        break
                      }
                    }
                  }
                } else if (
                  sceneProArray[i].shareCode == 'setLayersVisibility'
                ) {
                  //接收消息-设置图层显隐
                  const args = JSON.parse(sceneProArray[i].runtimeValue)

                  COMMON_LAYER_CONFIG.setLayersVisibleByLayers(args)
                  args.forEach((layer) => {
                    selected_layer[layer.layerName] = layer
                  })
                  //设置污染源点位图层级别
                  if (selected_layer['污染源点位']) {
                    reorderLayer('污染源点位', 99999)
                  }
                } else if (sceneProArray[i].shareCode == 'updateLayerData') {
                  //接收消息-刷新图层数据
                  const args = JSON.parse(sceneProArray[i].runtimeValue)
                  COMMON_LAYER_CONFIG.updateLayersVisibleByLayers(args)
                  args.forEach((layer) => {
                    selected_layer[layer.layerName] = layer
                  })
                  //设置污染源点位图层级别
                  if (selected_layer['污染源点位']) {
                    reorderLayer('污染源点位', 99999)
                  }
                } else if (sceneProArray[i].shareCode == 'menuId') {
                  //切换导航栏，清除当前图层列表图层
                  for (var layerName in selected_layer) {
                    //如果图层当前是显示，则移除图层
                    if (selected_layer[layerName].visible) {
                      removeLayer(layerName)
                      removeCustomLayer(layerName)
                    }
                  }
                  selected_layer = {}
                } else if (sceneProArray[i].shareCode == 'highlightPointType') {
                  removeLayer(layerNames.pointLayer)
                  removeCustomLayer(layerNames.hightLightLayer)
                  //溯源点位放大
                  sourceLayerUtils.drawHighlightPoint(
                    sceneProArray[i].runtimeValue
                  )
                } else if (sceneProArray[i].shareCode == 'drawSourcePoint') {
                  var result = JSON.parse(sceneProArray[i].runtimeValue)
                  //溯源点位
                  sourceLayerUtils.drawSourcePoint(result)
                  if (result.START_TIME) {
                    START_TIME = result.START_TIME
                    //添加时间轴
                    DW_AIR_TIMELINE.add(
                      result.START_TIME,
                      result.DATATYPE,
                      result.END_TIME
                    )
                  }
                } else if (sceneProArray[i].shareCode == 'gotoPoint') {
                  //点位定位高亮
                  gotoPoint(JSON.parse(sceneProArray[i].runtimeValue))
                } else if (sceneProArray[i].shareCode == 'closeTrace') {
                  //关闭溯源，隐藏时间轴
                  //DW_AIR_TIMELINE.setVisible(false);
                  START_TIME = ''

                  removeLayer(layerNames.pointLayer)
                  removeCustomLayer(layerNames.hightLightLayer)
                } else if (sceneProArray[i].shareCode == 'remove_ripple') {
                  //移除高亮点位图层
                  removeLayer(layerNames.pointLayer)
                  removeCustomLayer(layerNames.hightLightLayer)
                } else if (sceneProArray[i].shareCode == 'getIntoFeature') {
                  //空气站点击定位
                  console.info('空气站点击定位')
                  gotoPoint(JSON.parse(sceneProArray[i].runtimeValue).data)
                } else if (sceneProArray[i].shareCode == 'POINT_NAME') {
                  //接收消息-刷新图层数据
                  const args = sceneProArray[i].runtimeValue
                  if (args) {
                    airPointName = args
                  } else {
                    airPointName = ''
                  }
                  if (airPointTypes == '') {
                    airPointTypes = '0'
                  }
                  const layers = [
                    {
                      layerName: '空气站',
                      visible: true,
                      params: {
                        POINT_NAME: airPointName,
                        AIR_POINT_TYPES: airPointTypes,
                      },
                    },
                  ]
                  COMMON_LAYER_CONFIG.updateLayersVisibleByLayers(layers)
                  selected_layer['空气站'] = layers
                } else if (sceneProArray[i].shareCode == 'AIR_POINT_TYPES') {
                  //接收消息-刷新图层数据
                  const args = sceneProArray[i].runtimeValue
                  if (args) {
                    airPointTypes = args
                  }
                  const layers = [
                    {
                      layerName: '空气站',
                      visible: true,
                      params: {
                        POINT_NAME: airPointName,
                        AIR_POINT_TYPES: airPointTypes,
                      },
                    },
                  ]
                  COMMON_LAYER_CONFIG.updateLayersVisibleByLayers(layers)
                  selected_layer['空气站'] = layers
                }

                // 弹框的缩放至
                if (sceneProArray[i].type === 'goto') {
                  goto(sceneProArray[i].params)
                }
              }
              // 是否销毁场景
              const tempLastScene = SCENE_LAST
              // 上一个场景销毁定义
              const lastDestory = {
                messageType: 'scene_destroy',
                name: tempLastScene,
              }
              // 场景消息处理
              for (var i in sceneProArray) {
                if (
                  sceneProArray[i].shareCode ==
                  sceneIntegration.gisMessageKey &&
                  sceneProArray[i].runtimeValue
                ) {
                  // 单场景-场景初始化和销毁消息合一
                  const operations = JSON.parse(sceneProArray[i].runtimeValue)
                  // 场景操作信息，包含销毁和加载
                  var sceneOperation = {}
                  // 传过来的应该是个数组
                  if (isArray(operations)) {
                    //! -----场景加载和销毁-------!//
                    operations.forEach((pro) => {
                      if (pro.messageType === sceneIntegration.init) {
                        sceneOperation.init = pro
                        SCENE_LAST = pro.name
                      }
                      if (pro.messageType === sceneIntegration.destroy) {
                        sceneOperation.destroy = pro
                      }
                    })
                    // 如果上一个场景不为空，且当前消息有场景初始化消息，却没有销毁消息，则追加上一个场景销毁
                    if (
                      tempLastScene &&
                      sceneOperation.init &&
                      (!sceneOperation.destroy || !sceneOperation.destroy.name)
                    ) {
                      sceneOperation.destroy = lastDestory
                    }
                    // 将待处理操作放入命令缓冲区
                    handlingScene.push(sceneOperation)
                    // 因为处理场景的命令是执行完一个才会执行下一个，所以，在接收到消息并把消息放到命令缓冲区中后，
                    // 只有一个待执行命令的时候才会在这里开始处理命令，其他的时候会在  "layers-updated-custom" 订阅的回调中继续执行
                    if (handlingScene.length === 1) {
                      // 如果子场景默认类型与当前类型不一致，则将地图还原到默认位置，并且将类型设置为子场景类型
                      if (
                        SCENE_PARAMS.defaultTypeCode &&
                        SCENE_PARAMS.defaultTypeCode !=
                        window.APIParams.defaultTypeCode
                      ) {
                        toggleDefaultType(SCENE_PARAMS.defaultTypeCode)
                      }*/
    // 如果待处理场景需要自动还原位置则在还原位置事件结束后再处理场景，否则直接处理场景
    /*if (!SCENE_PARAMS.autoZoom) {
  // 开始处理场景
  handleScene(sceneOperation);
  } else {
  // 将地图还原到默认位置
  if (window.APIParams.defaultTypeCode == 'wsystem') {
  WSYSTEM_LAYERS.zoomToWsystem(window.APIParams.WSYSTEM_NAME);
  } else {
  zoomToRegion();
  }
  setTimeout(function(){},400)
  }*/
    /* handleScene(sceneOperation)
   }
 }
}
}
} else {
// 综合查询的交互
const messageTypes = {
addLayers: addIntegratedQueryLayerLayers,
getIntoFeature,
buffer,
setLayersData: setIntegratedQueryLayersData,
removeLayers: removeIntegratedQueryLayers,
}
const { type, params } = msg
if (type && messageTypes[type]) {
removewPopupWindow()
Object.keys(params).forEach((id) => {
 // 综合查询图层图形设置为点
 if (
   params[id] &&
   typeof params[id] === 'object' &&
   !Array.isArray(params[id])
 ) {
   params[id].geometryType = 'point'
 }
})
messageTypes[type](params)
}
}
}
},
},
null,
webSocketURL,
() => {
// 设置全局 webSocket 链接成功的状态
webSocketIsLinkSuccess = true
// 向大屏发送地图加载完成的消息，大屏收到后向地图发送要加和销毁什么场景
initialLayer = allInitLayers
// 如果这是 socket.io 也链接成功了，才能发地图加载完的消息
if (socketIOInstance.isLinkSuccess) {
sendMessage(sceneIntegration.mapLoadMessage, webSocketURL, clientCode)
}
}
)*/

    //!------------ 场景整合处理 ------------!//

    /**
     * 开始处理场景事件
     * @param {Object} sceneOperation 场景
     * @example
     * {
     *  destroy: {
     *    messageType: "scene_destroy", // 标识命名为销毁场景
     *    name: "water_yy", // 要销毁场景的唯一key
     *  },
     *  init: {
     *    messageType: "scene_init", // 标识命名为加载场景
     *    name: "air_quality", // 要加载场景的唯一key
     *    url: "http://10.100.245.102:8089/visualmap/#/MapViews?userName=xuckj4&appType=2D&appName=大气一张图", // 场景应用的预览地址
     *  }
     * }
     */
    function handleScene(sceneOperation) {
      if (sceneOperation) {
        // 销毁场景
        if (sceneOperation.destroy) {
          destroyScene(sceneOperation.destroy)
        }
        // 加载场景
        if (sceneOperation.init) {
          var searchSceneIndex = searchScene(sceneOperation.init)
          // 判断url是否存在，不存在，不加载
          // 如果场景已经存在，不重复加载
          if (sceneOperation.init.url && searchSceneIndex < 0) {
            loadScene(sceneOperation.init, searchSceneIndex)
          } else {
            // 要加载的场景已存在或者场景地址不存在
            console.log(sceneIntegration.error.initScene)
            // 删除当前待处理任务
            handlingScene.splice(0, 1)
          }
        }
        // 待处理任务减1，下个任务将在场景处理完开始
        // handlingScene.splice(0, 1);
      }
    }

    /**
     * 加载场景
     * @param sceneObj
     * @param searchSceneIndex
     */
    function loadScene(sceneObj, searchSceneIndex) {
      try {
        // 首先获取场景对应所有的配置文件
        getConfigOptions(
          sceneObj,
          function () {
            // 把多级图层转为一级，放到变量curSceneLayers中，为调整面图层顺序做准备
            processLayers(sceneOb.layerManager.layers)
            const scenelayers = [].concat(curSceneLayers)
            // 找出面图层
            handlePolygonLayer()
            // 合并场景图层和现有图层数据
            // layers = layers.concat(sceneOb.layerManager.layers);
            layers = sceneOb.layerManager.layers
            // 第一次加载场景的时候，把主体的图层信息也放到layers中
            /*if (isAdd) {
              layers = layers.concat(allLayers);
              isAdd = false;
          }*/
            // 把场景信息放到场景集合中
            sceneList.push(sceneOb)
            // 加载图层
            if (sceneOb.layerManager && sceneOb.layerManager.layers) {
              // 如果要加载的场景图层为空，直接发消息进入图层加载完的事件
              if (sceneOb.layerManager.layers.length === 0) {
                publishEvent(topicEvents.layersUpdated)
              } else {
                if (SCENE_PARAMS.controlLayerType == 'private') {
                  window.postMessage(
                    {
                      controlLayer: layers,
                      type: 'add',
                      layers: layers,
                      messageType: 'layerChanged',
                    },
                    '*'
                  )
                } else {
                  // 重置图层index，使用主体配置的图层index
                  scenelayers.forEach((layer) => {
                    if (layersInfo[layer.id]) {
                      layer.index = layersInfo[layer.id].index
                    }
                  })
                  publishEvent('updateLayer', {
                    // controlLayer: sceneOb.layerManager.layers, // 要加的图层
                    controlLayer: scenelayers, // 要加的图层
                    type: 'add', // 操作类型为加载
                    layers: [], // 加载完后，全部的图层
                  })
                }

                // TODO 目前需要这种方式才能同时更新图层和图层列表面板，后期可能会有变化
                // window.postMessage({
                //     controlLayer: sceneOb.layerManager.layers, // 要加的图层
                //     type: 'add', // 操作类型为加载
                //     layers: layers, // 加载完后，全部的图层
                //     messageType: "layerChanged"
                // },"*");
              }
            }
          },
          function () {
            // 配置文件全部请求失败
            // 主动结束当前待处理任务
            handlingScene.splice(0, 1)
            // 如果还有待处理任务，处理下一个
            handleNextSceneCommand()
          }
        )
      } catch (error) {
        // 加载场景配置文件有报错时，删除当前场景的待处理任务
        handlingScene.splice(0, 1)
        // 如果还有待处理任务，处理下一个
        handleNextSceneCommand()
      }
    }

    /**
     * 获取该场景的所有配置文件
     * @param {Function} sceneObj
     * @param {Function} callBack
     * @param {Function} errorCallback 请求文件全部请求失败的回调
     */
    function getConfigOptions(sceneObj, callBack, errorCallback) {
      // 要加载场景的预览地址
      var appUrl = sceneObj.url
      // 地图类型(2D/3D)
      var appType = getUrlParam(mapGoConstants.appType, appUrl)
      // 场景的用户名
      var userName = getUrlParam(mapGoConstants.userName, appUrl)
      // 场景应用标识
      var appID = getUrlParam(mapGoConstants.appID, appUrl)
      // 获取地址中端口的正则
      var hostNamePortReg = /.+:(\d{1,5})/
      // 端口
      var hostNamePort = appUrl.match(hostNamePortReg)
      // 场景配置文件根目录地址
      var appAddressUrl = hostNamePort[0] + mapGoConstants.middleUrl + appID
      // 场景图层列表配置文件完整地址
      var layerManager =
        appAddressUrl + mapGoConstants.configAddress.layerManager
      // 场景时间轴配置文件完整地址
      var timeline = appAddressUrl + mapGoConstants.configAddress.timeLine
      // 场景图例配置文件完整地址
      var legend = appAddressUrl + mapGoConstants.configAddress.legendManager
      // 场景开发者代码配置文件完整地址
      var interactions =
        appAddressUrl + mapGoConstants.configAddress.interactions
      // 请求配置文件（注意低版本浏览器不支持Promise,请自行引入兼容性代码）
      Promise.all([
        getData(layerManager),
        getData(timeline),
        getData(legend),
        getData(interactions),
      ])
        .then(function (values) {
          // 等所有文件请求完执行
          // 如果有替换的文本的需求
          if (replaceResources && replaceResources.length > 0) {
            for (var i = 0; i < replaceResources.length; i++) {
              sceneObj.layerManager = replaceStrInJSON(
                sceneObj.layerManager || values[0],
                new RegExp(replaceResources[i].replaceStr, 'g'),
                replaceResources[i].replacedStr
              )
              sceneObj.timeLine = replaceStrInJSON(
                sceneObj.timeLine || values[1],
                new RegExp(replaceResources[i].replaceStr, 'g'),
                replaceResources[i].replacedStr
              )
              sceneObj.legend = replaceStrInJSON(
                sceneObj.legend || values[2],
                new RegExp(replaceResources[i].replaceStr, 'g'),
                replaceResources[i].replacedStr
              )
              if (values[3].replace) {
                sceneObj.interactions = (
                  sceneObj.interactions || values[3]
                ).replace(
                  new RegExp(replaceResources[i].replaceStr, 'g'),
                  replaceResources[i].replacedStr
                )
              } else {
                sceneObj.interactions = sceneObj.interactions || values[3]
              }
              sceneOb = sceneObj
            }
          } else {
            sceneOb = sceneObj
            // 使用replaceStrInJSON的目的只要把配置的文本转为对象，保证是否有替换，变量都是一致的
            sceneOb.layerManager = replaceStrInJSON(values[0])
            sceneObj.timeLine = replaceStrInJSON(values[1])
            sceneObj.legend = replaceStrInJSON(values[2])
            sceneObj.interactions = values[3] // 开发者代码就应该是字符串
          }
          if (callBack) {
            callBack()
          }
        })
        .catch(function () {
          if (errorCallback) {
            errorCallback()
          }
        })
    }

    /**
     * 订阅图层列表-复数图层加载/更新/销毁完成
     * @desc 在场景整合中的作用主要是新场景图层列表加载完成后执行什么
     */
    subscribeEvent(topicEvents.layersUpdated, function () {
      // 为了和图层列表的事件进行区分
      publishEvent(topicEvents.customLayersUpdated)
    })

    /**
     * 图层加载完成或者销毁完成
     */
    subscribeEvent(topicEvents.customLayersUpdated, function () {
      if (handlingScene.length > 0) {
        // 只要走到这里，不管是加载场景还是销毁场景，当前任务就算是处理完了，所以需要去掉当前的任务
        handlingScene.splice(0, 1)
        // 更新自定义微件（时间轴和图例）
        widgetsUpdated()
        // 因为销毁场景的时候也会进这里，所有在执行的时候，要先判断sceneList中这个场景存在
        if (searchScene(sceneOb) > -1) {
          // 如果当前任务是加载场景，要在图层加载完后执行对应的开发者代码
          if (sceneOb.messageType === sceneIntegration.init) {
            // 执行开发者代码
            playScript(sceneOb)
            // 把面图层跳到点图层下面
            // movePolygonLayer();
          }
          // 如果还有待处理任务，将继续执行下一个任务
          handleNextSceneCommand()
        }
      }
    })

    /**
     * 处理下一个场景命令
     */
    function handleNextSceneCommand() {
      if (handlingScene.length > 0) {
        // 取出下一个任务（已处理任务的下一个，不是最新的）
        var sceneObj = handlingScene[0]
        // TODO 可能会出现连续几个任务有问题的情况
        // 获取要处理的场景在已有场景的索引（兼可判断场景是否存在）
        var searchSceneIndex = searchScene(sceneObj)
        // 处理场景任务
        handleScene(sceneObj, searchSceneIndex)
      }
    }

    /**
     * 单独销毁一个场景
     * @param {Object} destroySceneInfo 要销毁的场景信息
     * @example
     * {
     *  name: 要销毁场景的唯一标识
     * }
     */
    function destroyScene(destroySceneInfo) {
      if (destroySceneInfo.name && destroySceneInfo.name !== 'undefined') {
        // 获取该场景在场景集合中的索引
        var searchSceneIndex = searchScene(destroySceneInfo)
        // 场景存在即删除场景
        if (searchSceneIndex > -1) {
          // 向整个地图发出消息，告诉所有场景要销毁哪个场景了
          publishEvent(sceneIntegration.destroy, destroySceneInfo)
          // 根据场景集合中的场景图层配置，删除图层集合中的该场景的图层
          /*sceneList[searchSceneIndex].layerManager.layers.forEach(function(layer) {
              layers.forEach(function(allLayer, index) {
                  if (allLayer.name === layer.name) {
                      layers.splice(index, 1);
                  }
              })
          });*/
          // 根据场景信息，减小面图层相关变量
          reducePolygonLengthByScene(
            sceneList[searchSceneIndex].layerManager.layers
          )
          // TODO 多场景时，考虑让图层去移除图层
          // 删除除初始图层以外的所有图层
          onlyRetainInitLayers(initialLayer)
          // 在所有场景列表中删除该场景
          sceneList.splice(searchSceneIndex, 1)
          // 都先隐藏时间轴微件、置空图例微件
          setCustomWidgetVisible(customWidgetType.timeLine, false)
          addLegendToMap(null, [
            {
              options: [],
              defaultVisible: true,
              isDefaultOpen: false,
            },
          ])
        }
      }
    }

    /**
     * 处理当前场景的面图层
     * @description
     * 把当前场景的面图层筛选出来（主要为了多场景叠加的时候，新场景的面图层不能把老图层的点线图层盖住）
     */
    function handlePolygonLayer() {
      if (curSceneLayers.length) {
        // geojson面、feature 面 （未考虑image、wmts、wfs）
        for (var i = 0; i < curSceneLayers.length; i++) {
          if (
            (curSceneLayers[i].type === 'geojson' ||
              curSceneLayers[i].type === 'feature') &&
            curSceneLayers[i].geometryType === 'polygon'
          ) {
            curScensePolygonLayers.push({
              layerName: curSceneLayers[i].name,
              index: mapPolygonLayerLength + curScensePolygonLayers.length,
            })
          }
        }
        mapPolygonLayerLength += curScensePolygonLayers.length
      }
    }

    /**
     * 执行新场景的开发者代码
     * @param {Object} sceneObj 场景对象
     */
    function playScript(sceneObj) {
      // 把开发者代码中默认的代码去掉，只保留用户编写的
      var scriptSegment = handleScriptStr(sceneObj)
      try {
        eval(scriptSegment)
      } catch (e) {
        console.error('sceneIntegration.error.interactions')
        console.error(e)
        // console.log(sceneIntegration.error.interactions + e);
      }
    }

    /**
     * 处理开发者代码，去掉在这里不需要的代码
     * @param {Object} sceneObj 图层对象
     * @returns {string} 要执行的开发者代码
     */
    function handleScriptStr(sceneObj) {
      if (sceneObj.interactions && typeof sceneObj.interactions === 'string') {
        var code = sceneObj.interactions.split(
          mapGoConstants.interactions.oldDefault
        )[1]
        if (code) {
          code = code.slice(0, -50)
        } else {
          var code = sceneObj.interactions.split(
            mapGoConstants.interactions.newestDefault
          )[1]
          if (code) {
            code = code.slice(0, -4)
            code = code.slice(0, code.length - 1)
          }
        }
        return sceneObj.interactions
      }
    }

    /**
     * 根据场景信息，降低面图层的相关变量（移除场景时使用）
     * @param {object} layerConfig 图层配置
     */
    function reducePolygonLengthByScene(layerConfig) {
      // 三级变一级,统计当前图层
      processLayers(layerConfig)
      if (curSceneLayers.length) {
        // geojson面、feature 面 （未考虑image、wmts、wfs）
        for (var i = 0; i < curSceneLayers.length; i++) {
          if (
            (curSceneLayers[i].type === 'geojson' ||
              curSceneLayers[i].type === 'feature') &&
            curSceneLayers[i].geometryType === 'polygon'
          ) {
            mapPolygonLayerLength--
          }
        }
      }
      // 重置
      curScensePolygonLayers = []
      curSceneLayers = []
    }

    /**
     * 把当前场景的面图层跳到所有点位图层的下面
     * @description 新场景的面会在旧场景的面的上面
     */
    function movePolygonLayer() {
      if (curScensePolygonLayers.length) {
        for (var i = 0; i < curScensePolygonLayers.length; i++) {
          reorderLayer(
            curScensePolygonLayers[i].layerName,
            curScensePolygonLayers[i].index
          )
        }
      }
      // 调整完重置
      curScensePolygonLayers = []
      curSceneLayers = []
    }

    /**
     * 根据场景对象找出在场景列表中的索引
     * @param sceneObj 场景对象
     * @returns {number}
     */
    function searchScene(sceneObj) {
      return sceneList.findIndex(function (scene) {
        if (scene.name === sceneObj.name) {
          return true
        }
      })
    }

    /**
     * 自定义微件的更新（图例和时间轴）
     */
    function widgetsUpdated() {
      const { allLegend } = window.legend
      let tempLegend
      if (JSON.stringify(publicLegend) === '{}') {
        publicLegend = {
          defaultVisible: true,
          isDefaultOpen: false,
          name: '全部图例',
          options: [],
        }
        allLegend.forEach((legendItem) => {
          publicLegend.options = publicLegend.options.concat(legendItem.options)
        })
      } else if (allLegend[0].options.length > 0) {
        tempLegend = allLegend
      }
      // 主体图例
      let legendOptions = JSON.parse(JSON.stringify(publicLegend))
      if (tempLegend) {
        legendOptions = tempLegend
      }
      // 获取当前最新的场景数据
      const sceneNearest = sceneList[sceneList.length - 1]
      // 存在，根据数据更新图例和时间轴
      if (sceneNearest) {
        // 如果厂商在开发者中加的时间轴，需要自行设置时间轴显示
        if (sceneNearest.timeLine.length === 0) {
          setCustomWidgetVisible(customWidgetType.timeLine, false)
        } else {
          setCustomWidgetVisible(customWidgetType.timeLine, true)
          // 记载时间轴（只加载最新的时间轴）
          addTimeLineToMap(null, sceneNearest.timeLine)
        }

        // 遍历所有场景，综合所有场景的要显示的图例配置
        sceneList.forEach((scene, index) => {
          // 获取具体的图例配置
          const legendConfig = scene.legend
          // 找到默认显示的图层场景
          const defaultVisibleTrueConfig = legendConfig.find(
            (legend) => legend.defaultVisible
          )
          // 如果有默认显示的
          if (defaultVisibleTrueConfig) {
            // 合并图例内容
            legendOptions.options = legendOptions.options.concat(
              defaultVisibleTrueConfig.options
            )
            // 如果遍历到最后一个场景，图例是否显示，以及是否展开，以最后一个场景为准
            if (index === sceneList.length - 1) {
              legendOptions.defaultVisible =
                defaultVisibleTrueConfig.defaultVisible
              //legendOptions.isDefaultOpen = defaultVisibleTrueConfig.isDefaultOpen;
              legendOptions.isDefaultOpen = false
            }
          }
        })
        Object.keys(selected_layer).forEach((layerName) => {
          const layerLagend = legendOptions.options.find((item) => {
            return item.layerName === layerName
          })
          if (layerLagend) {
            layerLagend.visible = selected_layer[layerName].visible
          }
        })
        addLegendToMap(
          {
            position: {
              bottom: 20,
              right: 610,
            },
          },
          [legendOptions]
        )
      } else {
        // 不存在，隐藏时间轴，清空图例
        setCustomWidgetVisible(customWidgetType.timeLine, false)
        addLegendToMap(null, [
          {
            options: [],
            defaultVisible: true,
            isDefaultOpen: false,
          },
        ])
      }
    }

    /**
     * 移除场景的时候只保留初始图层
     * @param initialLayer 要保留的图层id
     */
    // TODO 当支持多场景叠加的时候，需要只去掉销毁场景的图层
    function onlyRetainInitLayers(initialLayer) {
      if (initialLayer) {
        // 获取当前地图中的所有图层
        var curAllLayers = TMap.getLayersByGeometryType()
        for (var i = 0; i < curAllLayers.length; i++) {
          if (initialLayer.indexOf(curAllLayers[i]) < 0) {
            // 当前地图中的图层不属于主场景的图层，则移除
            // 因为不好确定图层类型去使用适应的方法，所有都调一遍
            // 删除Echarts图层
            //removeEchartsLayer(curAllLayers[i], true);
            if (getLayer(curAllLayers[i])) {
              // 删除HTML图层
              //removeCustomLayer(curAllLayers[i]);
              //if (getLayer(curAllLayers[i])) {
              // 删除图层
              removeLayer(curAllLayers[i])
              //}
            }
          }
        }
      }
    }

    /**
     * 对JSON字符串或者对应执行字符替换
     * @param {(object|string)} config 要替换的字符串或者对象
     * @param {(Object|string)} replaceRegExp 正则对象（要替换的规则）
     * @param {string} replacedStr 要替换为的字符串
     * @return {Object}
     */
    function replaceStrInJSON(config, replaceStr, replacedStr) {
      var json = config
      if (json) {
        try {
          if (typeof json !== 'string') {
            json = JSON.stringify(json)
          }
          if (json.replace) {
            json = JSON.parse(json.replace(replaceStr, replacedStr))
          }
        } catch (error) {
          console.log(sceneIntegration.error.replaceJSONStr + error)
        }
      }
      return json
    }

    // 获取初始图层id数组
    // initialLayer = initialLayer.concat(Object.keys(map._layers));

    //!------------ 相关工具方法 ------------!//

    /**
     * 获取url中的特定参数的值
     * @param {string} name 特定参数（key）
     * @param {string} url http地址
     * @returns {string|null}
     */
    function getUrlParam(name, url) {
      var reg = new RegExp(name + '=([^&]*)') // 构造一个含有目标参数的正则表达式对象
      var r = url.substr(1).match(reg) // 匹配目标参数
      if (r != null) return unescape(r[1])
      return null // 返回参数值
    }

    /**
     * 转三级图层列表为一级
     * @param {Object} configs 图层配置
     * @description 把图层转为以及放到变量curSceneLayers中，为了后面统计面图层和调整面图层顺序做准备
     */
    function processLayers(configs) {
      if (configs) {
        for (var i = 0; i < configs.length; i++) {
          if (configs[i].children) {
            // 存在子节点，则当前节点为分类，而不是具体图层
            processLayers(configs[i].children)
          } else {
            curSceneLayers.push(configs[i])
          }
        }
      }
    }

    /**
     * 加载数据
     * @param {string} url 数据地址
     * @returns {Promise}
     */
    function getData(url) {
      // 如果需要对地址进行操作，请处理后在传入该函数
      return new Promise(function (resolve, reject) {
        fetch(encodeURI(url))
          .then(function (response) {
            return response.text()
          })
          .then(function (data) {
            resolve(data)
          })
          .catch(function (e) {
            resolve({})
          })
      })
    }

    /**
     * getIntoFeature  定位高亮弹框
     * @param {object} point
     * @example
     * const point = {
                    layerName: '测试', // 图层名称
                    data: {
                        standenterid:"001",
                        longitude:114,
                        latitude:26
                    }
                };
     */
    function getIntoFeature(point) {
      removeLayer(layerNames.pointLayer)
      //如果是面定位则调用面定位方法
      if (point.space_type == 'plane') {
        return getIntoFeature_polygon(layerNames.pointLayer, point)
      }
      const { layerName, data } = point
      let isShowSymbol = data.isShowSymbol == 'false' ? false : true

      // 高亮和弹框
      function hightLightAndShowWindow(event) {
        const { graphic } = event
        hightLightGraphics([graphic])
        // graphic._layer.id = layerName;
        var popup = TMap.getLayer(layerName).config.popup
        showLayerPopup(layerName, graphic, popup)
      }

      let symbol = {
        type: 'esriPMS',
        url: '../icons/svgs/默认.svg',
        width: isShowSymbol ? 15 : 1,
        height: isShowSymbol ? 15 : 1,
        xoffset: 0,
        yoffset: 0,
      }
      let pointjson = [
        {
          geometry: {
            x: Number(data.longitude),
            y: Number(data.latitude),
            spatialReference: {
              wkid: wkid,
            },
          },
          attributes: data,
          symbol,
        },
      ]
      const addPromise = addGraphic(
        layerNames.pointLayer,
        null,
        pointjson,
        {
          click: hightLightAndShowWindow,
        },
        true
      )
      addPromise.then(() => {
        //zoomToExtent([data.longitude, data.latitude, 0.02], wkid);
        TMap.goTo({
          center: {
            x: data.longitude,
            y: data.latitude,
          }, // 必填，定位点的经度、纬度
          level: 15, // 可选，地图级别（和 factor 二选一）
        })
        const graphics = getLayer(layerNames.pointLayer)
          ? getLayer(layerNames.pointLayer).features
          : []
        if (graphics.length > 0) {
          setTimeout(() => {
            hightLightAndShowWindow({
              graphic: graphics[0],
            })
          }, 500)
        }
      })
    }

    //综合查询面数据定位
    function getIntoFeature_polygon(layername, polygonData) {
      console.log('一张图主体-综合查询面定位...')
      var polygon = [
        {
          geometry: {
            //必填，构成面的结点坐标，根据结点顺序绘制面，所以一定要注意点顺序
            rings: polygonData.locationShape.coordinates,
            spatialReference: {
              wkid: wkid,
            }, //坐标系
          },
          attributes: {
            OBJECTID: 1,
            name: '综合查询面定位',
          },
          symbol: {
            //可选，默认渲染符号，即不在渲染区间的值使用此符号
            color: [0, 234, 255, 125], //必选，符号颜色
            outline: {
              //可选，符号边线设置
              color: [255, 255, 0], //必选，边线颜色
              width: 1, //必选，边线宽度
              type: 'esriSLS',
            },
            type: 'esriSFS', //必选，符号类型，此处是指面符号，点符号为："esriSMS"
            style: 'esriSFSSolid', //必选，填充样式
          },
        },
      ]

      // 高亮和弹框
      function hightLightAndShowWindow(event) {
        const graphic = {}
        graphic.attributes = polygonData.data
        graphic.geometry = event.mapPoint
        showLayerPopup(graphic, polygonData.layerName)
      }

      addGraphic(
        layername,
        null,
        polygon,
        {
          click: hightLightAndShowWindow,
        },
        true
      )
      setTimeout(() => {
        zoomToGraphics(getLayer(layername).features, 8, wkid)
      }, 500)
    }

    function gotoPoint(point) {
      removeLayer(layerNames.pointLayer)
      console.log('定位point的对象为' + point)
      let isShowSymbol = false
      let symbol = {
        type: 'esriPMS',
        url: '../icons/svgs/默认.svg',
        width: isShowSymbol ? 15 : 1,
        height: isShowSymbol ? 15 : 1,
        xoffset: 0,
        yoffset: 0,
      }
      let pointjson = [
        {
          geometry: {
            x: point.longitude,
            y: point.latitude,
            spatialReference: {
              wkid: wkid,
            },
          },
          attributes: point,
          symbol,
        },
      ]

      // 高亮和弹框
      function hightLightAndShowWindow(event) {
        const { graphic } = event
        hightLightGraphics([graphic])
        //var popup = layersInfo[layerName].popup
        //showLayerPopup(graphic, popup);
      }

      addGraphic(
        layerNames.pointLayer,
        null,
        pointjson,
        {
          click: hightLightAndShowWindow,
        },
        true
      )
      //zoomToExtent([point.longitude, point.latitude, 0.02], wkid);
      TMap.goTo({
        center: {
          x: point.longitude,
          y: point.latitude,
        }, // 必填，定位点的经度、纬度
        level: 15, // 可选，地图级别（和 factor 二选一）
      })
      const graphics = getLayer(layerNames.pointLayer)
        ? getLayer(layerNames.pointLayer).features
        : []
      if (graphics.length > 0) {
        setTimeout(() => {
          hightLightAndShowWindow({
            graphic: graphics[0],
          })
        }, 500)
      }
    }

    /**
     * filterADLayer 过滤行政区图层，包括行政区面和标注
     * @param {string} layerName  图层名
     * @param {string} attribute  属性字段名
     * @param {number} provinceCode  省的两位编码
     */
    function filterADLayer(layerName, attribute, provinceCode) {
      const graphics = getLayer(layerName) ? getLayer(layerName).features : []
      if (graphics.length) {
        graphics.forEach((graphic) => {
          const value = String(graphic.properties[attribute])
          if (value.substring(0, 2) == provinceCode) {
            graphic.show()
            if (graphic._show) {
              graphic._show()
            }
          } else {
            graphic.hide()
            if (graphic._hide) {
              graphic._hide()
            }
          }
        })
      }
    }

    // 处理行政区图层
    function handelADLayer(layerName) {
      if (layerName.indexOf('标注') > -1) {
        var interval1 = setInterval(() => {
          var graphics1 = getLayer(layerName).features
          if (graphics1.length) {
            clearInterval(interval1)
            filterADLayer(layerName, 'PROV_CODE', provinceCode)
          }
        }, 100)
      } else if (['省', '市', '区'].includes(layerName.substring(0, 1))) {
        var interval2 = setInterval(() => {
          var graphics2 = getLayer(layerName).features
          if (graphics2.length) {
            clearInterval(interval2)
            filterADLayer(layerName, 'XZQDM', provinceCode)
          }
        }, 100)
      }
    }

    //处理大气遥感网格、外地监测站点浓度-时间戳初始化时间参数问题
    function handleAirLayers(currentTime) {
      if (selected_layer && currentTime) {
        var updateLayers = []
        //获取溯源-外地监测站点浓度-图层
        if (
          selected_layer['外地监测站点浓度'] &&
          selected_layer['外地监测站点浓度'].visible
        ) {
          if (!selected_layer['外地监测站点浓度']['params']) {
            selected_layer['外地监测站点浓度']['params'] = {}
          }
          selected_layer['外地监测站点浓度']['params']['MONITOR_TIME'] =
            currentTime.substr(0, 13)
          updateLayers.push(selected_layer['外地监测站点浓度'])
        }
        //遥感网格-图层
        if (selected_layer['遥感网格'] && selected_layer['遥感网格'].visible) {
          if (!selected_layer['遥感网格']['params']) {
            selected_layer['遥感网格']['params'] = {}
          }
          selected_layer['遥感网格']['params']['MONITORTIME'] =
            currentTime.substr(0, 13)
          updateLayers.push(selected_layer['遥感网格'])
        }
        //更新溯源遥感网格、外地监测站点浓度图层信息
        COMMON_LAYER_CONFIG.updateLayersVisibleByLayers(updateLayers)
      }
    }

    /**
     * 通用图层工具对象,调用时需要先设置customLayers
     * @type {{}}
     */
    var COMMON_LAYERS_TOOLS = {
      customLayers: [], //当前图层
      /**
       * 通过图层编码获取图层
       * @param {String} layerCode 图层编码
       * @returns {*}
       */
      findLayerByCode: function (layerCode) {
        for (var i in this.customLayers) {
          if (this.customLayers[i].code == layerCode) {
            return this.customLayers[i]
          }
        }
      },
      /**
       * 通过图层类别获取图层
       * @param {String} layerType 图层类别
       * @returns {[]}
       */
      findLayerByType: function (layerType) {
        const tempLayers = []
        for (var i in this.customLayers) {
          if (this.customLayers[i].type.indexOf(layerType) > -1) {
            tempLayers.push(this.customLayers[i])
          }
        }
        return tempLayers
      },
      /**
       * 根据图层编码设置图层显示或隐藏
       * @param {String} layerCode 图层编码
       * @param {Boolean} isShow 是否显示
       * @param {Boolean} isPublishEvent 可选，是否更新图层，默认false。只改属性
       */
      setLayerVisibleByCode: function (layerCode, isShow, isPublishEvent) {
        const tempLayers = []
        let layer = this.findLayerByCode(layerCode)
        if (!layer) {
          console.log('GIS**图层' + layerCode + '不存在')
          return
        }
        if (isPublishEvent) {
          tempLayers.push({
            layerName: layer.name, // 图层名称
            visible: isShow,
          })
        } else {
          layer.visible = isShow
        }
        if (isPublishEvent) {
          publishEvent('change-layer-visibility', {
            layers: tempLayers,
          })
        }
      },
      /**
       * 根据类型设置图层的显隐：属于参数类型则显示，否则则隐藏
       * @param {*} layerType
       */
      updateLayerVisibleByType: function (layerType) {
        this.customLayers.forEach(function (layer) {
          layer.visible = layer.type === layerType
        })
      },
      /**
       * 根据图层类别设置图层显示或隐藏
       * @param {String} layerType 图层类别
       * @param {Boolean} isShow 是否显示
       * @param {Boolean} isPublishEvent 可选，是否更新图层，默认false。只改属性
       */
      setLayerVisibleByType: function (layerType, isShow, isPublishEvent) {
        const tempLayers = []
        this.findLayerByType(layerType).forEach(function (tempLayer) {
          if (isPublishEvent) {
            tempLayers.push({
              layerName: tempLayer.name, // 图层名称
              visible: isShow,
            })
          } else {
            tempLayer.visible = isShow
          }
        })
        if (isPublishEvent) {
          console.log('开始设置图层显隐：' + JSON.stringify(tempLayers))
          publishEvent('change-layer-visibility', {
            layers: tempLayers,
          })
        }
      },
      /**
       * 根据图层编码更新图层
       * @param {String} layerCode 图层编码
       * @param {Boolean} isShow 可选，是否显示，不设置时读取图层属性。
       */
      updateLayerByCode: function (layerCode, isShow) {
        let tempLayer = this.findLayerByCode(layerCode)
        let visible = tempLayer.visible
        if (isShow) {
          visible = isShow
        }
        var layerParam = {
          name: tempLayer.name, // 图层名称
          visible: visible,
          params: tempLayer.params,
        }
        if (tempLayer.load || tempLayer.callback) {
          layerParam = {
            name: tempLayer.name, // 图层名称
            visible: visible,
            params: tempLayer.params,
            options: {
              load: function () {
                if (tempLayer.load) {
                  registerLayerEvent(tempLayer.name, tempLayer.load)
                }
                if (tempLayer.callback) {
                  tempLayer.callback()
                }
              },
            },
          }
        }
        console.log('开始更新图层数据：' + JSON.stringify(tempLayer))
        console.log(
          tempLayer.name + '图层参数：' + JSON.stringify(tempLayer.params)
        )
        publishEvent('update-layer', [layerParam])
      },
      //根据图层编码更新图层
      updateLayerByCodes: function (layerCodes) {
        var tempLayers = []
        var tempLayers1 = []

        this.customLayers.forEach(function (tempLayer) {
          for (var i in layerCodes) {
            if (layerCodes[i] == tempLayer.code) {
              if (tempLayer.visible) {
                //图层更新并显示
                var layerParam = {
                  name: tempLayer.name, // 图层名称
                  visible: tempLayer.visible,
                  params: tempLayer.params,
                }
                if (tempLayer.load || tempLayer.callback) {
                  layerParam = {
                    name: tempLayer.name, // 图层名称
                    visible: tempLayer.visible,
                    params: tempLayer.params,
                    options: {
                      load: function () {
                        if (tempLayer.load) {
                          registerLayerEvent(tempLayer.name, tempLayer.load)
                        }
                        if (tempLayer.callback) {
                          tempLayer.callback()
                        }
                      },
                    },
                  }
                }
                tempLayers.push(layerParam)
              } else {
                //隐藏图层
                tempLayers1.push({
                  layerName: tempLayer.name, // 图层名称
                  visible: tempLayer.visible, // 更新完后该图层是否可见
                })
              }
            }
          }
        })

        publishEvent('update-layer', tempLayers)
        publishEvent('change-layer-visibility', {
          layers: tempLayers1,
        })
      },
      /**
       * 根据图层类别更新图层
       * @param {String} layerType 图层类别
       */
      updateLayerByType: function (layerType) {
        const tempLayers = []
        this.findLayerByType(layerType).forEach(function (tempLayer) {
          var layerParam = {
            name: tempLayer.name, // 图层名称
            visible: tempLayer.visible,
            params: tempLayer.params,
          }
          if (tempLayer.load || tempLayer.callback) {
            layerParam = {
              name: tempLayer.name, // 图层名称
              visible: tempLayer.visible,
              params: tempLayer.params,
              options: {
                load: function () {
                  if (tempLayer.load) {
                    /* 检测当前图层是否已存在同事件的同回调方法，如果存在的话，不反复注册事件 */
                    // 备份下事件                    
                    const tempEventObj = {
                      ...tempLayer.load
                    };
                    if (window.tmap) {
                      const layerInstance = window.tmap.getLayer(tempLayer.name);
                      if (layerInstance && layerInstance.events) {
                        // 部分事件类型和图层实际的事件类型不一致
                        const eventKeyRef = {
                          mousedown: "click",
                          mouseEnter: "mouse-move"
                        };
                        Object.entries(tempLayer.load).forEach(([eventKey, evenyFunc]) => {
                          let key = eventKeyRef[eventKey] || eventKey;
                          if (layerInstance.events[key]) {
                            layerInstance.events[key].forEach((eventObj) => {
                              if (eventObj && eventObj.callback === evenyFunc) {
                                delete tempEventObj[eventKey];
                              }
                            })
                          }
                        });
                      }
                    }

                    if (Object.keys(tempEventObj).length) {
                      registerLayerEvent(tempLayer.name, tempLayer.load)
                    }
                  }
                  if (tempLayer.callback) {
                    tempLayer.callback()
                  }
                },
              },
            }
          }
          tempLayers.push(layerParam)
        })
        publishEvent('update-layer', tempLayers)
      },
      /**
       * 更新当前场景设置的所有图层，是否显示根据图层属性设置
       */
      updateAllLayer: function () {
        const tempLayers = []
        this.customLayers.forEach(function (tempLayer) {
          var layerParam = {
            name: tempLayer.name, // 图层名称
            visible: tempLayer.visible,
            params: tempLayer.params,
          }
          if (tempLayer.load || tempLayer.callback) {
            layerParam = {
              name: tempLayer.name, // 图层名称
              visible: tempLayer.visible,
              params: tempLayer.params,
              options: {
                load: function () {
                  if (tempLayer.load) {
                    registerLayerEvent(tempLayer.name, tempLayer.load)
                  }
                  if (tempLayer.callback) {
                    tempLayer.callback()
                  }
                },
              },
            }
          }
          tempLayers.push(layerParam)
        })
        console.log('开始更新所有图层数据...')
        publishEvent('update-layer', tempLayers)
      },
      /**
       * 根据图层级别设置图片大小
       */
      changeRendererByLevel: function () {
        this.customLayers.forEach(function (tempLayer) {
          //更改唯一值渲染图片大小
          let oldRenderer = getLayerRender(tempLayer.name)
          if (oldRenderer && oldRenderer.infos) {
            //首次加载保存下初始值
            if (!tempLayer.rendererInfos) {
              tempLayer.rendererInfos = JSON.parse(
                JSON.stringify(oldRenderer.infos)
              )
            }
            var rendererInfo = {
              type: 'uniqueValue',
              field1: oldRenderer.attributeField,
              defaultSymbol: oldRenderer.defaultSymbol,
              uniqueValueInfos: [],
            }
            var mapLevel = map_level_tool.getConfigByCurrentLevel()
            rendererInfo.defaultSymbol.width = 23 * mapLevel.zoom
            rendererInfo.defaultSymbol.height = 26 * mapLevel.zoom
            for (var i in oldRenderer.infos) {
              oldRenderer.infos[i].symbol.width = 23 * mapLevel.zoom
              oldRenderer.infos[i].symbol.height = 26 * mapLevel.zoom
              rendererInfo.uniqueValueInfos.push(oldRenderer.infos[i])
            }

            applyRenderer(tempLayer.name, rendererInfo)
          }
        })
      },
      removeAllSceneLayer: function () {
        this.customLayers.forEach(function (layer) {
          removeCustomLayer(layer.name)
          removeLayer(layer.name)
        })
        removewPopupWindow()
      },
    }

    var COMMON_LAYER_CONFIG = {
      toCloneLayers: [],
      /**
       addSceneLayers 加载子场景图层
       @param {array} toCloneLayers 要克隆的图层
       @param {callback} layersLoaded 子场景所有图层加载完回调
       @example
       const toCloneLayers =
       [{
       layerName:['废水排放','固定源-废水排放'],
       visible:false
       legend:true
       },
       {
    layerName:['废气排放','固定源-废气排放'],
    visible:false
    legend:false
  }]
       */
      addSceneLayers: function (layersLoaded) {
        const toCloneLayersCount = this.toCloneLayers.length
        let clonedLayersCount = 0
        this.toCloneLayers.forEach((toCloneLayer) => {
          const {
            layerName: [sourceLayerName, targetLayerName],
            visible,
            legend,
          } = toCloneLayer
          const layerLoaded = function () {
            clonedLayersCount += 1
            if (clonedLayersCount === toCloneLayersCount) {
              // 所有图层加载完成
              layersLoaded()
            }
          }
          this.cloneLayer(sourceLayerName, targetLayerName, {
            visible,
            load: layerLoaded,
          })
        })
        if (legend) {
          this.cloneLayersLegend(this.toCloneLayers)
        }
      },

      /**
       cloneLayer 克隆图层
       @param {!string} sourceLayerName 源图层（被克隆图层）名
       @param {!string} targetLayerName 目标图层（克隆结果图层）名
       @param {object} options load属性为目标图层加载完的回调
       */
      cloneLayer: function (
        sourceLayerName,
        targetLayerName,
        { visible, load }
      ) {
        let layerConfig = TMap.getLayer(sourceLayerName).config
        if (layerConfig) {
          layerConfig = JSON.parse(JSON.stringify(layerConfig))
          layerConfig.layerID = targetLayerName
          layerConfig.name = targetLayerName
          layerConfig.visible = visible
          const { url, type } = layerConfig
          const options = layerConfig
          options.load = load
          addLayer(url, type, options)
        }
      },
      /**
       updateLayersVisibleByLayers 刷新图层或图层组数据
       @param {object} layers
       @example
       const layers = [{
       layerName:'污染源',
       visible: true,
       params:{
            'region_code' : '510300000000'
          }
       }]
       */
      updateLayersVisibleByLayers: function (layers) {
        const changeVisibleLayers = []
        const toUpdateLayers = []
        layers.forEach(({ layerName, visible, params }) => {
          if (visible) {
            toUpdateLayers.push({
              layerName,
              visible,
              params,
            })
          } else {
            changeVisibleLayers.push({
              layerName,
              visible,
            })
          }
        })
        publishEvent('update-layer', toUpdateLayers)
        publishEvent('change-layer-visibility', {
          layers: changeVisibleLayers,
        })
      },

      /**
       setLayersVisibleByLayers 设置图层或图层组显示或隐藏
       @param {object} layers
       @example
       const layers = [{
       layerName:'污染源',
       visible: true
       },{
          layerName:'固定源',
          visible: false
        }]
       */
      setLayersVisibleByLayers: function (layers) {
        const changeVisibleLayers = []
        const toUpdateLayers = []
        layers.forEach(({ layerName, visible }) => {
          //公共图层采用公共参数作为图层接口参数
          var params = window.APIParams
          if (visible) {
            toUpdateLayers.push({
              layerName,
              visible,
              params,
            })
          } else {
            changeVisibleLayers.push({
              layerName,
              visible,
            })
          }
        })
        publishEvent('update-layer', toUpdateLayers)
        publishEvent('change-layer-visibility', {
          layers: changeVisibleLayers,
        })
      },
      /**
       resetLayersData 重置图层数据（即更新图层）
       @param {array} layersInfo 要更新的图层
       @param {callback} layersUpdated 所有图层更新完回调
       @example
       const toCloneLayers =
       [{layerName:['废水排放','固定源-废水排放'] // [克隆前图层名称,克隆后图层名称]
       params: {
          monitorTime: '2020-03-06 10:00:00',
        },
       visible: true // 更新完后该图层的显隐性
       data: [], // 可选，没有数据一定不要传
       }]
       */
      resetLayersData: function (layersUpdated) {
        const toUpdateLayerCount = this.toCloneLayers.length // 要更新的图层个数
        let updatedLayerCount = 0 // 已经更新的图层数量
        this.toCloneLayers.forEach(
          ({ layerName: [cloneLayerName, name], params, visible, data }) => {
            if (!params) {
              return
            }
            const layerID = name
            let layerConfig = TMap.getLayer(cloneLayerName).config
            if (layerConfig) {
              layerConfig = JSON.parse(JSON.stringify(layerConfig))
              layerConfig.layerID = layerID
              layerConfig.name = layerID
              const { url, type } = layerConfig
              // 更新图层的数据源为 接口返回数据或者更新url参数
              const source = data || url
              if (visible !== undefined && visible !== null) {
                layerConfig.visible = visible
              }
              layerConfig.updateLayerParams = params
              layerConfig.updateEnd = () => {
                updatedLayerCount += 1
                if (updatedLayerCount === toUpdateLayerCount) {
                  // 所有图层更新完的回调
                  if (layersUpdated) {
                    layersUpdated()
                  }
                }
              }
              // 更新图层
              updateLayer(source, type, layerConfig)
            }
          }
        )
      },
      /**
       cloneLayersLegend 克隆子场景图层图例
       @param {array} toCloneLayers 要克隆图例的图层
       @example
       const toCloneLayers =
       [{
       layerName:['废水排放','固定源-废水排放'],
       visible:false
       },
       {
        layerName:['废气排放','固定源-废气排放'],
        visible:false
      }]
       */
      cloneLayersLegend: function () {
        if (window.legend && window.legend.currentLegend && window.legend.currentLegend.options) {
          window.legend.currentLegend.options = window.legend.currentLegend.options.filter(item => item !== null);
        }
        var legend =
          window.legend &&
          window.legend.currentLegend &&
          window.legend.currentLegend.options
        if (legend && legend.length) {
          const cloneLayerLegends = [];
          let isNeedUpdateLegend = false;
          this.toCloneLayers.forEach((toCloneLayer) => {
            const { isLegendClone } = toCloneLayer
            if (isLegendClone) {
              const {
                layerName: [sourceLayerName, targetLayerName],
                visible,
              } = toCloneLayer
              const targetLayerLegendIndex = legend.findIndex((item) => {
                return item.layerName === targetLayerName
              })
              if (targetLayerLegendIndex > -1) {
                isNeedUpdateLegend = true;
                legend[targetLayerLegendIndex].visible = visible
              } else {
                const layerLegend = legend.find((item) => {
                  return item.layerName === sourceLayerName
                })
                if (layerLegend) {
                  var cloneLayerLegend = JSON.parse(JSON.stringify(layerLegend))
                  cloneLayerLegend.visible = visible
                  layerLegend.layerName = targetLayerName
                  cloneLayerLegends.push(cloneLayerLegend)
                }
              }
            }
          })
          if (cloneLayerLegends.length || isNeedUpdateLegend) {
            legend = legend.concat(cloneLayerLegends)
            // 更新图例
            addLegendToMap(null, [window.legend.currentLegend])
          }
        }
      },
    }
  }
)
