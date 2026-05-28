/**配置信息********************************************************************************************************/
//@ sourceURL=生态环境-水环境-实时监控.js
//全局事件工具类
var EVENT_TOOL = {
  allEvent: {},
  addEvent: function (eventKey, event) {
    if (!this.allEvent[eventKey]) {
      this.allEvent[eventKey] = event;
    }
  },
  removeAllEvnet: function () {
    for (let key in this.allEvent) {
      this.allEvent[key].remove();
    }
  },
};
var pointcodeEstuary = '';
var pageParams = {
  sceneName: 'onemap_automoni',
  dayParamServiceId: '90e4dbffe295a3627146508180fd3611',
  hourParamServiceId: 'f6d8b19a9c1adf2d493f18b21a232c5d',
  countrolUnitSerice: 'b266f9d7c21a868d522e678110561a58',
  pointRiverSerice: '7e969178878ea828fe42a41bab7b1456', //查询断面关联的上游河流
  regionOrWsystem: window.APIParams.defaultTypeCode,
  hoursOrDays: 'hours',

  waterLevelType: 'waterLevel',
  defaultBaseMapId: '',
  imageBaseMapId: '',
  sourceLayerOrEmissLayer: 'sourceLayer', //当前污染源图层或者排放清单图层
  sourceFrom: 'river', //污染源溯源的数据来源，controlunit控制单元，river河流
  isTracing: false,
  serviceParams: {
    WSYSTEM_CODE: window.APIParams.WSYSTEM_CODE,
    REGION_CODE: window.APIParams.REGION_CODE,
    WSYSTEM_NAME: window.APIParams.WSYSTEM_NAME,
    AREA_CODE: area_code,
    ASSESSTYPE: 'monthly',
    CODE_CONTROLLEVEL: '',
    IS_CONNECT_SECTION: '',
    CODE_WQDATASOURCETYPE: 'surfaceWater',
    MONITORTIME_DAY: null,
    MONITORTIME_HOUR: null,
    POLLUTE_CODE: null,
    POINT_CODE: 'a97d85c7-7d1d-11e9-879a-4f2dae10f0c1',
    CODE_WATERQUALITYLEVELS: '1,2,3,4,5,6,0',
    DATA_FREQUENCY: '2',
    EVALUATE_TYPE: '',
    POINT_STATE: ''
  },
  customLayers: [
    {
      code: 'layer_city', // 图层自定义编码
      type: 'commonLayer',
      name: '市图层', // 图层名称
      visible: true,
    },
    {
      code: 'layer_county', // 图层自定义编码
      type: 'commonLayer',
      name: '区县图层', // 图层名称
      visible: true,
    },
    {
      code: 'townLayer', // 图层自定义编码
      type: 'commonLayer',
      name: '乡镇图层', // 图层名称
      visible: false,
    },
    {
      code: 'countryLayer', // 图层自定义编码
      type: 'commonLayer',
      name: '社区图层', // 图层名称
      visible: false,
    },
    {
      code: 'wsystemLayer', // 图层自定义编码
      type: 'commonLayer',
      name: '流域', // 图层名称
      visible: false,
    },
    {
      code: 'riverLayer', // 图层自定义编码
      type: 'echartsLayer,service',
      name: '水环境-实时监控-干流', // 图层名称
      visible: true,
    },
    {
      code: 'riverLayerLabel', // 图层自定义编码
      type: 'commonLayer',
      name: '干流标注', // 图层名称
      visible: true,
    },
    {
      code: 'zRiverLayer', // 图层自定义编码
      type: 'echartsLayer,service',
      name: '水环境-实时监控-支流', // 图层名称
      visible: false,
    },
    {
      code: 'zRiverLayerLabel', // 图层自定义编码
      type: 'commonLayer',
      name: '支流标注', // 图层名称
      visible: false,
    },
    {
      code: 'controlunit_1', // 图层自定义编码
      type: 'controlunit,commonLayer',
      name: '水环境-实时监控-一级控制单元', // 图层名称
      uniqueKey: 'UNIT_CODE',
      visible: false,
    },
    {
      code: 'controlunit_2', // 图层自定义编码
      type: 'controlunit,commonLayer',
      name: '水环境-实时监控-二级控制单元', // 图层名称
      uniqueKey: 'UNIT_CODE',
      visible: false,
    },
    {
      code: 'controlunit_3', // 图层自定义编码
      type: 'controlunit,commonLayer',
      name: '水环境-实时监控-三级控制单元', // 图层名称
      uniqueKey: 'UNIT_CODE',
      visible: false,
    },
    {
      code: 'emissLayer', // 图层自定义编码
      type: 'pointService,commonLayer',
      name: '水环境-实时监控-排放清单', // 图层名称
      layerName: ['水环境-地表水-排放清单', '水环境-实时监控-排放清单'],
      isLegendClone: true,
      visible: true,
      load: {
        mousedown: function (features) {
          var standenterid = features.feature.properties.STANDENTERID;
          var data = [
            {
              code: 'STANDENTERID',
              shareCode: 'STANDENTERID',
              defaultValue: standenterid,
              runtimeValue: standenterid,
            },
          ];
          sendMessage(data);
        },
      },
    },
    {
      code: 'sourceLayer', // 图层自定义编码
      type: 'pointService,commonLayer',
      name: '水环境-实时监控-污染源', // 图层名称
      layerName: ['水环境-地表水-污染源', '水环境-实时监控-污染源'],
      isLegendClone: true,
      visible: true,
      load: {
        mousedown: function (features) {
          var standenterid = features.feature.properties.STANDENTERID;
          queryGraphicsLayer(
            SCENE_CONFIG.findLayerByCode(pageParams.sourceLayerOrEmissLayer)
              .name,
            'STANDENTERID',
            standenterid,
            function (graphics) {
              if (graphics.length > 0) {
                handleSourceClick(graphics[0], false);
                RIVERFLOW_LINE.addPolluteLineShadow(graphics[0]);
              }
            }
          );
        },
      },
    },
    {
      code: 'outletLayer', // 图层自定义编码
      type: 'pointService,commonLayer',
      name: '水环境-实时监控-入河排污口', // 图层名称
      visible: true,
      load: {
        mousedown: function (features) {
          var outletId = features.feature.properties.OUTLET_ID;
          var data = [
            {
              code: 'OUTLET_ID',
              shareCode: 'OUTLET_ID',
              defaultValue: outletId,
              runtimeValue: outletId,
            },
          ];
          sendMessage(data);
        },
      },
    },
    {
      code: 'projLayer', // 图层自定义编码
      type: 'pointService,customLayer',
      name: '水环境-实时监控-重点工程', // 图层名称
      visible: true,
      load: {
        mousedown: function (features) {
          var projId = features.feature.properties.PROJ_ID;
          var data = [
            {
              code: 'PROJ_ID',
              shareCode: 'PROJ_ID',
              defaultValue: projId,
              runtimeValue: projId,
            },
          ];
          sendMessage(data);
        },
      },
    },
    {
      code: 'WaterFdZdzLayer', // 图层自定义编码
      type: 'service,customLayer',
      name: '河流分段-自动站', // 图层名称
      layerName: ['河流分段-自动站', '河流分段-自动站'],
      isLegendClone: true,
      visible: true,
    },
    {
      code: 'pointWaterLevelDayLayer', // 图层自定义编码
      type: 'customLayer,service',
      name: '水环境-实时监控-自动监测断面天数据', // 图层名称
      layerName: [
        '水环境-实时监控-自动监测断面天数据',
        '水环境-实时监控-自动监测断面天数据',
      ],
      isLegendClone: true,
      visible: false,
      load: {
        mousedown: function (features) {
          var pointCode = features.feature.properties.POINT_CODE;
          var data = [
            {
              code: 'POINT_CODE',
              shareCode: 'POINT_CODE',
              defaultValue: pointCode,
              runtimeValue: pointCode,
            },
          ];
          sendMessage(data);
        },
      },
    },
    {
      code: 'pointWaterLevelHourLayer', // 图层自定义编码
      type: 'customLayer,service',
      name: '水环境-实时监控-自动监测断面小时数据', // 图层名称
      layerName: [
        '水环境-实时监控-自动监测断面小时数据',
        '水环境-实时监控-自动监测断面小时数据',
      ],
      isLegendClone: true,
      visible: true,
      load: {
        mousedown: function (features) {
          var pointCode = features.feature.properties.POINT_CODE;
          var data = [
            {
              code: 'POINT_CODE',
              shareCode: 'POINT_CODE',
              defaultValue: pointCode,
              runtimeValue: pointCode,
            },
          ];
          sendMessage(data);
        },
      },
    },
    {
      code: 'pointWaterLevelAlarmLayer', // 图层自定义编码
      type: 'customLayer,service',
      name: '水环境-实时监控-自动监测断面报警图层', // 图层名称
      visible: true,
    },
    {
      code: 'tempAutomaticSection', // 图层自定义编码
      type: 'temp,customLayer',
      name: '水环境-实时监控-自动监测断面临时高亮图层', // 图层名称
      visible: false,
    },
    {
      code: 'tempOtherPointHighPoint', // 图层自定义编码
      type: 'temp,customLayer',
      name: '水环境-实时监控-其他点位临时高亮图层', // 图层名称
      visible: false,
    },
    {
      code: 'tempcontrolUnitHighLayer', // 图层自定义编码
      type: 'customLayer,notInList',
      name: '水环境-实时监控-控制单元高亮图层', // 图层名称
      visible: false,
    },
    {
      code: 'wsystemHighLayer', // 图层自定义编码
      type: 'customLayer,notInList',
      name: '临时流域高亮图层', // 图层名称
      visible: false,
    },
    {
      code: 'tempColorRiverLayer', // 图层自定义编码
      type: 'notInList',
      name: '临时河流颜色图层', // 图层名称
      visible: false,
    },
    {
      code: 'tempLineLayer', // 图层自定义编码
      type: 'notInList',
      name: '排放路径', // 图层名称
      visible: false,
    },
    {
      code: 'tempLineShadowLayer', // 图层自定义编码
      type: 'notInList',
      name: '水环境-实时监控-临时流向阴影图层', // 图层名称
      visible: false,
    },
    {
      code: 'sourceEstuaryPointLayer',
      type: 'pointService,commonLayer',
      name: '水环境-实时监控-溯源入河口点位',
      visible: false,
      layerName: [
        '水环境-地表水-溯源入河口点位',
        '水环境-实时监控-溯源入河口点位',
      ],
      isLegendClone: true,
      load: {
        mousedown: function (features) {
          //添加入河口阴影
          RIVERFLOW_LINE.addEstuaryLineShadow(features);
        },
      },
    },
  ],
  showOrHideLayers: {
    hours: {
      show: ['pointWaterLevelHourLayer'],
      hide: ['pointWaterLevelDayLayer'],
    },
    days: {
      show: ['pointWaterLevelDayLayer'],
      hide: ['pointWaterLevelHourLayer'],
    },
    region: {
      show: ['layer_city', 'layer_county', 'townLayer', 'countryLayer'],
      hide: [
        'wsystemLayer',
        'wsystemHighLayer',
        'outletLayer',
        'sourceLayer',
        'emissLayer',
        'projLayer',
        'tempcontrolUnitHighLayer',
        'tempColorRiverLayer',
        'tempLineLayer',
        'tempLineShadowLayer',
        'sourceEstuaryPointLayer',
        'tempAutomaticSection',
        'tempOtherPointHighPoint',
      ],
    },
    region_details: {
      show: [],
      hide: [
        'wsystemLayer',
        'wsystemHighLayer',
        'outletLayer',
        'sourceLayer',
        'emissLayer',
        'projLayer',
        'tempcontrolUnitHighLayer',
        'tempColorRiverLayer',
        'tempLineLayer',
        'tempLineShadowLayer',
        'sourceEstuaryPointLayer',
        'tempAutomaticSection',
        'tempOtherPointHighPoint',
      ],
    },
    wsystem: {
      show: ['wsystemLayer'],
      hide: [
        'layer_city',
        'layer_county',
        'townLayer',
        'countryLayer',
        'outletLayer',
        'sourceLayer',
        'emissLayer',
        'projLayer',
        'tempcontrolUnitHighLayer',
        'tempColorRiverLayer',
        'tempLineLayer',
        'tempLineShadowLayer',
        'sourceEstuaryPointLayer',
        'tempAutomaticSection',
        'tempOtherPointHighPoint',
      ],
    },
    wsystem_details: {
      show: ['wsystemLayer'],
      hide: [
        'layer_city',
        'layer_county',
        'townLayer',
        'countryLayer',
        'outletLayer',
        'sourceLayer',
        'emissLayer',
        'projLayer',
        'tempcontrolUnitHighLayer',
        'tempColorRiverLayer',
        'tempLineLayer',
        'tempLineShadowLayer',
        'sourceEstuaryPointLayer',
        'tempAutomaticSection',
        'tempOtherPointHighPoint',
      ],
    },
    traceSource: {
      //sourceLayer必须放第一个
      show: [
        'sourceLayer',
        'zRiverLayer',
        'tempcontrolUnitHighLayer',
        'sourceEstuaryPointLayer',
        'tempLineLayer',
        'tempColorRiverLayer',
        'tempLineShadowLayer',
      ],
      hide: [],
    },
    point: {
      show: [],
      hide: [
        'outletLayer',
        'sourceLayer',
        'projLayer',
        'tempcontrolUnitHighLayer',
        'tempLineLayer',
        'tempColorRiverLayer',
        'tempLineShadowLayer',
        'emissLayer',
        'sourceEstuaryPointLayer',
      ],
    },
    source: {
      show: [],
      hide: ['tempcontrolUnitHighLayer', 'wsystemHighLayer', 'wsystemLayer'],
    },
    closePointTrace: {
      show: [],
      hide: [
        'outletLayer',
        'sourceLayer',
        'projLayer',
        'tempcontrolUnitHighLayer',
        'tempLineLayer',
        'tempLineShadowLayer',
        'emissLayer',
        'tempColorRiverLayer',
        'sourceEstuaryPointLayer',
        'tempAutomaticSection',
        'tempOtherPointHighPoint',
      ],
    },
  },
  clickSectionPoint: {}, //当前点击的断面
};

