//@ sourceURL=综合查询-控制逻辑.js
let initZhcxAroundModule = function () {
  console.log('初始化综合查询-控制逻辑')

  //图层组件的消息，组件的输入输出 （我们定义处理逻辑）
  const EVENT_NAMES = {
    UPDATE_VISIBILITY: 'update-visibility', //更新图层可见性
    UPDATE_INTERNAL_GLOBAL_PARAMS: 'update-internal-global-params', //更新组件内参数
    UPDATE_LAYERCOMPONENT_DATA: 'update-layercomponent-data', //更新图层数据
    // 发送socket消息，主要用于与大屏通讯
    SEND_SOCKET_MSG: 'send-socket-msg',
    // 定位
    GOTO_LAYER_POINT: 'goto-layer-point',
    // 加载或更新图层
    UPDATE_ZHCX_LAYER: 'update-zhcx-layer',
    // 加载或更新图层
    UPDATE_ZHCX_SPATIAL_LAYER: 'update-zhcx-spatial-layer',
    // 移除图层
    REMOVE_ZHCX_LAYER: 'remove-zhcx-layer',
    // 移除统计图层
    REMOVE_ZHCX_GROUP_LAYER: 'remove-zhcx-group-layer',
    // 移除所有图层（周边查询相关的）
    REMOVE_ALL_ZHCX_LAYER: 'remove-all-zhcx-layer',
    REMOVE_ALL_ZHCX_AREA_LAYER: 'remove-all-zhcx-area-layer',
    // 定位
    GOTO_ZHCX: 'goto-zhcx-point',
    // 综合查询绘制完成回显消息
    REVIEW_ZHCX_BUFFER_DATA: 'review-zhcx-buffer-data',
    // 获取查询面图层信息
    GET_QUERYLAYER_DETAILS: 'getQueryLayerDetails',
    DRAW_ZHCX_BUFFER: 'draw-zhcx-buffer',
    // 是否打开综合查询页面
    ISOPENZHCX: 'isOpenZhcx',
    // 综合查询面图层弹窗的周边查询按钮消息
    BORDER_QUERY: 'borderQuery',
    // 综合查询关键字查询
    KEY_WORD_SEARCH: 'keywordSearch',
    ZHCX_POLYGON_GOTO: 'goto',
    SERVICE_FILTER: 'serviceFilter',
    ZHCX_PRINT: 'eprint',
    EPRINT_RESULT_CALLBACK: 'eprint-print-result-callback',
    SET_ZHCX_SELECTFEATURE: 'setZhcxSelectedFeature'
  }

  //GIS框架内部的消息（mapgo已经定义，我们直接发布）
  const INTERNAL_MESSAGE = {
    CHANGE_LAYERS_VISIBILITY: 'change-layers-visibility',
    UPDATE_LAYERS_DATA: 'update-layers-data',
    FEATURES_UPDATED: 'features-updated',
  }

  // 获取页面地址中的参数
  const CONSTANT_PARAMS = {
    // TODO 接口地址和token，从url上获取，不在这里定义
    // SERVICE_URL: "https://stfs.sthj.fs.gdgov.cn/service",
    // SERVICE_TOKEN: 'dcp',
  }
  const windowUrlParams = Tool.getUrlParams(window.location.href)
  CONSTANT_PARAMS.SERVICE_URL = windowUrlParams.serviceUrl || '/service'
  CONSTANT_PARAMS.SERVICE_TOKEN = windowUrlParams.serviceToken || 'dcp'

  /**
   * 全局变量
   */
  const globalVars = {
    isFirst: true,
    groupLayerId: 'zhcx-converge',
    entityParams: {
      base: [],
    },
    isShowGroup: false,
    query: {},
  }

  const layerNames = {
    bufferResultsLabels: '周边查询结果标注',
    wfs: 'wfs',
    temp: {
      highlightLayerName: 'highLight',
      drawPoint: "drawPoint",
      poi: "poi",
      drawLine: "drawLine",
      highLightLine: "highLightLine",
      buffer: "buffer",
      drawPolygon: "drawPolygon",
      highLightPolygon: "highLightPolygon",
      highLightPoint: 'highLightPoint'
    },
    zhcx: 'zhcx',
    clickInfo: 'clickInfo',
  }

  let realTimeMonitoringGeoParams = {
    distance: '',
    pointValue: '',
    gisType: '', // 地图这边都按照面去处理即可
    CQL_FILTER: '1=1',
    //REGION_CODE: globalVars.query.REGION_CODE,
    keyword: '',
    tagJson: '{}'
  }
  // 综合查询已勾选显示的图层
  let zhcxShowLayers = [];
  // 周边查询图层
  let borderLayerName = null;
  // 是否在绘制中
  let isDrawing = false;
  // 综合查询页面是否打开
  let isOpenZhcx = false;
  // 打印相关
  let exportTitleList;
  let exportDataList;

  //用于记录被移除的图层，当添加图层的时候先判定该图层ID是否存在本数组，如果存在则不添加，并且从当前数组中移除掉该ID
  window.isRemoveLayer = [];

  let queryFeature = null; // 最终用来查询的空间数据(行政区与绘制的图形的交集),为了查询关键字的时候，矢量图层的空间查询不被清除
  let selectedRegionFeature = null;  // 左上角行政区选择的时候
  let mapDrawedFeature = null;// 左侧图层面板叠加时候，点击当前的图层的要素，记录被选中的要素，用于后期查询时候用；在地图上绘制的图形,只有当点击周边查询的时候，才去查询
  let zhcxLayerName = '';//综合查询图层筛选时的图层名字
  let layerAllFeatures = [];//{ key:'自然保护区', value: features }
  let resultFeatures = null;
  let allLayersQueryByIntersect = [];
  let allLayersClickInfo = [];
  let selectedFeature = null;
  let selectedLayerName = null; // 左侧图层面板叠加的时候，点击图层的要素，记录被选中要素的图层，筛选时，过滤掉当前的图层,只有当点击周边查询的时候，才去查询
  let currentHighlightLayer = null;

  const allLayerQueryByIntersectUrlInterfaceUrl = 'https://stfs.sthj.fs.gdgov.cn/service//serviceinterface/search/run.action?interfaceId=e006fe59296468ddbf846b60184f3444&token=dcp&FACE_LAYER=1' // 右侧查询面板有哪些图层可以查询

  const allLayerClickInfoInterfaceUrl = 'https://stfs.sthj.fs.gdgov.cn/service/serviceinterface/search/run.action?interfaceId=e006fe59296468ddbf846b60184f3444&token=dcp&SHOW_DIALOG=1' // 左侧图层列表中，有哪些图层有点击事件
  let queryByGeoserver = TMap.getLayer(layerNames.zhcx + '_wfs').config.dataSource.params.typeName.split(','); // 哪些图层可以通过geoserver去查询
  let clickInfoQueryByGeoserver = TMap.getLayer(layerNames.clickInfo + '_wfs').config.dataSource.params.typeName.split(',');

  // 获取要进行综合查询的面图层
  const xhr = new XMLHttpRequest();
  xhr.open("GET", allLayerQueryByIntersectUrlInterfaceUrl, false); // 第三个参数设置为false表示同步
  try {
    xhr.send();
    if (xhr.status === 200) {
      allLayersQueryByIntersect = JSON.parse(xhr.responseText).data.filter(layer => layer.NODETYPE === 'layer').map(m => m.ID);
    } else {
      console.error("面图层接口请求出现错误!");
    }
  } catch (error) {
    console.error(error);
  }

  const xhrClick = new XMLHttpRequest();
  xhrClick.open("GET", allLayerClickInfoInterfaceUrl, false); // 第三个参数设置为false表示同步
  try {
    xhrClick.send();
    if (xhrClick.status === 200) {
      allLayersClickInfo = JSON.parse(xhrClick.responseText).data.map(m => m.ID);
    } else {
      console.error("获取可以点击的图层接口请求出现错误!");
    }
  } catch (error) {
    console.error(error);
  }

  for (let i = 0, len = allLayersClickInfo.length; i < len; i++) {  // 左侧图层列表中可以点击的图层，注册事件
    const lyName = allLayersClickInfo[i];
    if (!clickInfoQueryByGeoserver.includes(lyName)) {
      Layer.registerEvent(lyName, {     // 点击时，如果图层的点击事件响应之后，地图的点击事件就不再运行
        click: function (e) {
          if (!isDrawing && !isOpenZhcx) {
            selectedFeature = e.feature;
            //selectedFeature = e.feature;
            if (!Tool.isValidFeatureLongLat(selectedFeature)) {
              project(selectedFeature);
            }
            let geometryType = 'polygon';
            if (['LineString', 'MultiLineString'].includes(selectedFeature.geometry.type)) {
              geometryType = 'polyline';
              const bufferFeatures = SpatialAnalysis.buffer(selectedFeature, 1);//如果是线图层的话，默认缓冲1公里
              if (bufferFeatures.length >= 1) {
                selectedFeature = SpatialAnalysis.union(bufferFeatures);
              }
            }
            selectedLayerName = e.id;
            highLightFeatures([selectedFeature]);
            //addSelectedFeature(e.feature);
            Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {
              type: 'layerFidInfo',
              data: {
                layerName: e.id,
                type: geometryType,
                fid: (e.feature.properties.ID !== undefined) ? e.feature.properties.ID :
                  (e.feature.properties.FID !== undefined) ? e.feature.properties.FID :
                    (e.feature.properties.OBJECTID !== undefined ? e.feature.properties.OBJECTID : null)
              }
            });
          }
        }
      })
    }
  }
  // 打印
  Tool.loadResources(['../map2D/libs/exceljs.min.js'])

  var ZhcxExportUtil = new function () {

    function openDownloadDialog(url, saveName) {
      if (typeof url == 'object' && url instanceof Blob) {
        url = URL.createObjectURL(url); // 创建blob地址
      }
      let aLink = document.createElement('a');
      aLink.href = url;
      aLink.download = saveName || ''; // HTML5新增的属性，指定保存文件名，可以不要后缀，注意，file:///模式下不会生效
      let event;
      if (window.MouseEvent) event = new MouseEvent('click');
      else {
        event = document.createEvent('MouseEvents');
        event.initMouseEvent('click', true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
      }
      aLink.dispatchEvent(event);
    }

    /**
     * 导出数据为excel
     * @param exportTitleList 列标题数组
     * @param exportDataList 数据内容数组（二维）
     */
    function exportExcel(exportTitleList, exportDataList, imgArrayBuffer) {
      try {
        let list = [exportTitleList].concat(exportDataList);
        // 创建一个工作簿
        // 创建工作簿
        const workbook = new window.ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet 1');

        // 将图片添加到工作簿
        const imageId = workbook.addImage({
          buffer: imgArrayBuffer,
          extension: 'jpg', // 可以是 'jpg', 'png' 等
        });

        // 在工作表中插入图片（例如在 A1 单元格）
        worksheet.addImage(imageId, {
          tl: { col: 8, row: 0 },  // 图片位置（A1）
          ext: { width: 870, height: 500 },  // 图片的尺寸
        });

        // 将数据列表插入工作表（从 A3 开始）
        worksheet.addRows(list, 'A3');

        // 导出 Excel 文件
        const isSuccess = workbook.xlsx.writeBuffer().then((buffer) => {
          const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
          openDownloadDialog(blob, '周边.xlsx');
          socketInstance.sendMessage({
            type: 'eprintSuccess',
            data: {}
          })
          return true
        })
        return isSuccess;
      } catch (e) {
        console.log(e)
      }
    }

    return {
      exportExcel,
    };
  };

  TMap.registerEvent({
    click: function (evt) {    // 点击时，如果图层的点击事件响应之后，地图的点击事件就不再运行，处理的是geoserver中发布的WMS图层
      if (!isDrawing && isOpenZhcx) {
        const mapPoint = evt.mapPoint;
        const pointFeature = {
          "type": "Feature",
          "geometry": {
            "type": "Point",
            "coordinates": [mapPoint.x, mapPoint.y]
          },
          "properties": {
          }
        }
        if (!Tool.isValidFeatureLongLat(pointFeature)) {
          project(pointFeature);
        }

        const coords = pointFeature.geometry.coordinates;
        let x = coords[0], y = coords[1];
        let polygonGeometry = {
          "type": "Polygon",
          "coordinates": [
            [
              [x - 0.00008, y - 0.00008],
              [x - 0.00008, y + 0.00008],
              [x + 0.00008, y + 0.00008],
              [x + 0.00008, y - 0.00008],
              [x - 0.00008, y - 0.00008]
            ]
          ]
        }
        Layer.setData(layerNames.clickInfo + '_wfs', {
          params: {
            CQL_FILTER: `INTERSECTS(the_geom,${convertWKT(polygonGeometry)})`,
            propertyName: ''
          },
          layer: {
            request: {
              type: 'post'
            }
          },
          updateEnd: (layer) => {
            const features = TMap.getLayer(layerNames.clickInfo + '_wfs').features;
            let hasFeature = false;
            if (features.length > 0) {
              for (let i = 0, len = features.length; i < len; i++) {
                const feature = features[i];
                const lyName = feature.id.split('.')[0]
                const lyVisible = TMap.getLayer(lyName)?.visible;
                if (lyVisible) {
                  currentHighlightLayer = lyName;
                  hasFeature = true;
                  if (!Tool.isValidFeatureLongLat(feature)) {
                    project(feature);
                  }
                  //selectedFeature = feature;
                  selectedFeature = feature;
                  let geometryType = 'polygon';
                  if (['LineString', 'MultiLineString'].includes(feature.geometry.type)) {
                    geometryType = 'polyline';
                    const bufferFeatures = SpatialAnalysis.buffer(selectedFeature, 1);//如果是线图层的话，默认缓冲1公里
                    if (bufferFeatures.length >= 1) {
                      mapDrawedFeature = SpatialAnalysis.union(bufferFeatures);
                    }
                  }
                  selectedLayerName = lyName;
                  highLightFeatures([feature]);
                  //addSelectedFeature(feature);
                  Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {  // 将选中的要素的信息发送到前端，弹出属性框
                    type: 'layerFidInfo',
                    data: {
                      layerName: lyName,
                      type: geometryType,
                      fid: (feature.properties.ID !== undefined) ? feature.properties.ID :
                        (feature.properties.FID !== undefined) ? feature.properties.FID :
                          (feature.properties.OBJECTID !== undefined ? feature.properties.OBJECTID : null)
                    }
                  })
                  break;
                }
              }
            }
            if (!hasFeature) {

              // 如果地图上没有叠加图层，点击的时候，mapDrawedFeature为空，会导致图层查询的时候，有绘制的图形的时候，图形没有被传进去

              // mapDrawedFeature = null;
              // processQuery();
              // selectedLayerName = null;
              // socketInstance.sendMessage({
              //   type: 'layerFidInfo',
              //   data: {
              //     layerName: '',
              //     type: '',
              //     fid: ''
              //   }
              // })
            }
          }
        })
      }
    },
  }, function (handles) {

  });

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
            options.success(res)
          }
          resolve(res)
        },
        error: function (e) {
          if (options.error) {
            options.error()
          }
          reject(e)
        },
      })
    })
  }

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
   * 更新图层展示类型标识
   * @returns {boolean}
   */
  function updateIsShowGroup(thisEntityParams) {
    //是否为周边查询
    let isZbcx = false
    console.log('updateIsShowGroup')
    let total = 0
    for (let entityParam of thisEntityParams) {
      if ('yzt-zhcx-layerPrefix316d5f4e-f664-4f01-9ddb-7fc1a121648b' === entityParam.info.topicCode) {
        Tool.publishEvent('showZhxcHotspotGridLayer', entityParam);
      } else {
        if (entityParam.info.selectNum) {
          total = total + (entityParam.info.selectNum - 0)
        }
        if (entityParam.query.gisType && entityParam.query.pointValue) {
          isZbcx = true
        } else {
          isZbcx = false
        }
      }
    }
    let last = globalVars.isShowGroup

    let isCountyRegion =
      globalVars.query.REGION_CODE &&
      globalVars.query.REGION_CODE.length > 4 &&
      globalVars.query.REGION_CODE.substring(4, 6) !== '00'
    //数据量过大并且非区县行政区和非周边查询情况下，展示汇聚图层，否则展示相关点位图层
    globalVars.isShowGroup = false;
    return last !== globalVars.isShowGroup
  }

  /**
   * 更新相关图层的显隐
   */
  function updateZhcxLayerShow(layerPrefix, thisEntityParams) {
    console.log('updateZhcxLayerShow')
    if (globalVars.isShowGroup) {
      Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
        id: layerPrefix + globalVars.groupLayerId,
        visible: true,
      })
      for (let entityParam of thisEntityParams) {
        Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
          id: entityParam.info.topicCode,
          visible: false,
        })
      }
    } else {
      Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
        id: layerPrefix + globalVars.groupLayerId,
        visible: false,
      })
      for (let entityParam of thisEntityParams) {
        Tool.publishEvent(EVENT_NAMES.UPDATE_VISIBILITY, {
          id: entityParam.info.topicCode,
          visible: true,
        })
      }
    }
  }
  // *************20250108chenwd添加-start********************/
  function updateZHCXLayer(id) {
    if (id === borderLayerName) {
      return;
    }
    const layer = TMap.getLayer(id);
    const config = layer?.config;
    if (config && config.dataSource.params && config.dataSource.params.hasOwnProperty('pointValue')) {
      Layer.setData(id, {
        params: realTimeMonitoringGeoParams,
        updateEnd: () => {
          Layer.setVisibility(id, true);
        }
      })
    } else {
      Layer.setVisibility(id, true);
    }
  }

  /**
   * 更新综合查询图层数据
   */
  function updateZHCXLayersData(layerName) {
    if (layerName) {
      updateZHCXLayer(layerName);
    } else {
      zhcxShowLayers.forEach((id) => {
        updateZHCXLayer(id);
      })
    }
  }

  function clearHighLight() {
    Layer.clear(layerNames.temp.highLightLine);
    Layer.clear(layerNames.temp.highLightPolygon);
    Layer.clear(layerNames.temp.highLightPoint);
    TMap.removeLayer(layerNames.temp.highlightLayerName);
  }

  function clearPoi() {
    Layer.clear(layerNames.temp.poi);
  }

  function convertWKT(geometryData) {
    if (geometryData.type === "Point") {
      return `POINT (${geometryData.coordinates.join(' ')})`;
    } else if (geometryData.type === "LineString") {
      const points = geometryData.coordinates.map(coord => coord.join(' '));
      return `LINESTRING (${points.join(',')})`;
    } else if (geometryData.type === "Polygon") {
      const rings = geometryData.coordinates.map(ring => `(${ring.map(coord => coord.join(' ')).join(',')})`);
      return `POLYGON (${rings.join(',')})`;
    } else if (geometryData.type === "MultiPolygon") {
      const polygons = geometryData.coordinates.map(polygon => {
        const rings = polygon.map(ring => `(${ring.map(coord => coord.join(' ')).join(',')})`);
        return `(${rings.join(',')})`;
      });
      return `MULTIPOLYGON (${polygons.join(',')})`;
    }
    return '';
  }

  function processQueryFeature() {  // 处理要进行查询的要素
    queryFeature = null;
    if (mapDrawedFeature) {
      queryFeature = mapDrawedFeature;
    }
    if (selectedRegionFeature) {
      queryFeature = queryFeature ? SpatialAnalysis.intersect(queryFeature, selectedRegionFeature) : selectedRegionFeature;
    }
  }

  function processGeoserverFilter(isWms) {  // 处理geoserver进行查询时属性查询和空间查询的条件
    realTimeMonitoringGeoParams.CQL_FILTER = '1=1';
    if (mapDrawedFeature) {
      realTimeMonitoringGeoParams.CQL_FILTER = `INTERSECTS(the_geom,${convertWKT(mapDrawedFeature.geometry)})`;
    }
    let chart = '%2525'; // WFS进行模糊查询时，百分号%的转义符
    if (!isWms) {
      chart = '%25';// WMS进行模糊查询时，百分号%的转义符
    }
    if (selectedRegionFeature) {
      const code = selectedRegionFeature.properties.XZQDM;
      if (code.length === 6) {
        realTimeMonitoringGeoParams.CQL_FILTER = realTimeMonitoringGeoParams.CQL_FILTER === '1=1' ? `(QX_CODES LIKE '${chart}${code}${chart}')` : realTimeMonitoringGeoParams.CQL_FILTER + ` AND (QX_CODES LIKE '${chart}${code}${chart}')`;
      } else if (code.length === 12) {
        realTimeMonitoringGeoParams.CQL_FILTER = realTimeMonitoringGeoParams.CQL_FILTER === '1=1' ? `(XZ_CODES LIKE '${chart}${code}${chart}' OR XZ_CODES2 LIKE '${chart}${code}${chart}')` : realTimeMonitoringGeoParams.CQL_FILTER + ` AND (XZ_CODES LIKE '${chart}${code}${chart}' OR XZ_CODES2 LIKE '${chart}${code}${chart}')`;
      }
    }
    if (realTimeMonitoringGeoParams.keyword) {
      realTimeMonitoringGeoParams.CQL_FILTER = processFilterKeyWord(isWms);
    }
  }

  function simplifyFeature(originFeature) { // 简化面
    return turf.simplify(originFeature, { tolerance: 0.000008, highQuality: true });
  }

  function processQuery(isWms) { // 处理查询条件
    processQueryFeature();
    if (!mapDrawedFeature) {
      realTimeMonitoringGeoParams.pointValue = ''; //JSON.stringify(selectedFeature.geometry.coordinates);
      realTimeMonitoringGeoParams.gisType = '';
    } else {
      mapDrawedFeature = simplifyFeature(mapDrawedFeature);
      realTimeMonitoringGeoParams.pointValue = JSON.stringify(mapDrawedFeature.geometry.coordinates); //JSON.stringify(selectedFeature.geometry.coordinates);
      realTimeMonitoringGeoParams.gisType = 'geo_polygon';
    }
    processGeoserverFilter(isWms);
  }

  /**
   * 清除查询结果
   */
  function clearQueryResult() {

    //clearAll();

    clearHighLight();
    clearPoi();
    //mapDrawedFeature = null;
    // realTimeMonitoringGeoParams.keyword = '';
    //realTimeMonitoringGeoParams.tagJson = '{}';
    //realTimeMonitoringGeoParams.pointValue = '';
    //realTimeMonitoringGeoParams.gisType = '';

    processQuery();


    zhcxShowLayers.forEach((id) => {
      Layer.setVisibility(id, false);
      Layer.setData(id, {
        params: realTimeMonitoringGeoParams,
        updateEnd: () => {

        }
      })
    })

    if (zhcxLayerName) {
      Layer.setVisibility(zhcxLayerName, false);
    }
    Layer.setVisibility(layerNames.bufferResultsLabels, false);
    Layer.setVisibility('河涌起点', false); // 配置了河涌(线)图层，但是为了效果，还有个起点的图层，所以在处理可见性时，要单独处理一下河涌起点的图层
  }

  function filterByFeature(id, queryFeature, layerFeatures, keyword) {
    //Layer.setVisibility(id, true);
    //console.log(id + '分析完成!');
    const features = layerFeatures;//TMap.getLayer(id).features; 


    const matchFeatures = SpatialAnalysis.intersectWithJSTS(queryFeature, features, function (feature) {
      return keyword ? keywordMatch(feature, keyword) : true;
    })
    matchFeatures.forEach(feature => {
      const index = (feature.properties.OBJECTID !== undefined) ? feature.properties.OBJECTID :
        (feature.properties.FID !== undefined ? feature.properties.FID : 1);
      feature.id = id + '.' + index;
    })
    // features.forEach(feature => {
    //   if (feature.geometry && feature.geometry.coordinates && feature.geometry.coordinates.length > 0) {
    //     if (!((queryFeature && !SpatialAnalysis.isIntersect(feature, queryFeature)) || (keyword && !keywordMatch(feature, keyword)))) {
    //       const index = feature.properties.OBJECTID || feature.properties.FID || 1;
    //       feature.id = id + '.' + index;
    //       matchFeatures.push(feature);
    //     }
    //   }
    // })
    Layer.setData(id, {
      layer: {
        data: matchFeatures
      }
    });
    return matchFeatures;
  }

  function project(feature) {
    const geometry = feature.geometry;
    feature.geometry = Tool.proj4Geometry('+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs',
      '+proj=longlat +datum=WGS84 +no_defs +type=crs',
      geometry);
    /*feature.geometry = Tool.proj4Geometry('+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs',
      '+proj=longlat +datum=WGS84 +no_defs +type=crs',
      geometry);*/  // 佛山现场坐标系 2000113
  }

  function projectFeatures(features) {
    features.forEach(feature => {
      project(feature);
    })
  }

  function processFilterKeyWord(isWms) {
    let cql_filter = realTimeMonitoringGeoParams.CQL_FILTER;
    let keyword = realTimeMonitoringGeoParams.keyword;
    let chart = '%2525';
    if (!isWms) {
      chart = '%25';
    }
    if (cql_filter && cql_filter != '1=1') {
      if (keyword) {
        cql_filter = cql_filter + " AND (NAME LIKE '" + chart + keyword + chart + "')"; // decodeURIComponent %25会转成%,WMS代码中进行了两次，所以%用%2525代替，WFS代码中进行了一次，所以用%25代替，要不会报错
      }
    } else if (keyword) {
      cql_filter = "NAME LIKE '" + chart + keyword + chart + "'";
    } else {
      cql_filter = '1=1';
    }
    return cql_filter;
  }

  //根据图形和关键字去筛选图层中哪些图层有符合条件的数据,里面已经对空间数据和关键字的查询条件进行了合并
  function serviceFilter(lyNames) {
    let hasQueryByGeoserver = false;
    let queryTypeNameStr = '';
    let queryPromise = [];
    let matchAllFeatures = [];

    processQuery(true);
    updateZHCXLayersData();
    lyNames.forEach(layerName => {
      if (layerName != borderLayerName) {
        if (queryByGeoserver.indexOf(layerName) > -1) {

          queryTypeNameStr += layerName + ',';
          hasQueryByGeoserver = true;
          /* if (layerName === '河涌') {// 河涌的效果，用两个图层来配置的
            Layer.setData('河涌起点', {
              params: {
                CQL_FILTER: realTimeMonitoringGeoParams.CQL_FILTER
              },
              layer: {
                request: {
                  type: 'post'
                }
              }
            })
          } */
          Layer.setData(layerName, {
            params: {
              CQL_FILTER: realTimeMonitoringGeoParams.CQL_FILTER
            },
            layer: {
              request: {
                type: 'post'
              }
            }
          })
        } else {
          const layer = TMap.getLayer(layerName);
          if (layer) {
            const config = layer.config;
            let layerFeatures = null;
            if (config && config.isLoadData === false) {
              queryPromise.push(new Promise((resolve, reject) => {
                try {
                  Layer.getDefaultDataSource(layerName, (source) => {
                    Layer.setDataSource(layerName, {
                      layer: source,
                      success: (ll) => {
                        const layerFeatures = TMap.getLayer(layerName).features;
                        if (layerFeatures.length > 0) {
                          const ft = layerFeatures[0];
                          if (!Tool.isValidFeatureLongLat(ft)) {
                            projectFeatures(layerFeatures);
                          }
                        }

                        layerAllFeatures.push({
                          key: layerName,
                          features: layerFeatures
                        })
                        resolve(filterByFeature(layerName, queryFeature, layerFeatures, realTimeMonitoringGeoParams.keyword));
                      }
                    }
                    )
                  })

                } catch (e) {
                  reject(e);
                }
              }))
            } else {
              if (layerAllFeatures.some(layer => layer.key === layerName)) {
                layerFeatures = layerAllFeatures.filter(la => la.key === layerName)[0].features;
              } else {
                layerFeatures = TMap.getLayer(layerName).features || [];
                if (layerFeatures.length > 0) {
                  const ft = layerFeatures[0];
                  if (!Tool.isValidFeatureLongLat(ft)) {
                    projectFeatures(layerFeatures);
                  }
                }
                layerAllFeatures.push({
                  key: layerName,
                  features: layerFeatures
                })
              }
              queryPromise.push(new Promise((resolve, reject) => {
                try {
                  resolve(filterByFeature(layerName, queryFeature, layerFeatures, realTimeMonitoringGeoParams.keyword));
                } catch (e) {
                  reject(e);
                }
              }))
            }
          }
        }
      }
    })

    if (hasQueryByGeoserver) {
      processQuery();

      queryTypeNameStr = queryTypeNameStr.replace(/^,+/, "").replace(/,+$/, "");;
      //realTimeMonitoringGeoParams.typeName = queryTypeNameStr;
      queryPromise.push(new Promise((resolve, reject) => {
        try {
          Layer.setData(layerNames.zhcx + '_wfs', {
            params: { ...{ CQL_FILTER: realTimeMonitoringGeoParams.CQL_FILTER }, ...{ typeName: queryTypeNameStr } },
            layer: {
              request: {
                type: 'post'
              }
            },
            updateEnd: (layer) => {
              const features = TMap.getLayer(layerNames.zhcx + '_wfs').features;
              resolve(features);
            }
          })
        } catch (e) {
          reject(e)
        }
      }))
    }
    Promise.all(queryPromise).then((dataArray) => {
      console.log('空间查询及关键字分析完成!');
      dataArray.forEach((data) => {
        if (data && data.length > 0) {
          matchAllFeatures = matchAllFeatures.concat(data);
        }
      })
      const resultFeaturesOverview = new Map();
      resultFeatures = new Map();
      matchAllFeatures.forEach(e => {
        const layerName = e.id.split('.')[0];
        if (resultFeaturesOverview.has(layerName)) {
          resultFeaturesOverview.set(layerName, resultFeaturesOverview.get(layerName) + 1);
          const resultFs = resultFeatures.get(layerName);
          resultFs.push(e);
          resultFeatures.set(layerName, resultFs);
        } else {
          resultFeaturesOverview.set(layerName, 1);
          resultFeatures.set(layerName, [e]);
        }
      })
      Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {  //  右侧面板中查询完之后，优先把图层和对应的条数返给前端，属性及坐标串没有返回，等待单独的消息，单独返回，因为数据量太大，同时返回会特别慢
        type: 'serviceFilter',
        data: {
          features: JSON.stringify(Object.fromEntries(resultFeaturesOverview))
        }
      })
    }).catch(e => {
      console.log(e);
    })
  }

  function drawEndSendMessage(drawedFeature) {
    const params = {
      features: [drawedFeature], // 必填，图层元素
      factor: 1.5, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
      offsetX: -300
    }
    TMap.goTo(params);
    const center = turf.centroid(drawedFeature);
    const geojson = {};
    geojson.centerPoint = {
      x: center.geometry.coordinates[0],
      y: center.geometry.coordinates[1],
    }
    serviceFilter(allLayersQueryByIntersect);
    Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {
      type: 'drawEnd',
      data: {
        value: drawedFeature,
        geojson,
      }
    });
  }

  function highLightFeatures(features, options) {
    let layerName = layerNames.temp.highLightPolygon;
    if (features && features.length > 0) {
      const ft = features[0];
      if (['LineString', 'MultiLineString'].includes(ft.geometry.type)) {
        layerName = layerNames.temp.highLightLine;
      } else if (['Point'].includes(ft.geometry.type)) {
        layerName = layerNames.temp.poi;
      }
      Layer.setDataSource(layerName,
        {
          layer: {
            type: 'GeoJSON',
            data: {
              "type": "FeatureCollection",
              "features": features
            }
          }
        });
      Layer.setVisibility(layerName, true);
      const params = {
        features: features, // 必填，图层元素
        factor: 2, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
        ...options
      }
      TMap.goTo(params);
    }
  }

  /**
 * 处理绘制完成
 * @param {Object} drawedFeature 绘制完的 feature
 */
  function processDrawEnd(drawedFeature) {
    Layer.setVisibility(layerNames.temp.drawPolygon, true);
    mapDrawedFeature = drawedFeature;
    processQuery();
    // 对外发送绘制结束的消息
    if (mapDrawedFeature) {
      // const geojson = convertGeoJSON(drawedFeature); 
      // const coordinates = [];
      // drawedFeature.geometry.coordinates[0].forEach((coor) => {
      //   coordinates.push([coor[0], coor[1]]);
      // })
      // drawedFeature.geometry.coordinates[0] = coordinates;

      /* 更新相关图层数据 */
      //realTimeMonitoringGeoParams.pointValue = JSON.stringify(queryFeature.geometry.coordinates); //JSON.stringify(coordinates);
      //queryFeature = drawedFeature;
      //realTimeMonitoringGeoParams.CQL_FILTER = `INTERSECTS(the_geom,${convertWKT(queryFeature.geometry)})`;
      //realTimeMonitoringGeoParams.gisType = 'geo_polygon'; // 地图这边都按照面去处理即可
      drawEndSendMessage(mapDrawedFeature);
    }
  }

  function closePopup() {
    TMap.hidePopup();
    Layer.clear(layerNames.temp.poi);
    clearHighLight();
    //TMap.removeLayer(highlightLayerName);
  }

  function clearDraw() {
    closePopup();
    Layer.clear(layerNames.temp.drawPoint);
    Layer.clear(layerNames.temp.drawLine);
    Layer.clear(layerNames.temp.drawPolygon);
  }

  function addSelectedFeature(feature) {
    if (!feature) return;
    //clearAll();
    clearHighLight();
    clearDraw();
    let lyName = layerNames.temp.drawLine;
    if (['Polygon', 'MultiPolygon'].includes(feature.geometry.type)) {
      lyName = layerNames.temp.drawPolygon;
    }
    Layer.setDataSource(lyName,
      {
        layer: {
          type: 'GeoJSON',
          data: {
            "type": "FeatureCollection",
            "features": [feature]
          }
        }
      });
    Layer.setVisibility(lyName, true);
    // if (excuteBorderQuery) {
    //   borderQuery();
    // }
  }

  function borderQuery(distance) { // 点击地图上的要素，弹出属性框，然后进行周边查询
    addSelectedFeature(mapDrawedFeature);
    //let distance = 0;
    if (!distance) {
      if (selectedFeature && selectedFeature.geometry.type.indexOf('Line') > -1) {
        distance = 1;
      } else {
        distance = 0
      }
    }

    processQuery(); // 行政区过滤时会增加面的相交，后来注释掉了，是什么原因待定确认
    serviceFilter(allLayersQueryByIntersect);
    if (mapDrawedFeature) { // 前端会根据传入的feature去进行查询，只有当地图上绘制的图形不为空的时候，才给前端传，因为只有行政区的时候，标签工厂是通过行政区编码去进行筛选的 
      const center = turf.centroid(mapDrawedFeature); //turf.centroid(selectedFeature);
      const geojson = {};
      geojson.centerPoint = {
        x: center.geometry.coordinates[0],
        y: center.geometry.coordinates[1],
      }
      Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {
        type: 'drawEnd',
        data: {
          value: mapDrawedFeature, //selectedFeature,
          distance
          //geojson,
        }
      })
    }
  }

  function goto(data) {
    clearHighLight();
    const { layerName, keyField, keyValue, LONGITUDE, LATITUDE, level, feature } = data;

    if (LONGITUDE && LATITUDE && level) {
      //定位到点
      const params = {
        center: { x: LONGITUDE, y: LATITUDE }, // 必填，定位点的经度、纬度
        level: level
      }
      TMap.goTo(params);
      const feature = {
        type: 'Feature',
        properties: { LONGITUDE, LATITUDE },
        geometry: {
          type: 'Point',
          coordinates: [LONGITUDE, LATITUDE],
        },
      };

      const options = {
        layer: {
          data: {
            type: 'FeatureCollection',
            features: [feature]
          }
        }
      };
      Layer.setData(layerNames.temp.highLightPoint, JSON.parse(JSON.stringify(options)));
    } else if (feature) {
      highLightFeatures([feature]);
    } else if (layerName && keyField && keyValue !== undefined) {
      // 一定为数值类型的字段，对 geoserver 来说如果字段为数值型，但是过滤条件为把值写为了 字符串 时会报错的
      const numberFields = ['ID'];
      let query = '';
      if (numberFields.includes(keyField)) {
        query = `${keyField}=${keyValue}`
      } else {
        query = `${keyField}="${keyValue}"`
        if (!Number.isNaN(Number(keyValue))) {
          query += ` or ${keyField}=${keyValue}`
        }
      }

      // if (queryByGeoserver.indexOf(layerName) > -1) {
      //   Layer.setData(layerNames.wfs, {
      //     params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
      //       CQL_FILTER: query,
      //       typeName: layerNames[layerName] || layerName
      //     },
      //     updateEnd: () => {
      //       const features = TMap.getLayer(layerNames.wfs).features;
      //       highLightFeatures(features);
      //     }
      //   })
      // } else {
      const features = Layer.query(layerName, {
        where: query
      });
      // TMap.goTo({
      //   features
      // })
      highLightFeatures(features);
      // }
    }

  }

  function print(data) { // 处理打印消息，打印完之后，将打印结果返回给前端
    exportTitleList = data.exportTitleList;
    exportDataList = data.exportDataList;
    Tool.publishEvent('eprint-print');
  }

  function dataURLtoBlob(dataurl) {
    var arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  }

  Tool.subscribeEvent(EVENT_NAMES.SEND_SOCKET_MSG, async function (params) {
    const { type, data } = params;
    if (type === EVENT_NAMES.REVIEW_ZHCX_BUFFER_DATA) {
      isDrawing = false;
      const feature = {
        type: 'Feature',
        properties: {},
        geometry: {
          type: Array.isArray(data.pointValue[0]) && data.pointValue[0][0].length > 2 ? 'MultiPolygon' : 'Polygon',
          coordinates: data.circle || data.pointValue
        }
      }
      processDrawEnd(feature);
    }
  })

  Tool.subscribeEvent(EVENT_NAMES.ISOPENZHCX, async function (params) {
    isOpenZhcx = params.IS_OPEN;
    if (!isOpenZhcx) {
      clearHighLight();
    }
  })
  // *************20250108chenwd添加-end********************/

  //综合查询-图层相关交互
  Tool.subscribeEvent(EVENT_NAMES.UPDATE_ZHCX_LAYER, async function (params) {
    console.log(EVENT_NAMES.UPDATE_ZHCX_LAYER, params)
    // *************20250108chenwd添加-start********************/
    Layer.setVisibility(layerNames.bufferResultsLabels, false);
    // *************20250108chenwd添加-end********************/
    //未选择主题不进行数据查询
    if (params.length == 0) {
      console.log(
        '未选中主题，终止操作--------------------------------------------------'
      )
      return
    }


    //依据图层ID前缀分组处理
    let layerPrefix = ''
    if (params && params.length > 0) {
      layerPrefix = params[0].layerPrefix || ''
    }
    // *************20250108chenwd添加-start********************/
    if (params.params) {
      params.params.forEach((param) => {
        const { info, query } = param;
        const { ENTITY_CODE, tagJson } = info;
        if (query) {
          const { keyword } = query;
          realTimeMonitoringGeoParams.keyword = keyword;
        }
        if (tagJson) {
          realTimeMonitoringGeoParams.tagJson = JSON.stringify(tagJson);
        }

        if (zhcxShowLayers.indexOf(ENTITY_CODE) < 0) {
          zhcxShowLayers.push(ENTITY_CODE);
        }
        updateZHCXLayersData(ENTITY_CODE);
      })
    }
    // *************20250108chenwd添加-end********************/
    //对查询参数进行编码
    if (params && Array.isArray(params)) {
      for (let param of params) {
        if (param.info.tagJson) {
          param.info.tagJson = JSON.stringify(param.info.tagJson)
        }
        if (layerPrefix) {
          param.info.topicCode = layerPrefix + param.info.topicCode
        }
        if (param.query.pointValue) {
          param.query.pointValue = JSON.stringify(param.query.pointValue)
          //param.query.pointValue = Object.prototype.toString.call(param.query.pointValue) === '[object String]' ? param.query.pointValue : JSON.stringify(param.query.pointValue)
	}
      }
    }

    let thisEntityParams = globalVars.entityParams[layerPrefix || 'base']
    if (!thisEntityParams) {
      thisEntityParams = []
      globalVars.entityParams[layerPrefix || 'base'] = thisEntityParams
    }

    let layerIds = []
    //取消分组处理
    // layerIds.push(globalVars.groupLayerId)
    if (params && Array.isArray(params)) {
      for (let param of params) {
        layerIds.push(param.info.topicCode)
        let flag = true
        for (let i = 0; i < thisEntityParams.length; i++) {
          if (thisEntityParams[i].info.topicCode === param.info.topicCode) {
            thisEntityParams[i] = param
            flag = false
            break
          }
        }
        if (flag) {
          thisEntityParams.push(param)
        }
      }
    }

    await addLayerToLibrary(
      layerIds,
      CONSTANT_PARAMS.SERVICE_URL,
      CONSTANT_PARAMS.SERVICE_TOKEN,
      null,
      layerPrefix
    )
    await waitTime(10)
    if (params[0]?.query.REGION_CODE) {
      globalVars.query.REGION_CODE = params[0].query.REGION_CODE
    }
    //updateIsShowGroup(thisEntityParams)

    // Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, {
    //   id: layerPrefix + globalVars.groupLayerId,
    //   groupLayers: params,
    // })
    if (!params[0]?.query?.isOnlyGroup && Array.isArray(params)) {
      for (let entityParam of params) {
        entityParam.query.distance = entityParam.query.gisType
          ? entityParam.query.distance
            ? entityParam.query.distance + 'km'
            : ''
          : ''
        Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, {
          id: entityParam.info.topicCode,
          tagJson: entityParam.info.tagJson || '',
          ...entityParam.query,
          ...{
            pageSize: 2000,
          },
        })
        // 更新面数据
        const { keyword } = entityParam.query;
        realTimeMonitoringGeoParams.keyword = keyword;
        serviceFilter(allLayersQueryByIntersect);
      }
    }
    await waitTime(500)
    updateZhcxLayerShow(layerPrefix, thisEntityParams)
  })

  // 佛山添加更新控制断面等面综合查询
  Tool.subscribeEvent(EVENT_NAMES.UPDATE_ZHCX_SPATIAL_LAYER, function (params) {
    console.log(EVENT_NAMES.UPDATE_ZHCX_SPATIAL_LAYER, params)
    // *************20251206添加-start********************/
    Layer.setVisibility(layerNames.bufferResultsLabels, false);
    // *************20250108chenwd添加-end********************/
    // "params": {
    //             "layerInfo": {
    //                 "DOC_COUNT": "1",
    //                 "TAG_ENTITY_CODE": "",
    //                 "TAG_ENTITY_NAME": "",
    //                 "TAG_TOPIC_CODE": "ZYHD",
    //                 "TAG_TOPIC_NAME": "主要河道",
    //                 "TYPE": "surface",
    //                 "LAYER_CODE": "主要河道",
    //                 "LAYER_NAME": "主要河道",
    //                 "id": "shjysGlComponent"
    //             },
    //             "basinInfo": {
    //                 "wsystemOrRiver": "WATER",//"wsystemOrRiver": "WSYSTEM",
    //                 "WSYSTEM_CODE": "",
    //                 "WATER_CODE": "ZYHD1"
    //             }
    //         }
    //未选择主题不进行数据查询
    const { layerInfo, basinInfo } = params;
    if (!layerInfo) {
      console.log(
        '未选中主题，终止操作--------------------------------------------------'
      )
      return
    }
    let code = ''
    const { LAYER_CODE, TAG_TOPIC_NAME } = layerInfo;
    const { wsystemOrRiver, WSYSTEM_CODE, WATER_CODE } = basinInfo;
    if (wsystemOrRiver === 'WSYSTEM') {
      code = WSYSTEM_CODE
    } else if (wsystemOrRiver === 'WATER') {
      code = WATER_CODE
    }

    if (TMap.getLayer(TAG_TOPIC_NAME)) {
      updateLayer(TAG_TOPIC_NAME, code);

    } else {
      let subscribeEventHandle = null;
      if (subscribeEventHandle) {
        return;
      }
      Tool.subscribeEvent('layer-added', function (params) {
        if (params && Array.isArray(params)) {
          const layerConf = params[0].config
          const id = layerConf.id
          if (TAG_TOPIC_NAME === id) {
            updateLayer(TAG_TOPIC_NAME, code);
          }
        } else {
          console.warn('图层参数格式异常')
        }
      }, function (handle) {
        subscribeEventHandle = handle;
      })
    }
    function updateLayer(layerId, code) {
      let param = {}
      if (layerId == '控制单元') {
        params = {
          ATTR041: code
        }

      } else {
        params = {
          ATTR049: code
        }
      }
      if (Object.keys(params).length !== 0) {
        Layer.setData(layerId, {
          params: params
        });
      }

    }

  })





  Tool.subscribeEvent(EVENT_NAMES.REMOVE_ZHCX_LAYER, async function (params) {
    console.log(EVENT_NAMES.REMOVE_ZHCX_LAYER, params)
    // *************20250108chenwd添加-start********************/
    Layer.setVisibility(layerNames.bufferResultsLabels, false);
    clearHighLight();
    // *************20250108chenwd添加-end********************/
    if (Array.isArray(params)) {
      params = {
        layerPrefix: '',
        codes: params,
      }
    }
    //依据图层ID前缀分组处理
    let layerPrefix = params.layerPrefix || ''
    if (layerPrefix) {
      for (let i = 0; i < params.codes.length; i++) {
        // *************20250108chenwd添加-start********************/
        if (currentHighlightLayer == params.codes[i]) {
          clearHighLight();
          clearDraw();
        }
        Layer.setVisibility(params.codes[i], false);
        Layer.clearFilter(params.codes[i]);
        zhcxShowLayers = zhcxShowLayers.filter(item => item !== params.codes[i]);
        // *************20250108chenwd添加-end********************/
        params.codes[i] = layerPrefix + params.codes[i];
      }
    }
    let thisEntityParams = globalVars.entityParams[layerPrefix || 'base']
    if (!thisEntityParams) {
      thisEntityParams = []
      globalVars.entityParams[layerPrefix || 'base'] = thisEntityParams
    }

    let entityParamsNew = []
    for (let entityParam of thisEntityParams) {
      let flag = true
      for (let param of params.codes) {
        if (param === entityParam.info.topicCode) {
          flag = false
          break
        }
      }
      if (flag) {
        entityParamsNew.push(entityParam)
      }
    }
    globalVars.entityParams[layerPrefix || 'base'] = entityParamsNew
    thisEntityParams = entityParamsNew

    // Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, {
    //   id: layerPrefix + globalVars.groupLayerId,
    //   removeGroupLayer: params.codes,
    // })
    for (let entityCode of params.codes) {
      if (('yzt-zhcx-layerPrefix316d5f4e-f664-4f01-9ddb-7fc1a121648b') === entityCode) {
        Tool.publishEvent('removeZhxcHotspotGridLayer', entityCode);
      } else {
        Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, {
          id: entityCode,
          clearLayer: true,
        });
      }
    }
    //let isChange = updateIsShowGroup(thisEntityParams)
    updateZhcxLayerShow(layerPrefix, thisEntityParams)
  })

  Tool.subscribeEvent(
    EVENT_NAMES.REMOVE_ALL_ZHCX_LAYER,
    async function (params) {
      console.log(EVENT_NAMES.REMOVE_ALL_ZHCX_LAYER, params);
      // *************20250108chenwd添加-start********************/

      // 重置佛山特有的面图层，如果不涉及可以直接注释掉该段
      const { selectedLayers } = params
      if (selectedLayers && Array.isArray(selectedLayers)) {
        selectedLayers.forEach(function (layerConf) {
          if (layerConf) {
            const id = layerConf.TAG_TOPIC_NAME || layerConf.LAYER_CODE;
            if (TMap.getLayer(id)) {
              Layer.setData(id, {
                params: {
                  ATTR049: '',
                  ATTR041: ''
                }
              })
            }
          }
        })
      }
      ////////////////////////////////////////

      realTimeMonitoringGeoParams.keyword = '';

      Layer.setVisibility(layerNames.bufferResultsLabels, false);
      Tool.stopDraw();
      clearQueryResult();
      zhcxShowLayers = [];
      // *************20250108chenwd添加-end********************/
      //清空记录的移除图层
      window.isRemoveLayer = [];
      if (!params) {
        params = {}
      }
      //依据图层ID前缀分组处理
      let layerPrefix = params.layerPrefix || ''
      let thisEntityParams = globalVars.entityParams[layerPrefix || 'base']
      if (!thisEntityParams) {
        thisEntityParams = []
        globalVars.entityParams[layerPrefix || 'base'] = thisEntityParams
      }

      Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, {
        id: layerPrefix + globalVars.groupLayerId,
        removeAllGroupLayer: true,
      })

      for (let param of thisEntityParams) {
        if ('yzt-zhcx-layerPrefix316d5f4e-f664-4f01-9ddb-7fc1a121648b' === param.info.topicCode) {
          Tool.publishEvent('removeZhxcHotspotGridLayer', param.info.topicCode);
        } else {
          Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, {
            id: param.info.topicCode,
            clearLayer: true,
          });
        }

      }
      globalVars.entityParams[layerPrefix || 'base'] = []
    }
  )

  Tool.subscribeEvent(EVENT_NAMES.REMOVE_ALL_ZHCX_AREA_LAYER, async function (params) {
    realTimeMonitoringGeoParams.keyword = '';
    Layer.setVisibility(layerNames.bufferResultsLabels, false);
    Tool.stopDraw();
    clearQueryResult();
    zhcxShowLayers = [];
    mapDrawedFeature = null;
    borderLayerName = null;
    clearDraw();
    realTimeMonitoringGeoParams.CQL_FILTER = '1=1';
    serviceFilter(allLayersQueryByIntersect);
  })

  Tool.subscribeEvent(
    EVENT_NAMES.REMOVE_ZHCX_GROUP_LAYER,
    async function (params) {
      console.log(EVENT_NAMES.REMOVE_ZHCX_GROUP_LAYER, params)

      //依据图层ID前缀分组处理
      let layerPrefix = params.layerPrefix || ''

      Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, {
        id: layerPrefix + globalVars.groupLayerId,
        removeAllGroupLayer: true,
      })
    }
  )

  Tool.subscribeEvent(EVENT_NAMES.GOTO_ZHCX, async function (params) {
    console.log(EVENT_NAMES.GOTO_ZHCX, params)
    Tool.publishEvent(EVENT_NAMES.GOTO_LAYER_POINT, {
      ...params,
      layerId: (params.layerPrefix || '') + params.topicCode,
    })
  })

  Tool.subscribeEvent(EVENT_NAMES.GET_QUERYLAYER_DETAILS, async function (data) {
    if (data && data.layerName) {
      if (!resultFeatures) {
        try {
          Layer.setData(layerNames.zhcx + '_wfs', {
            params: { ...{ CQL_FILTER: realTimeMonitoringGeoParams.CQL_FILTER }, ...{ typeName: data.layerName } },
            layer: {
              request: {
                type: 'post'
              }
            },
            updateEnd: (layer) => {
              const features = TMap.getLayer(layerNames.zhcx + '_wfs').features;
              Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {
                type: 'layerDetails',
                data: {
                  features: JSON.stringify(features),
                  layerName: data.layerName
                }
              })
            }
          })
        } catch (e) {
          reject(e)
        }
      } else {
        const layerDetails = resultFeatures.get(data.layerName);
        Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {
          type: 'layerDetails',
          data: {
            features: JSON.stringify(layerDetails),
            layerName: data.layerName
          }
        })
      }
    }
  })

  Tool.subscribeEvent(EVENT_NAMES.DRAW_ZHCX_BUFFER, async function () {
    isDrawing = true;
  })

  Tool.subscribeEvent(EVENT_NAMES.BORDER_QUERY, async function (params) {
    const { distance } = params;
    mapDrawedFeature = selectedFeature;
    borderLayerName = selectedLayerName;
    if (distance || selectedFeature.geometry.type.indexOf('Line') > -1) {
      mapDrawedFeature = SpatialAnalysis.buffer(selectedFeature, distance || 1)[0];
    } else if (distance || selectedFeature.geometry.type.indexOf('Polygon') > -1) {
      //面的周边缓冲
      // mapDrawedFeature = SpatialAnalysis.buffer(selectedFeature, distance || 1)[0];
    }
    borderQuery(distance);
  })

  Tool.subscribeEvent(EVENT_NAMES.KEY_WORD_SEARCH, async function (keyword) {
    realTimeMonitoringGeoParams.keyword = keyword;
    serviceFilter(allLayersQueryByIntersect);
  })

  Tool.subscribeEvent(EVENT_NAMES.ZHCX_POLYGON_GOTO, async function (data) {
    goto(data);
  })

  Tool.subscribeEvent(EVENT_NAMES.SERVICE_FILTER, async function (data) {
    // const { pointValue } = data;
    const feature = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: Array.isArray(data.pointValue[0]) && data.pointValue[0][0].length > 2 ? 'MultiPolygon' : 'Polygon',
        coordinates: data.circle || data.pointValue
      }
    }
    Layer.setVisibility(layerNames.temp.drawPolygon, true);
    mapDrawedFeature = feature;
    processQuery();
    serviceFilter(allLayersQueryByIntersect);
  })

  Tool.subscribeEvent(EVENT_NAMES.EPRINT_RESULT_CALLBACK, function (param) {
    const base64Blob = dataURLtoBlob(param.img);
    // 使用方式
    ZhcxExportUtil.exportExcel(JSON.parse(exportTitleList), JSON.parse(exportDataList), base64Blob);
  })

  Tool.subscribeEvent(EVENT_NAMES.ZHCX_PRINT, async function (data) {
    const { layerData } = data;
    exportTitleList = data.exportTitleList
    exportDataList = data.exportDataList
    Layer.setData(layerNames.bufferResultsLabels, {
      layer: {
        data: layerData
      },
      updateEnd: () => {
        //importLayerLabels = TMap.getLayer(layerNames.bufferResultsLabels).features;
        Layer.setVisibility(layerNames.bufferResultsLabels, true);
        setTimeout(() => {
          print({
            exportTitleList,
            exportDataList
          });
        }, 2000)
      }
    })
  })

  Tool.subscribeEvent(EVENT_NAMES.SET_ZHCX_SELECTFEATURE, async function (feature) {
    selectedFeature = feature;
  })
}
