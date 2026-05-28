//@ sourceURL=综合查询-大气热点网格实现.js
let zhxcHotspotGrid = (() => {
    const windowUrlParams = Tool.getUrlParams(window.location.href);
    // 通用接口地址
    let serviceUrl = windowUrlParams.serviceUrl || 'http://192.168.0.202:7777/service';
    if (!serviceUrl) {
        serviceUrl = window.location.protocol + "//" + window.location.host + "/service";
    } else if (!serviceUrl.startsWith("http")) {
        serviceUrl = window.location.protocol + "//" + window.location.host + serviceUrl;
    }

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


    async function getRequst(entityParam) {
        let tempGisData = [];

        let result = await htmlTool.ajax(serviceUrl + '/serviceinterface/search/run.action?interfaceId=8b5ca6a3009f750b5b1f19a415589682&token=dcp'
            , {
                // interfaceId: '8b5ca6a3009f750b5b1f19a415589682',
                // token: 'dcp',
                ENTITY_CODE: 'tag_yztgzqwg2_1663746770154',
                topicCode: '316d5f4e-f664-4f01-9ddb-7fc1a121648b',
                pageSize: 2000,
                pageNum: 1,
                HasAllTag: false,
                hasGather: false,
                sourcefields: 'POINT_CODE,GRID_CODE,POINT_NAME,GRID_TYPE,REGION_NAME2,STREET_CODE,STREET_NAME,LONGITUDE,LATITUDE,THS_GEOJSON,location_polygon,PM25,PM25_LEVEL,PM10,PM10_LEVEL,SO2,SO2_LEVEL,NO2,NO2_LEVEL,CO,CO_LEVEL,O3,O3_LEVEL',//字段
                queryField: 'POINT_NAME',
                keyword: entityParam.query.keyword, // 关键字
                tagJson: entityParam.info.tagJson ? (entityParam.info.tagJson) : '',//条件
                distance: entityParam.query.distance ? entityParam.query.distance + 'km' : '',
                locationField: 'location',
                //支持空间相交查询
                // useGisShape: !!labelGisRenderer.useGisShape,
                pointValue: entityParam.query.pointValue ? (entityParam.query.pointValue) : '',
                gisType: entityParam.query.gisType,
            }, 'get');


        for (let j = 0; j < result.page.list.length; j++) {
            result.page.list[j]['tagCode'] = 'tag_yztgzqwg2_1663746770154';
        }
        tempGisData = rebuildGisData(result.page.list);
        return tempGisData;

        //gis数据处理
        function rebuildGisData(data) {
            let gisData = [];
            if (data) {
                let LONGITUDE = null;
                let LATITUDE = null;
                for (const iterator of data) {
                    LONGITUDE = iterator.LONGITUDE;
                    LATITUDE = iterator.LATITUDE;
                    if (LONGITUDE > 0 && LONGITUDE < 180 && LATITUDE > 0 && LATITUDE < 90) {
                        gisData.push(iterator);
                    }
                }
            }
            return gisData;
        }

    }

    /**
     * 周边-展示高值区网格
     */
    async function showZhxcHotspotGridLayer(entityParam) {
        let layerName = entityParam.info.topicCode;
        let pollute = 'PM25';
        let tagJson = JSON.parse(entityParam.info.tagJson);
        if (tagJson && tagJson['8A5C7687DFF05DE98EDE72A46B7E9A4B']) {
            pollute = tagJson['8A5C7687DFF05DE98EDE72A46B7E9A4B'].split(',')[0];
        }
        // 获取数据list
        let gridInfoList = await getRequst(entityParam)
        //添加到周边查询的相关图层集合中，供后续清除图层使用。


        let featureList = [];
        for (let i = 0; i < gridInfoList.length; i++) {
            let geomJson = JSON.parse(gridInfoList[i].THS_GEOJSON);
            let feature = {
                "type": "Feature",
                "geometry": geomJson,
                "properties": gridInfoList[i],
            }
            featureList.push(feature);
        }
        let opdata = {
            "type": "FeatureCollection",
            "features": featureList
        }
        let layerConfig = {
            id: layerName, // 图层名
            visible: true, // 可见性
            dataSource: {
                type: 'GeoJSON', // 数据类型
                data: opdata // GeoJSON 数据
            },
            geometryType: 'polygon', // 几何类型（点线面）
            renderer: {
                type: 'uniqueValue', // 渲染类型
                field1: pollute + '_LEVEL', // 渲染字段(采用多字段进行唯一值渲染，可添加字段"field2""field3")
                fieldDelimiter: ', ', // 多字段的字段分割符（注意分隔符中的空格）
                defaultSymbol: { // 默认样式
                    esri: {
                        type: 'esriSFS', // 填充类型,此处是esriSFS（简单面样式），面常用的的符号类型有esriSFS（简单面样式）、esriPFS（图片面样式）
                        style: 'esriSFSSolid', // 填充样式，此处为esriSFSSolid，常用的有esriSFSNull（不显示）和esriSFSSolid（显示）、esriSFSBackwardDiagonal（后对角线填充）、esriSFSCross（十字架填充）、
                        //esriSFSDiagonalCross（对角线填充）、esriSFSForwardDiagonal（前对角线填充）、esriSFSHorizontal（水平整体对角线填充）、esriSFSVertical（垂直整体对角线填充）
                        color: [255, 255, 255, 100], // 填充颜色
                        outline: { // 边线样式信息，同线图层simple(简单渲染)的symbol
                            type: 'esriSLS', // 边线类型
                            style: 'esriSLSSolid', // 边线线型
                            color: [220, 220, 220, 255], // 边线颜色
                            width: 1 // 边线宽度
                        }
                    }
                },
                uniqueValueInfos: [{
                    value: '1', // 渲染字段的唯一值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS',
                            style: 'esriSFSSolid',
                            color: [89, 221, 142, 178],
                            outline: {
                                type: 'esriSLS',
                                style: 'esriSLSSolid',
                                color: [192, 192, 192, 255],
                                width: 1
                            }
                        }
                    }
                }, {
                    value: '2', // 渲染字段的唯一值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS',
                            style: 'esriSFSSolid',
                            color: [241, 198, 78, 178],
                            outline: {
                                type: 'esriSLS',
                                style: 'esriSLSSolid',
                                color: [192, 192, 192, 255],
                                width: 1
                            }
                        }
                    }
                }, {
                    value: '3', // 渲染字段的唯一值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS',
                            style: 'esriSFSSolid',
                            color: [255, 154, 77, 178],
                            outline: {
                                type: 'esriSLS',
                                style: 'esriSLSSolid',
                                color: [192, 192, 192, 255],
                                width: 1
                            }
                        }
                    }
                }, {
                    value: '4', // 渲染字段的唯一值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS',
                            style: 'esriSFSSolid',
                            color: [253, 91, 91, 178],
                            outline: {
                                type: 'esriSLS',
                                style: 'esriSLSSolid',
                                color: [192, 192, 192, 255],
                                width: 1
                            }
                        }
                    }
                }, {
                    value: '5', // 渲染字段的唯一值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS',
                            style: 'esriSFSSolid',
                            color: [133, 57, 205, 178],
                            outline: {
                                type: 'esriSLS',
                                style: 'esriSLSSolid',
                                color: [192, 192, 192, 255],
                                width: 1
                            }
                        }
                    }
                }, {
                    value: 6, // 渲染字段的唯一值
                    symbol: { // 样式
                        esri: {
                            type: 'esriSFS',
                            style: 'esriSFSSolid',
                            color: [186, 25, 25, 178],
                            outline: {
                                type: 'esriSLS',
                                style: 'esriSLSSolid',
                                color: [192, 192, 192, 255],
                                width: 1
                            }
                        }
                    }
                }]
            },
            load: function () {
                // Layer.registerEvent(layerName, {
                //     click: function (event) {
                //         let info = event.feature.properties;
                //         info.longitude = info.LONGITUDE;
                //         info.latitude = info.LATITUDE;
                //         highLightGridByMapPoint(info);
                //     }
                // }, function (eventHandle) {
                //     clickEventHandle = eventHandle;
                // })
            },
        };
        // 添加网格高亮图层
        TMap.removeLayer(layerConfig.id);
        TMap.addLayer('Vector', layerConfig);
        TMap.reorderLayer(layerName, 99);
    }

    Tool.subscribeEvent("showZhxcHotspotGridLayer", async function (entityParam) {
        console.log("showZhxcHotspotGridLayer")
        showZhxcHotspotGridLayer(entityParam);
    });

    Tool.subscribeEvent("removeZhxcHotspotGridLayer", async function (layerName) {
        console.log("removeZhxcHotspotGridLayer")
        TMap.removeLayer(layerName);
        let highLightLayerId = '高亮网格图层';
        TMap.removeLayer(highLightLayerId);
    });

    // 线索中心点位点击时加载热点网格逻辑
    Tool.subscribeEvent("showXszxHotspotGridLayer", async function (params) {
        let entityParam = {
            query: {
                distance: params.distince,
                pointValue: "[" + params.longitude + "," + params.latitude + "]",
                gisType: 'geo_distance',
            },
            info: {
                ENTITY_CODE: "xszx_tag_yztgzqwg2_1663746770154",
            },
        }
        console.log("showXszxHotspotGridLayer")
        showZhxcHotspotGridLayer(entityParam);
    });

    Tool.subscribeEvent("removeXszxHotspotGridLayer", async function () {
        console.log("removeXszxHotspotGridLayer")
        TMap.removeLayer("xszx_tag_yztgzqwg2_1663746770154");
    });



    new function () {
        console.log("初始化综合查询-大气热点网格的内部监听事件");


    }

})();

window.zhxcHotspotGrid = zhxcHotspotGrid;