COMMON_LAYER_CONFIG.toCloneLayers = pageParams.customLayers;
COMMON_LAYER_CONFIG.cloneLayersLegend();

// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href);
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555';
const socketPath = windowUrlParams['socketPath'];

// socket 的地址
const socketUrl =
  windowUrlParams['socketUrl'] || 'https://stfs.sthj.fs.gdgov.cn/socketPath';

const socketInstance = Tool.initSocket({
  type: 'socketIO',
  customCode: wsRoomId,
  webSocketURL: socketUrl,
  receiveCallback: (websocketMessage) => {
    if (
      websocketMessage &&
      websocketMessage.type &&
      websocketMessage.type.toLowerCase() === 'runinteractive' &&
      websocketMessage.data
    ) {
      var msgs = websocketMessage.data;
      handleMessage(msgs);
    } else {
      handleNewMessage(websocketMessage);
    }
  },
  socketOptions: {
    path: socketPath,
  },
  callback: () => {
    /* socketInstance.sendMessage({
      type: 'mapLoaded',//消息名称
      data: true//消息参数
    }) */
  },
});



Layer.registerEvent('河流分段-自动站', {
  click: function (e) {
    socketInstance.sendMessage({
      type: 'showLegoDialog',
      data: {
        dialogName: 'waterDialogFractureComponent',
        dialogParams: {
          dialogType: pageParams.hoursOrDays == 'hours' ? 'autoHour' : 'autoDay',
          monitorTime: pageParams.serviceParams.MONITORTIME,
          assessType: 'monthly',
          pointCode: e.feature.properties.POINT_CODE,
          showName: e.feature.properties.HCMC + '-' + e.feature.properties.ZDMC,
          showSource: false, // 显示溯源，默认不传不显示   
        }
      }
    })
  }
}, function (handles) {
  if (handles) {
  }
});

/**公共方法********************************************************************************************************/
var infowindowStyleStr2 =
  '<style>.esriPopupWrapper{box-shadow:none !important;}.esriPopup .outerPointer.left{margin-top: -5px !important;}' +
  '.sizer.content{height: 450px !important} .outerPointer{border: 0.2px solid;left: 10px !important;box-shadow:none !important;' +
  '-webkit-box-shadow:none !important;border-color: transparent transparent rgba(0,255,255,0.5) rgba(0,255,255,0.5);' +
  'background-color: rgba(5,20,85,1) !important;} .titlePane{display:none;}.contentPane{max-height: 10000px !important;' +
  'overflow:visible !important;padding:0px !important;background-color:transparent !important}' +
  '.esriPopup{padding:0px !important;background-color:rgb(0,2,124) !important}.actionsPane{background-color:transparent !important}' +
  '.esriPopup .maximize{display: none !important}</style>';
/**
 *
 * @param {点位对象} point
 * @param {url地址} _url
 * @param {弹框宽度px} _width
 * @param {弹框高度px} _height
 */
function addPointInfoWindowToMap(point, _url, _width, _height, _layerName) {
  if (_url.indexOf('vsessionid') <= -1) {
    _url = _url + '&vsessionid=' + vsessionid;
  }
  // 显示弹框
  var option = {
    title: '', // 标题内容(这时标题和内容都不支持字段${field})
    url: _url, // iframe的地址
    width: _width, // 弹窗的高度
    height: _height, // 弹窗的宽度
    iframeWidth: _width, // iframe的宽度
    iframeHeight: _height, // iframe的高度
    customStyle: infowindowStyleStr2, // 自定义弹窗样式
  };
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
      point.geometry.x,
      point.geometry.y,
      {
        wkid: point.geometry.spatialReference.wkid, //空间参考wkid
        width: option.width,
        height: option.height,
        layer: _layerName,
      }
    );
  }, 500);
}
for (var i = 0; i < pageParams.customLayers.length; i++) {
  if (
    pageParams.customLayers[i].type.indexOf('service') > -1 ||
    pageParams.customLayers[i].type.indexOf('pointService') > -1
  ) {
    pageParams.customLayers[i].params = pageParams.serviceParams;
  }
}
//业务图层配置定义
var SCENE_CONFIG = $.extend({}, COMMON_LAYERS_TOOLS, {
  customLayers: pageParams.customLayers,
  showOrHideLayers: pageParams.showOrHideLayers,
  setLayerVisibilityByAction: function (actionCode, isShow) {
    var tempLayers = [];
    var showLayers = this.showOrHideLayers[actionCode].show;
    for (var i in showLayers) {
      if (this.findLayerByCode(showLayers[i]).type.indexOf('notInList') > -1) {
        setLayerVisibility(this.findLayerByCode(showLayers[i]).name, true);
        continue;
      }
      tempLayers.push({
        layerName: this.findLayerByCode(showLayers[i]).name, // 图层名称
        visible: true,
      });
      this.findLayerByCode(showLayers[i]).visible = true;
    }
    var hideLayers = this.showOrHideLayers[actionCode].hide;
    for (var i in hideLayers) {
      if (this.findLayerByCode(hideLayers[i]).type.indexOf('notInList') > -1) {
        setLayerVisibility(this.findLayerByCode(hideLayers[i]).name, false);
        continue;
      }
      tempLayers.push({
        layerName: this.findLayerByCode(hideLayers[i]).name, // 图层名称
        visible: false,
      });
      this.findLayerByCode(hideLayers[i]).visible = false;
    }
    publishEvent('change-layer-visibility', {
      layers: tempLayers,
    });
  },
  setLayerVisibilityNotInlistByAction: function (actionCode, isShow) {
    var tempLayers = [];
    var showLayers = this.showOrHideLayers[actionCode].show;
    for (var i in showLayers) {
      setLayerVisibility(this.findLayerByCode(showLayers[i]).name, true);
      this.findLayerByCode(showLayers[i]).visible = true;
    }
    var hideLayers = this.showOrHideLayers[actionCode].hide;
    for (var i in hideLayers) {
      setLayerVisibility(this.findLayerByCode(showLayers[i]).name, false);
      this.findLayerByCode(hideLayers[i]).visible = false;
    }
  },
  removeAllTempLayer: function () {
    this.customLayers.forEach(function (layer) {
      if (layer.type.indexOf('temp') > -1) {
        if (layer.type.indexOf('customLayer') > -1) {
          removeCustomLayer(layer.name);
        } else if (layer.type.indexOf('commonLayer') > -1) {
          removeLayer(layer.name);
        } else if (layer.type.indexOf('echartsLayer') > -1) {
          removeEchartsLayer(layer.name, true);
        }
      }
    });
  },
  removeAllSceneLayer: function () {
    this.customLayers.forEach(function (layer) {
      var basic_layers = [
        'wsystemLayer',
        'riverLayerLabel',
        'zRiverLayerLabel',
        'provinceLayer',
        'layer_city',
        'layer_county',
        'townLayer',
        'countryLayer',
      ];
      if (basic_layers.includes(layer.code)) {
        //基础图层隐藏,不删除
        setLayerVisibility(layer.name, false);
      } else {
        removeLayer(layer.name);
      }
    });
    removewPopupWindow();
  },
  refreshDayPointServiceLayer: function () {
    var _this = this;
    //更新天数据
    if (!pageParams.serviceParams.MONITORTIME_DAY) {
      $.ajax({
        url:
          serviceURL +
          '/serviceinterface/search/run.action?token=dcp&interfaceId=' +
          pageParams.dayParamServiceId,
        data: {
          REGION_CODE: thsDefaultRegionCode,
          CODE_WQDATASOURCETYPE: pageParams.serviceParams.CODE_WQDATASOURCETYPE,
          AREA_CODE: pageParams.serviceParams.AREA_CODE,
        },
        type: 'post',
        async: false,
        cache: false,
        dataType: 'json',
        success: function (returnJson) {
          pageParams.serviceParams.MONITORTIME_DAY =
            returnJson.data.MONITORTIME;
        },
      });
    }
    pageParams.serviceParams.DATA_FREQUENCY = '2';
    pageParams.serviceParams.MONITORTIME =
      pageParams.serviceParams.MONITORTIME_DAY;
    _this.updateLayerByCode('pointWaterLevelDayLayer');
    SCENE_CONFIG.updateLayerByCode('pointWaterLevelAlarmLayer');
    _this.updateLayerByCode('WaterFdZdzLayer');
  },
  refreshHourPointServiceLayer: function () {
    var _this = this;
    //更新小时数据
    if (!pageParams.serviceParams.MONITORTIME_HOUR) {
      $.ajax({
        url:
          serviceURL +
          '/serviceinterface/search/run.action?token=dcp&interfaceId=' +
          pageParams.hourParamServiceId,
        data: {
          REGION_CODE: thsDefaultRegionCode,
          CODE_WQDATASOURCETYPE: pageParams.serviceParams.CODE_WQDATASOURCETYPE,
          AREA_CODE: pageParams.serviceParams.AREA_CODE,
        },
        type: 'post',
        async: false,
        cache: false,
        dataType: 'json',
        success: function (returnJson) {
          pageParams.serviceParams.MONITORTIME_HOUR =
            returnJson.data.MONITORTIME;
        },
      });
    }
    pageParams.serviceParams.MONITORTIME =
      pageParams.serviceParams.MONITORTIME_HOUR;
    pageParams.serviceParams.DATA_FREQUENCY = '1';
    _this.updateLayerByCode('pointWaterLevelHourLayer');
    SCENE_CONFIG.updateLayerByCode('pointWaterLevelAlarmLayer');
    _this.updateLayerByCode('WaterFdZdzLayer');
  },
  refreshAllServiceLayer: function () {
    this.updateLayerByType('service');
  },
  isRegionDetail: function () {
    return pageParams.serviceParams.REGION_CODE != thsDefaultRegionCode;
  },
  isWsystemDetail: function () {
    return (
      pageParams.serviceParams.WSYSTEM_NAME &&
      pageParams.serviceParams.WSYSTEM_NAME != '全部'
    );
  },
});

