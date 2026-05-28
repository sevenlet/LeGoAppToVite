//@ sourceURL=生态环境-水环境-饮用水.js
/**配置信息********************************************************************************************************/
console.log("*******开始执行饮用水的交互代码********")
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
    }
};
var pageParams = {
    "sceneName": "onemap_manual_drinkingwater",
    "paramServiceId": "3b6f856a9de8fa54f628b64c73c5274b",
    "regionOrWsystem": window.APIParams.defaultTypeCode,
    "assessOrPointWq": "pointWq",
    "waterLevelType": "waterLevel",
    "defaultBaseMapId": "",
    "imageBaseMapId": "",
    "serviceParams": {
        "WSYSTEM_CODE": window.APIParams.WSYSTEM_CODE,
        "REGION_CODE": window.APIParams.REGION_CODE,
        "WSYSTEM_NAME": window.APIParams.WSYSTEM_NAME,
        "AREA_CODE": area_code,
        "MANAGER_TYPE_CODE": "city",
        "CODE_WQDATASOURCETYPE": "drinkingWater",
        "MONITORTIME": '',
        "POLLUTE_CODE": null,
        "DRINK_NAME_LIKE": ''
    },
    "customLayers": [
        {
            "code": "layer_city", // 图层自定义编码
            "type": "commonLayer",
            "name": "市图层", // 图层名称
            "visible": true
        },
        {
            "code": "layer_county", // 图层自定义编码
            "type": "commonLayer",
            "name": "区县图层", // 图层名称
            "visible": true
        },
        {
            "code": "townLayer", // 图层自定义编码
            "type": "commonLayer",
            "name": "乡镇图层", // 图层名称
            "visible": false
        },
        {
            "code": "countryLayer", // 图层自定义编码
            "type": "commonLayer",
            "name": "社区图层", // 图层名称
            "visible": false
        },
        {
            "code": "wsystemLayer", // 图层自定义编码
            "type": "commonLayer",
            "name": "流域", // 图层名称
            "visible": false
        },
        {
            "code": "riverLayer", // 图层自定义编码
            "type": "commonLayer",
            "name": "干流", // 图层名称
            "visible": true
        },
        {
            "code": "zRiverLayer", // 图层自定义编码
            "type": "commonLayer",
            "name": "支流", // 图层名称
            "visible": false
        },
        {
            "code": "drinkingLayer", // 图层自定义编码
            "type": "commonLayer",
            "uniqueKey": "SYDMC",
            "filterKey": "SYDLX",
            "renderKey": "SYDJB",
            "name": "水环境-饮用水源地-饮用水源地保护区", // 图层名称
            "layerName": ["水环境-饮用水源地-饮用水源地保护区", "水环境-饮用水源地-饮用水源地保护区"],
            "isLegendClone": true,
            "visible": true
        },
        {
            "code": "drinkingPointWaterLevelLayer", // 图层自定义编码
            "type": "service,customLayer",
            "name": "水环境-饮用水源地-饮用水手工监测断面", // 图层名称
            "layerName": ["水环境-饮用水源地-饮用水手工监测断面", "水环境-饮用水源地-饮用水手工监测断面"],
            "isLegendClone": true,
            "visible": true,
            "load": {
                'mousedown': function (features) {
                    var pointCode = features.feature.properties.POINT_CODE;
                    var data = [{
                        "code": "POINT_CODE",
                        "shareCode": "POINT_CODE",
                        "defaultValue": pointCode,
                        "runtimeValue": pointCode

                    }]
                    sendMessage(data);
                }
            }
        },
        {
            "code": "drinkingRegionAssessLayer", // 图层自定义编码
            "type": "service,customLayer",
            "name": "水环境-饮用水源地-饮用水源地行政区考核结果", // 图层名称
            "visible": false,
            "load": {
                'mousedown': function (features) {
                    var regionCode = features.feature.properties.REGION_CODE;
                    if (!regionCode || REGION_LAYERS.is_region_end) {
                        return;
                    }
                    var data = [{
                        "code": "REGION_CODE",
                        "shareCode": "REGION_CODE",
                        "defaultValue": regionCode,
                        "runtimeValue": regionCode

                    }]
                    sendMessage(data);
                }
            }
        },
        {
            "code": "drinkingQuesLayer", // 图层自定义编码
            "type": "pointService,customLayer",
            "name": "水环境-饮用水源地-饮用水源地问题", // 图层名称
            "layerName": ["水环境-饮用水源地-饮用水源地问题", "水环境-饮用水源地-饮用水源地问题"],
            "isLegendClone": true,
            "visible": false,
            "load": {
                'mousedown': function (features) {
                    var quesId = features.feature.properties.QUES_ID;
                    var data = [{
                        "code": "QUES_ID",
                        "shareCode": "QUES_ID",
                        "defaultValue": quesId,
                        "runtimeValue": quesId

                    }]
                    sendMessage(data);
                }
            }
        },
        {
            "code": "drinkingRiskLayer", // 图层自定义编码
            "type": "pointService,customLayer",
            "name": "水环境-饮用水源地-风险源", // 图层名称
            "layerName": ["水环境-饮用水源地-风险源", "水环境-饮用水源地-风险源"],
            "isLegendClone": true,
            "visible": false,
            "load": {
                'mousedown': function (features) {
                    var sid = features.feature.properties.SID;
                    var data = [{
                        "code": "SID",
                        "shareCode": "SID",
                        "defaultValue": sid,
                        "runtimeValue": sid

                    }]
                    sendMessage(data);
                }
            }
        },
        {
            code: 'WaterFdSgzLayer', // 图层自定义编码
            type: 'service,customLayer',
            name: '河流分段-手工站', // 图层名称
            layerName: ['河流分段-手工站', '河流分段-手工站'],
            visible: true,
        },
        {
            "code": "drinkingWsystemAssessLayer", // 图层自定义编码
            "type": "service,customLayer",
            "name": "水环境-饮用水源地-饮用水源地流域考核结果", // 图层名称
            "visible": false
        },
        {
            "code": "tempSectionHighPoint", // 图层自定义编码
            "type": "temp,customLayer",
            "name": "水环境-饮用水源地-饮用水源地手工监测断面临时高亮图层", // 图层名称
            "visible": false
        },
        {
            "code": "wsystemHighLayer", // 图层自定义编码
            "type": "customLayer,notInList",
            "name": "临时流域高亮图层", // 图层名称
            "visible": false
        }
    ],
    "showOrHideLayers": {
        "region_assess": {
            "show": ["drinkingRegionAssessLayer"],
            "hide": ["drinkingWsystemAssessLayer", "drinkingPointWaterLevelLayer", "wsystemLayer", "riverLayer", "zRiverLayer", "wsystemHighLayer", "drinkingQuesLayer", "drinkingRiskLayer", "drinkingLayer"]
        },
        "wsystem_assess": {
            "show": ["drinkingWsystemAssessLayer", "wsystemLayer"],
            "hide": ["drinkingRegionAssessLayer", "drinkingPointWaterLevelLayer", "townLayer", "countryLayer", "layer_city", "layer_county", "riverLayer", "zRiverLayer", "drinkingQuesLayer", "drinkingRiskLayer", "drinkingLayer"]
        },
        "pointWq": {
            "show": ["drinkingPointWaterLevelLayer", "riverLayer", "drinkingLayer"],
            "hide": ["drinkingWsystemAssessLayer", "drinkingRegionAssessLayer"]
        },
        "pointWq_details": {
            "show": ["drinkingPointWaterLevelLayer", "riverLayer", "drinkingLayer"],
            "hide": ["drinkingWsystemAssessLayer", "drinkingRegionAssessLayer"]
        },
        "region": {
            "show": ["layer_city", "layer_county", "townLayer", "countryLayer"],
            "hide": ["wsystemLayer", "wsystemHighLayer", "drinkingQuesLayer", "drinkingRiskLayer"]
        },
        "region_details": {
            "show": [],
            "hide": ["wsystemLayer", "wsystemHighLayer", "drinkingQuesLayer", "drinkingRiskLayer"]
        },
        "wsystem": {
            "show": ["wsystemLayer"],
            "hide": ["layer_city", "layer_county", "townLayer", "countryLayer", "drinkingQuesLayer", "drinkingRiskLayer"]
        },
        "wsystem_details": {
            "show": ["wsystemLayer"],
            "hide": ["layer_city", "layer_county", "townLayer", "countryLayer", "drinkingQuesLayer", "drinkingRiskLayer"]
        },
        "drink": {
            "show": ["drinkingQuesLayer", "drinkingRiskLayer"],
            "hide": []
        },
        "general": {
            "show": [],
            "hide": ["drinkingQuesLayer", "drinkingRiskLayer"]
        }
    }
    ,
    "clickSectionPoint": {}//当前点击的断面
}

