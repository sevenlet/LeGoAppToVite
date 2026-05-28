//@ sourceURL=全景指挥(综合查询专用).js
//应用名称：全景指挥
var sceneName = 'one_map_qjzh';

//图层数据接口参数
var SERVICE_PARAMS = {
    REGION_CODE: '',
    AREA_CODE: ''
}


/**
 初始化webSocket连接
 * @param {String} 跨屏交互ID
 * @param {Function} receiveCallback 接受消息的回调
 * @param {Function} closeCallback 关闭连接的回调
 * @param {String} webSocketURL webSocket服务器地址
 * 注意第二个参数为对象，对象的key（water）为当前的场景名（该应用的含义）
 */
var thsMapSocket = ths.initSocket(clientCode, {
    [sceneName]: function (messageStr) {
        messageStr = JSON.parse(messageStr.data).data; // 这句话加上后可以保持和原来一样
        var message = JSON.parse(messageStr);
        if (message.type.toLowerCase() === "runinteractive" && message.data) {
            var msgs = message.data;
            changeRegion(msgs);
        }
    }
}, null, webSocketURL);

function changeRegion(msgs) {
    var is_refresh_update_Layer = false;
    msgs.forEach(function (msg) {
        console.log('大屏给GIS【全景指挥场景】发送了消息' + msg.shareCode);
        var runtimeValue = msg.runtimeValue;
        switch (msg.shareCode) {
            case 'REGION_CODE':
                SERVICE_PARAMS.REGION_CODE = runtimeValue;
                SERVICE_PARAMS.AREA_CODE = '';
                is_refresh_update_Layer = true;
                break;
            case 'AREA_CODE':
                SERVICE_PARAMS.AREA_CODE = runtimeValue;
                is_refresh_update_Layer = true;
                break;
            default:
                console.log('大屏给gis发送了消息' + msg.shareCode);
                break;
        }
    });

    if (is_refresh_update_Layer) {
        refresh_update_Layer();
        //定位行政区
        zoomToRegion();
    }
}

//刷新图层数据
function refresh_update_Layer() {
    var regionData = null;
    if (SERVICE_PARAMS.AREA_CODE) {
        $.ajax({
            url: serviceURL + "/serviceinterface/search/run.action?interfaceId=167a6c03c8b6bd3ed71187d47ec5f7b3&token=dcp",
            type: "POST",
            data: { "areaCode": SERVICE_PARAMS.AREA_CODE },
            async: false,
            cache: false,
            success: function (rsp) {
                regionData = rsp.data;
            }
        });
    }
    REGION_LAYERS.initRegionTypeByRegionCode(thsDefaultRegionCode);
    //如果有多个行政区，高亮定位多个行政区
    if (regionData) {
        let areaRegions = regionData.map(region => region.REGION_CODE);
        changeLayerRenderer(areaRegions, thsDefaultRegionCode);

    } else {
        //否则根据行政区编码高亮定位
        REGION_LAYERS.setLayerVisibilityByRegionCode(SERVICE_PARAMS.REGION_CODE);
        TMap.reorderLayer(REGION_LAYERS.layer_line_current, 100);
    }
    //根据行政区统高亮地图边框
    console.log('全景指挥-开始执行图层更新...region_type:' + REGION_LAYERS.region_type);

}

//默认加载一次
refresh_update_Layer();


// 接收地图缩放结束的句柄 2024-08-14 suyp
var mapZoomEndHandler;
mapZoomEnd(function (evt) {//地图放大缩小回调函数
    COMMON_LAYERS_TOOLS.changeRendererByLevel();
}, function (handle) {
    mapZoomEndHandler = handle;
});//地图缩放结束时调用此方法



var symbol = {
    type: 'esriSFS',
    style: 'esriSFSSolid',
    color: [255, 255, 255, 0],
    outline: {
        type: 'esriSLS',
        style: 'esriSLSSolid',
        //边线信息
        color: [0, 216, 255, 255], //边线颜色
        width: 3, //边线线宽
    },
}


