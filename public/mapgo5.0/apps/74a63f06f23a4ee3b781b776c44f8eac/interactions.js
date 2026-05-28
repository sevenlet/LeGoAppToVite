//@ sourceURL=地图动态加载图层API.js
let MapGoLayerLibraryTool = (() => {
    // 用于存储图层唯一标识所对应的图层 id 和图层信息中图层 id 及对应图例图层名的对应关系（多存一次图例图层名主要是为了自定义转换中可能会误操作图例图层名）
    const layerKeysCache = {
        'base': {
            // '0b699273acde4d1c808c0ec14d7a85c0': {
            //   layerId: '图层1',
            //   legendLayerId: '图层1'
            // }
        },
    };
    //已加载的图层ID缓存
    const loadedLayerIdCache = {};
    //图层起始层级
    let layerIndex = 100;

    /**
     * 获取需要添加的图层，排除已存在的图层
     * @param layerIds 传入的图层ID
     * @param layerPrefix 统一图层前缀
     * @returns {[]}
     */
    function getNeedAddLayers(layerIds, layerPrefix) {
        if (!layerPrefix) {
            layerPrefix = "";
        } else {
            let layerIdsNew = [];
            for (let i = 0; i < layerIds.length; i++) {
                let id = layerIds[i];
                //如果传入的图层ID本身就有该前缀，则去除前缀得到最初的图层ID
                if (id.indexOf(layerPrefix) === 0) {
                    id = id.substring(layerPrefix.length, id.length);
                }
                layerIdsNew.push(id);
            }
            layerIds = layerIdsNew;
        }
        let newIds = [];
        for (let id of layerIds) {
            if (TMap.getLayer(layerPrefix + id) != null) {
                console.info('图层已存在', id);
                continue;
            }
            newIds.push(id);
        }
        return newIds;
    }

    /**
     * 添加 MapGo 图层库的图层（不支持向图层列表中添加目录）
     * @param {Object} options
     * @param {string[]} options.layerConfigIds 要加载的图层库图层 id（这里指的图层在图层库中的唯一标识）
     * @param {boolean} [options.isOnlineLibrary=true] 是否为线上的图层库
     * @param {string} [options.requestBasePath='http://192.168.24.250:7777/mapgo5.0/'] 请求地址的基础路径
     * （如果是在线的图层库为MapGo的基础路径，如果为离线部署的图层库，请求地址为`${requestBasePath}/${layerID}/*`）
     * @param {Function} [options.processLayerJSON] 对每个图层配置处理的函数，返回处理后的图层配置
     * @param {Function} [options.processLegendJSON] 对每个图例配置处理的函数，返回处理后的图例配置
     * @param {Function} [options.callback] 添加完成的回调函数
     * @param {Function} [options.errorCallback] 添加失败的回调函数
     * @param {Function} [options.layerPrefix] 图层ID前缀
     * @example
     * MapGoLayerLibraryTool.addLayers({
     *   layerConfigIds: ['a8d6f7856c4d43a4bed94d6e79979fbc','f710007eb9544ceab2447e046a73c89e'],
     *   isOnlineLibrary: true,
     *   requestBasePath: 'http://192.168.24.250:7777/mapgo5.0/',
     * })
     */
    async function addLayers({
        layerConfigIds,
        isOnlineLibrary = false,
        requestBasePath = '/mapgo5.0/',
        processLayerJSON,
        processLegendJSON,
        callback,
        errorCallback,
        layerPrefix,
    }) {
        console.log('addLayers', arguments[0]);
        if (Array.isArray(layerConfigIds) && layerConfigIds.length > 0) {
            let layerKeys = layerKeysCache[layerPrefix || 'base'];
            if (!layerKeys) {
                layerKeys = {};
                layerKeysCache[layerPrefix || 'base'] = layerKeys;
            }
            // 先请求图层信息
            try {
                let layerInfos = await requestLayersInfo(layerConfigIds, isOnlineLibrary, requestBasePath);
                console.log('requestLayersInfo-then', layerInfos);
                if (Array.isArray(layerInfos)) {
                    //判断排除已加载图层
                    let tempLayerIdCache = [];
                    for (let i = 0; i < layerInfos.length; i++) {
                        let layerInfo = layerInfos[i];
                        if (layerInfo && layerInfo.layer && layerInfo.layer.id) {
                            tempLayerIdCache[layerInfo.layer.id] = i;
                        }
                    }
                    let tempLayerIds = getNeedAddLayers(Object.keys(tempLayerIdCache), layerPrefix);
                    if (tempLayerIds.length === 0) {
                        return;
                    }
                    let layerInfosNew = [];
                    for (let i = 0; i < tempLayerIds.length; i++) {
                        layerInfosNew.push(layerInfos[tempLayerIdCache[tempLayerIds[i]]]);
                    }
                    layerInfos = layerInfosNew;

                    const needAddLayerConfigs = []; // 需要加载的图层
                    const needAddLegendConfigs = []; // 需要加载的图例
                    // 校验参数并对数据进行自定义处理
                    layerInfos.forEach((layerInfo) => {
                        const { name, layer, legend, layerKey } = layerInfo;
                        //重设图例id
                        if (legend && legend.length > 0) {
                            for (let i = 0; i < legend.length; i++) {
                                let options = legend[i].options;
                                if (options && options.length > 0) {
                                    for (let i = 0; i < options.length; i++) {
                                        let optionsInfo = options[i];
                                        if (optionsInfo.layerName === layer.id && layerPrefix) {
                                            if (layerPrefix.indexOf("hightlight_") !== -1) {
                                                optionsInfo.layerName = layerPrefix.replace("hightlight_", "") + optionsInfo.layerName;
                                            } else {
                                                optionsInfo.layerName = layerPrefix + optionsInfo.layerName;
                                            }

                                        }
                                    }
                                }
                            }
                        }
                        if (Tool.isObject(layer)) {
                            if (!layerKeys[layerKey]) {
                                layerKeys[layerKey] = {};
                            }
                            //重设图层层级配置
                            /* layerIndex++;
                            layer.index = layerIndex; */
                            /* const pointLayers = TMap.getLayersByGeometryType(['point']);
                            let maxPointLayerIndex = 0;
                            pointLayers.forEach((layer) => {
                                const layerIndex = TMap.getLayer(layer)?.index;
                                if (layerIndex > maxPointLayerIndex) {
                                    maxPointLayerIndex = layerIndex;
                                }
                            })
                            layer.index = maxPointLayerIndex; */
                            delete layer.index;
                            //增加图层ID前缀
                            if (layerPrefix) {
                                layer.id = layerPrefix + layer.id;
                            }
                            // 处理目前图层库图层渲染样式中图片路径不对的问题
                            // 问题：正确图片路径：../icons/*, 目前：./icons/*
                            if (layer.renderer) {
                                let rendererJSON = JSON.stringify(layer.renderer);
                                rendererJSON = rendererJSON.replace(/(\.*\/icons\/)/g, function (match, p1) {
                                    if (p1 === '../icons/') {
                                        return p1;
                                    } else {
                                        return '../icons/';
                                    }
                                });
                                layer.renderer = JSON.parse(rendererJSON);
                            }

                            needAddLayerConfigs.push(Tool.isFunction(processLayerJSON) ? processLayerJSON(layer) : layer);
                            // 记录数据库图层唯一标识和图层 id 的关系
                            layerKeys[layerKey].layerId = needAddLayerConfigs[needAddLayerConfigs.length - 1].id;
                        }
                        if (Array.isArray(legend) && legend.length > 0) {
                            if (!layerKeys[layerKey]) {
                                layerKeys[layerKey] = {};
                            }
                            needAddLegendConfigs.push(Tool.isFunction(processLegendJSON) ? processLayerJSON(legend) : legend);
                            // 记录数据库图层唯一标识和图例图层 id 的关系
                            layerKeys[layerKey].legendLayerId = needAddLegendConfigs[needAddLegendConfigs.length - 1].layerName;
                        }
                    });

                    // 加载图层
                    const addCatalogsParams = [];
                    //图层加载完成标识
                    const layerLoadStartCache = {};
                    const layerLoadEndCache = {};

                    function confirmLayerLoaded() {
                        console.log('confirmLayerLoaded');
                        if (Object.keys(layerLoadEndCache).length === 0) {
                            if (callback) {
                                callback();
                            }
                        }
                    }

                    needAddLayerConfigs.forEach((layerConfig) => {
                        addCatalogsParams.push({
                            path: undefined, // 可以在这里指定要添加到的目录，需要的话请按需更改，具体的参数请查阅图层列表的 add-catalogs 消息说明
                            config: layerConfig,
                        });

                        //图层加载完成标识；
                        Tool.subscribeEvent('layer-load-end', function (param) {
                            if (param.id === layerConfig.id) {
                                if (layerLoadEndCache[layerConfig.id]) {
                                    Tool.unsubscribeEvent(layerLoadEndCache[layerConfig.id]);
                                    delete layerLoadEndCache[layerConfig.id];

                                    setTimeout(function () {
                                        confirmLayerLoaded();
                                    }, 50);
                                }
                            }
                        }, function (handle) {
                            layerLoadEndCache[layerConfig.id] = handle;
                        });
                        //监听图层开始加载消息，移除开始句柄，保障下面的兼容定时不处理
                        Tool.subscribeEvent('layer-load-start', function (param) {
                            if (param.id === layerConfig.id) {
                                if (layerLoadStartCache[layerConfig.id]) {
                                    Tool.unsubscribeEvent(layerLoadStartCache[layerConfig.id]);
                                    delete layerLoadStartCache[layerConfig.id];
                                }
                            }
                        }, function (handle) {
                            layerLoadStartCache[layerConfig.id] = handle;
                        });
                        let timer = setTimeout(function () {
                            if (layerLoadStartCache[layerConfig.id]) {
                                Tool.unsubscribeEvent(layerLoadStartCache[layerConfig.id]);
                                delete layerLoadStartCache[layerConfig.id];
                                Tool.unsubscribeEvent(layerLoadEndCache[layerConfig.id]);
                                delete layerLoadEndCache[layerConfig.id];

                                confirmLayerLoaded();
                            }
                        }, 300);
                    })
                    // 通过图层列表去加载图层
                    Tool.publishEvent('add-catalogs', addCatalogsParams);
                    // 记录已加载图层
                    for (let needAddLayerConfig of needAddLayerConfigs) {
                        loadedLayerIdCache[needAddLayerConfig.id] = '1';
                    }

                    // 加载图例
                    needAddLegendConfigs.forEach((legendConfig) => {
                        // 图例中可能同时包含多个场景的配置，这里仅加载默认显示场景中的图例数据
                        let defaultVisibleView = legendConfig.find((legendView) => legendView.defaultVisible === true);
                        // 如果配置中没有默认显示的，这里默认加载第一个
                        if (!defaultVisibleView) {
                            defaultVisibleView = legendConfig[0];
                        }
                        if (Array.isArray(defaultVisibleView.options) && defaultVisibleView.options.length) {
                            defaultVisibleView.options.forEach((layerLegendConfig) => {
                                // 添加图例
                                Control.updateLegend({
                                    layerName: layerLegendConfig.layerName,
                                    content: layerLegendConfig
                                });
                            });
                        }
                    });
                } else {
                    console.warn('获取到的图层库图层信息不是数组！', layerInfos);
                }
            } catch (error) {
                console.error(error);
                if (errorCallback) {
                    errorCallback(error);
                }
            }
        } else {
            if (errorCallback) {
                errorCallback(new Error('要加载的图层组件id不是数组或为空数组!'));
            } else {
                console.warn('要加载的图层组件id不是数组或为空数组!');
            }
        }
    }

    /**
     * 请求图层信息
     * @param {string[]} layerConfigIds 要加载的图层唯一标识
     * @param {boolean} [isOnlineLibrary=true] 是否为线上的图层库
     * @param {string} requestBasePath 请求地址的基础路径
     * （如果是在线的图层库为MapGo的基础路径，如果为离线部署的图层库，请求地址为`${requestBasePath}/${layerID}/*`）
     * @returns
     */
    function requestLayersInfo(layerConfigIds, isOnlineLibrary = true, requestBasePath) {
        console.log('requestLayersInfo', arguments);
        return new Promise((resolve, reject) => {
            // 图层库在线部署
            if (isOnlineLibrary) {
                Tool.ajax({
                    url: `${requestBasePath}/api/layer/config?layerId=${layerConfigIds}`,
                    method: 'GET',
                    success: (layerInfos) => {
                        if (!Array.isArray(layerInfos)) {
                            reject(new Error('获取到的图层库图层信息不是数组！'));
                            return;
                        }
                        // 建立数据库图层 id 和 图层 id 的关系
                        layerInfos.forEach((layerInfo, layerIdIndex) => {
                            layerInfo.layerKey = layerConfigIds[layerIdIndex];
                        });
                        resolve(layerInfos);
                    },
                    error: (err) => {
                        reject(err);
                    }
                });
            } else {
                // 图层库离线部署
                const layersPromises = [];
                layerConfigIds.forEach((layerId) => {
                    // 请求离线部署时的图层配置和对应图例配置
                    layersPromises.push(requestOfflineLayerLibraryLayerInfo(requestBasePath, layerId));
                });
                Promise.allSettled(layersPromises).then((layersData) => {
                    const layerInfos = [];
                    layersData.forEach((layerData, layerIdIndex) => {
                        // 建立数据库图层 id 和 图层 id 的关系
                        layerData.value.layerKey = layerConfigIds[layerIdIndex];
                        layerInfos.push(layerData.value);
                    });

                    resolve(layerInfos);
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
            const layerInfoPromises = [];
            ['layer.json', 'legend.json'].forEach((dataSuffix) => {
                layerInfoPromises.push(new Promise((itemResolve, itemReject) => {
                    Tool.ajax({
                        url: `${requestBasePath}/${layerId}/${dataSuffix}`,
                        method: 'GET',
                        success: (itemJSON) => {
                            itemResolve(itemJSON);
                        },
                        error: (err) => {
                            itemReject(err);
                        }
                    })
                }));
            });
            Promise.allSettled(layerInfoPromises)
                .then((layerItems) => {
                    const layerInfo = {
                        layer: {},
                        legend: {},
                    };
                    const [layer, legend] = layerItems;
                    if (layer.status === 'fulfilled') {
                        layerInfo.layer = layer.value;
                    }
                    if (legend.status === 'fulfilled') {
                        layerInfo.legend = legend.value;
                    }
                    resolve(layerInfo);
                })
                .catch((error) => {
                    reject(error);
                });
        });
    }

    /**
     * 根据数据库图层唯一标识删除图层
     * @param {string[]} keys
     * @param {string } layerPrefix
     * @example
     * MapGoLayerLibraryTool.removeLayersByLayerKeys(['a8d6f7856c4d43a4bed94d6e79979fbc','f710007eb9544ceab2447e046a73c89e'])
     */
    function removeLayersByLayerKeys(keys, layerPrefix) {
        if (Array.isArray(keys)) {
            let layerKeys = layerKeysCache[layerPrefix || 'base'];
            const removeLayers = []; // 要删除的图层
            const removeLegendLayers = []; // 要删除的图例中的图层
            keys.forEach((key) => {
                if (layerKeys[key]) {
                    removeLayers.push(layerKeys[key].layerId);
                    removeLegendLayers.push(layerKeys[key].legendLayerId || layerKeys[key].layerId);
                }
            });
            destroyLayers(removeLayers, removeLegendLayers);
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
        destroyLayers([id], [legendLayerId || id]);
    }

    /**
     * 删除图层集合
     * @param {string[]} ids 要删除的图层 id 集合
     * @param {string[]} [legendLayerIds=ids] 要删除的图例中的图层 id 集合（如果不传，默认和 ids 一致）
     */
    function removeLayers(ids, legendLayerIds) {
        destroyLayers(ids, legendLayerIds || ids);
    }

    /**
     * 销毁图层
     * @param {string[]} removeLayers // 要删除的图层
     * @param {string[]} removeLegendLayers // 要删除的图例中的图层
     */
    function destroyLayers(removeLayers, removeLegendLayers) {
        // 删除图层
        Tool.publishEvent('remove-layers', removeLayers);
        // 删除图例
        Control.removeLegend({
            legend: [{
                layers: removeLegendLayers,
            }]
        });
    }

    return {
        getNeedAddLayers,
        addLayers,
        removeLayersByLayerKeys,
        removeLayer,
        removeLayers,
    };
})();

window.MapGoLayerLibraryTool = MapGoLayerLibraryTool;

new function () {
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
                        options.success(res);
                    }
                    resolve(res);
                },
                error: function (e) {
                    if (options.error) {
                        options.error();
                    }
                    reject(e);
                }
            })
        })
    }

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

    /**
     * 从图层组件库添加图层（图层已存在时不会重新加载）
     * @param layerId 要加载的图层ID
     * @param serviceIp 接口地址（例如：http://127.0.0.1:7070/service）
     * @param serviceToken 认证token
     * @param processLayerCallback 图层配置处理
     * @param layerPrefix 图层ID前置（用于多个图层使用相同图层组件功能的情况）
     * @returns {Promise<void>}
     */
    async function addLayerToLibrary(layerId, serviceIp, serviceToken, processLayerCallback, layerPrefix) {
        //统一为数组
        if (!Array.isArray(layerId)) {
            layerId = [layerId];
        }
        let newIds = MapGoLayerLibraryTool.getNeedAddLayers(layerId, layerPrefix);
        if (newIds.length === 0) {
            return;
        }

        console.log("开始添加图层组件", newIds, ...arguments);

        let res = await doAjax(serviceIp + '/serviceinterface/search/run.action', {
            interfaceId: 'b513aa067bdaf0f1258cb7abc0f2721e',
            token: serviceToken,
            LAYER_CODE: newIds.join(','),
        });
        let layerConfigIds = [];
        let layerIdCache = [];
        if (res && res.data && res.data.length > 0) {
            for (let info of res.data) {
                layerIdCache[info.LAYER_CODE] = layerConfigIds.length;
                layerConfigIds.push(info.LAYER_CONFIG_ID);
            }
        }
        newIds = MapGoLayerLibraryTool.getNeedAddLayers(Object.keys(layerIdCache), layerPrefix);
        if (newIds.length === 0) {
            return;
        }
        let layerConfigIdsNew = [];
        for (let i = 0; i < newIds.length; i++) {
            layerConfigIdsNew.push(layerConfigIds[layerIdCache[newIds[i]]]);
        }

        await new Promise(resolve => {
            MapGoLayerLibraryTool.addLayers({
                layerConfigIds: layerConfigIdsNew,
                requestBasePath: '/mapgo5.0/',
                processLayerJSON: processLayerCallback ? processLayerCallback : function (layerConfig) {
                    layerConfig.showInLayerList = false;
                    layerConfig.visible = false;
                    layerConfig.isLoadData = false;
                    return layerConfig;
                },
                callback: function () {
                    resolve();
                },
                layerPrefix: layerPrefix,
            });
        });
    }

    window.addLayerToLibrary = addLayerToLibrary;
}();