COMMON_LAYER_CONFIG.toCloneLayers = pageParams.customLayers;
COMMON_LAYER_CONFIG.cloneLayersLegend();

// 考核图层样式dom
let assessmentLayerStyleDOM;

let setZhcxSelectedFeature = 'setZhcxSelectedFeature';

// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'
const socketPath = windowUrlParams['socketPath']

// socket 的地址
const socketUrl =
    windowUrlParams['socketUrl'] || 'https://stfs.sthj.fs.gdgov.cn/socketPath';


const socketInstance = Tool.initSocket({
    type: 'socketIO',
    customCode: wsRoomId,
    webSocketURL: socketUrl,
    receiveCallback: (websocketMessage) => {
        if (
            websocketMessage && websocketMessage.type &&
            websocketMessage.type.toLowerCase() === 'runinteractive' &&
            websocketMessage.data
        ) {
            var msgs = websocketMessage.data
            handleMessage(msgs);
        } else {
            handleNewMessage(websocketMessage);
        }
    },
    socketOptions: {
        path: socketPath
    },
    callback: () => {
        /* socketInstance.sendMessage({
          type: 'mapLoaded',//消息名称
          data: true//消息参数
        }) */
    },
})


Layer.registerEvent('水环境-饮用水源地-饮用水源地保护区', {
    click: (evt) => {
        const code = evt.feature.properties.ID;
        const name = evt.feature.properties.SYDMC;
        socketInstance.sendMessage({
            "type": "selectDrinkWater",
            "data": {
                "DRINK_ID": code,
                "DRINK_NAME": name,
                "layerName": '水环境-饮用水源地-饮用水源地保护区'
            }
        })
        const features = Layer.query('水环境-饮用水源地-饮用水源地保护区', {
            where: `ID = ${code}`,
        });

        SCENE_CONFIG.removeAllTempLayer()
        SCENE_CONFIG.refreshAllServiceLayer()
        Layer.setData('遮罩',
            {
                layer: {
                    type: 'GeoJSON',
                    data: {
                        "type": "FeatureCollection",
                        "features": features
                    }
                }
            });
        TMap.goTo({
            features
        })

        Tool.publishEvent(setZhcxSelectedFeature, features[0]);

    }
})

Layer.registerEvent('河流分段-手工站', {
    click: function (e) {
        socketInstance.sendMessage({
            type: 'showLegoDialog',
            data: {
                dialogName: "waterDialogManualComponent",
                dialogParams: {
                    monitorTime: pageParams.serviceParams.MONITORTIME,
                    assessType: 'culmulate',
                    pointCode: e.feature.properties.POINT_CODE,
                    showName: e.feature.properties.HCMC + '-' + e.feature.properties.ZDMC,
                    showSource: false, // 显示溯源，默认不传不显示
                    dataSourcetype: 'surfaceWater' // 数据源类型，会控制弹框内的图表显示内容
                }
            }
        })
    }
}, function (handles) {
    if (handles) {
    }
});

/**公共方法********************************************************************************************************/