//高亮区域的行政区边界，并定位
function changeLayerRenderer(areaRegions, regionCode) {
    var rendererInfo = {
        type: 'uniqueValue',
        field1: 'XZQDM',
        uniqueValueInfos: [],
    }
    //如果是省级默认截取2位进行比较，其它则截取4位进行比较
    var prefixLength = 2;
    if (REGION_LAYERS.region_type != 'provice') {
        prefixLength = 4;
    }
    var that = REGION_LAYERS;
    var coordinates = [];
    var layer = getLayer(that.layer_line_current)
    if (layer && layer.features.length >= 1) {
        var tempRegionCode = '';
        var tempRegionCode_12 = '';
        for (var g in layer.features) {
            tempRegionCode = String(layer.features[g].properties.XZQDM)
            tempRegionCode_12 = that.buildRegionCode_12(tempRegionCode)
            if (areaRegions && !areaRegions.includes(tempRegionCode_12)) {
                //非区域内的行政区设置为透明
                rendererInfo.uniqueValueInfos.push({
                    value: tempRegionCode,
                    symbol: that.symbol_hidden,
                })
            } else if (
                tempRegionCode.substring(0, prefixLength) ==
                regionCode.substring(0, prefixLength)
            ) {
                //找到对应的区域，重新设置高亮边界
                rendererInfo.uniqueValueInfos.push({
                    value: layer.features[g].properties.XZQDM,
                    symbol: symbol,
                })
                //将选择的自定义区域的每个区域的边界存储到数组中，用于后续计算最大范围，地图缩放
                var layerLonLatArr = layer.features[g].geometry.coordinates;
                layerLonLatArr.forEach(layerLonLat => {
                    layerLonLat.forEach(item => {
                        coordinates.push(item);
                    });
                });

            }
        }
        //刷新图层，高亮选中的行政区
        applyRenderer(that.layer_line_current, rendererInfo);
        TMap.reorderLayer(that.layer_line_current, 100);
        //定位到范围
        if (coordinates && coordinates.length > 0) {
            //调用turf工具获取点位的边界范围
            let areaValue = turf.bbox({ "type": "LineString", "coordinates": coordinates });
            const gotoParam = {
                extent: { xmin: areaValue[0], ymin: areaValue[1], xmax: areaValue[2], ymax: areaValue[3] }, // 必填，范围
                factor: 2, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
            }
            /**
            {
                xmin: 0, // 最小经度/墨卡托横坐标
                ymin: 0, // 最小纬度/墨卡托纵坐标
                xmax: 0, // 最大经度/墨卡托横坐标
                ymax: 0 // 最大纬度/墨卡托纵坐标
            } 
            */
            TMap.goTo(gotoParam);
        }
    }

}

/**
 * 2024-12-09
 * 监听消息事件，实现图层定位,福建演示使用，使用后删除
 * msg {object} 消息参数
 */
Tool.subscribeEvent('goto-layer-point', function (params) {
    console.log("全景指挥接收到综合查询行政区定位消息",params);
    /*---------行政区和定位处理，2024年12月9日添加，start----------------------------*/
    if(params && params.topicCode && params.topicCode==='0736666a-d95a-4200-ae0c-cab098bffe2d'){
        REGION_LAYERS.setLayerVisibilityByRegionCode(params.params.DATA_PKID);
        TMap.reorderLayer(REGION_LAYERS.layer_line_current, 100);


        //定位到点
        const params1 = {
        center: { x: params.longitude, y: params.latitude }, // 必填，定位点的经度、纬度
        level: 11, // 可选，地图级别（和 factor 二选一）
        offsetX: -250, //定位横向偏移量
        offsetY: -100, //定位纵向偏移量
        }
        TMap.goTo(params1);
    } 
   /*---------行政区和定位处理，2024年12月9日添加，end----------------------------*/


})


//订阅销毁场景的事件
var subscribeHandler = null;
subscribeEvent(
    "scene_destroy",
    function (sceneObj) {
        //注意一定要根据场景名称判断
        if (sceneObj.name != null && sceneObj.name.indexOf(sceneName) === 0) {
            console.log(sceneName + "场景开始场景销毁事件");
            //移除标注
            REGION_MARK_LAYERS.removeAllMarks();
            //移除通过代码添加的图层
            REGION_LAYERS.removeAllSceneLayer();
            // 销毁注册的地图缩放结束事件 2024-08-14 suyp
            if (mapZoomEndHandler) {
                TMap.unRegisterEvent(mapZoomEndHandler);
            }
            // 取消订阅的销毁场景事件
            if (subscribeHandler) {
                unsubscribe(subscribeHandler);
            }
            // 取消连接
            if (thsMapSocket) {
                // water要和建立WebSocket方法的第二个参数的key一致
                thsMapSocket.removeListenMessage(sceneName);
            }
        }
    },
    function (event) {
        subscribeHandler = event;
    }
);