//GIS地图发送的消息类型统一为setParameterValue,避免自己发送的消息自己接收
function sendMessage(params) {
  socketInstance.sendMessage({
    type: 'runInteractive',
    data: params,
  });
  /* var json = {
    "id": "9afe593ab2581529e72bbe8408426fa5",
    "type": "runInteractive",
    "data": params
  }
  $.ajax({
    url: webSocketURL + "/interact/" + clientCode + "/message",
    type: "POST",
    data: { message: JSON.stringify(json) },
    async: true,
    cache: false,
    success: function (returnJson) {
      console.log('GIS客户端成功发出了消息');
    }
  }); */
}
function addMessageEventListener(messageCallback) {
  //添加postMessage事件监听
  window.addEventListener('message', function (event) {
    var message = event.data;
    if (
      message.type &&
      message.type.toLowerCase() === 'runinteractive' &&
      message.data
    ) {
      messageCallback(message.data);
    }
  });
  //添加websocket消息
  /* ths.initSocket(clientCode, {
    [pageParams.sceneName]: function (websocketMessage) {
      var messageStr = JSON.parse(websocketMessage.data).data; // 这句话加上后可以保持和原来一样
      var message = JSON.parse(messageStr);
      if (message.type && message.type.toLowerCase() === "runinteractive" && message.data) {
        var msgs = message.data;
        messageCallback(msgs);
      }
    }
  }, null, webSocketURL); */
}
/**初始化逻辑********************************************************************************************************/
executeInteractionsCode();
/**
 * 交互代码核心逻辑
 */
function executeInteractionsCode() {
  //添加消息监听
  addMessageEventListener(function (message) {
    handleMessage(message);
  });
  //关联污染源还是排放清单
  if (SCENE_PARAMS.tracingType == 'emission') {
    pageParams.sourceLayerOrEmissLayer = 'emissLayer';
    pageParams.showOrHideLayers.traceSource.show[0] = 'emissLayer';
  } else {
    pageParams.sourceLayerOrEmissLayer = 'sourceLayer';
    pageParams.showOrHideLayers.traceSource.show[0] = 'sourceLayer';
  }
  if (pageParams.regionOrWsystem == 'area') {
    pageParams.regionOrWsystem = 'region';
  }
  //SCENE_CONFIG.refreshAllServiceLayer();
  if (pageParams.regionOrWsystem == 'region') {
    //定位行政区
    if (SCENE_CONFIG.isRegionDetail()) {
      SCENE_CONFIG.setLayerVisibilityByAction('region_details');
    } else {
      SCENE_CONFIG.setLayerVisibilityByAction('region');
    }
    REGION_LAYERS.setLayerVisibilityByRegionCode(
      pageParams.serviceParams.REGION_CODE
    );
    //根据行政区显示标注
    REGION_MARK_LAYERS.showMarkByRegionCode(
      pageParams.serviceParams.REGION_CODE
    );
  } else {
    REGION_MARK_LAYERS.removeAllMarks();
    if (SCENE_CONFIG.isWsystemDetail()) {
      SCENE_CONFIG.setLayerVisibilityByAction('wsystem_details');
    } else {
      SCENE_CONFIG.setLayerVisibilityByAction('wsystem');
    }
    WSYSTEM_LAYERS.setLayerVisibilityByWsystemCode(
      pageParams.serviceParams.WSYSTEM_NAME
    );
  }
  //刷新接口图层
  if (pageParams.hoursOrDays == 'days') {
    SCENE_CONFIG.refreshDayPointServiceLayer();
  } else {
    SCENE_CONFIG.refreshHourPointServiceLayer();
  }

  //订阅事件
  subscribeEvents();

  // 发送行政区改变消息，让镇街图层初始可以正常显示
  Tool.publishEvent('update-layercomponent-common-params', {
    REGION_CODE: pageParams.serviceParams.REGION_CODE,
    selected: "REGION_CODE"
  })
}

/**事件订阅********************************************************************************************************/
/**
 * 订阅事件
 */
function subscribeEvents() {
  //地图的缩放级别
  mapZoomEnd(
    function (evt) {
      //地图放大缩小回调函数
      if (SCENE_LAST != 'onemap_automoni') {
        return;
      }
      console.log('当前地图缩放级为：' + evt.level);
      var actionCode = null;
      if (evt.level < REGION_LAYERS.initLevel + 2) {
        SCENE_CONFIG.setLayerVisibleByCode('zRiverLayer', false, true);
      } else {
        SCENE_CONFIG.setLayerVisibleByCode('zRiverLayer', true, true);
      }
      if (pageParams.isTracing) {
        if (!pageParams.tracePointLevel) {
          pageParams.tracePointLevel = getLevel();
        }
        if (
          pageParams.sourceFrom == 'controlUnit' &&
          evt.level > pageParams.tracePointLevel
        ) {
          actionCode = 'source';
        } else {
          actionCode = 'traceSource';
        }
      } else {
        if (evt.level <= REGION_LAYERS.initLevel) {
          if (pageParams.regionOrWsystem == 'wsystem') {
            actionCode = 'wsystem';
          } else if (pageParams.regionOrWsystem == 'region') {
            actionCode = 'region';
          }
        }
      }
      if (actionCode) {
        SCENE_CONFIG.setLayerVisibilityByAction(actionCode);
      }
      if (pageParams.regionOrWsystem == 'region') {
        //根据行政区显示标注
        REGION_MARK_LAYERS.showMarkByRegionCode(
          pageParams.serviceParams.REGION_CODE
        );
      }
    },
    (event) => {
      EVENT_TOOL.addEvent('mapZoomEvent', event);
    }
  );
}

/**消息订阅********************************************************************************************************/
/**
 *处理消息
 */