var infowindowStyleStr2 = '<style>.esriPopupWrapper{box-shadow:none !important;}.esriPopup .outerPointer.left{margin-top: -5px !important;}'
    + '.sizer.content{height: 450px !important} .outerPointer{border: 0.2px solid;left: 10px !important;box-shadow:none !important;'
    + '-webkit-box-shadow:none !important;border-color: transparent transparent rgba(0,255,255,0.5) rgba(0,255,255,0.5);'
    + 'background-color: rgba(5,20,85,1) !important;} .titlePane{display:none;}.contentPane{max-height: 10000px !important;'
    + 'overflow:visible !important;padding:0px !important;background-color:transparent !important}'
    + '.esriPopup{padding:0px !important;background-color:rgb(0,2,124) !important}.actionsPane{background-color:transparent !important}'
    + '.esriPopup .maximize{display: none !important}</style>';
/**
 *
 * @param {点位对象} point
 * @param {url地址} _url
 * @param {弹框宽度px} _width
 * @param {弹框高度px} _height
 */
function addPointInfoWindowToMap(point, _url, _width, _height, _layerName) {
    if (_url.indexOf("vsessionid") <= -1) {
        _url = _url + '&vsessionid=' + vsessionid;
    }
    // 显示弹框
    var option = {
        title: "", // 标题内容(这时标题和内容都不支持字段${field})
        url: _url, // iframe的地址
        width: _width, // 弹窗的高度
        height: _height, // 弹窗的宽度
        iframeWidth: _width, // iframe的宽度
        iframeHeight: _height, // iframe的高度
        customStyle: infowindowStyleStr2 // 自定义弹窗样式
    };
    setTimeout(function () {
        showInfoWindow('', //标题
            option.customStyle + '<iframe src="' + option.url + '"style="width: ' + option.iframeWidth + '; height:'
            + option.iframeHeight + ';" frameborder="no" border="0" marginwidth="0" marginheight="0" scrolling="no"></iframe>', // 内容
            // clickPoint.lon, //x坐标
            // clickPoint.lat, //y坐标
            point.geometry.x,
            point.geometry.y,
            {
                wkid: point.geometry.spatialReference.wkid, //空间参考wkid
                width: option.width,
                height: option.height,
                layer: _layerName
            }
        );
    }, 500);
}
for (var i = 0; i < pageParams.customLayers.length; i++) {
    if (pageParams.customLayers[i].type.indexOf("service") > -1 || pageParams.customLayers[i].type.indexOf("pointService") > -1) {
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
            if (this.findLayerByCode(showLayers[i]).type.indexOf("notInList") > -1) {
                setLayerVisibility(this.findLayerByCode(showLayers[i]).name, true);
                continue;
            }
            tempLayers.push({
                "layerName": this.findLayerByCode(showLayers[i]).name, // 图层名称
                "visible": true
            });
            this.findLayerByCode(showLayers[i]).visible = true;
        }
        var hideLayers = this.showOrHideLayers[actionCode].hide;
        for (var i in hideLayers) {
            if (this.findLayerByCode(hideLayers[i]).type.indexOf("notInList") > -1) {
                setLayerVisibility(this.findLayerByCode(hideLayers[i]).name, false)
                continue;
            }
            tempLayers.push({
                "layerName": this.findLayerByCode(hideLayers[i]).name, // 图层名称
                "visible": false
            });
            this.findLayerByCode(hideLayers[i]).visible = false;
        }
        publishEvent('change-layer-visibility', {
            layers: tempLayers
        });
    },
    removeAllTempLayer: function () {
        removewPopupWindow();
        this.customLayers.forEach(function (layer) {
            if (layer.type.indexOf('temp') > -1) {
                removeLayer(layer.name);
            }
        });
    },
    removeAllSceneLayer: function () {
        this.customLayers.forEach(function (layer) {
            var basic_layers = ['wsystemLayer', 'riverLayer', 'zRiverLayer', 'controlunit_1', 'controlunit_2', 'controlunit_3', 'provinceLayer', 'layer_city', 'layer_county', 'townLayer', 'countryLayer'];
            if (basic_layers.includes(layer.code)) {
                //基础图层隐藏,不删除
                setLayerVisibility(layer.name, false);
            } else {
                removeLayer(layer.name);
            }
        });
        removewPopupWindow();
    },
    refreshAllServiceLayer: function () {
        if (!pageParams.serviceParams.MONITORTIME) {
            $.ajax({
                url: serviceURL + "/serviceinterface/search/run.action?token=dcp&interfaceId=" + pageParams.paramServiceId,
                data: { "REGION_CODE": thsDefaultRegionCode, "CODE_WQDATASOURCETYPE": pageParams.serviceParams.CODE_WQDATASOURCETYPE, "AREA_CODE": pageParams.serviceParams.AREA_CODE },
                type: "get",
                async: false,
                cache: false,
                dataType: "json",
                success: function (returnJson) {
                    pageParams.serviceParams.MONITORTIME = returnJson.data.MONITORTIME;
                }
            });
        }
        this.updateLayerByType("service");
    },
    isRegionDetail: function () {
        return pageParams.serviceParams.REGION_CODE != thsDefaultRegionCode;
    },
    isWsystemDetail: function () {
        return pageParams.serviceParams.WSYSTEM_NAME && pageParams.serviceParams.WSYSTEM_NAME != "全部";
    }
})
var RIVER_LAYER = {
    riverRender: {
        "type": "simple",
        "symbol": {
            "type": "esriSLS",
            "style": "esriSLSSolid",
            "color": [9, 135, 255, 255],
            "width": 6
        }
    },
    riverExpandRender: {
        "type": "simple",
        "symbol": {
            "type": "esriSLS",
            "style": "esriSLSSolid",
            "color": [9, 135, 255, 255],
            "width": 8
        }
    },
    zRiverRender: {
        "type": "simple",
        "symbol": {
            "type": "esriSLS",
            "style": "esriSLSSolid",
            "color": [9, 135, 255, 255],
            "width": 3
        }
    },
    zRiverExpandRender: {
        "type": "simple",
        "symbol": {
            "type": "esriSLS",
            "style": "esriSLSSolid",
            "color": [9, 135, 255, 255],
            "width": 5
        }
    },
    layerExpand: function () {
        applyRenderer(SCENE_CONFIG.findLayerByCode("riverLayer").name, RIVER_LAYER.riverExpandRender);
        applyRenderer(SCENE_CONFIG.findLayerByCode("zRiverLayer").name, RIVER_LAYER.zRiverExpandRender);
    },
    layerReset: function () {
        applyRenderer(SCENE_CONFIG.findLayerByCode("riverLayer").name, RIVER_LAYER.riverRender);
        applyRenderer(SCENE_CONFIG.findLayerByCode("zRiverLayer").name, RIVER_LAYER.zRiverRender);
    },

}
//GIS地图发送的消息类型统一为setParameterValue,避免自己发送的消息自己接收
function sendMessage(params, messageType) {
    socketInstance.sendMessage({
        type: 'runInteractive',
        data: params
    })
    /* if (!messageType) {
        messageType = "runInteractive";
    }
    var json = {
        "id": "9afe593ab2581529e72bbe8408426fa5",
        "type": messageType,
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
    window.addEventListener("message", function (event) {
        var message = event.data;
        if (message.type && message.type.toLowerCase() === "runinteractive" && message.data) {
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
        handleMessage(message)
    });
    //如果是重点区域，按照行政区进行默认的图层显示操作
    if (pageParams.regionOrWsystem == "area") {
        pageParams.regionOrWsystem = "region"
    }
    if (pageParams.regionOrWsystem == "region") {
        //定位行政区
        if (SCENE_CONFIG.isRegionDetail()) {
            SCENE_CONFIG.setLayerVisibilityByAction("region_details");
        } else {
            SCENE_CONFIG.setLayerVisibilityByAction("region");
        }
        REGION_LAYERS.setLayerVisibilityByRegionCode(pageParams.serviceParams.REGION_CODE);
        //根据行政区显示标注
        REGION_MARK_LAYERS.showMarkByRegionCode(pageParams.serviceParams.REGION_CODE);
    } else {
        REGION_MARK_LAYERS.removeAllMarks();
        if (SCENE_CONFIG.isWsystemDetail()) {
            SCENE_CONFIG.setLayerVisibilityByAction("wsystem_details");
        } else {
            SCENE_CONFIG.setLayerVisibilityByAction("wsystem");
        }
        WSYSTEM_LAYERS.setLayerVisibilityByWsystemCode(pageParams.serviceParams.WSYSTEM_NAME);
    }
    //刷新接口图层
    SCENE_CONFIG.refreshAllServiceLayer();
    //保护区图层默认只展示地级的图层
    //刷新保护区图层,保护区图层加载较慢，所以通过定时任务来处理，
    var maxTime = 0;
    var interval = setInterval(function () {
        var drinkLayer = getLayer(SCENE_CONFIG.findLayerByCode("drinkingLayer").name);
        if ((drinkLayer && drinkLayer.features.length > 0) || maxTime >= 5000) {
            filterDrinkLayer(pageParams.serviceParams.MANAGER_TYPE_CODE);
            clearInterval(interval);
        }
        maxTime += 500;
    }, 500)
    //订阅事件
    subscribeEvents();

    // 发送行政区改变消息，让镇街图层初始可以正常显示
    Tool.publishEvent('update-layercomponent-common-params', {
        REGION_CODE: pageParams.serviceParams.REGION_CODE,
        selected: "REGION_CODE"
    });
}
/**事件订阅********************************************************************************************************/
/**
 * 订阅事件
 */
function subscribeEvents() {
    //地图的缩放级别
    mapZoomEnd(function (evt) {//地图放大缩小回调函数
        if (SCENE_LAST != "onemap_manual_drinkingwater") {
            return;
        }
        console.log("当前地图缩放级为：" + evt.level);
        var actionCode = null;
        if (pageParams.assessOrPointWq == "assess") {
            return;
        }
        if (evt.level < REGION_LAYERS.initLevel + 2) {
            SCENE_CONFIG.setLayerVisibleByCode("zRiverLayer", false, true)
        } else {
            SCENE_CONFIG.setLayerVisibleByCode("zRiverLayer", true, true)
        }
        if (evt.level > REGION_LAYERS.initLevel + 2) {
            RIVER_LAYER.layerExpand();
        } else {
            RIVER_LAYER.layerReset();
        }
        if (pageParams.serviceParams.DRINK_ID != null) {
            return;
        }
        if (evt.level <= REGION_LAYERS.initLevel) {
            if (pageParams.regionOrWsystem == "wsystem") {
                actionCode = "wsystem";
            } else if (pageParams.regionOrWsystem == "region") {
                actionCode = "region"
            }
        }
        if (actionCode) {
            SCENE_CONFIG.setLayerVisibilityByAction(actionCode);
        }
        if (pageParams.regionOrWsystem == "region") {
            //根据行政区显示标注
            REGION_MARK_LAYERS.showMarkByRegionCode(pageParams.serviceParams.REGION_CODE);
        }
    }, event => {
        EVENT_TOOL.addEvent('mapZoomEvent', event);
    });
}
/**消息订阅********************************************************************************************************/
/**
 *处理消息
 */
function handleMessage(message) {
    console.log('水环境-饮用水场景-开始处理消息...')
    var assessType = "culmulate";//单月/累计
    var pointCode = null;
    var actionCode = null;
    var isRefreshLayer = false;
    var refreshPointServiceLayer = false;
    var regionCode = null;
    var wsystemName = null;
    var wsystemCode = null;
    var drinkCode = null;
    var drinkId = null;
    var detailsOrGeneral = null;
    var waterLevelType = null;
    var sid = null;
    var quesId = null;
    var drinkName = null;
    var closeWindowCode = null;
    var managerTypeCode = null;
    message.forEach(function (msg) {
        switch (msg.shareCode) {
            case "defaultTypeCode":
                pageParams.regionOrWsystem = msg.runtimeValue;
                if (pageParams.regionOrWsystem == "area") {
                    pageParams.regionOrWsystem = "region"
                }
                if (pageParams.regionOrWsystem == "region") {
                    pageParams.serviceParams.WSYSTEM_CODE = "";
                }
                if (pageParams.assessOrPointWq == "assess") {
                    actionCode = pageParams.regionOrWsystem + "_" + pageParams.assessOrPointWq
                } else {
                    actionCode = pageParams.regionOrWsystem;
                }
                break;
            case "assessOrPointWq":
                pageParams.assessOrPointWq = msg.runtimeValue;
                if (pageParams.assessOrPointWq == "assess") {
                    actionCode = pageParams.regionOrWsystem + "_" + pageParams.assessOrPointWq
                } else {
                    actionCode = pageParams.assessOrPointWq;
                    if (pageParams.regionOrWsystem == "region") {
                        if (SCENE_CONFIG.isRegionDetail()) {
                            actionCode = "pointWq_details";
                        }
                    } else {
                        if (SCENE_CONFIG.isWsystemDetail()) {
                            actionCode = "pointWq_details";
                        }
                    }
                }
                pageParams.serviceParams.CODE_CONTROLLEVEL = "1";
                isRefreshLayer = true;
                break;
            case "waterLevelType":
                pageParams.waterLevelType = msg.runtimeValue;
                waterLevelType = msg.runtimeValue;
                break;
            case "polluteCode":
                pageParams.serviceParams.POLLUTE_CODE = msg.runtimeValue;
                break;
            case "POINT_CODE":
                pointCode = msg.runtimeValue;
                break;
            case "MANAGER_TYPE_CODE":
                pageParams.serviceParams.MANAGER_TYPE_CODE = msg.runtimeValue;
                managerTypeCode = msg.runtimeValue;
                isRefreshLayer = true;
                break;
            case "DRINK_NAME_LIKE":
                pageParams.serviceParams.DRINK_NAME_LIKE = msg.runtimeValue;
                isRefreshLayer = true;
                break;
            case "MONITORTIME":
                pageParams.serviceParams.MONITORTIME = msg.runtimeValue;
                isRefreshLayer = true;
                break;
            case "REGION_CODE":
                pageParams.serviceParams.REGION_CODE = msg.runtimeValue;
                regionCode = msg.runtimeValue;
                if (pageParams.regionOrWsystem == "region") {
                    if (SCENE_CONFIG.isRegionDetail()) {
                        //切换为流域时也会传递行政区信息，所以要做特殊判断
                        actionCode = "region_details";
                    } else {
                        actionCode = "region"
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
            case "WSYSTEM_CODE":
                pageParams.serviceParams.WSYSTEM_CODE = msg.runtimeValue;
                wsystemCode = msg.runtimeValue;
                isRefreshLayer = true;
                break;
            case "WSYSTEM_NAME":
                pageParams.serviceParams.WSYSTEM_NAME = msg.runtimeValue;
                if (SCENE_CONFIG.isWsystemDetail()) {
                    actionCode = "wsystem_details";
                } else {
                    actionCode = "wsystem";
                }
                wsystemName = msg.runtimeValue;
                break;
            case "DRINK_CODE":
                pageParams.serviceParams.DRINK_CODE = msg.runtimeValue;
                drinkCode = msg.runtimeValue;
                break;
            case "DRINK_ID":
                drinkId = msg.runtimeValue;
                actionCode = "drink";
                pageParams.serviceParams.DRINK_ID = msg.runtimeValue;
                refreshPointServiceLayer = true;
                break;
            case "DRINK_NAME":
                pageParams.serviceParams.DRINK_NAME = msg.runtimeValue;
                drinkName = msg.runtimeValue;
                break;
            case "detailsOrGeneral":
                detailsOrGeneral = msg.runtimeValue;
                if (detailsOrGeneral == "general") {
                    actionCode = "general";
                    pageParams.serviceParams.DRINK_ID = null;
                }
                break;
            case "QUES_ID":
                quesId = msg.runtimeValue;
                break;
            case "SID":
                sid = msg.runtimeValue;
                break;
            case "paramStr":
                splitParamStr(msg.runtimeValue);
                isRefreshLayer = true;
                break;
            case "close_window_code":
                closeWindowCode = msg.runtimeValue;
                /*if(pageParams.serviceParams.DRINK_NAME){
                  actionCode = "drink";
              }else {
                  actionCode = "general";
              }*/
                break;
        }
    });
    if (actionCode) {
        SCENE_CONFIG.setLayerVisibilityByAction(actionCode);
    }
    //刷新接口图层
    if (isRefreshLayer) {
        SCENE_CONFIG.removeAllTempLayer();
        SCENE_CONFIG.refreshAllServiceLayer();
    }
    if (refreshPointServiceLayer) {
        SCENE_CONFIG.updateLayerByType("pointService");
    }
    //如果是水质状况的话，则根据水质状况渲染图层
    if (waterLevelType) {
        pointLayerRenderer(pageParams.waterLevelType, pageParams.serviceParams.POLLUTE_CODE);
    }
    if (managerTypeCode) {
        filterDrinkLayer(managerTypeCode);
    }
    //如果是断面的话，需要触发点击事件
    if (pointCode) {
        queryGraphicsLayer(SCENE_CONFIG.findLayerByCode("drinkingPointWaterLevelLayer").name, 'POINT_CODE', pointCode, function (graphics) {
            if (graphics.length > 0) {
                handleSectionClick(graphics[0]);
            }
        })
    } else if (wsystemName) {
        //如果是切换流域，则需要触发点击流域操作
        handleWsystemClick(false);
    } else if (regionCode) {
        //如果是切换行政区，则需要触发点击行政区操作
        handleRegionClick(false);
    } else if (drinkId) {
        handleDrinkClick(drinkId, drinkName);
    } else if (detailsOrGeneral == "general") {
        pageParams.serviceParams.DRINK_CODE = null;
        pageParams.serviceParams.DRINK_NAME = null;
        closeBack();
    } else if (quesId) {
        queryGraphicsLayer(SCENE_CONFIG.findLayerByCode("drinkingQuesLayer").name, 'QUES_ID', quesId, function (graphics) {
            if (graphics.length > 0) {
                handleQuesClick(graphics[0]);
            }
        })
    } else if (sid) {
        queryGraphicsLayer(SCENE_CONFIG.findLayerByCode("drinkingRiskLayer").name, 'SID', sid, function (graphics) {
            if (graphics.length > 0) {
                handleRiskClick(graphics[0]);
            }
        })
    }

    if (closeWindowCode) {
        removeCustomLayer(SCENE_CONFIG.findLayerByCode("tempSectionHighPoint").name);
    }

}

function handleNewMessage(message) {
    switch (message.type) {
        /* case 'closeWaterWsystemRightPage':
          pageParams.serviceParams.WSYSTEM_CODE = '';
          filterRivers();
          SCENE_CONFIG.removeAllTempLayer()
          SCENE_CONFIG.refreshAllServiceLayer()
          break; */
        case 'resetWsystem':
            pageParams.serviceParams.WSYSTEM_CODE = '';
            SCENE_CONFIG.removeAllTempLayer()
            SCENE_CONFIG.refreshAllServiceLayer()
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
                SCENE_CONFIG.removeAllTempLayer()
                SCENE_CONFIG.refreshAllServiceLayer()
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
    if (pageParams.serviceParams.DRINK_NAME) {
        handleDrinkClick(pageParams.serviceParams.DRINK_ID, pageParams.serviceParams.DRINK_NAME);
    } else if (pageParams.regionOrWsystem == "wsystem") {
        handleWsystemClick();
    } else if (pageParams.regionOrWsystem == "region") {
        handleRegionClick();
    }
}

//截取参数
function splitParamStr(paramStr) {
    if (!paramStr) {
        return;
    }
    var paramArray = paramStr.split("&");
    for (var i = 0; i < paramArray.length; i++) {
        var keyValue = paramArray[i].split("=");
        if (keyValue[0] == "MANAGER_TYPE_CODE" && keyValue[1]) {
            pageParams.serviceParams.MANAGER_TYPE_CODE = keyValue[1];
        } else if (keyValue[0] == "MONITORTIME" && keyValue[1]) {
            pageParams.serviceParams.MONITORTIME = keyValue[1];
        }
    }
}

/**
 * 断面点击查询周边污染源
 * @param point 点位数据
 */
function handleSectionClick(point, isSendMessage) {
    var pointCode = point.attributes.POINT_CODE;
    var drinkId = point.attributes.DRINK_ID;
    // 移除所有临时图层
    SCENE_CONFIG.removeAllTempLayer();
    // 显示波纹效果
    showPointRipplePoint(SCENE_CONFIG.findLayerByCode("tempSectionHighPoint").name, point, null, null, 40, 40, {
        pointerEvent: 'none',
        zindex: 2 //可选，设置图层的z-index，默认为100
    });
    // 保存点击的点
    point.geometry.x = Number(point.geometry.x);
    point.geometry.y = Number(point.geometry.y);
    //定位到断面的位置
    setMapCenter(point.geometry.x, point.geometry.y);
    //显示弹窗
    var url = webSocketURL + "/view/show/index.vm?screenId=a8910f86ba780f9887748289a53ee12b&POINT_CODE=" + pointCode + '&ASSESSTYPE=monthly&MONITORTIME=' + pageParams.serviceParams.MONITORTIME + "&showLink=" + SCENE_PARAMS.showLink;
    /* setTimeout(function () {
        addPointInfoWindowToMap(point, url, "447px", "730px", SCENE_CONFIG.findLayerByCode("drinkingPointWaterLevelLayer").name);
    }, 300) */
    //TODO:进行断面的溯源
    /*queryGraphicsLayer(SCENE_CONFIG.findLayerByCode("drinkingPointWaterLevelLayer").name, 'POINT_CODE', pointCode, function (graphics) {
        if (graphics.length > 0) {
            handleSectionClick(graphics[0]);
        }
    })*/
    //TODO:显示断面关联的控制单元

    //发送显示LeGo弹窗的消息
    var data = [
        {
            "shareCode": "showLegoDialog",
            "runtimeValue": "true"
        },
        {
            code: 'dialogName',
            shareCode: 'dialogName',
            runtimeValue: 'waterDialogFractureSurfaceComponent'
        }, {
            code: 'dialogParmas',
            shareCode: 'dialogParmas',
            runtimeValue: {
                monitorTime: pageParams.serviceParams.MONITORTIME,
                // assessType: pageParams.serviceParams.ASSESSTYPE,
                assessType: 'monthly',
                pointCode: pointCode,
            }
        }
    ]
    sendMessage(data)
}
/**
 * 触发点击行政区的操作
 * @param point 点位数据
 */
function handleRegionClick(isSendMessage) {
    // 移除所有临时图层
    SCENE_CONFIG.removeAllTempLayer();
    pageParams.serviceParams.DRINK_ID = null;
    REGION_LAYERS.setLayerVisibilityByRegionCode(pageParams.serviceParams.REGION_CODE);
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
    REGION_MARK_LAYERS.removeAllMarks();
    // 移除所有临时图层
    SCENE_CONFIG.removeAllTempLayer();
    pageParams.serviceParams.DRINK_ID = null;
    WSYSTEM_LAYERS.setLayerVisibilityByWsystemCode(pageParams.serviceParams.WSYSTEM_NAME);
    WSYSTEM_LAYERS.zoomToWsystem(pageParams.serviceParams.WSYSTEM_NAME);
}

/**
 * 触发饮用水源地点击的操作
 * @param point 点位数据
 */
function handleDrinkClick(drinkId, drinkName) {
    //如果有饮用水源地图层，则定位到对应饮用水源图层的位置
    if (getLayer(SCENE_CONFIG.findLayerByCode("drinkingLayer").name)) {
        //否则定位到饮用水源地断面位置
        queryGraphicsLayer(SCENE_CONFIG.findLayerByCode("drinkingLayer").name, SCENE_CONFIG.findLayerByCode("drinkingLayer").uniqueKey, drinkName, function (graphics) {
            if (graphics.length > 0) {
                zoomToGraphics(graphics);
            } else {
                //否则定位到饮用水源地断面位置
                queryGraphicsLayer(SCENE_CONFIG.findLayerByCode("drinkingPointWaterLevelLayer").name, 'DRINK_ID', drinkId, function (graphics) {
                    if (graphics.length > 0) {
                        zoomToGraphics(graphics, 1);
                    }
                })
            }
        })
    } else {
        //否则定位到饮用水源地断面位置
        queryGraphicsLayer(SCENE_CONFIG.findLayerByCode("drinkingPointWaterLevelLayer").name, 'DRINK_ID', drinkId, function (graphics) {
            if (graphics.length > 0) {
                zoomToGraphics(graphics, 0.1);
            }
        })
    }
}
/**
 * 点击入河排污口的事件
 * @param point 点位数据
 */
function handleQuesClick(point, isSendMessage) {
    var quesId = point.attributes.QUES_ID;
    // 移除所有临时图层
    removeCustomLayer(SCENE_CONFIG.findLayerByCode("tempSectionHighPoint").name);
    // 显示波纹效果
    showPointRipplePoint(SCENE_CONFIG.findLayerByCode("tempSectionHighPoint").name, point, null, null, 40, 40, {
        pointerEvent: 'none',
        zindex: 2 //可选，设置图层的z-index，默认为100
    });
    // 保存点击的点
    point.geometry.x = Number(point.geometry.x);
    point.geometry.y = Number(point.geometry.y);
    //定位到断面的位置
    setMapCenter(point.geometry.x, point.geometry.y);
    //显示弹窗
    var url = webSocketURL + "/view/show/index.vm?screenId=bcd97c9ae2bd58eb61492da3c4deb0d8&POINT_CODE=" + quesId + "&showLink=" + SCENE_PARAMS.showLink;
    setTimeout(function () {
        addInfoWindowToMap(point, url, "420px", "357px", SCENE_CONFIG.findLayerByCode("drinkingQuesLayer").name);
    }, 300)
}
/**
 * 点击入河排污口的事件
 * @param point 点位数据
 */
function handleRiskClick(point, isSendMessage) {
    var sid = point.attributes.SID;
    // 移除所有临时图层
    removeCustomLayer(SCENE_CONFIG.findLayerByCode("tempSectionHighPoint").name);
    // 显示波纹效果
    showPointRipplePoint(SCENE_CONFIG.findLayerByCode("tempSectionHighPoint").name, point, null, null, 40, 40, {
        pointerEvent: 'none',
        zindex: 2 //可选，设置图层的z-index，默认为100
    });
    // 保存点击的点
    point.geometry.x = Number(point.geometry.x);
    point.geometry.y = Number(point.geometry.y);
    //定位到断面的位置
    setMapCenter(point.geometry.x, point.geometry.y);
    //显示弹窗
    var url = webSocketURL + "/view/show/index.vm?screenId=6b6d3c15b92e680fa1f03923682b547f&SID=" + sid + "&showLink=" + SCENE_PARAMS.showLink;
    setTimeout(function () {
        addInfoWindowToMap(point, url, "420px", "240px", SCENE_CONFIG.findLayerByCode("drinkingRiskLayer").name);
    }, 300)

    //发送显示LeGo弹窗的消息
    var data = [
        {
            "shareCode": "showLegoDialog",
            "runtimeValue": "true"
        },
        {
            code: 'dialogName',
            shareCode: 'dialogName',
            runtimeValue: 'waterRiskSourceDialogComponent'
        }, {
            code: 'dialogParmas',
            shareCode: 'dialogParmas',
            runtimeValue: {
                sid: sid
            }
        }
    ]
    sendMessage(data)
}

/**
 * 水源地图层过滤
 * @param managerTypeCode 水源地管理类型
 */
function filterDrinkLayer(managerTypeCode) {
    filterLayers(
        { layerNames: [SCENE_CONFIG.findLayerByCode("drinkingLayer").name], filter: { where: SCENE_CONFIG.findLayerByCode("drinkingLayer").filterKey + "='" + managerTypeCode.toUpperCase() + "'" } }
    )
}

/**
 * 点位图标渲染事件
 * @param waterLevelType 类型
 */
function pointLayerRenderer(waterLevelType, polluteCode) {
    var waterLevelInfoValues = [
        ["city, 1", "drink_city_1"],
        ["city, 2", "drink_city_2"],
        ["city, 3", "drink_city_3"],
        ["city, 4", "drink_city_4"],
        ["city, 5", "drink_city_5"],
        ["city, 6", "drink_city_6"],
        ["city, ", "国_默认1"],
        ["county, 1", "drink_county_1"],
        ["county, 2", "drink_county_2"],
        ["county, 3", "drink_county_3"],
        ["county, 4", "drink_county_4"],
        ["county, 5", "drink_county_5"],
        ["county, 6", "drink_county_6"],
        ["county, ", "省_默认1"],
        ["town, 1", "drink_town_1"],
        ["town, 2", "drink_town_2"],
        ["town, 3", "drink_town_3"],
        ["town, 4", "drink_town_4"],
        ["town, 5", "drink_town_5"],
        ["town, 6", "drink_town_6"],
        ["town, ", "自_默认1"]
    ];
    var standardInfoValues = [
        ["city, 1", "国达"],
        ["city, 0", "国超"],
        ["city, ", "国达标无数据"],
        ["county, 1", "省达"],
        ["county, 0", "省超"],
        ["county, ", "省达标无数据"]
        ["town, 1", "市达"],
        ["town, 0", "市超"],
        ["town, ", "市达标无数据"]
    ];
    var changeInfoValues = [
        ["city, 上升", "国-上升"],
        ["city, 下降", "国-下降"],
        ["city, 持平", "国-持平"],
        ["city, ", "国_默认1"],
        ["county, 上升", "省-上升"],
        ["county, 下降", "省-下降"],
        ["county, 持平", "省-持平"],
        ["county, ", "省_默认1"],
        ["town, 上升", "市控-上升"],
        ["town, 下降", "市控-下降"],
        ["town, 持平", "市控-持平"],
        ["town, ", "自_默认1"]
    ];
    var pollluteInfoValues = [
        ["city, 1", "国_Ⅰ类_42"],
        ["city, 2", "国_Ⅱ类_42"],
        ["city, 3", "国_Ⅲ类_42"],
        ["city, 4", "国_Ⅳ类_42"],
        ["city, 5", "国_Ⅴ类_42"],
        ["city, 6", "国_劣Ⅴ类_42"],
        ["city, ", "国达标无数据"],
        ["county, 1", "省_Ⅰ类_42"],
        ["county, 2", "省_Ⅱ类_42"],
        ["county, 3", "省_Ⅲ类_42"],
        ["county, 4", "省_Ⅳ类_42"],
        ["county, 5", "省_Ⅴ类_42"],
        ["county, 6", "省_劣Ⅴ类_42"],
        ["county, ", "省达标无数据"],
        ["town, 1", "市_Ⅰ类_42"],
        ["town, 2", "市_Ⅱ类_42"],
        ["town, 3", "市_Ⅲ类_42"],
        ["town, 4", "市_Ⅳ类_42"],
        ["town, 5", "市_Ⅴ类_42"],
        ["town, 6", "市_劣Ⅴ类_42"],
        ["town, ", "市达标无数据"]
    ]
    var renderer = {
        "type": "uniqueValue",
        "field1": "MANAGER_TYPE_CODE",
        "field2": "CODE_WATERQUALITYLEVEL",
        "fieldDelimiter": ", ",
        "defaultSymbol": {
            "htmlTemplate": "<img title='${pointName}' style='width:45px;height:45px;cursor: pointer' src='../public/html_template/6DGciSBOJWoGKLxX/s_mr1.png'>",
            "templateParams": {
                "${pointName}": "POINT_NAME",
                "${polluteValue}": "POLLUTE_VALUE"
            }
        },
        "infoTemplate": {
            "value": "{0}",
            "symbol": {
                "htmlTemplate": "<img title='${pointName}' style='width:45px;height:45px;cursor: pointer' src='../public/html_template/6DGciSBOJWoGKLxX/{1}.png'/>",
                "templateParams": {
                    "${pointName}": "POINT_NAME",
                    "${polluteValue}": "POLLUTE_VALUE"
                }
            }
        }
    }
    if (waterLevelType == "standard") {
        renderer.field2 = "ISSTANDARDS";
        renderer.infoValues = standardInfoValues;
    } else if (waterLevelType == "change") {
        renderer.field2 = "WATERLEVEL_CHANGE";
        renderer.infoValues = changeInfoValues;
    } else if (waterLevelType == "pollute") {
        renderer.infoValues = pollluteInfoValues;
        renderer.field2 = polluteCode + "_WATERLEVEL";
        renderer.infoTemplate.symbol = {
            "htmlTemplate": "<div title='${pointName}' style='position:relative; text-align: center;'><img style='width:45px;height:45px;cursor: pointer' src='../public/html_template/6DGciSBOJWoGKLxX/{1}.png'/><div style='position:absolute;top:15px;left:0;right:0;z-index:2;\font-weight:bold;font-style:normal;color:#ffffff;text-align:center;font-size:9px;'>${polluteValue}</div></div>",
            "templateParams": {
                "${pointName}": "POINT_NAME",
                "${polluteValue}": polluteCode + "_VALUE"
            }
        }
    } else {
        renderer.field2 = "CODE_WATERQUALITYLEVEL";
        renderer.infoValues = waterLevelInfoValues;
    }
    processRenderer(renderer);
    var layerName = SCENE_CONFIG.findLayerByCode("drinkingPointWaterLevelLayer").name;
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
        var htmlTemplate = stringFormatByHtml(symbol.htmlTemplate, symbol.templateParams, graphics[i].attributes);
        graphics[i].htmlTemplate = htmlTemplate;
        graphics[i].draw();
    }
    publishEvent('change-layer-renderer', {
        layerName: layerName,
        renderer: renderer
    })

    /**
     * 根据模板生成渲染信息
     * @param renderer   原始渲染信息
     */
    function processRenderer(renderer) {
        var rendererTypeKeys = new Map([
            ['uniqueValue', 'uniqueValueInfos'],
            ['classBreaks', 'classBreakInfos']
        ]);
        if (renderer && renderer.infoValues && renderer.infoValues.length && renderer.infoValues.length > 0) {
            var rendererKey = rendererTypeKeys.get(renderer.type);
            renderer[rendererKey] = [];
            renderer.infoValues.forEach(function (infoValue) {
                renderer[rendererKey].push(JSON.parse(stringFormat(JSON.stringify(renderer.infoTemplate), infoValue)));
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
                        str = str.replace(new RegExp('\\' + param, "gm"), properties[params[param]]);
                    } else {
                        str = str.replace(new RegExp('\\' + param, "gm"), params[param]);
                    }
                }
            }
        }
        return str;
    }
}

/**场景销毁********************************************************************************************************/
//订阅销毁场景的事件
var subscribeHandler = null;
subscribeEvent(
    "scene_destroy",
    function (sceneObj) {
        //注意一定要根据场景名称判断
        if (sceneObj.name === pageParams.sceneName) {
            console.log(pageParams.sceneName + "场景开始场景销毁事件");
            // 需要处理的操作逻辑，销毁地图监听事件
            //if (handler && handler.remove instanceof Function)         {
            //	handler.remove();
            //}
            //setLayerVisibility(pageParams.imageBaseMapId,false);
            //setLayerVisibility(pageParams.defaultBaseMapId,true);
            //移除通过代码添加的图层
            SCENE_CONFIG.removeAllSceneLayer();
            REGION_LAYERS.removeAllSceneLayer();
            //如果存在地图缩放事件，则移除
            EVENT_TOOL.removeAllEvnet();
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
            // 销毁考核结果图层的style dom
            if (assessmentLayerStyleDOM) {
                assessmentLayerStyleDOM.remove();
            }

        }
    },
    function (event) {
        subscribeHandler = event;
    }
)

/**
 * 对考核结果图层添加特殊的样式以解决点位被行政区标注盖住的问题
 */
function addAssessmenetLayerStyle() {
    const styleDom = document.createElement('style');
    styleDom.innerHTML = `
    #水环境-饮用水源地-饮用水源地行政区考核结果 {
      z-index: 999999999 !important;
    }
  `;
    document.head.appendChild(styleDom);
    assessmentLayerStyleDOM = styleDom;
}
addAssessmenetLayerStyle();

