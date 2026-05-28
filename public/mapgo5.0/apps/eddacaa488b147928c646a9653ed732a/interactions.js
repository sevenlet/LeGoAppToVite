function createLayerComponet(layer) {
    if (!layer) {
        console.error("缺少图层信息！");
        return;
    }
    console.log(layer.config.displayName);
    //记录当前图层是否为定位专用图层
    let isGotoPointLayer = layer.id.indexOf('hightlight_') === 0;
    //当前图层（正式）是否有定位效果
    let isLayerGoto = false;
    //记录当前图层是否展示，好接收参数更新指令
    let isLayerShow = true;
    //是否存在数据更新（图层隐藏时不更新图层，收到通知后只缓存参数，待显示图层是才更新图层）
    let isLayerDataUpdate = false;

    //图层组件的消息，组件的输入输出 （我们定义处理逻辑）
    const EVENT_NAMES = { //图层组件的消息，组件的输入输出
        UPDATE_VISIBILITY: 'update-visibility',//更新图层可见性
        UPDATE_INTERNAL_GLOBAL_PARAMS: 'update-internal-global-params',//更新组件内参数
        UPDATE_LAYERCOMPONENT_DATA: 'update-layercomponent-data',//更新图层数据
        // 发送socket消息，主要用于与大屏通讯
        SEND_SOCKET_MSG: 'send-socket-msg',
        // 清理高亮相关图层（带具体图层ID）
        CLEAR_HIGHT_LIGHT_LAYER: 'clearHightLightLayer',
        //定位标记
        LAYER_GOTO_UPDATE: 'layer-goto-update',
    }
    //GIS框架内部的消息（mapgo已经定义，我们直接发布）
    const INTERNAL_MESSAGE = {
        CHANGE_LAYERS_VISIBILITY: 'change-layers-visibility',
        UPDATE_LAYERS_DATA: 'update-layers-data',
    }

    //图层的控制逻辑定义
    let globalParams = {
        //接口参数，接收到后回去自动刷新图层数据
        serviceParams: Object.assign({}, layer.config.dataSource.params),
        //非空参数
        notNullParams: {},
        // 临时接口参数，即仅当时请求生效，不影响后续图层刷新
        tempServiceParams: {},
        //控制类参数，每个参数都有独立的方法来处理该参数值
        controlParams: {
            //移除图层逻辑（图层配置原则上不用移除，清理掉图层数据就行）
            clearLayer: {
                controlFunc: function () {
                    // 检查 TMap.getLayer(layer.id).visible 是true，则代表移除
                    if (TMap.getLayer(layer.id).visible == true) {
                        // 如果包含，则移除该值
                        const index = window.isRemoveLayer.indexOf(layer.id);
                        if (index > -1) {
                            window.isRemoveLayer.splice(index, 1);
                        }
                    } else {
                        window.isRemoveLayer.push(layer.id);
                    }
                    console.log("执行了图层移除操作", window.isRemoveLayer);
                    Layer.clear(layer.id);
                    Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
                        id: layer.id,
                        visible: false
                    });

                    isLayerShow = false;

                    clearThisLayerHightLight();


                },
                funcParams: function () {
                    return this.runtimeValue;
                },
                runtimeValue: true
            },
            //初始化相关参数
            initLayer: {
                controlFunc: function (param) {
                    if (param.initParam) {
                        Tool.publishEvent(EVENT_NAMES.UPDATE_LAYERCOMPONENT_DATA, param.initParam);
                    }
                    if (param.initVisible != null) {
                        Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
                            id: layer.id,
                            visible: param.initVisible
                        });

                        isLayerShow = !!param.initVisible;
                    }

                    clearThisLayerHightLight();
                },
                funcParams: function () {
                    return this.runtimeValue;
                },
                runtimeValue: {},
            },
            //控制对应图层显示隐藏
            changeVisible: {
                controlFunc: function (status) {
                    isLayerShow = !!status;

                    Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
                        id: layer.id,
                        visible: status
                    })
                },
                funcParams: function () {
                    return this.runtimeValue;
                },
                runtimeValue: true
            },
            //展示详情
            showDetail: {
                controlFunc: function (item) {
                    functions.showDetail(item, null);
                },
                funcParams: function () {
                    return this.runtimeValue;
                },
                runtimeValue: {},
            }
        },
        //状态字段，只作为临时变量使用，不进行事件控制
        stateParams: {}
    }

    let nowServiceParams = {};

    let functions = {
        /**
         * 展示详情方法
         * @param data 数据
         * @param eventObj 点击事件
         */
        showDetail: function (data, eventObj) {
            console.warn('图层[' + layer.displayName + ']的点击详情未实现', data, eventObj);
        },
        /**
         * 自定义图层更新逻辑 (function())
         */
        updateLayerCustom: null,
    };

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
     * 设置展示详情方法
     * @param func
     */
    function setShowDetailCallback(func) {
        functions.showDetail = func;
        // 注册图层点击事件，点击时往左右大屏发消息
        Layer.registerEvent(layer.id, {
            click: function (e) {
                functions.showDetail(e.attributes, e);
            },
        })
    }

    /**
     * 设置自定义图层更新逻辑方法
     * @param func
     */
    function setUpdateLayerCustomCallback(func) {
        functions.updateLayerCustom = func;
    }

    /**
     * 处理零时参数
     */
    function resolveTempParams(params) {
        let tempParams = {};
        if (params.isGotoParamAll === '1') {
            tempParams = Object.assign({}, params);
        } else {
            for (let key of Object.keys(globalParams.tempServiceParams)) {
                if (params[key]) {
                    tempParams[key] = params[key];
                    params[key] = '';
                }
            }
        }
        return tempParams;
    }

    /**
     * 清理本图层相关的定位展示图层
     */
    function clearThisLayerHightLight() {
        if (isLayerGoto) {
            Tool.publishEvent(EVENT_NAMES.CLEAR_HIGHT_LIGHT_LAYER, {
                layerId: layer.id,
            })
        }
    }
	
    /**
     * 格式化字符串           
     */
    function parseCoordinate(str) {
	let result = JSON.parse(str);
	if (typeof result === 'string') {
		result = JSON.parse(result);
	}
	return JSON.stringify(result);
    }

    let updateTimer = null;

    /**
     * 图层公告功能初始化
     * @returns {Promise<void>}
     */
    async function init() {

        //如果是专用于定位展示的点位图层，移除公共参数
        if (isGotoPointLayer) {
            delete globalParams.serviceParams.REGION_CODE;
            //定位参数是否包含所有参数
            globalParams.serviceParams.isGotoParamAll = '';
            globalParams.tempServiceParams.isGotoParamAll = '';
        }

        Layer.registerEvent(layer.id, {
            'features-init-before': ({ id, rawData, dataSource, prevData }) => {
                //处理图层注销后还存在数据回显的异常情况
                if (!isLayerShow) {
                    if (Array.isArray(rawData)) {
                        rawData.splice(0);
                    }
                }

                //关闭遮罩动画
                if (updateTimer) {
                    window.top.postMessage({
                        type: 'closeAjaxLoader'
                    }, '*');
                    clearTimeout(updateTimer);
                    updateTimer = null;
                }
            }
        })

        // 更新组件内部全局变量
        Tool.subscribeEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, function (params) {
            //根据ID或者标签处理参数
            if ((params.id && params.id === layer.id)
                || (!params.id && params.tag && params.tag !== "" && layer.config.tags && layer.config.tags.indexOf(params.tag) >= 0)) {
                //去掉为空的临时参数值
                console.log("去掉为空的临时参数值");
                resolveTempParams(globalParams.serviceParams);

                COMMON_FUNS.handleGlobalParams(params, globalParams, layer.id);
            }
        })

        let lastIndex = 0;
        let lastTs = new Date().getTime();

        /**
         * 等等并确认是否为最后更新，防止短时间重复更新
         * @returns {Promise<boolean>}
         */
        async function confirmUpdateLast(id) {
            lastIndex++;
            let nowIndex = lastIndex;
            await waitTime(100);
            if (Array.isArray(id)) {
                //涉及公共参数变动的处罚，改为更大延迟以防重复请求
                await waitTime(900);
            }
            if (nowIndex !== lastIndex) {
                console.log('存在新的更新，本次更新停止--' + nowIndex + '----' + lastIndex);
                return false;
            }
            let ts = new Date().getTime();
            console.log(layer.id + "_更新时间：" + ts + '----' + (ts - lastTs));
            lastTs = ts;

            return true;
        }

        async function confirmNotNullParams(serviceParams) {
            let isNeedUpdate = true;

            let notNullParamKeys = Object.keys(globalParams.notNullParams);
            for (let key of notNullParamKeys) {
                if (!serviceParams[key] && serviceParams[key] !== 0) {
                    isNeedUpdate = false;
                    break;
                }
            }
            if (!isNeedUpdate) {
                //跳过异常参数更新
                console.error('图层更新参数缺失必填项', layer.id, notNullParamKeys, JSON.stringify(serviceParams));
            }
            return isNeedUpdate;
        }

        //更新图层中除公共参数（行政区、重点区域）之外的参数的更新
        Tool.subscribeEvent(EVENT_NAMES.UPDATE_LAYERCOMPONENT_DATA, async function (params) {
            const { id } = params;
            if (id === layer.id || (Array.isArray(id) && id.indexOf(layer.id) >= 0)) {
                let isNeedUpdate = false;
                for (let key of Object.keys(params)) {
                    if (globalParams.serviceParams[key] != null) {
                        isNeedUpdate = true;
                        break;
                    }
                }
                if (!isNeedUpdate) {
                    //预防与公共参数无关的图层也触发刷新
                    return;
                }
                let serviceParams = Object.assign({}, globalParams.serviceParams);
                serviceParams = COMMON_FUNS.updateObject(serviceParams, params);
                //判断是否有临时参数，有则忽略正常参数
                let tempParams = resolveTempParams(serviceParams);
                let isTemp = Object.keys(tempParams).length > 0;
                if (!isTemp) {
                    let flag = await confirmNotNullParams(serviceParams);
                    if (!flag) {
                        return;
                    }
                }

                console.log('图层参数', layer.id, JSON.stringify(serviceParams));
                nowServiceParams = serviceParams;


                clearThisLayerHightLight();

                if (!isTemp) {
                    //如果图层为隐藏状态，则不刷新当前图层
                    if (!isLayerShow) {
                        let layerInfo = TMap.getLayer(layer.id);
                        if (layerInfo == null || !layerInfo.visible) {
                            isLayerDataUpdate = true;
                            console.log(layer.id + "---图层已关闭，中止更新，并标记", isLayerDataUpdate);
                            return;
                        }
                    }

                    let flag = await confirmUpdateLast(id);
                    if (!flag) {
                        return;
                    }
                }

                try {
                    //存在自定义更新逻辑时，调用执行，否则直接通知图层更新
                    if (functions.updateLayerCustom) {
                        functions.updateLayerCustom();
                    } else {
                        //开启遮罩动画
                        if (updateTimer == null) {
                            window.top.postMessage({
                                type: 'openAjaxLoader'
                            }, '*');

                            updateTimer = setTimeout(function () {
                                if (updateTimer) {
                                    window.top.postMessage({
                                        type: 'closeAjaxLoader'
                                    }, '*');
                                    clearTimeout(updateTimer);
                                    updateTimer = null;
                                }
                            }, 10000);
                        }

                        let newParams = isTemp ? tempParams : nowServiceParams;
                        console.log(layer.id + '更新参数', newParams);
                        if (newParams.pointValue) {
                            newParams.pointValue = parseCoordinate(newParams.pointValue)
                        }
                        Tool.publishEvent(INTERNAL_MESSAGE.UPDATE_LAYERS_DATA, [{
                            id: layer.id,
                            params: newParams,
                            updateEnd: () => {
                            }
                        }])
                    }
                } catch (e) {
                    if (updateTimer) {
                        window.top.postMessage({
                            type: 'closeAjaxLoader'
                        }, '*');
                        clearTimeout(updateTimer);
                        updateTimer = null;
                    }
                }
            }
        }, function (handle) {

        }, function (error) {
            console.log(error);
        });

        //是否正在更新图层显隐
        let isChangingLayerVisibility = false;
        /**
         * 更新组件可见性
         * params {object}
         * params.visible {bool}  true/false
         */
        Tool.subscribeEvent(EVENT_NAMES.UPDATE_VISIBILITY, async function (params) {
            const { id, visible } = params;
            if (id === layer.id || (Array.isArray(id) && id.indexOf(layer.id) >= 0)
                || (params.tag && layer.config.tags.indexOf(tag) >= 0)) {
                if (isChangingLayerVisibility) {
                    console.log(layer.id + '--图层已在进行显隐逻辑处理，本次指令中止');
                    return;
                }
                //启用标识，好接收参数更新
                isLayerShow = !!visible;
                if (visible && isLayerDataUpdate) {
                    try {
                        if (visible) {
                            isChangingLayerVisibility = true;

                            let flag = false;
                            while (!flag) {
                                flag = await confirmUpdateLast(id);
                                if (!flag) {
                                    console.log(layer.id + '--图层有新参数更新，显隐再等待一轮');
                                }
                            }
                            console.log(layer.id + '开始显隐更新', visible, isLayerDataUpdate)
                        }

                        isLayerDataUpdate = false;
                        console.log(layer.id + '显隐更新，重置数据标记', isLayerDataUpdate);

                        //存在自定义更新逻辑时，调用执行，否则直接通知图层更新
                        if (functions.updateLayerCustom) {
                            functions.updateLayerCustom();
                        } else {
                            let tempParams = resolveTempParams(nowServiceParams);
                            let isTemp = Object.keys(tempParams).length > 0;
                            let newParams = isTemp ? tempParams : nowServiceParams;
                            // 检查 isRemoveLayer 是否包含 param.info.topicCode
                            if (window.isRemoveLayer.includes(layer.id)) {
                                // 如果包含，则移除该值
                                const index = window.isRemoveLayer.indexOf(layer.id);
                                if (index > -1) {
                                    window.isRemoveLayer.splice(index, 1);
                                }
                                Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
                                    id: layer.id,
                                    visible: false,
                                })
                                return;
                            }

                            Tool.publishEvent(INTERNAL_MESSAGE.UPDATE_LAYERS_DATA, [{
                                id: layer.id,
                                params: newParams,
                                visible: visible,
                                updateEnd: () => {
                                    Tool.publishEvent(INTERNAL_MESSAGE.CHANGE_LAYERS_VISIBILITY, {
                                        layers: [layer.id],
                                        visible: visible
                                    })
                                }
                            }])
                        }
                    } finally {
                        isChangingLayerVisibility = false;
                    }
                } else {
                    Tool.publishEvent(INTERNAL_MESSAGE.CHANGE_LAYERS_VISIBILITY, {
                        layers: [layer.id],
                        visible: visible
                    })
                }

            }
        }, function (handle) {
            //subscribeEventHandle = handle;
        }, function (error) {
            console.log(error);
        });

        //订阅图层定位更新事件，记录图层定位状态
        Tool.subscribeEvent(EVENT_NAMES.LAYER_GOTO_UPDATE, async function (params) {
            if (params.layerId === layer.id) {
                isLayerGoto = true;
            }
        });

        // 订阅图层显影事件，兼容外部控制时同步本组件图层显影状态
        Tool.subscribeEvent(EVENT_NAMES.UPDATE_VISIBILITY, async function (params) {
            if (params.id === layer.id && params.visible !== isLayerShow) {
                isLayerShow = !!params.visible;
            }
        });
    }

    return {
        EVENT_NAMES,
        INTERNAL_MESSAGE,
        globalParams,
        functions,
        waitTime,
        setShowDetailCallback,
        setUpdateLayerCustomCallback,
        init,
    };
}