function handleMessage(message) {
  console.log('水环境-实时监控-开始处理消息...');
  var pointCode = null;
  var actionCode = null;
  var isRefreshLayer = false;
  var refreshPointServiceLayer = false;
  var refreshSourceFlowLayer = false;
  var regionCode = null;
  var wsystemName = null;
  var wsystemCode = null;
  var waterLevelType = null;
  var closeWindowCode = null;
  var outletId = null;
  var projId = null;
  var standenterid = null;
  var traceSource = null;
  var closePointTrace = null;
  message.forEach(function (msg) {
    switch (msg.shareCode) {
      case 'hoursOrDays':
        pageParams.hoursOrDays = msg.runtimeValue;
        actionCode = msg.runtimeValue;
        if (pageParams.hoursOrDays == 'hours') {
          pageParams.serviceParams.DATA_FREQUENCY = '1';
          pageParams.serviceParams.MONITORTIME_DAY = null;
          pageParams.serviceParams.CODE_CONTROLLEVEL = '';
          pageParams.serviceParams.CODE_WQDATASOURCETYPE = 'surfaceWater';
        } else if (pageParams.hoursOrDays == 'days') {
          pageParams.serviceParams.DATA_FREQUENCY = '2';
          pageParams.serviceParams.MONITORTIME_HOUR = null;
          pageParams.serviceParams.CODE_CONTROLLEVEL = '';
          pageParams.serviceParams.CODE_WQDATASOURCETYPE = 'surfaceWater';
        }
        isRefreshLayer = true;
        break;
      case 'defaultTypeCode':
        pageParams.regionOrWsystem = msg.runtimeValue;
        if (pageParams.regionOrWsystem == 'area') {
          pageParams.regionOrWsystem = 'region';
        }
        actionCode = pageParams.regionOrWsystem;
        if (pageParams.regionOrWsystem == 'region') {
          pageParams.serviceParams.WSYSTEM_CODE = '';
        }
        break;
      case 'waterLevelType':
        pageParams.waterLevelType = msg.runtimeValue;
        waterLevelType = msg.runtimeValue;
        break;
      case 'gis_indicator':
        var waterLevelJson = JSON.parse(msg.runtimeValue.replace(/\'/g, '"'));
        waterLevelType = waterLevelJson.waterLevelType;
        pageParams.waterLevelType = waterLevelType;
        if (waterLevelType == 'pollute') {
          pageParams.serviceParams.POLLUTE_CODE = waterLevelJson.polluteCode;
        }
        break;
      case 'polluteCode':
        pageParams.serviceParams.POLLUTE_CODE = msg.runtimeValue;
        break;
      case 'POINT_CODE':
        pointCode = msg.runtimeValue;
        pointcodeEstuary = msg.runtimeValue;
        if (pointCode != pageParams.serviceParams.POINT_CODE) {
          actionCode = 'point';
          refreshPointServiceLayer = true;
          closePointTracePanel();
        }
        pageParams.serviceParams.POINT_CODE = pointCode;
        break;
      case 'CODE_CONTROLLEVEL':
        pageParams.serviceParams.CODE_CONTROLLEVEL = msg.runtimeValue;
        isRefreshLayer = true;
        break;
      case 'MONITORTIME':
        if (pageParams.hoursOrDays == 'hours') {
          pageParams.serviceParams.MONITORTIME_HOUR = msg.runtimeValue;
        } else {
          pageParams.serviceParams.MONITORTIME_DAY = msg.runtimeValue;
        }
        isRefreshLayer = true;
        break;
      case 'EVALUATE_TYPE':
        pageParams.serviceParams.EVALUATE_TYPE = msg.runtimeValue
        isRefreshLayer = true
        break;
      case 'POINT_STATE':
        pageParams.serviceParams.POINT_STATE = msg.runtimeValue
        isRefreshLayer = true
        break;
      case 'REGION_CODE':
        pageParams.serviceParams.REGION_CODE = msg.runtimeValue;
        regionCode = msg.runtimeValue;
        if (pageParams.regionOrWsystem == 'region') {
          if (SCENE_CONFIG.isRegionDetail()) {
            //切换为流域时也会传递行政区信息，所以要做特殊判断
            actionCode = 'region_details';
          } else {
            actionCode = 'region';
          }
        }
        isRefreshLayer = true;
        break;
      case 'AREA_CODE':
        if (msg.runtimeValue !== pageParams.serviceParams.AREA_CODE) {
          pageParams.serviceParams.AREA_CODE = msg.runtimeValue;
          isRefreshLayer = true;
        }
        break;
      case 'OUTLET_ID':
        outletId = msg.runtimeValue;
        break;
      case 'PROJ_ID':
        projId = msg.runtimeValue;
        break;
      case 'STANDENTERID':
        standenterid = msg.runtimeValue;
        break;
      case 'WSYSTEM_CODE':
        pageParams.serviceParams.WSYSTEM_CODE = msg.runtimeValue;
        wsystemCode = msg.runtimeValue;
        isRefreshLayer = true;
        break;
      case 'WSYSTEM_NAME':
        pageParams.serviceParams.WSYSTEM_NAME = msg.runtimeValue;
        wsystemName = msg.runtimeValue;
        if (SCENE_CONFIG.isWsystemDetail()) {
          actionCode = 'wsystem_details';
        } else {
          actionCode = 'wsystem';
        }
        break;
      case 'CODE_WATERQUALITYLEVELS':
        pageParams.serviceParams.CODE_WATERQUALITYLEVELS = msg.runtimeValue;
        isRefreshLayer = true;
        break;
      case 'CODE_WQDATASOURCETYPE':
        pageParams.serviceParams.CODE_WQDATASOURCETYPE = msg.runtimeValue;
        isRefreshLayer = true;
        break;
      case 'close_window_code':
        closeWindowCode = msg.runtimeValue;
        /*if(pageParams.serviceParams.UNIT_CODE){
          actionCode = "unit";
      }else if(pageParams.regionOrWsystem == "wsystem"){
            if(SCENE_CONFIG.isWsystemDetail()){
              actionCode = "wsystem_details";
          }else{
              actionCode = "wsystem";
          }
      }else if(pageParams.regionOrWsystem == "region"){
          if(SCENE_CONFIG.isRegionDetail()){
              actionCode = "region_details";
          }else{
              actionCode = "region"
          }
      }*/
        break;
      case 'trace_source':
        traceSource = msg.runtimeValue;
        actionCode = 'traceSource';
        break;
      case 'POINT_NAME':
        pageParams.serviceParams.POINT_NAME = msg.runtimeValue;
        isRefreshLayer = true;
        break;
      case 'closePointTrace':
        closePointTrace = msg.runtimeValue;
        actionCode = 'closePointTrace';
        pageParams.isTracing = false;
        break;
      case 'MULTI_POLLUTANTS':
        RIVERFLOW_LINE.serviceParams.MULTI_POLLUTANTS = msg.runtimeValue;
        refreshSourceFlowLayer = true;
        break;
      case 'TRADE_CODE':
        RIVERFLOW_LINE.serviceParams.TRADE_CODE = msg.runtimeValue;
        refreshSourceFlowLayer = true;
        break;
      case 'ENTERPRISE_TYPE':
        RIVERFLOW_LINE.serviceParams.ENTERPRISE_TYPE = msg.runtimeValue;
        refreshSourceFlowLayer = true;
        break;
      case 'pageSize':
        RIVERFLOW_LINE.serviceParams.pageSize = msg.runtimeValue;
        refreshSourceFlowLayer = true;
        break;
    }
  });
  //切换图层显隐操作
  if (actionCode) {
    SCENE_CONFIG.setLayerVisibilityByAction(actionCode);
  }
  //刷新接口图层
  if (isRefreshLayer) {
    SCENE_CONFIG.removeAllTempLayer();
    if (pageParams.hoursOrDays == 'days') {
      SCENE_CONFIG.refreshDayPointServiceLayer();
    } else {
      SCENE_CONFIG.refreshHourPointServiceLayer();
    }
  }
  //刷新溯源图层
  if (refreshPointServiceLayer) {
    SCENE_CONFIG.updateLayerByType('pointService');
  }
  //刷新溯源流向的图层
  if (
    pageParams.sourceFrom == 'river' &&
    !traceSource &&
    refreshSourceFlowLayer
  ) {
    RIVERFLOW_LINE.refreshRiverFlowLine();
  }
  //如果是水质状况的话，则根据水质状况渲染图层
  if (waterLevelType) {
    pointLayerRenderer(
      pageParams.waterLevelType,
      pageParams.serviceParams.POLLUTE_CODE
    );
    SCENE_CONFIG.setLayerVisibleByCode('pointWaterLevelAlarmLayer', true);
  }
  //如果是断面的话，需要触发点击事件
  if (pointCode) {
    if (pageParams.hoursOrDays == 'days') {
      queryGraphicsLayer(
        SCENE_CONFIG.findLayerByCode('pointWaterLevelDayLayer').name,
        'POINT_CODE',
        pointCode,
        function (graphics) {
          if (graphics.length > 0) {
            handleSectionClick(graphics[0]);
          }
        }
      );
    } else {
      queryGraphicsLayer(
        SCENE_CONFIG.findLayerByCode('pointWaterLevelHourLayer').name,
        'POINT_CODE',
        pointCode,
        function (graphics) {
          if (graphics.length > 0) {
            handleSectionClick(graphics[0]);
          }
        }
      );
    }
  } else if (wsystemName) {
    //流域的判断必需放在行政区前面
    //如果是切换流域，则需要触发点击流域操作
    handleWsystemClick(false);
  } else if (regionCode) {
    //如果是切换行政区，则需要触发点击行政区操作
    handleRegionClick(false);
  } else if (outletId) {
    queryGraphicsLayer(
      SCENE_CONFIG.findLayerByCode('outletLayer').name,
      'OUTLET_ID',
      outletId,
      function (graphics) {
        if (graphics.length > 0) {
          handleOutletClick(graphics[0]);
        }
      }
    );
  } else if (projId) {
    queryGraphicsLayer(
      SCENE_CONFIG.findLayerByCode('projLayer').name,
      'PROJ_ID',
      projId,
      function (graphics) {
        if (graphics.length > 0) {
          handleProjClick(graphics[0]);
        }
      }
    );
  } else if (standenterid) {
    queryGraphicsLayer(
      SCENE_CONFIG.findLayerByCode(pageParams.sourceLayerOrEmissLayer).name,
      'STANDENTERID',
      standenterid,
      function (graphics) {
        if (graphics.length > 0) {
          handleSourceClick(graphics[0], true);
          RIVERFLOW_LINE.addPolluteLineShadow(graphics[0]);
        }
      }
    );
  }
  // 如果是关闭弹窗事件
  if (closeWindowCode == 'auto_day' || closeWindowCode == 'auto_hour') {
    if (!pageParams.isTracing) {
      removeLayer(SCENE_CONFIG.findLayerByCode('tempAutomaticSection').name);
    }
  } else if (closeWindowCode == 'source_details') {
    removeLayer(SCENE_CONFIG.findLayerByCode('tempLineShadowLayer').name);
    removeCustomLayer(
      SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name
    );
  } else if (closeWindowCode) {
    removeCustomLayer(
      SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name
    );
  }
  //进行溯源
  if (traceSource) {
    if (pageParams.hoursOrDays == 'days') {
      queryGraphicsLayer(
        SCENE_CONFIG.findLayerByCode('pointWaterLevelDayLayer').name,
        'POINT_CODE',
        pageParams.serviceParams.POINT_CODE,
        function (graphics) {
          if (graphics.length > 0) {
            handlePointTrace(graphics[0]);
          }
        }
      );
    } else {
      queryGraphicsLayer(
        SCENE_CONFIG.findLayerByCode('pointWaterLevelHourLayer').name,
        'POINT_CODE',
        pageParams.serviceParams.POINT_CODE,
        function (graphics) {
          if (graphics.length > 0) {
            handlePointTrace(graphics[0]);
          }
        }
      );
    }
  }
  //关闭溯源
  if (closePointTrace) {
    updateLegend({
      layerName: SCENE_CONFIG.findLayerByCode('tempLineLayer').name,
      visible: false,
    });
  }
}

function handleNewMessage(message) {
  switch (message.type) {
    case 'resetWsystem':
      pageParams.serviceParams.WSYSTEM_CODE = '';
      SCENE_CONFIG.removeAllTempLayer();
      SCENE_CONFIG.refreshAllServiceLayer();
      Control.goToHomeExtent();
      break;
    case 'changeCommonParams':
      if (message.data) {
        let { selected } = message.data;
        if (selected === 'REGION_CODE') {
          pageParams.serviceParams.REGION_CODE = message.data.REGION_CODE;
          pageParams.serviceParams.WSYSTEM_CODE = '';
          window.APIParams.WSYSTEM_CODE = '';
          window.APIParams.REGION_CODE = message.data.REGION_CODE;
          pageParams.regionOrWsystem = 'region';
          window.APIParams.defaultTypeCode = 'region';
        }
        if (selected === 'WSYSTEM_CODE') {
          pageParams.serviceParams.WSYSTEM_CODE = message.data.WSYSTEM_CODE;
          pageParams.serviceParams.REGION_CODE = window.APIParams.REGION_CODE;
          window.APIParams.WSYSTEM_CODE = message.data.WSYSTEM_CODE;
          pageParams.regionOrWsystem = 'wsystem';
          window.APIParams.defaultTypeCode = 'wsystem';
        }
        SCENE_CONFIG.removeAllTempLayer();
        SCENE_CONFIG.refreshAllServiceLayer();
      }
      break;
  }
}

/**
 *
 * 返回操作
 */
function closeBack() {
  SCENE_CONFIG.removeAllTempLayer();
  if (pageParams.regionOrWsystem == 'wsystem') {
    handleWsystemClick();
  } else if (pageParams.regionOrWsystem == 'region') {
    handleRegionClick();
  }
}

/**
 * 断面点击查询周边污染源
 * @param point 点位数据
 */
function handleSectionClick(point, isSendMessage) {
  var pointCode = point.attributes.POINT_CODE;
  // 显示波纹效果
  showPointRipplePoint(
    SCENE_CONFIG.findLayerByCode('tempAutomaticSection').name,
    point,
    null,
    null,
    60,
    60,
    {
      pointerEvent: 'none',
      zindex: 2, //可选，设置图层的z-index，默认为100
    }
  );
  // 保存点击的点
  point.geometry.x = Number(point.geometry.x);
  point.geometry.y = Number(point.geometry.y);
  //定位到断面的位置
  setMapCenter(point.geometry.x, point.geometry.y);
  //显示弹窗
  var url =
    webSocketURL +
    '/view/show/index.vm?screenId=12d08cf253e86e9cdfaf7df5436221d4';
  var curLayer = 'pointWaterLevelDayLayer';
  var monitorTime = pageParams.serviceParams.MONITORTIME_DAY;
  if (SCENE_PARAMS.tracingType == 'emission') {
    url =
      webSocketURL +
      '/view/show/index.vm?screenId=ef53b2d24a0d795868eebdef306b6a16';
    if (pageParams.hoursOrDays == 'hours') {
      url =
        webSocketURL +
        '/view/show/index.vm?screenId=904e0e1fac07907ac89714d85039416f';
      curLayer = 'pointWaterLevelHourLayer';
      monitorTime = pageParams.serviceParams.MONITORTIME_HOUR;
    }
  } else {
    if (pageParams.hoursOrDays == 'hours') {
      url =
        webSocketURL +
        '/view/show/index.vm?screenId=34026f6cbe76523fd7d2a99503cf5991';
      curLayer = 'pointWaterLevelHourLayer';
      monitorTime = pageParams.serviceParams.MONITORTIME_HOUR;
    }
  }

  url =
    url +
    '&POINT_CODE=' +
    pointCode +
    '&MONITORTIME=' +
    monitorTime +
    '&showLink=' +
    SCENE_PARAMS.showLink;
  /* setTimeout(function () {
    addPointInfoWindowToMap(point, url, "446px", "733px", SCENE_CONFIG.findLayerByCode(curLayer).name);
  }, 300) */

  //发送显示LeGo弹窗的消息
  var data = [
    {
      shareCode: 'showLegoDialog',
      runtimeValue: 'true',
    },
    {
      code: 'dialogName',
      shareCode: 'dialogName',
      runtimeValue: 'waterDialogFractureSurfaceComponent',
    },
    {
      code: 'dialogParmas',
      shareCode: 'dialogParmas',
      runtimeValue: {
        dialogType:
          curLayer === 'pointWaterLevelDayLayer' ? 'autoDay' : 'autoHour', // 弹框类型，小时、日
        monitorTime: monitorTime,
        assessType: 'monthly',
        pointCode: pointCode,
        showSource: true, // 显示溯源，默认不传不显示
      },
    },
  ];
  sendMessage(data);
}

/**
 * 关闭溯源面板
 */
function closePointTraceLayerAndPanel() {
  //发送关闭面溯源面板的消息
  var data = [
    {
      code: 'closePointTrace',
      shareCode: 'closePointTrace',
      runtimeValue: true,
    },
    {
      shareCode: 'hiddenTraceDetail',
      runtimeValue: 'true',
    },
  ];
  sendMessage(data);
  updateLegend({
    layerName: SCENE_CONFIG.findLayerByCode('tempLineLayer').name,
    visible: false,
  });
}
/**
 * 关闭溯源面板
 */
function closePointTracePanel() {
  //发送关闭面溯源面板的消息
  var data = [
    {
      shareCode: 'hiddenTraceDetail',
      runtimeValue: 'true',
    },
  ];
  sendMessage(data);
  updateLegend({
    layerName: SCENE_CONFIG.findLayerByCode('tempLineLayer').name,
    visible: false,
  });
}

/**
 *进行断面溯源
 * @param point 点位数据
 */
function handlePointTrace(point) {
  if (pageParams.sourceFrom == 'controlunit') {
    pointTraceByControlunit(point);
  } else if (pageParams.sourceFrom == 'river') {
    removePopupWindow();

    //发送关闭LeGo弹窗的消息
    var data = [
      {
        shareCode: 'hideLegoDialog',
        runtimeValue: 'true',
      },
    ];
    sendMessage(data);

    RIVERFLOW_LINE.pointTraceByRiver(point);
  }
}

function pointTraceByControlunit(point) {
  var pointCode = point.attributes.POINT_CODE;
  //显示断面关联的控制单元
  var selectGraphics = [];
  var selectOriGraphics = [];
  removeCustomLayer(
    SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name
  );
  setLayerVisibility(
    SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name,
    true
  );
  pageParams.pointTraceLevel = null;
  pageParams.isTracing = true;
  $.ajax({
    url:
      serviceURL +
      '/serviceinterface/search/run.action?token=dcp&interfaceId=' +
      pageParams.countrolUnitSerice,
    data: { POINT_CODE: pointCode },
    type: 'get',
    async: false,
    cache: false,
    dataType: 'json',
    success: function (returnJson) {
      var controlUntiList = returnJson.data;
      if (controlUntiList.length <= 0) {
        //如果查询到的控制单元为空,则定位到断面位置
        zoomToGraphics([point], 0.05);
        return;
      }
      // 添加高亮图层
      /*var selectsymbol = { //可选，默认渲染符号，即不在渲染区间的值使用此符号
                'outline': { //可选，符号边线设置
                    'color': [0, 255, 255], //必选，边线颜色
                    'width': 2, //必选，边线宽度
                    'type': 'esriSLS',
                    "style": "esriSLS" // esriSLSDash 虚线
                },
                'type': 'esriPFS', //必选，符号类型，此处是指面符号，点符号为：'esriSMS'
                "url": webSocketURL + "/../fileserver/plugins/cerebrum/gis/image/water/vertical.png",
                // 存放图片的路径
                "imageData": "",// 可不填
                "contentType": "image/png",
                "width": 8,// 调整图片的宽度，跟疏密相关
                "height": 8,
                "angle": 0,//角度调整不生效
                "xoffset": 0,
                "yoffset": 0,
                "xscale": 1,
                "yscale": 1
            };*/
      var selectsymbol = {
        type: 'esriSFS',
        style: 'esriSFSSolid', // 面填充
        color: [255, 255, 255, 50], // 面填充颜色
        outline: {
          type: 'esriSLS', //外边线
          style: 'esriSLS', // 外边线样式，此处为点线
          color: [0, 255, 255, 255], // 外边线颜色
          width: 4,
        },
      };

      var selectIndex = 0;
      for (var i = 0; i < controlUntiList.length; i++) {
        selectIndex++;
        var unitObj = controlUntiList[i];
        var _layerName = SCENE_CONFIG.findLayerByCode(
          'controlunit_' + unitObj.UNIT_LEVEL
        ).name;
        var condition =
          SCENE_CONFIG.findLayerByCode('controlunit_' + unitObj.UNIT_LEVEL)
            .uniqueKey +
          "='" +
          unitObj.UNIT_CODE +
          "'";
        var graphics = queryLayers([_layerName], condition)[_layerName];
        if (graphics && graphics.length > 0) {
          for (var j = 0; j < graphics.length; j++) {
            selectOriGraphics.push(graphics[j]);
            var graphic = {
              geometry: {
                paths: graphics[j].geometry.rings,
                spatialReference: graphics[j].geometry.spatialReference,
              },
              attributes: graphics[j].attributes,
              symbol: selectsymbol,
            };
            selectGraphics.push(graphic);
          }
        }
        //因为是异步查询，所以用一个临时变量selectIndex来记录当前的个数
        if (selectIndex == controlUntiList.length) {
          if (selectOriGraphics.length > 0) {
            zoomToGraphics(selectOriGraphics);
            addGraphic(
              SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name,
              2,
              selectGraphics,
              null,
              true
            );
          } else {
            //如果查询到的控制单元为空,则定位到断面位置
            zoomToGraphics([point], 0.05);
          }
        }
      }
    },
  });
}

/**
 * 点击入河排污口的事件
 * @param point 点位数据
 */
function handleOutletClick(point, isSendMessage) {
  var outletId = point.attributes.OUTLET_ID;
  // 移除所有临时图层
  removeCustomLayer(
    SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name
  );
  // 显示波纹效果
  showPointRipplePoint(
    SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name,
    point,
    null,
    null,
    40,
    40,
    {
      pointerEvent: 'none',
      zindex: 2, //可选，设置图层的z-index，默认为100
    }
  );
  // 保存点击的点
  point.geometry.x = Number(point.geometry.x);
  point.geometry.y = Number(point.geometry.y);
  setMapCenter(point.geometry.x, point.geometry.y);
  //显示弹窗
  var url =
    webSocketURL +
    '/view/show/index.vm?screenId=372378c81f186126e8d8831b9d952703&OUTLET_ID=' +
    outletId +
    '&showLink=' +
    SCENE_PARAMS.showLink;
  addInfoWindowToMap(
    point,
    url,
    '445px',
    '733px',
    SCENE_CONFIG.findLayerByCode('outletLayer').name
  );
}

/**
 * 点击重点工程的事件
 * @param point 点位数据
 */
function handleProjClick(point, isSendMessage) {
  var outletId = point.attributes.OUTLET_ID;
  // 移除所有临时图层
  removeCustomLayer(
    SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name
  );
  // 显示波纹效果
  showPointRipplePoint(
    SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name,
    point,
    null,
    null,
    40,
    40,
    {
      pointerEvent: 'none',
      zindex: 2, //可选，设置图层的z-index，默认为100
    }
  );
  // 保存点击的点
  point.geometry.x = Number(point.geometry.x);
  point.geometry.y = Number(point.geometry.y);
  setMapCenter(point.geometry.x, point.geometry.y);
  var url =
    webSocketURL +
    '/view/show/index.vm?screenId=9d6634328aedd28e3b9d492df9731756&PROJ_ID=' +
    projId +
    '&showLink=' +
    SCENE_PARAMS.showLink;
  addInfoWindowToMap(
    point,
    url,
    '435px',
    '275px',
    SCENE_CONFIG.findLayerByCode('projLayer').name
  );
}

/**
 * 点击污染源的事件
 * @param point 点位数据
 */
function handleSourceClick(point, isSetMapCenter) {
  var standenterid = point.attributes.STANDENTERID;
  // 移除所有临时图层
  removeCustomLayer(
    SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name
  );
  // 显示波纹效果
  showPointRipplePoint(
    SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name,
    point,
    null,
    null,
    40,
    40,
    {
      pointerEvent: 'none',
      zindex: 2, //可选，设置图层的z-index，默认为100
    }
  );
  // 保存点击的点
  point.geometry.x = Number(point.geometry.x);
  point.geometry.y = Number(point.geometry.y);
  //非流向路径溯源出来的污染源或者是从大屏面板点击的污染源才进行居中操作
  if (!point.attributes.ISFLOWLINE || isSetMapCenter) {
    setMapCenter(point.geometry.x, point.geometry.y);
  }
  //显示弹窗
  if (SCENE_PARAMS.tracingType == 'emission') {
    var emissYear = point.attributes.EMISSYEAR;
    var emissSourceId = point.attributes.EMISSSOURCE_ID;
    var sourceTypeCode = point.attributes.SOURCE_TYPE;
    var sourceDetailtypeCode = point.attributes.SOURCE_DETAILTYPE_CODE;
    var urlId = 'd47ba1ab5290b525d30738babb6be24b'; //点源排放清单详情
    if (sourceTypeCode == '3' || sourceTypeCode == '4') {
      urlId = 'edbb6325c7eab1eb4da4e07b8af68188'; //面源排放清单详情
    }
    var url =
      webSocketURL +
      '/view/show/index.vm?screenId=' +
      urlId +
      '&EMISSSOURCE_ID=' +
      emissSourceId +
      '&SOURCE_TYPE_CODE=' +
      sourceTypeCode +
      '&SOURCE_DETAILTYPE_CODE=' +
      sourceDetailtypeCode +
      '&SOURCE_ID=' +
      standenterid +
      '&EMISSYEAR=' +
      emissYear +
      '&showLink=' +
      SCENE_PARAMS.showLink;
    setTimeout(function () {
      addInfoWindowToMap(
        point,
        url,
        '446px',
        '570px',
        SCENE_CONFIG.findLayerByCode('emissLayer').name
      );
    }, 300);
  } else {
    /**不展示view弹窗，改为展示lego弹窗 */
    /*
    var url = webSocketURL + '/view/show/index.vm?screenId=33c9df32cf112eb7259cbc645af3e862&STANDENTERID=' + standenterid + "&showLink=" + SCENE_PARAMS.showLink;
    addInfoWindowToMap(point, url, "436px", "386px", SCENE_CONFIG.findLayerByCode("sourceLayer").name);
    */
    const dialogName = 'waterEnterpriseDialogComponent';
    var data = {
      type: 'showLegoDialog',
      data: {
        layerName: '',
        dialogName: dialogName,
        dialogParams: {
          STANDENTERID: standenterid,
        },
      },
    };
    socketInstance.sendMessage(data);
  }
}

/**
 * 触发点击行政区的操作
 * @param point 点位数据
 */
function handleRegionClick(isSendMessage) {
  pageParams.isTracing = false;
  SCENE_CONFIG.removeAllTempLayer();
  REGION_LAYERS.setLayerVisibilityByRegionCode(
    pageParams.serviceParams.REGION_CODE
  );
  //根据行政区显示标注
  REGION_MARK_LAYERS.showMarkByRegionCode(pageParams.serviceParams.REGION_CODE);
  //addMapShadow(pageParams.serviceParams.REGION_CODE);
  zoomToRegion();
}

/**
 * 触发点击流域的操作
 * @param point 点位数据
 */
function handleWsystemClick(isSendMessage) {
  pageParams.isTracing = false;
  REGION_MARK_LAYERS.removeAllMarks();
  SCENE_CONFIG.removeAllTempLayer();
  WSYSTEM_LAYERS.setLayerVisibilityByWsystemCode(
    pageParams.serviceParams.WSYSTEM_NAME
  );
  WSYSTEM_LAYERS.zoomToWsystem(pageParams.serviceParams.WSYSTEM_NAME);
}

/**
 * 点位图标渲染事件
 * @param waterLevelType 类型
 */
function pointLayerRenderer(waterLevelType, polluteCode) {
  var waterLevelInfoValues = [
    ['国控, 1', 'gk_zi_1'],
    ['国控, 2', 'gk_zi_2'],
    ['国控, 3', 'gk_zi_3'],
    ['国控, 4', 'gk_zi_4'],
    ['国控, 5', 'gk_zi_5'],
    ['国控, 6', 'gk_zi_6'],
    ['国控, ', '国考无数据'],
    ['省控, 1', 'shengk_zi_1'],
    ['省控, 2', 'shengk_zi_2'],
    ['省控, 3', 'shengk_zi_3'],
    ['省控, 4', 'shengk_zi_4'],
    ['省控, 5', 'shengk_zi_5'],
    ['省控, 6', 'shengk_zi_6'],
    ['省控, ', '省考无数据'],
    ['市控, 1', 'shik_zi_1'],
    ['市控, 2', 'shik_zi_2'],
    ['市控, 3', 'shik_zi_3'],
    ['市控, 4', 'shik_zi_4'],
    ['市控, 5', 'shik_zi_5'],
    ['市控, 6', 'shik_zi_6'],
    ['市控, ', '市考无数据'],
    ['其他, 1', 'other_zi_1'],
    ['其他, 2', 'other_zi_2'],
    ['其他, 3', 'other_zi_3'],
    ['其他, 4', 'other_zi_4'],
    ['其他, 5', 'other_zi_5'],
    ['其他, 6', 'other_zi_6'],
    ['其他, ', 'other_zi_nodata'],
  ];
  var standardInfoValues = [
    ['国控, 1', 'gk_da'],
    ['国控, 0', 'gk_chao'],
    ['国控, ', '国_默认1'],
    ['省控, 1', 'shengk_da'],
    ['省控, 0', 'shengk_chao'],
    ['省控, ', '省_默认1'],
    ['市控, 1', 'shik_da'],
    ['市控, 0', 'shik_chao'],
    ['市控, ', '市考无数据'],
    ['其他, 1', 'other_da'],
    ['其他, 0', 'other_chao'],
    ['其他, ', 'other_zi_nodata'],
  ];
  var changeInfoValues = [
    ['国控, 上升', 'gk_up'],
    ['国控, 下降', 'gk_down'],
    ['国控, 持平', 'gk_nochange'],
    ['国控, ', '国_默认1'],
    ['省控, 上升', 'shik_up'],
    ['省控, 下降', 'shik_down'],
    ['省控, 持平', 'shik_nochange'],
    ['省控, ', '省_默认1'],
    ['市控, 上升', 'shengk_up'],
    ['市控, 下降', 'shengk_down'],
    ['市控, 持平', 'shengk_nochange'],
    ['市控, ', '市考无数据'],
    ['其他, 上升', 'other_up'],
    ['其他, 下降', 'other_down'],
    ['其他, 持平', 'other_nochange'],
    ['其他, ', 'other_zi_nodata'],
  ];
  var pollluteInfoValues = [
    ['国控, 1', 'gk_zi_1'],
    ['国控, 2', 'gk_zi_2'],
    ['国控, 3', 'gk_zi_3'],
    ['国控, 4', 'gk_zi_4'],
    ['国控, 5', 'gk_zi_5'],
    ['国控, 6', 'gk_zi_6'],
    ['国控, ', '国考无数据'],
    ['省控, 1', 'shengk_zi_1'],
    ['省控, 2', 'shengk_zi_2'],
    ['省控, 3', 'shengk_zi_3'],
    ['省控, 4', 'shengk_zi_4'],
    ['省控, 5', 'shengk_zi_5'],
    ['省控, 6', 'shengk_zi_6'],
    ['省控, ', '省考无数据'],
    ['市控, 1', 'shik_zi_1'],
    ['市控, 2', 'shik_zi_2'],
    ['市控, 3', 'shik_zi_3'],
    ['市控, 4', 'shik_zi_4'],
    ['市控, 5', 'shik_zi_5'],
    ['市控, 6', 'shik_zi_6'],
    ['市控, ', '市考无数据'],
    ['其他, 1', 'other_zi_1'],
    ['其他, 2', 'other_zi_2'],
    ['其他, 3', 'other_zi_3'],
    ['其他, 4', 'other_zi_4'],
    ['其他, 5', 'other_zi_5'],
    ['其他, 6', 'other_zi_6'],
    ['其他, ', 'other_zi_nodata'],
  ];
  var renderer = {
    type: 'uniqueValue',
    field1: 'CONTROLLEVEL',
    field2: 'CODE_WATERQUALITYLEVEL',
    fieldDelimiter: ', ',
    defaultSymbol: {
      htmlTemplate:
        "<img title='${pointName}' style='width:30px;height:30px;cursor: pointer' src='../public/html_template/6DGciSBOJWoGKLxX/other_zi_nodata.png'>",
      templateParams: {
        '${pointName}': 'POINT_NAME',
        '${polluteValue}': 'POLLUTE_VALUE',
      },
    },
    infoTemplate: {
      value: '{0}',
      symbol: {
        htmlTemplate:
          "<img title='${pointName}' style='width:30px;height:30px;cursor: pointer' src='../public/html_template/6DGciSBOJWoGKLxX/{1}.png'/>",
        templateParams: {
          '${pointName}': 'POINT_NAME',
          '${polluteValue}': 'POLLUTE_VALUE',
        },
      },
    },
  };
  if (waterLevelType == 'standard') {
    renderer.field2 = 'ISSTANDARDS';
    renderer.infoValues = standardInfoValues;
  } else if (waterLevelType == 'change') {
    renderer.field2 = 'WATERLEVEL_CHANGE';
    renderer.infoValues = changeInfoValues;
  } else if (waterLevelType == 'pollute') {
    renderer.infoValues = waterLevelInfoValues;
    renderer.field2 = polluteCode + '_WATERLEVEL';
    renderer.infoTemplate.symbol = {
      htmlTemplate:
        "<div title='${pointName}' style='position:relative; text-align: center;'><img style='width:30px;height:30px;cursor: pointer' src='../public/html_template/6DGciSBOJWoGKLxX/{1}.png'/><div style='position:absolute;top:-12px;left:0;right:0;z-index:2;\font-weight:bold;font-style:normal;color:#ffffff;text-align:center;font-size:14px;text-shadow:rgba(0,0,0,255) 2px 3px 4px'>${polluteValue}</div></div>",
      templateParams: {
        '${pointName}': 'POINT_NAME',
        '${polluteValue}': polluteCode + '_VALUE',
      },
    };
  } else {
    renderer.field2 = 'CODE_WATERQUALITYLEVEL';
    renderer.infoValues = waterLevelInfoValues;
  }
  processRenderer(renderer);
  var layerName = SCENE_CONFIG.findLayerByCode('pointWaterLevelDayLayer').name;
  if (pageParams.hoursOrDays == 'hours') {
    layerName = SCENE_CONFIG.findLayerByCode('pointWaterLevelHourLayer').name;
  }
  var graphics = getLayer(layerName) ? getLayer(layerName).graphics : [];
  for (var i = 0; i < graphics.length; i++) {
    var symbol = {};
    if (renderer.type === 'uniqueValue') {
      // 唯一值渲染
      symbol = getUniqueValueSymbol(renderer, graphics[i].attributes);
    } else if (renderer.rendererInfo.type === 'classBreaks') {
      // 分级渲染
      symbol = getClassBreaksSymbol(renderer, graphics[i].attributes);
    } else {
      // 简单渲染
      symbol = renderer;
    }
    var htmlTemplate = stringFormatByHtml(
      symbol.htmlTemplate,
      symbol.templateParams,
      graphics[i].attributes
    );
    graphics[i].htmlTemplate = htmlTemplate;
    graphics[i].draw();
  }
  // publishEvent('change-layer-renderer', {
  //   layerName: layerName,
  //   renderer: renderer
  // })

  //注册断面小时数据图层点击事件
  registerCustomLayerEvent(layerName, function (result) {
    var pointCode = result.attributes.POINT_CODE;
    var data = [
      {
        code: 'POINT_CODE',
        shareCode: 'POINT_CODE',
        defaultValue: pointCode,
        runtimeValue: pointCode,
      },
    ];
    sendMessage(data);
  });
  /**
   * 根据模板生成渲染信息
   * @param renderer   原始渲染信息
   */
  function processRenderer(renderer) {
    var rendererTypeKeys = new Map([
      ['uniqueValue', 'uniqueValueInfos'],
      ['classBreaks', 'classBreakInfos'],
    ]);
    if (
      renderer &&
      renderer.infoValues &&
      renderer.infoValues.length &&
      renderer.infoValues.length > 0
    ) {
      var rendererKey = rendererTypeKeys.get(renderer.type);
      renderer[rendererKey] = [];
      renderer.infoValues.forEach(function (infoValue) {
        renderer[rendererKey].push(
          JSON.parse(
            stringFormat(JSON.stringify(renderer.infoTemplate), infoValue)
          )
        );
      });
    }
  }

  /**
   * 用于格式化html的模板和数据(兼容以前的格式)
   * @param str html模板
   * @param params 参数对象（%{}为常量，只需要替换；^代表颜色，只需要替换；${}为字段，要替换为数据中的字段数据）
   * @param properties 数据
   */
  function stringFormatByHtml(str, params, properties) {
    if (str && params) {
      if (Array.isArray(params)) {
        // 参数格式：['{0}','{1}']
        str = stringFormat(str, params, properties);
      } else {
        for (var param in params) {
          if (param.toString().trim().slice(0, 1) === '$') {
            str = str.replace(
              new RegExp('\\' + param, 'gm'),
              properties[params[param]]
            );
          } else {
            str = str.replace(new RegExp('\\' + param, 'gm'), params[param]);
          }
        }
      }
    }
    return str;
  }
}

var RIVERFLOW_LINE = {
  serviceParams: {
    POINT_CODE: pageParams.serviceParams.POINT_CODE,
    MONITORTIME: pageParams.serviceParams.MONITORTIME,
    MULTI_POLLUTANTS: 'None',
    TRADE_CODE: '',
    ENTERPRISE_TYPE: '',
    pageSize: '10000',
  },
  waterLevelColor: {
    0: [171, 171, 171, 255],
    1: [204, 255, 255, 255],
    2: [0, 204, 255, 255],
    3: [0, 255, 0, 255],
    4: [255, 255, 0, 255],
    5: [255, 150, 0, 255],
    6: [255, 0, 0, 255],
  },
  scoreData: [],
  scoreTenDataMap: {},
  flowLineData: [],
  flowLineDataMap: {},
  showPoint: [],
  flowBufferGraphics: [],
  resetParams: function () {
    var _this = this;
    _this.serviceParams.POINT_CODE = pageParams.serviceParams.POINT_CODE;
    if (pageParams.hoursOrDays == 'days') {
      _this.serviceParams.MONITORTIME =
        pageParams.serviceParams.MONITORTIME_DAY;
    } else {
      _this.serviceParams.MONITORTIME =
        pageParams.serviceParams.MONITORTIME_HOUR;
    }

    _this.serviceParams.TRADE_CODE = '';
    _this.serviceParams.ENTERPRISE_TYPE = '';
    _this.serviceParams.pageSize = '10000';
    _this.scoreData = [];
    _this.flowLineData = [];
    _this.flowLineGraphics = [];
  },
  initRiverFlowLine() {
    var _this = this;
    _this.resetParams();
    _this.getFlowLineData();
    _this.getScoreData();
    _this.handleSourceLayer();
    _this.handleRiverFlowLine(true);
  },
  refreshRiverFlowLine: function () {
    var _this = this;
    //重新获取数据
    _this.getScoreData();
    //重新渲染点位图标
    _this.handleSourceLayer();
    //重新渲染入河口数据
    _this.handleEstuaryLayer();
    //重新加载流向线段
    _this.handleRiverFlowLine(false);
  },
  getScoreData: function () {
    var _this = this;
    $.ajax({
      url:
        serviceURL +
        '/serviceinterface/search/run.action?token=dcp&interfaceId=8818a477f0a9f5587924ca85f106eb66',
      data: _this.serviceParams,
      type: 'post',
      async: false,
      cache: false,
      dataType: 'json',
      success: function (returnJson) {
        _this.showPoint = [];
        _this.scoreTenDataMap = {};
        if (!returnJson.data || returnJson.data.length <= 0) {
          return;
        }
        _this.scoreData = returnJson.data;
        for (let i = 0; i < _this.scoreData.length; i++) {
          let tempData = _this.scoreData[i];
          if (i < 10 && tempData.TOTAL_SCORE) {
            _this.scoreTenDataMap[tempData.STANDENTERID] = i + 1;
          }
          _this.showPoint.push(tempData.STANDENTERID);
          if (_this.flowLineDataMap[tempData.STANDENTERID]) {
            var flowPathPkid =
              _this.flowLineDataMap[tempData.STANDENTERID].FLOWPATH_PKID;
            var pkids = flowPathPkid.split('/');
            for (let tempId of pkids) {
              _this.showPoint.push(tempId);
            }
          }
        }
      },
    });
  },
  getFlowLineData: function () {
    var _this = this;
    $.ajax({
      url:
        serviceURL +
        '/serviceinterface/search/run.action?token=dcp&interfaceId=cb19487aa51c106e7e27e28d547e4bc4',
      data: { pointCode: pageParams.serviceParams.POINT_CODE },
      type: 'post',
      async: false,
      cache: false,
      dataType: 'json',
      success: function (returnJson) {
        if (!returnJson.data || returnJson.data.length <= 0) {
          _this.flowLineData = [];
          return;
        }
        _this.flowLineData = returnJson.data;
        for (var tempData of _this.flowLineData) {
          if (tempData.ISDIRECTION == '0') {
            _this.flowLineDataMap[tempData.STANDENTERID] = tempData;
          }
        }
      },
    });
  },
  /**
   * 添加河流缓冲图层
   */
  pointTraceByRiver: function (point) {
    var _this = this;
    var pointCode = point.attributes.POINT_CODE;
    var codeWaterLevel = !point.attributes.CODE_WATERQUALITYLEVEL
      ? '0'
      : point.attributes.CODE_WATERQUALITYLEVEL;
    var parentWaterLevel = !point.attributes.PARENT_CODE_WATERQUALITYLEVEL
      ? codeWaterLevel
      : point.attributes.PARENT_CODE_WATERQUALITYLEVEL;
    //显示断面关联的控制单元
    var selectGraphics = [];
    var selectOriGraphics = [];
    removeLayer(SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name);
    removeLayer(SCENE_CONFIG.findLayerByCode('tempColorRiverLayer').name);
    removeLayer(SCENE_CONFIG.findLayerByCode('tempLineLayer').name);
    removeLayer(SCENE_CONFIG.findLayerByCode('tempLineShadowLayer').name);
    setLayerVisibility(
      SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name,
      true
    );
    pageParams.pointTraceLevel = null;
    pageParams.isTracing = true;
    $.ajax({
      url:
        serviceURL +
        '/serviceinterface/search/run.action?token=dcp&interfaceId=' +
        pageParams.pointRiverSerice,
      data: { pointCode: pointCode, regionCode: thsDefaultRegionCode },
      type: 'get',
      async: false,
      cache: false,
      dataType: 'json',
      success: function (returnJson) {
        var riverGeometry = returnJson.data;
        if (!riverGeometry) {
          //如果查询到的控制单元为空,则定位到断面位置
          zoomToGraphics([point], 0.05);
          return;
        }
        riverGeometry = JSON.parse(riverGeometry);
        var curColor = _this.waterLevelColor[codeWaterLevel];
        var parentColor = _this.waterLevelColor[parentWaterLevel];
        var selectsymbol = {
          type: 'esriSFS',
          style: 'esriSFSSolid', // 面填充
          color: [curColor[0], curColor[1], curColor[2], 50], // 面填充颜色
          outline: {
            type: 'esriSLS', //外边线
            style: 'esriSLS', // 外边线样式，此处为点线
            color: [curColor[0], curColor[1], curColor[2], 0], // 外边线颜色
            width: 4,
          },
        };
        var graphics = [];
        if (riverGeometry.type == 'MultiPolygon') {
          graphics.push({
            geometry: {
              paths: riverGeometry.coordinates[0],
            },
            symbol: selectsymbol,
          });
        } else {
          graphics.push({
            geometry: {
              paths: riverGeometry.coordinates,
            },
            symbol: selectsymbol,
          });
        }
        addGraphic(
          SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name,
          2,
          graphics,
          {
            'graphic-draw': (evt) => {
              _this.polygonGradient(
                SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name,
                evt.graphic.geometry.paths[0][0][0],
                evt.graphic.geometry.paths[0][0][1],
                evt.graphic.geometry.paths[0][
                evt.graphic.geometry.paths[0].length - 2
                ][0],
                evt.graphic.geometry.paths[0][
                evt.graphic.geometry.paths[0].length - 2
                ][1],
                parentColor,
                curColor
              );
            },
          },
          true
        );
        _this.polygonGradient(
          SCENE_CONFIG.findLayerByCode('tempcontrolUnitHighLayer').name,
          graphics[0].geometry.paths[0][0][0],
          graphics[0].geometry.paths[0][0][1],
          graphics[0].geometry.paths[0][
          graphics[0].geometry.paths[0].length - 2
          ][0],
          graphics[0].geometry.paths[0][
          graphics[0].geometry.paths[0].length - 2
          ][1],
          parentColor,
          curColor
        );
        _this.flowBufferGraphics = graphics;
        _this.addRiverColorLine(point);
        _this.initRiverFlowLine();
        //为了解决地图缩放时图层消失的bug，将zoomToGraphics方法放到line图层添加成功之后的方法里
      },
    });
  },
  polygonGradient: function (layerName, x1, y1, x2, y2, startColor, endColor) {
    // 起点坐标（x1，y1）  终点坐标（x2，y2）
    if ((x2 > x1 && y2 > y1) || (x2 > x1 && y2 < y1)) {
      // 第一、四象限
      x1 = '0%';
      y1 = '0%';
      x2 = '100%';
      y2 = '0%';
    } else {
      // 第二、三象限
      x1 = '100%';
      y1 = '0%';
      x2 = '0%';
      y2 = '0%';
    }
    $(`#${layerName}_layer`).parent().find('linearGradient').remove();
    map.getLayer(layerName)._div.children[0].children[0].setFill({
      type: 'linear',
      x1: 0,
      y1: 0,
      x2: 100,
      y2: 0,
      gradientUnits: 'objectBoundingBox',
      colors: [
        {
          offset: 0,
          color: `rgba(${startColor[0]}, ${startColor[1]}, ${startColor[2]}, 0.4)`,
        },
        {
          offset: 100,
          color: `rgba(${endColor[0]}, ${endColor[1]}, ${endColor[2]}, 0.4)`,
        },
      ],
    });
    $(`#${layerName}_layer`)
      .parent()
      .find('linearGradient')
      .removeAttr('gradientUnits');
    $(`#${layerName}_layer`)
      .parent()
      .find('linearGradient')
      .attr('gradientUnits', 'objectBoundingBox');
    $(`#${layerName}_layer`).parent().find('linearGradient').attr('x1', x1);
    $(`#${layerName}_layer`).parent().find('linearGradient').attr('y1', y1);
    $(`#${layerName}_layer`).parent().find('linearGradient').attr('x2', x2);
    $(`#${layerName}_layer`).parent().find('linearGradient').attr('y2', y2);
  },
  addRiverColorLine: function (point) {
    var _this = this;
    var pointCode = point.attributes.POINT_CODE;
    var codeWaterLevel = !point.attributes.CODE_WATERQUALITYLEVEL
      ? '0'
      : point.attributes.CODE_WATERQUALITYLEVEL;
    var parentWaterLevel = !point.attributes.PARENT_CODE_WATERQUALITYLEVEL
      ? codeWaterLevel
      : point.attributes.PARENT_CODE_WATERQUALITYLEVEL;
    setLayerVisibility(
      SCENE_CONFIG.findLayerByCode('tempColorRiverLayer').name,
      true
    );
    $.ajax({
      url:
        serviceURL +
        '/serviceinterface/search/run.action?token=dcp&interfaceId=' +
        pageParams.pointRiverSerice,
      data: {
        pointCode: pointCode,
        bufferDistance: 0,
        regionCode: thsDefaultRegionCode,
      },
      type: 'get',
      async: false,
      cache: false,
      dataType: 'json',
      success: function (returnJson) {
        var riverGeometry = returnJson.data;
        if (!riverGeometry) {
          return;
        }
        riverGeometry = JSON.parse(riverGeometry);
        var curColor = _this.waterLevelColor[codeWaterLevel];
        var parentColor = _this.waterLevelColor[parentWaterLevel];
        let lineData = [];
        let lineDataPoint = [];
        lineData.push({
          coords: riverGeometry.coordinates,
          lineStyle: {
            normal: {
              color: {
                type: 'linear',
                colorStops: [
                  {
                    offset: 0,
                    color: `rgba(${curColor[0]}, ${curColor[1]}, ${curColor[2]}, 1)`,
                  },
                  {
                    offset: 1,
                    color: `rgba(${parentColor[0]}, ${parentColor[1]}, ${parentColor[2]}, 1)`,
                  },
                ],
                global: false,
              },
              shadowColor: 'rgba(255, 255, 255, 0.5)',
              shadowBlur: 10,
              opacity: 1,
              width: 8,
            },
          },
        });
        lineDataPoint.push({
          coords: riverGeometry.coordinates,
        });
        var option = {
          geo: {}, //地理坐标系组件，不可删除，设置为空即可
          series: [
            {
              //系列列表，每个系列通过 type 决定自己的图表类型
              type: 'lines', //线图，用于带有起点和终点信息的线数据的绘制，主要用于地图上的航线，路线的可视
              polyline: true, //是否是多段线，true表示是
              data: lineData, //线数据集
              silent: true, //图形是否不响应和触发鼠标事件，默认为 false，即响应和触发鼠标事件，true为不响应和触发鼠标事件
              progressiveThreshold: 500, //启用渐进式渲染的图形数量阈值，在单个系列的图形数量超过该阈值时启用渐进式渲染。
              progressive: 200, //渐进式渲染时每一帧绘制图形数量，设为 0 时不启用渐进式渲染，支持每个系列单独配置。
            },
            {
              type: 'lines', //线图，用于带有起点和终点信息的线数据的绘制，主要用于地图上的航线，路线的可视
              polyline: true, //是否是多段线，true表示是
              data: lineDataPoint, //线数据集
              lineStyle: {
                //线的样式
                normal: {
                  width: 0, //线宽
                  color: 'rgb(255,255,255)',
                },
              },
              effect: {
                //线特效的配置
                constantSpeed: 20, //配置特效图形的移动动画是否是固定速度，单位像素/秒，设置为大于 0 的值后会忽略 period 配置项
                show: true, //是否显示特效
                trailLength: 0.4, //特效尾迹的长度。取从 0 到 1 的值，数值越大尾迹越长
                symbolSize: 10, //特效标记的大小，可以设置成诸如 10 这样单一的数字，也可以用数组分开表示高和宽，例如 [20, 10] 表示标记宽为20，高为10
              },
              zlevel: 1, //线图所有图形的 zlevel 值，zlevel 大的 Canvas 会放在 zlevel 小的 Canvas 的上面
            },
          ],
        };
        addEchartsLayerByOption(
          SCENE_CONFIG.findLayerByCode('tempColorRiverLayer').name,
          option,
          function () { }
        );
      },
    });
  },
  handleRiverFlowLine: function (isInit) {
    var _this = this;
    if (_this.flowLineData.length <= 0) {
      if (isInit) {
        zoomToGraphics(_this.flowBufferGraphics, 2.5);
      }
      return;
    }
    removeLayer(SCENE_CONFIG.findLayerByCode('tempLineLayer').name);
    removeLayer(SCENE_CONFIG.findLayerByCode('tempLineShadowLayer').name);
    let pointCode = pageParams.serviceParams.POINT_CODE;
    var lineData = [],
      lineStyleData = [],
      lineDataF = [],
      lineStyleDataF = [];
    for (let sourceData of _this.flowLineData) {
      if (_this.showPoint.indexOf(sourceData.STANDENTERID) <= -1) {
        continue;
      }
      if (sourceData.ISDIRECTION === '1') {
        lineData.push([
          {
            name: sourceData.ENTER_NAME,
            coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
          },
          {
            coord: [sourceData.FLOWTO_LONGITUDE, sourceData.FLOWTO_LATITUDE],
          },
        ]);
        let styleData = [
          {
            name: sourceData.ENTER_NAME,
            coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
            lineStyle: {
              normal: {
                color: 'rgb(255,154,59)',
                width: 4,
                opacity: 1,
                curveness: 0.5,
              },
            },
          },
          {
            coord: [sourceData.FLOWTO_LONGITUDE, sourceData.FLOWTO_LATITUDE],
          },
        ];
        lineStyleData.push(styleData);
      } else {
        //定义非直排箭头的样式
        let tempLineData = [
          {
            name: sourceData.ENTER_NAME,
            coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
            effect: {
              constantSpeed: 35,
              show: true,
              trailLength: 0,
              symbolSize: 10,
              symbol: 'arrow',
            },
          },
          {
            coord: [sourceData.FLOWTO_LONGITUDE, sourceData.FLOWTO_LATITUDE],
          },
        ];
        if (!_this.scoreTenDataMap[sourceData.STANDENTERID]) {
          tempLineData[0].effect = {
            constantSpeed: 35,
            show: true,
            trailLength: 0,
            symbolSize: 6,
            symbol: 'arrow',
          };
        }
        lineDataF.push(tempLineData);
        //定义非直排线的样式
        let styleData = [
          {
            name: sourceData.ENTER_NAME,
            coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
            lineStyle: {
              normal: {
                color: 'rgb(255,212,0)',
                width: 4,
                opacity: 0.8,
                curveness: 0.5,
              },
            },
          },
          {
            coord: [sourceData.FLOWTO_LONGITUDE, sourceData.FLOWTO_LATITUDE],
          },
        ];
        if (!_this.scoreTenDataMap[sourceData.STANDENTERID]) {
          styleData[0].lineStyle = {
            normal: {
              color: 'rgb(255,212,0)',
              width: 2,
              opacity: 0.6,
              curveness: 0.5,
            },
          };
        }
        lineStyleDataF.push(styleData);
      }
    }
    option = {
      tooltip: {
        trigger: 'item',
      },
      animation: false,
      geo: {},
      series: [
        {
          name: '线',
          type: 'lines',
          zlevel: 10,
          lineStyle: {
            normal: {
              width: 0,
              curveness: 0.5,
              color: 'rgb(255,154,59)',
            },
          },
          effect: {
            constantSpeed: 35,
            show: true,
            trailLength: 0,
            symbolSize: 10,
            symbol: 'arrow',
          },
          data: lineData,
        },
        {
          name: '线',
          type: 'lines',
          zlevel: 9,
          animation: false,
          lineStyle: {
            normal: {
              color: 'rgb(255,154,59)',
              width: 4,
              opacity: 1,
              curveness: 0.5,
            },
          },
          data: lineStyleData,
        },
        {
          name: '线',
          type: 'lines',
          zlevel: 1,
          lineStyle: {
            normal: {
              width: 0,
              curveness: 0.5,
              color: 'rgb(255,212,0)',
            },
          },
          effect: {
            constantSpeed: 35,
            show: true,
            trailLength: 0,
            symbolSize: 6,
            symbol: 'arrow',
          },
          data: lineDataF,
        },
        {
          name: '线',
          type: 'lines',
          zlevel: 0,
          animation: false,
          lineStyle: {
            normal: {
              color: 'rgb(255,212,0)',
              width: 2,
              opacity: 0.8,
              curveness: 0.5,
            },
          },
          data: lineStyleDataF,
        },
      ],
    };
    addEchartsLayerByOption(
      SCENE_CONFIG.findLayerByCode('tempLineLayer').name,
      option,
      function (_overlay) {
        updateLegend({
          layerName: SCENE_CONFIG.findLayerByCode('tempLineLayer').name,
          visible: true,
        });
        if (isInit) {
          zoomToGraphics(_this.flowBufferGraphics, 2.5);
        }
      }
    );
  },
  handleSourceLayer: function () {
    var _this = this;
    var sourceLayerGraphics = getLayer(
      SCENE_CONFIG.findLayerByCode('sourceLayer').name
    ).graphics;
    for (let tempGraphics of sourceLayerGraphics) {
      let tempAttributes = tempGraphics.attributes;
      let tempHtmlTemplate = tempGraphics.htmlTemplate;
      tempAttributes.ISFLOWLINE = 1;
      if (tempHtmlTemplate.indexOf('div') <= -1) {
        tempHtmlTemplate =
          "<div><div class='sourceHtml'><div class='sourceTop' style='position:absolute;top:-28px;left:-15px;width:60px;height:24px;line-height:24px;text-align:center;border:1px solid #ffffff;background-color:#ffffff;color:#2C2C2C;font-weight:bold;border-radius:3px;'></div>" +
          tempHtmlTemplate +
          '</div></div>';
      } else {
        tempHtmlTemplate = '<div>' + tempHtmlTemplate + '</div>';
      }
      let $htmlDom = $(tempHtmlTemplate);
      if (_this.showPoint.indexOf(tempAttributes.STANDENTERID) > -1) {
        $htmlDom.find('.sourceHtml').show();
      } else {
        $htmlDom.find('.sourceHtml').hide();
      }
      if (_this.scoreTenDataMap[tempAttributes.STANDENTERID]) {
        $htmlDom.find('.sourceTop').show();
        $htmlDom
          .find('.sourceTop')
          .html('TOP ' + _this.scoreTenDataMap[tempAttributes.STANDENTERID]);
      } else {
        $htmlDom.find('.sourceTop').hide();
        $htmlDom.find('.sourceTop').empty();
      }
      tempGraphics.htmlTemplate = $htmlDom.html();
    }
    getLayer(SCENE_CONFIG.findLayerByCode('sourceLayer').name)._refresh();
  },
  handleEstuaryLayer: function () {
    var _this = this;
    var estuaryLayerGraphics = getLayer(
      SCENE_CONFIG.findLayerByCode('sourceEstuaryPointLayer').name
    ).graphics;
    for (let tempGraphics of estuaryLayerGraphics) {
      let tempAttributes = tempGraphics.attributes;
      let tempHtmlTemplate = tempGraphics.htmlTemplate;
      tempHtmlTemplate = '<div>' + tempHtmlTemplate + '</div>';
      let $htmlDom = $(tempHtmlTemplate);
      if (_this.showPoint.indexOf(tempAttributes.SOURCE_ID) > -1) {
        $htmlDom.find('img').show();
      } else {
        $htmlDom.find('img').hide();
      }
      tempGraphics.htmlTemplate = $htmlDom.html();
    }
    getLayer(
      SCENE_CONFIG.findLayerByCode('sourceEstuaryPointLayer').name
    )._refresh();
  },
  addEstuaryLineShadow: function (point) {
    var _this = this;
    let pointinfo = point.graphic || point;
    // 移除所有临时图层
    removeCustomLayer(
      SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name
    );
    // 显示波纹效果
    showPointRipplePoint(
      SCENE_CONFIG.findLayerByCode('tempOtherPointHighPoint').name,
      pointinfo,
      null,
      null,
      40,
      40,
      {
        pointerEvent: 'none',
        zindex: 2, //可选，设置图层的z-index，默认为100
      }
    );
    // 保存点击的点
    pointinfo.geometry.x = Number(pointinfo.geometry.x);
    pointinfo.geometry.y = Number(pointinfo.geometry.y);
    let FLOWTO_LONGITUDE =
      pointinfo.attributes.FLOWTO_LONGITUDE || pointinfo.attributes.LONGITUDE;
    let FLOWTO_LATITUDE =
      pointinfo.attributes.FLOWTO_LATITUDE || pointinfo.attributes.LATITUDE;
    $.ajax({
      url:
        serviceURL +
        '/serviceinterface/search/run.action?token=dcp&interfaceId=cb19487aa51c106e7e27e28d547e4bc4',
      data: {
        FLOWTO_LONGITUDE: FLOWTO_LONGITUDE,
        FLOWTO_LATITUDE: FLOWTO_LATITUDE,
        pointCode: pointcodeEstuary,
      },
      type: 'get',
      async: false,
      cache: false,
      dataType: 'json',
      success: function (returnJson) {
        if (returnJson.data.length <= 0) {
          return;
        }
        var lineData = [],
          lineDataF = [];
        for (let sourceData of returnJson.data) {
          if (sourceData.ISDIRECTION === '1') {
            lineData.push([
              {
                name: sourceData.ENTER_NAME,
                coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
              },
              {
                coord: [
                  sourceData.FLOWTO_LONGITUDE,
                  sourceData.FLOWTO_LATITUDE,
                ],
              },
            ]);
          } else {
            lineDataF.push([
              {
                name: sourceData.ENTER_NAME,
                coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
              },
              {
                coord: [
                  sourceData.FLOWTO_LONGITUDE,
                  sourceData.FLOWTO_LATITUDE,
                ],
              },
            ]);
          }
        }
        //添加阴影图层
        _this.addLineShadowLayer(lineData, lineDataF);
      },
    });
  },
  addPolluteLineShadow: function (point) {
    var _this = this;
    let pointinfo = point.graphic || point;
    let STANDENTERID = pointinfo.attributes.STANDENTERID;
    let STANDENTERIDS = '';
    $.ajax({
      url:
        serviceURL +
        '/serviceinterface/search/run.action?token=dcp&interfaceId=cb19487aa51c106e7e27e28d547e4bc4',
      data: {
        STANDENTERID: STANDENTERID,
        pointCode: pointcodeEstuary,
      },
      type: 'get',
      async: false,
      cache: false,
      dataType: 'json',
      success: function (returnJson) {
        if (returnJson.data.length <= 0) {
          return;
        }
        STANDENTERIDS = returnJson.data[0].FLOWPATH_PKID.split('/').join(',');
      },
    });
    $.ajax({
      url:
        serviceURL +
        '/serviceinterface/search/run.action?token=dcp&interfaceId=cb19487aa51c106e7e27e28d547e4bc4',
      data: {
        STANDENTERIDS: STANDENTERIDS,
        pointCode: pointcodeEstuary,
      },
      type: 'get',
      async: false,
      cache: false,
      dataType: 'json',
      success: function (returnJson) {
        if (returnJson.data.length <= 0) {
          return;
        }
        var lineData = [],
          lineDataF = [];
        for (let sourceData of returnJson.data) {
          if (sourceData.ISDIRECTION === '1') {
            lineData.push([
              {
                name: sourceData.ENTER_NAME,
                coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
              },
              {
                coord: [
                  sourceData.FLOWTO_LONGITUDE,
                  sourceData.FLOWTO_LATITUDE,
                ],
              },
            ]);
          } else {
            lineDataF.push([
              {
                name: sourceData.ENTER_NAME,
                coord: [sourceData.LONGITUDE, sourceData.LATITUDE],
              },
              {
                coord: [
                  sourceData.FLOWTO_LONGITUDE,
                  sourceData.FLOWTO_LATITUDE,
                ],
              },
            ]);
          }
        }
        //添加阴影图层
        _this.addLineShadowLayer(lineData, lineDataF);
      },
    });
  },
  /**
   * 添加临时阴影图层
   * @param {*} point
   */
  addLineShadowLayer: function (lineData, lineDataF) {
    removeLayer(SCENE_CONFIG.findLayerByCode('tempLineShadowLayer').name);
    option = {
      tooltip: {
        trigger: 'item',
      },
      animation: false,
      geo: {},
      series: [
        /*{
         name: '线',
         type: 'lines',
         zlevel: 4,
         lineStyle: {
           normal: {
           width: 0,
           curveness: 0.5,
           color: 'rgb(255,255,255)',
           },
         },
         effect: {
           constantSpeed: 35,
           show: true,
           trailLength: 0.3,
           symbolSize: 10
         },
         data: lineData,
         },*/
        {
          name: '线',
          type: 'lines',
          zlevel: 3,
          animation: false,
          lineStyle: {
            normal: {
              color: 'rgb(255,115,0)',
              width: 8,
              opacity: 0.9,
              curveness: 0.5,
              shadowColor: 'rgb(255,115,0)',
              shadowBlur: 5,
              shadowOffsetX: 3,
              shadowOffsetY: 3,
            },
          },
          data: lineData,
        },
        /*{
        name: '线',
        type: 'lines',
        zlevel: 4,
        lineStyle: {
          normal: {
          width: 0,
          curveness: 0.5,
          color: 'rgb(241, 193, 0)',
          },
        },
        effect: {
          constantSpeed: 35,
          show: true,
          trailLength: 0.5,
          symbolSize: 10
        },
        data: lineDataF,
        },*/
        {
          name: '线',
          type: 'lines',
          zlevel: 1,
          animation: false,
          lineStyle: {
            normal: {
              color: 'rgb(255,251,15)',
              width: 8,
              opacity: 0.9,
              curveness: 0.5,
              shadowColor: 'rgb(255,251,15)',
              shadowBlur: 5,
              shadowOffsetX: 3,
              shadowOffsetY: 3,
            },
          },
          data: lineDataF,
        },
      ],
    };
    addEchartsLayerByOption(
      SCENE_CONFIG.findLayerByCode('tempLineShadowLayer').name,
      option,
      function (_overlay) {
        overlay = _overlay;
      }
    );
  },
};

/**场景销毁********************************************************************************************************/
//订阅销毁场景的事件
var subscribeHandler = null;
subscribeEvent(
  'scene_destroy',
  function (sceneObj) {
    //注意一定要根据场景名称判断
    if (sceneObj.name === pageParams.sceneName) {
      console.log(pageParams.sceneName + '场景开始场景销毁事件');
      // 需要处理的操作逻辑，销毁地图监听事件
      //if (handler && handler.remove instanceof Function)         {
      //	handler.remove();
      //}
      removewPopupWindow();
      setLayerVisibility(pageParams.imageBaseMapId, false);
      setLayerVisibility(pageParams.defaultBaseMapId, true);
      //移除通过代码添加的图层
      SCENE_CONFIG.removeAllSceneLayer();
      REGION_LAYERS.removeAllSceneLayer();
      EVENT_TOOL.removeAllEvnet();
      closePointTraceLayerAndPanel();
      // 取消订阅的销毁场景事件
      if (subscribeHandler) {
        unsubscribe(subscribeHandler);
      }
      // 取消连接
      if (socketInstance) {
        // water要和建立WebSocket方法的第二个参数的key一致
        socketInstance.close();
        //thsMapSocket.removeListenMessage(pageParams.sceneName);
      }
    }
  },
  function (event) {
    subscribeHandler = event;
  }
);
