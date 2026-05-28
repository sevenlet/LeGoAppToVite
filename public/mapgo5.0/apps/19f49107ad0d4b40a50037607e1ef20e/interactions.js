//@ sourceURL=综合查询-缓冲区功能.js
let initZhcxBufferModule = function () {
  console.log('初始化综合查询-缓冲区功能')

  //图层组件的消息，组件的输入输出
  const EVENT_NAMES = {
    LAYERCOMPONENT_STATE_CHANGED: 'layercomponent-state-changed', // 图层状态改变
    UPDATE_VISIBILITY: 'update-visibility', //更新图层可见性
    UPDATE_INTERNAL_GLOBAL_PARAMS: 'update-internal-global-params', //更新组件内参数
    UPDATE_LAYERCOMPONENT_DATA: 'update-layercomponent-data', //更新图层数据
    // 发送socket消息，主要用于与大屏通讯
    SEND_SOCKET_MSG: 'send-socket-msg',
    // 移除缓冲区
    REMOVE_ZHCX_BUFFER: 'remove-zhcx-buffer',
    // 绘画缓冲区
    DRAW_ZHCX_BUFFER: 'draw-zhcx-buffer',
    // 回显缓冲区
    RELOAD_ZHCX_BUFFER: 'reload-zhcx-buffer',
    // 回显缓冲区组合数据
    REVIEW_ZHCX_BUFFER_DATA: 'review-zhcx-buffer-data',
    SERVICE_FILTER: 'serviceFilter',
    BORDER_QUERY: 'borderQuery'
  }

  //本功能相关的图层
  const LAYER_NAMES = {
    BUFFER_LAYER: 'bufferLayer_zhcx',
    BUFFER_POINT_LAYER: 'bufferPointLayer_zhcx',
  }

  //缓冲区面积渲染配置
  const BUFFER_SYMBOL = {
    color: [232, 69, 42, 60],
    outline: {
      color: [254, 0, 0, 255],
      width: 1,
      type: 'esriSLS',
    },
    type: 'esriSFS',
    style: 'esriSFSSolid',
  }
  //缓冲区面积渲染配置
  const POINT_SYMBOL = {
    type: 'esriPMS',
    url: '../icons/303b8c5e1ef84c3da131d93f1977df6f/85a5753eae9646ef94d962051ef6eec1_定位图标.png',
    width: 24,
    height: 33,
    angle: 0,
    xoffset: 0,
    yoffset: 0,
  }

  //图层上传渲染配置
  const UPLOAD_BUFFER_SYMBOL = {
    color: [0, 0, 0, 0],
    outline: {
      color: [39, 95, 236, 255],
      width: 3,
      type: 'esriSLS',
    },
    type: 'esriSFS',
    style: 'esriSFSSolid',
  }
  // 原始要计算缓冲区的范围
  let originBufferFeature = null;

  /**
   * 等候一段时间
   * @param millisecond 延后毫秒数
   * @returns {Promise<void>}
   */
  async function waitTime(millisecond) {
    await new Promise((resolve) => {
      setTimeout(function () {
        resolve()
      }, millisecond)
    })
  }

  /**
   *  绘画缓冲区并返回几何信息
   * @param {object} scapeConfig 缓冲区参数
   */
  async function drawBuffer(scapeConfig) {
    let { geotype } = scapeConfig
    console.log('drawBuffer----', scapeConfig)
    TMap.removeLayer(LAYER_NAMES.BUFFER_LAYER)
    TMap.removeLayer(LAYER_NAMES.BUFFER_POINT_LAYER)
    if (geotype === 'CIRCLE') {
      //绘画缓冲区并返回结果几何数据
      let bufferFeature = await new Promise((resolve) => {
        Tool.draw({
          type: 'circle',
          isAddToMap: false,
          showDistance: true,
          drawEnd: async function (polygonFeature) {
            resolve(polygonFeature)
          },
        })
      })
      console.log('bufferFeature----', bufferFeature)
      //获取中心点
      let centerFeature = SpatialAnalysis.centerOfFeature(bufferFeature);
      //计算半径
      let distance = handleGetRadius(bufferFeature);
      console.log('centerFeature----', centerFeature)
      console.log('distance----', distance)
      //以当前中心点画出缓冲区图层
      // let bufferFeature = SpatialAnalysis.buffer(centerFeature, distance);
      const pointLayers = TMap.getLayersByGeometryType(['polygon']);
      let minPointLayerIndex = 0;
      pointLayers.forEach((layer) => {
        const layerIndex = TMap.getLayer(layer)?.index;
        if (layerIndex > minPointLayerIndex) {
          minPointLayerIndex = layerIndex;
        }
      })
      TMap.addLayer('Vector', {
        id: LAYER_NAMES.BUFFER_LAYER,
        geometryType: 'polygon',
        dataSource: {
          type: 'GeoJSON',
          data: {
            // 面 GeoJSON
            type: 'FeatureCollection',
            features: [bufferFeature],
          },
        },
        renderer: {
          type: 'simple',
          symbol: {
            esri: BUFFER_SYMBOL,
          },
        },
        index: minPointLayerIndex + 1
      })
      TMap.addLayer('Vector', {
        id: LAYER_NAMES.BUFFER_POINT_LAYER,
        geometryType: 'point',
        dataSource: {
          type: 'GeoJSON',
          data: {
            // 面 GeoJSON
            type: 'FeatureCollection',
            features: [centerFeature],
          },
        },
        renderer: {
          type: 'simple',
          symbol: {
            esri: POINT_SYMBOL,
          },
        },
        //index: minPointLayerIndex + 1
      })
      //等待50毫米，保证后面能够处理到当前添加的图层（目前图层存在异步加载情况）
      await waitTime(500)
      //TMap.reorderLayer(LAYER_NAMES.BUFFER_LAYER, 62)
      TMap.reorderLayer(LAYER_NAMES.BUFFER_POINT_LAYER, 500)
      //坐标系转换，墨卡托坐标转WGS84坐标
      let geoJson = handleMercatorToWGS84(
        centerFeature.geometry.coordinates[0],
        centerFeature.geometry.coordinates[1]
      )
      //坐标系转换，墨卡托坐标转WGS84坐标
      let resultCoordinates = [[]]
      bufferFeature.geometry.coordinates.forEach(function (coordinateArr) {
        coordinateArr.forEach(function (coordinate) {
          let geoJson = handleMercatorToWGS84(coordinate[0], coordinate[1])
          resultCoordinates[0].push([geoJson.longitude, geoJson.latitude])
        })
      })
      return {
        geotype,
        pointValue: [geoJson.longitude, geoJson.latitude],
        circle: resultCoordinates,
        distance,
      }
    } else {
      let drawType =
        geotype === 'EXTENT' || geotype === 'RECTANGLE' ? 'extent' : 'polygon'
      //绘画缓冲区并返回结果几何数据
      const pointLayers = TMap.getLayersByGeometryType(['polygon']);
      let minPointLayerIndex = 0;
      pointLayers.forEach((layer) => {
        const layerIndex = TMap.getLayer(layer)?.index;
        if (layerIndex > minPointLayerIndex) {
          minPointLayerIndex = layerIndex;
        }
      })
      //TMap.reorderLayer(LAYER_NAMES.BUFFER_LAYER, minPointLayerIndex + 1)
      let bufferFeature = await new Promise((resolve) => {
        Tool.draw({
          type: drawType,
          isAddToMap: false,
          showDistance: true,
          drawEnd: async function (polygonFeature) {
            resolve(polygonFeature)
          },
        })
      })
      console.log('bufferFeature----', bufferFeature)
      //画出缓冲区图层
      TMap.addLayer('Vector', {
        id: LAYER_NAMES.BUFFER_LAYER,
        geometryType: 'polygon',
        dataSource: {
          type: 'GeoJSON',
          data: {
            // 面 GeoJSON
            type: 'FeatureCollection',
            features: [bufferFeature],
          },
        },
        renderer: {
          type: 'simple',
          symbol: {
            esri: BUFFER_SYMBOL,
          },
        },
        index: minPointLayerIndex + 1
      })
      //等待50毫米，保证后面能够处理到当前添加的图层（目前图层存在异步加载情况）
      await waitTime(50)
      //TMap.reorderLayer(LAYER_NAMES.BUFFER_LAYER, 62)

      //坐标系转换，墨卡托坐标转WGS84坐标
      let resultCoordinates = [[]]
      bufferFeature.geometry.coordinates.forEach(function (coordinateArr) {
        coordinateArr.forEach(function (coordinate) {
          let geoJson = handleMercatorToWGS84(coordinate[0], coordinate[1])
          resultCoordinates[0].push([geoJson.longitude, geoJson.latitude])
        })
      })
      return {
        geotype,
        pointValue: resultCoordinates,
      }
    }
  }


  /**
   * 重画缓冲区
   * @param scapeConfig
   */
  async function reloadBuffer(scapeConfig) {
    console.log('reloadBuffer----', scapeConfig)
    TMap.removeLayer(LAYER_NAMES.BUFFER_LAYER)
    TMap.removeLayer(LAYER_NAMES.BUFFER_POINT_LAYER)

    let { geotype, distance, pointValue, layerCode, catalogId } = scapeConfig
    let centerFeature
    let bufferFeature
    const polygonLayers = tmap.getLayersByGeometryType(['polygon']);
    let maxLayerIndex = 0;
    polygonLayers.forEach((layer) => {
      const layerIndex = TMap.getLayer(layer)?.index;
      if (layerIndex > maxLayerIndex) {
        maxLayerIndex = layerIndex;
      }
    })
    // TMap.reorderLayer(LAYER_NAMES.BUFFER_LAYER, maxLayerIndex + 1);
    if (geotype === 'CIRCLE') {
      centerFeature = {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [Number(pointValue[0]), Number(pointValue[1])],
          spatialReference: {
            wkid: 4326,
          },
        },
      }
      //以当前中心点画出缓冲区图层
      bufferFeature = SpatialAnalysis.buffer(centerFeature, distance)[0];
      originBufferFeature = bufferFeature;
      addReloadBufferLayer(geotype, maxLayerIndex, bufferFeature, centerFeature);

    } else {
      if (layerCode && catalogId) {
        $.getJSON('/lxt-zhcx-pro/layer/get/layer/json?catalogId=' + catalogId + '&layerCode=' + layerCode, function (data) {
          // 成功读取并解析JSON文件后，将数据赋值给变量
          if (data && data.code === 200) {
            let jsonData = JSON.parse(data.data);
            bufferFeature = {
              attributes: {},
              geometry: {
                type: jsonData.length > 2 ? 'MultiPolygon' : 'Polygon',
                coordinates: jsonData,
                spatialReference: {
                  wkid: 4326,
                },
              },
              symbol: BUFFER_SYMBOL,
            }
            originBufferFeature = bufferFeature;
            addReloadBufferLayer(geotype, maxLayerIndex, bufferFeature, centerFeature);
          }
        }).fail(function (jqxhr, textStatus, error) {
          // 如果请求失败，则输出错误信息
          console.error('Error loading JSON file:', textStatus, error);
        });
      } else if (pointValue && pointValue.length > 0) {
        jsonData = pointValue;
        bufferFeature = {
          attributes: {},
          geometry: {
            type: jsonData.length > 2 ? 'MultiPolygon' : 'Polygon',
            coordinates: jsonData,
            spatialReference: {
              wkid: 4326,
            },
          },
          symbol: BUFFER_SYMBOL,
        }
        originBufferFeature = bufferFeature;
        addReloadBufferLayer(geotype, maxLayerIndex, bufferFeature, centerFeature);
      } else {
        // 直接修改距离的情况，从缓冲区图层获取要素   ---20250218
        if (originBufferFeature) {
          bufferFeature = SpatialAnalysis.buffer(originBufferFeature, distance)[0];
          addReloadBufferLayer('Polygon', maxLayerIndex, bufferFeature, centerFeature);
          let msg = {
            type: EVENT_NAMES.REVIEW_ZHCX_BUFFER_DATA,
            data: {
              pointValue: bufferFeature.geometry.coordinates
            },
          }
          //发布页面回显消息事件（该事件一般在主体场景接收，然后通过socket发送给页面）
          Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, msg)
        } else {
          Tool.publishEvent(EVENT_NAMES.BORDER_QUERY, {
            distance
          })
        }

      }
    }
  }

  /**
   * 重画缓冲区叠加面图层并定位
   * 
   */
  async function addReloadBufferLayer(geotype, maxLayerIndex, bufferFeature, centerFeature) {
    console.log('bufferFeature----', bufferFeature)
    TMap.addLayer('Vector', {
      id: LAYER_NAMES.BUFFER_LAYER,
      geometryType: 'polygon',
      dataSource: {
        type: 'GeoJSON',
        data: {
          // 面 GeoJSON
          type: 'FeatureCollection',
          features: [Tool.cloneObject(bufferFeature)],
        },
      },
      renderer: {
        type: 'simple',
        symbol: {
          esri: BUFFER_SYMBOL,
        },
      },
      index: maxLayerIndex + 1
    })
    //等待50毫米，保证后面能够处理到当前添加的图层（目前图层存在异步加载情况）
    await waitTime(50)
    if (centerFeature != null) {
      TMap.reorderLayer(LAYER_NAMES.BUFFER_POINT_LAYER, 500)
    }
    // 定位
    const params = {
      layerName: LAYER_NAMES.BUFFER_LAYER, // 必填，图层名
      factor: 1.5, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
    }
    //TMap.goTo(params);

    const params1 = {
      features: [bufferFeature], // 必填，图层元素
      factor: 1.5, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
      offsetX: -400
    }
    TMap.goTo(params1);

    let msg = {
      pointValue: bufferFeature.geometry.coordinates
    }
    //发布页面回显消息事件（该事件一般在主体场景接收，然后通过socket发送给页面）
    Tool.publishEvent(EVENT_NAMES.SERVICE_FILTER, msg)
  }

  /**
   * 计算圆半径
   */
  function handleGetRadius(bufferFeature) {
    let distance = 0;
    if (bufferFeature) {
      let tempBufferFeature = bufferFeature;
      //坐标系转换，墨卡托坐标转WGS84坐标
      let resultCoordinates = [[]];
      bufferFeature.geometry.coordinates.forEach(function (coordinateArr) {
        coordinateArr.forEach(function (coordinate) {
          let geoJson = handleMercatorToWGS84(coordinate[0], coordinate[1])
          resultCoordinates[0].push([geoJson.longitude, geoJson.latitude])
        })
      })
      tempBufferFeature.geometry.coordinates = resultCoordinates;
      distance = SpatialAnalysis.getCircleRadius(tempBufferFeature, { units: "kilometers" });
    }
    return Math.round(distance);
  }

  /**
   * 坐标系转换
   * params {longitude} 经度
   * params {latitude} 纬度
   */
  function handleMercatorToWGS84(longitude, latitude) {
    //判定，如果经度大于180或者小于-180并且纬度大于90或者小于-90，进行转换，反之直接返回
    if (
      (longitude < -180 || longitude > 180) &&
      (latitude < -90 || latitude > 90)
    ) {
      const geoJsonTempResult = Tool.mercatorToWGS84({
        x: longitude,
        y: latitude,
      })
      return {
        longitude: geoJsonTempResult.longitude,
        latitude: geoJsonTempResult.latitude,
      }
    } else {
      return {
        longitude: longitude,
        latitude: latitude,
      }
    }
  }

  /**
   * 监听综合查询地图事件，执行缓冲区相关指令（该事件一般再主体场景接收到socket消息后发布）
   * params {object} 消息参数
   */
  Tool.subscribeEvent(EVENT_NAMES.DRAW_ZHCX_BUFFER, async function (params) {
    let scapeConfig = await drawBuffer(params)
    let msg = {
      type: EVENT_NAMES.REVIEW_ZHCX_BUFFER_DATA,
      data: scapeConfig,
    }
    //发布页面回显消息事件（该事件一般在主体场景接收，然后通过socket发送给页面）
    Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, msg)
  })
  Tool.subscribeEvent(EVENT_NAMES.SEND_SOCKET_MSG, function (msg) {
    console.log('接收订阅消息：---' + msg)
  })

  Tool.subscribeEvent(EVENT_NAMES.RELOAD_ZHCX_BUFFER, async function (params) {
    await reloadBuffer(params)
  })
  Tool.subscribeEvent(EVENT_NAMES.REMOVE_ZHCX_BUFFER, async function () {
    //取消地图画缓冲区方法
    Tool.stopDraw();
    //移除图层
    TMap.removeLayer(LAYER_NAMES.BUFFER_LAYER)
    TMap.removeLayer(LAYER_NAMES.BUFFER_POINT_LAYER)
  })

  Tool.subscribeEvent(EVENT_NAMES.BORDER_QUERY, async function () {
    TMap.removeLayer(LAYER_NAMES.BUFFER_LAYER)
    TMap.removeLayer(LAYER_NAMES.BUFFER_POINT_LAYER)
    originBufferFeature = null;
  })
}

window.initZhcxBufferModule = initZhcxBufferModule
