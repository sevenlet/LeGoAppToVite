//@ sourceURL=大气热点网格实现.js
let mapHotspotgrid = (() => {

    let htmlTool = {
        /**
         * 封装的ajax请求函数
         * @param url 地址
         * @param params 表单参数
         * @param type post或get
         * @param option 其他ajax配置，参考$.ajax
         * @returns {Promise<{}>}
         */
        async ajax(url, params, type, option) {
            return new Promise((resolve, reject) => {
                let ajaxOption = {
                    url: url,
                    type: type ? type : 'post',
                    data: params,
                    dataType: 'json',
                    success: function (result) {
                        resolve(result);
                    },
                    error: function (e) {
                        reject(e);
                    }
                }
                $.extend(ajaxOption, option);
                $.ajax(ajaxOption);
            })
        }
    }

    const windowUrlParams = Tool.getUrlParams(window.location.href);
    // 通用接口地址
    let serviceUrl = windowUrlParams.serviceUrl || 'http://192.168.0.202:7777/service';
    if (!serviceUrl) {
        serviceUrl = window.location.protocol + "//" + window.location.host + "/service";
    } else if (!serviceUrl.startsWith("http")) {
        serviceUrl = window.location.protocol + "//" + window.location.host + serviceUrl;
    }

    let hotspotGridLayerId = '热点网格图层';
    let highLightLayerId = '高亮网格图层';
    let gridAlarmLayerId = '网格报警图层';
    //全域网格空间json数据
    let hotgridGeoJson = null;

    let gridLastParams = {};

    const EVENT_NAMES = { //图层组件的消息，组件的输入输出
        // 发送socket消息，主要用于与大屏通讯
        SEND_SOCKET_MSG: 'send-socket-msg'
    }

    /**
     * 移除热点网格图层
     */
    function removeHostpotGridLayer() {
        TMap.removeLayer(hotspotGridLayerId);
        TMap.removeLayer(hotspotGridLayerId + "1");
        TMap.removeLayer(hotspotGridLayerId + '2');

        isGridActived = false;
    }

    /**
     * 移除高亮网格
     */
    function removeHighLightLayer() {
        TMap.removeLayer(highLightLayerId);
    }

    /**
     * 移除报警网格
     */
    function removeAlarmWarnLayer() {
        TMap.removeLayer(gridAlarmLayerId);
        TMap.removeLayer(gridAlarmLayerId + '2');
    }

    /**
     * 多个网格高亮
     */
    function hightLightBatchGrid(gridInfoList) {
        removeHighLightLayer();
        let featureList = [];
        for (let i = 0; i < gridInfoList.length; i++) {
            let geomJson = JSON.parse(gridInfoList[i].geojson !== undefined ? gridInfoList[i].geojson : gridInfoList[i].GEOJSON);
            let feature = {
                "type": "Feature",
                "geometry": geomJson,
                "properties": {
                    "name": "",
                    "center": 0,
                    "parent": 0,
                    "level": 1,
                    "dust": 30,
                    "fog": 10
                }
            }
            featureList.push(feature);
        }
        let opdata = {
            "type": "FeatureCollection",
            "features": featureList
        }
        let layerConfig = {
            id: highLightLayerId, // 图层名
            visible: true, // 可见性
            dataSource: {
                type: 'GeoJSON', // 数据类型
                data: opdata // GeoJSON 数据
            },
            geometryType: 'line', // 几何类型（点线面）
            renderer: {
                type: 'simple',
                symbol: {
                    esri: {
                        type: 'esriSLS',
                        style: 'esriSLSSolid',
                        color: [0, 255, 255],
                        width: 4
                    }
                }
            }
        };
        // 添加网格高亮图层
        TMap.addLayer('Vector', layerConfig);
        TMap.reorderLayer(highLightLayerId, 109.5);
    }

    /**
     * 网格报警图层
     */
    async function addGridAlarmLayer(gridInfoList, dateType) {
        //移除旧图层
        removeAlarmWarnLayer();

        if (!gridInfoList || gridInfoList.length === 0) {
            return;
        }

        // await showAllGridlayer(gridAlarmLayerId + '2', {
        //     renderer: {
        //         symbol: {
        //             esri: {
        //                 outline: {
        //                     color: [100, 100, 100, 125], // 边线颜色
        //                     width: 1 // 边线宽度
        //                 }
        //             }
        //         }
        //     }
        // });

        let featureList = [];
        for (let i = 0; i < gridInfoList.length; i++) {
            let geomJson = JSON.parse(gridInfoList[i].geojson !== undefined ? gridInfoList[i].geojson : gridInfoList[i].GEOJSON);
            gridInfoList[i].warnNum = gridInfoList[i].warn_num !== undefined ? gridInfoList[i].warn_num : 0;
            let feature = {
                "type": "Feature",
                "geometry": geomJson,
                "properties": gridInfoList[i],
            }
            featureList.push(feature);
        }
        let layerConfig = {
            id: gridAlarmLayerId, // 图层名
            visible: true, // 可见性
            dataSource: {
                type: 'GeoJSON', // 数据类型
                data: {
                    "type": "FeatureCollection",
                    "features": featureList
                }
            },
            geometryType: 'polygon', // 几何类型（点线面）
            renderer: {
                type: 'classBreaks',
                field: 'warnNum', // 渲染字段
                minValue: 1, // 区间的最小值
                defaultSymbol: { // 默认样式
                    esri: {
                        type: 'esriSFS', // 填充类型,此处是esriSFS（简单面样式），面常用的的符号类型有esriSFS（简单面样式）、esriPFS（图片面样式）
                        style: 'esriSFSSolid', // 填充样式，此处为esriSFSSolid，常用的有esriSFSNull（不显示）和esriSFSSolid（显示）、esriSFSBackwardDiagonal（后对角线填充）、esriSFSCross（十字架填充）、
                        //esriSFSDiagonalCross（对角线填充）、esriSFSForwardDiagonal（前对角线填充）、esriSFSHorizontal（水平整体对角线填充）、esriSFSVertical（垂直整体对角线填充）
                        color: [224, 182, 175], // 填充颜色(淡粉色)
                        outline: { // 边线样式信息，同线图层simple(简单渲染)的symbol
                            type: 'esriSLS', // 边线类型
                            style: 'esriSLSSolid', // 边线线型
                            color: [253, 19, 2], // 边线颜色(淡粉色)
                            width: 2 // 边线宽度
                        }
                    }
                },
                classBreakInfos: [{
                    classMinValue: 1,// 该分级级别的最小值
                    classMaxValue: 10, // 该分级级别的最大值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS', // 填充类型,此处是esriSFS（简单面样式），面常用的的符号类型有esriSFS（简单面样式）、esriPFS（图片面样式）
                            style: 'esriSFSSolid', // 填充样式，此处为esriSFSSolid，常用的有esriSFSNull（不显示）和esriSFSSolid（显示）、esriSFSBackwardDiagonal（后对角线填充）、esriSFSCross（十字架填充）、
                            //esriSFSDiagonalCross（对角线填充）、esriSFSForwardDiagonal（前对角线填充）、esriSFSHorizontal（水平整体对角线填充）、esriSFSVertical（垂直整体对角线填充）
                            color: [224, 182, 175], // 填充颜色(淡粉色)
                            outline: { // 边线样式信息，同线图层simple(简单渲染)的symbol
                                type: 'esriSLS', // 边线类型
                                style: 'esriSLSSolid', // 边线线型
                                color: [253, 19, 2], // 边线颜色(淡粉色)
                                width: 2 // 边线宽度
                            }
                        }
                    }
                }, {
                    classMinValue: 11,// 该分级级别的最小值
                    classMaxValue: 20, // 该分级级别的最大值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS', // 填充类型,此处是esriSFS（简单面样式），面常用的的符号类型有esriSFS（简单面样式）、esriPFS（图片面样式）
                            style: 'esriSFSSolid', // 填充样式，此处为esriSFSSolid，常用的有esriSFSNull（不显示）和esriSFSSolid（显示）、esriSFSBackwardDiagonal（后对角线填充）、esriSFSCross（十字架填充）、
                            //esriSFSDiagonalCross（对角线填充）、esriSFSForwardDiagonal（前对角线填充）、esriSFSHorizontal（水平整体对角线填充）、esriSFSVertical（垂直整体对角线填充）
                            color: [252, 161, 54], // 填充颜色（橙色）
                            outline: { // 边线样式信息，同线图层simple(简单渲染)的symbol
                                type: 'esriSLS', // 边线类型
                                style: 'esriSLSSolid', // 边线线型
                                color: [253, 19, 2], // 边线颜色（橙色）
                                width: 2 // 边线宽度
                            }
                        }
                    }
                }, {
                    classMinValue: 21,// 该分级级别的最小值
                    classMaxValue: 30, // 该分级级别的最大值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS', // 填充类型,此处是esriSFS（简单面样式），面常用的的符号类型有esriSFS（简单面样式）、esriPFS（图片面样式）
                            style: 'esriSFSSolid', // 填充样式，此处为esriSFSSolid，常用的有esriSFSNull（不显示）和esriSFSSolid（显示）、esriSFSBackwardDiagonal（后对角线填充）、esriSFSCross（十字架填充）、
                            //esriSFSDiagonalCross（对角线填充）、esriSFSForwardDiagonal（前对角线填充）、esriSFSHorizontal（水平整体对角线填充）、esriSFSVertical（垂直整体对角线填充）
                            color: [244, 132, 130], // 填充颜色（粉红色）
                            outline: { // 边线样式信息，同线图层simple(简单渲染)的symbol
                                type: 'esriSLS', // 边线类型
                                style: 'esriSLSSolid', // 边线线型
                                color: [253, 19, 2], // 边线颜色（粉红色）
                                width: 2 // 边线宽度
                            }
                        }
                    }
                }, {
                    classMinValue: 31,// 该分级级别的最小值
                    // classMaxValue: 40, // 该分级级别的最大值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS', // 填充类型,此处是esriSFS（简单面样式），面常用的的符号类型有esriSFS（简单面样式）、esriPFS（图片面样式）
                            style: 'esriSFSSolid', // 填充样式，此处为esriSFSSolid，常用的有esriSFSNull（不显示）和esriSFSSolid（显示）、esriSFSBackwardDiagonal（后对角线填充）、esriSFSCross（十字架填充）、
                            //esriSFSDiagonalCross（对角线填充）、esriSFSForwardDiagonal（前对角线填充）、esriSFSHorizontal（水平整体对角线填充）、esriSFSVertical（垂直整体对角线填充）
                            color: [202, 75, 81], // 填充颜色（红色）
                            outline: { // 边线样式信息，同线图层simple(简单渲染)的symbol
                                type: 'esriSLS', // 边线类型
                                style: 'esriSLSSolid', // 边线线型
                                color: [253, 19, 2], // 边线颜色（红色）
                                width: 2 // 边线宽度
                            }
                        }
                    }
                }]
            }

        };
        // 添加网格报警图层
        TMap.addLayer('Vector', layerConfig);
        //等待将上一个详情页面关闭后，在打开新的，否则容易导致还是展示旧的或者误关。
        await new Promise(resolve => {
            setTimeout(resolve, 100);
        });
        var layer = TMap.getLayer(gridAlarmLayerId);
        console.log("报警图层" + layer);
        //加载点击事件
        Layer.registerEvent(gridAlarmLayerId, {
            click: function (event) {
                console.log("报警界面监听的点击事件");
                let gridInfo = event.feature.properties;
                Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {
                    type: 'doViewOperation',
                    data: [{
                        type: 'doFunction',
                        key: 'showViewDialog',
                        value: {
                            //目标页面路径
                            pageId: 'airSource',
                            //参数路径，不设置时同pageId
                            paramsLocation: 'airSource',
                            //目标页面相关参数
                            params: {
                                GRID_CODE: gridInfo.GRID_CODE,
                                COUNT_ID: gridInfo.COUNT_ID,
                                monitorTime: gridInfo.START_TIME,
                                minTitleName: gridInfo.GRID_CODE,
                            },
                        },
                    }],
                });

            }
        }, function (eventHandle) {
            console.log("报警界面监听回调");
            clickEventHandle = eventHandle;
        })
        TMap.reorderLayer(gridAlarmLayerId, 103.4);
    }

    /**
     * 打开网格详情
     * @param param
     */
    async function toGridDetail(param) {
        await closeRightLayerPage('网格详情');
        //等待将上一个详情页面关闭后，在打开新的，否则容易导致还是展示旧的或者误关。
        await new Promise(resolve => {
            setTimeout(resolve, 100);
        });
        // 高亮对应网格
        await highLightGridByGridCode(param.GRID_CODE);
        // 右侧展示网格基本信息
        let url = '/view/view/show/index.vm?screenId=f0726f9d6b97932c215170dd94d22356';
        //旧版外部引入
        //let url = '/view/view/show/index.vm?screenId=4e879c1239a4b16d087837416010c631';
        url = url + '&gridCode=' + (param.GRID_CODE || '');
        url = url + '&monitorTime=' + (param.MONITOR_TIME || '');
        url = url + '&monitorType=' + (param.MONITOR_TYPE || '');
        url = url + '&startTime=' + (param.MONITOR_START_TIME || '');
        url = url + '&endTime=' + (param.MONITOR_END_TIME || '');
        url = url + '&pollutant=' + (param.pollutant || '');
        let message = {
            "id": "",
            "type": "runInteractive",
            "data": [{
                "code": "showLayerPage",
                "shareCode": "showLayerPage",
                "runtimeValue": JSON.stringify({
                    simpleName: '',
                    layerName: '网格详情',
                    visible: true,
                    iconUrl: '',
                    contentUrl: url,
                }),
            }],
        }
        await sendMessage(message);
    }


    /**
     * 热点网格图层
     */
    async function hotspotGridLayer(param) {
        //配置两个热点网格渲染图层，主要用于时间轴播放切换
        gridLastParams = param;
        let thisHotspotGridLayerId = hotspotGridLayerId;
        let oldHotspotGridLayerId = null;
        if (TMap.getLayer(hotspotGridLayerId) != null) {
            oldHotspotGridLayerId = hotspotGridLayerId;
            thisHotspotGridLayerId = hotspotGridLayerId + '1';
        } else {
            oldHotspotGridLayerId = hotspotGridLayerId + '1';
        }
        const layerConfig = {
            id: thisHotspotGridLayerId,
            visible: true,
            dataSource: {
                data: '/hotspot-grid/api/hotspotgrid/hgTilesOnline/hgJson',
                params: param
            },
            //图层加载完成后的回调，主要用于后续注册事件等
            async load() {
                // registerMapClickEvent();
            },
        };
        TMap.addLayer('VectorTile', layerConfig);
        await showAllGridlayer(hotspotGridLayerId + '2');
        Layer.registerEvent(hotspotGridLayerId + '2', {
            // click: function (event) {
            //     var mapPoint = event.mapPoint;
            //     // 将墨卡托坐标转WGS84坐标
            //     let mPoint = Tool.mercatorToWGS84(mapPoint);
            //     // 根据地图点位定位网格，将其高亮,并展示内部空气测点
            //     highLightGridByMapPoint(mPoint);
            // }
        });

        //主要用于时间轴自动播放时不出现缺图效果
        setTimeout(function () {
            TMap.removeLayer(oldHotspotGridLayerId);
        }, 2500)

        isGridActived = true;

        TMap.reorderLayer(hotspotGridLayerId, 103.1);
        TMap.reorderLayer(hotspotGridLayerId + '2', 103.2);
    }

    /**
     * 渲染全量网格
     * @param layerId
     * @param layerConfig
     * @returns {Promise<void>}
     */
    async function showAllGridlayer(layerId, layerConfig) {
        if (hotgridGeoJson == null) {
            let geoJsonListUrl = serviceUrl + '/serviceinterface/search/run.action?interfaceId=5e92a0b9ac301130d59d32acda349728&token=dcp';
            let res = await htmlTool.ajax(geoJsonListUrl)
            if (res.data) {
                hotgridGeoJson = { "type": "GeometryCollection", "geometries": [] };
                for (let item of res.data) {
                    hotgridGeoJson.geometries.push(JSON.parse(item.GEOJSON));
                }
            }
        }

        // let geojson = JSON.parse(JSON.stringify(hotgridGeoJson));
        let geojson = hotgridGeoJson;
        let featureList = [];
        for (let i = 0; i < geojson.geometries.length; i++) {
            let geomJson = geojson.geometries[i];
            let feature = {
                "type": "Feature",
                "geometry": geomJson,
                "properties": {},
            }
            featureList.push(feature);
        }
        let opdata = {
            "type": "FeatureCollection",
            "features": featureList
        }
        let layerConfig2 = {
            id: layerId, // 图层名
            visible: true, // 可见性
            dataSource: {
                type: 'GeoJSON', // 数据类型
                data: opdata // GeoJSON 数据
            },
            geometryType: 'polygon', // 几何类型（点线面）
            renderer: {
                type: 'simple',
                symbol: {
                    esri: {
                        type: 'esriSFS', // 填充类型,此处是esriSFS（简单面样式），面常用的的符号类型有esriSFS（简单面样式）、esriPFS（图片面样式）
                        style: 'esriSFSSolid', // 填充样式，此处为esriSFSSolid，常用的有esriSFSNull（不显示）和esriSFSSolid（显示）、esriSFSBackwardDiagonal（后对角线填充）、esriSFSCross（十字架填充）、
                        //esriSFSDiagonalCross（对角线填充）、esriSFSForwardDiagonal（前对角线填充）、esriSFSHorizontal（水平整体对角线填充）、esriSFSVertical（垂直整体对角线填充）
                        color: [0, 0, 0, 0], // 填充颜色
                        outline: { // 边线样式信息，同线图层simple(简单渲染)的symbol
                            type: 'esriSLS', // 边线类型
                            style: 'esriSLSSolid', // 边线线型
                            color: [0, 0, 0, 0], // 边线颜色
                            width: 1 // 边线宽度
                        }
                    }
                }
            }
        };
        if (layerConfig) {
            $.extend(true, layerConfig2, layerConfig);
        }
        // 添加网格高亮图层
        TMap.addLayer('Vector', layerConfig2);
        //因为图层异步加载，此处稍微做下延时，保障后续相关操作时，图层已存在
        await new Promise(resolve => {
            setTimeout(function () {
                resolve();
            }, 50);
        })
    }

    let lastGridInfo = {};

    /**
     * 根据地图点位定位网格，将其高亮,并展示内部空气测点
     */
    async function highLightGridByMapPoint(mapPoint, params) {
        if (params) {
            gridLastParams = params;
        }
        let url = serviceUrl + '/serviceinterface/search/run.action?interfaceId=188db59c4ae539eba40f7e81708ff44d&token=dcp';
        // 通过经纬度查询所在网格
        let result = await htmlTool.ajax(url, {
            'longitude': mapPoint.longitude,
            'latitude': mapPoint.latitude
        })
        if (!result.data || result.data.length === 0) {
            return;
        }
        if (lastGridInfo.GRID_CODE === result.data[0].GRID_CODE) {
            return;
        }
        let param = {};
        param.GRID_CODE = result.data[0].GRID_CODE;
        param.MONITOR_TIME = gridLastParams.monitorStartTime;
        param.MONITOR_TYPE = gridLastParams.queryType;
        param.MONITOR_START_TIME = gridLastParams.monitorStartTime;
        param.MONITOR_END_TIME = gridLastParams.monitorEndTime;
        param.pollutant = gridLastParams.polluteCode;

        await toGridDetail(param);

    }

    /**
     * 根据网格编码定位网格，并将其高亮
     */
    async function highLightGridByGridCode(gridCode) {
        let url = serviceUrl + '/serviceinterface/search/run.action?interfaceId=c5561a784f5d3646c43925bcf91380c4&token=dcp';
        // 通过网格编码查询网格信息
        let result = await htmlTool.ajax(url, {
            'GRID_CODE': gridCode
        });
        // 定位
        if (result.data) {
            zoomToPoint(result.data.LONGITUDE, result.data.LATITUDE, 14);
            // 高亮网格
            let gridInfoList = [];
            gridInfoList.push(result.data)
            hightLightBatchGrid(gridInfoList);
        }
    }

    /**
     * 定位到点
     */
    function zoomToPoint(longitude, latitude, zoomLevel) {
        const options = {
            center: {
                'x': longitude,
                'y': latitude
            },
            level: zoomLevel // 可不传
        };
        TMap.goTo(options);
    }


    /**
     * 关闭大屏右侧多标签窗口
     */
    async function closeRightLayerPage(layerName) {
        let meeeage = {
            "id": "",
            "type": "runInteractive",
            "data": [{
                "code": "showLayerPage",
                "shareCode": "showLayerPage",
                "runtimeValue": JSON.stringify({
                    simpleName: '',
                    layerName: layerName,
                    visible: false,
                    contentUrl: 'xxxx',
                }),
            }]
        }
        await sendMessage(meeeage);
    }

    /**
     * 网格报警图层参数缓存
     */
    let gridAlarmParam = {};

    async function gridWarnHightLight(params) {
        gridAlarmParam = params;
        //移除旧图层
        removeAlarmWarnLayer();
        // 地图回归到默认层级和位置(函数在一张图主体中定义)
        // gotoDefaultHomeExtent();
        //如果时间类型为年，则调用网络报警年累计记录列表
        if (gridAlarmParam.monitorType === 'YEAR') {
            url = serviceUrl + '/serviceinterface/search/run.action?interfaceId=5e3d46b1a0ab67ceea92115b47f795dc&token=dcp';
            let yearResult = await htmlTool.ajax(url, {
                monitorType: gridAlarmParam.monitorType,
                gridCode: gridAlarmParam.gridCode,
                monitorTime: gridAlarmParam.monitorTime,
                pageSize: 5000,
                rankType: "desc",
                rankOver: "warn_num"
            });
            console.log("查询yearResult结束，yearResult为-------》" + yearResult);
            //网格报警图层
            await addGridAlarmLayer(yearResult.data, gridAlarmParam.monitorType);
        } else {
            //时间类型为小时或者月，则查询下面数据接口，并加载图层
            let url = serviceUrl + '/serviceinterface/search/run.action?interfaceId=bd84556e97113e0f71960dcb8293b747&token=dcp';
            if (gridAlarmParam.monitorType === 'MONTH') {
                url = serviceUrl + '/serviceinterface/search/run.action?interfaceId=6c06fe4bb3c933d6d843ffff4de4e500&token=dcp';
            }
            let result = await htmlTool.ajax(url, {
                pageSize: 10000,
                monitorType: gridAlarmParam.monitorType,
                gridCode: gridAlarmParam.gridCode,
                eventTypeCode: gridAlarmParam.eventTypeCode,
                pollute: gridAlarmParam.pollute,
                monitorTime: gridAlarmParam.monitorTime,
                distince: gridAlarmParam.distince,
                longitude: gridAlarmParam.longitude,
                latitude: gridAlarmParam.latitude
            });
            //网格报警图层
            await addGridAlarmLayer(result.data, gridAlarmParam.monitorType);
        }

    }

    window.highLightGridByMapPoint = highLightGridByMapPoint;


    /**
     * 等候一段时间
     * @param millisecond 延后毫秒数
     * @returns {Promise<void>}
     */
    async function waitTime(millisecond) {
        await new Promise(resolve => {
            setTimeout(function () {
                resolve();
            }, millisecond);
        });
    }


    Tool.subscribeEvent("gridWarnHightLight", async function (params) {
        console.log("gridWarnHightLight")
        //移除高亮网格图层
        removeHighLightLayer();
        //移除网格报警图层
        removeAlarmWarnLayer();
        // 网格报警图层
        gridWarnHightLight(params);
    });

    Tool.subscribeEvent("closeGridWarnHightLight", async function () {
        console.log("closeGridWarnHightLight")
        removeHighLightLayer();
        removeAlarmWarnLayer();
    });

    Tool.subscribeEvent("hotspotGridLayer", async function (params) {
        console.log("hotspotGridLayer");
        //移除高亮网格图层
        removeHighLightLayer();
        removeHostpotGridLayer();
        // 热点网格图层渲染
        hotspotGridLayer(params);
    });

    Tool.subscribeEvent("closeHotspotGridLayer", async function (params) {
        console.log("closeHotspotGridLayer");
        //移除高亮网格图层
        removeHighLightLayer();
        removeHostpotGridLayer();
    });

    Tool.subscribeEvent("gotoHighLightGridByGrid", async function (params) {
        console.log("gotoHighLightGridByGrid");
        //移除高亮网格图层
        removeHighLightLayer();
        highLightGridByGridCode(params.gridCode);
    });


    new function () {

    }

})();


window.mapHotspotgrid = mapHotspotgrid;






