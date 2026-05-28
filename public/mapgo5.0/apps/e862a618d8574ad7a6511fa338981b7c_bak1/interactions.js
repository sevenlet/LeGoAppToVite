//@ sourceURL=佛山-大气环境.js

/* // 添加底图切换微件
addBasicMapSwitcherWidget(); */

// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'
const socketPath = windowUrlParams['socketPath']

// socket 的地址
const socketUrl =
  windowUrlParams['socketUrl'] || 'http://192.168.0.202:7309/lowcode';
// 接口平台地址
const serviceUrl = '/service/serviceinterface/search/run.action?token=dcp&interfaceId=';
// 最大显示二维的地图比例
const maxScale = 2311162
//  定义图层集合
var layerNames = {
  regionSelectLayer: 'regionSelectLayer', //地图高亮边界线
  temp: {
    drawPoint: "drawPoint",
    poi: "poi",
    drawLine: "drawLine",
    highLightLine: "highLightLine",
    buffer: "buffer",
    drawPolygon: "drawPolygon",
    highLightPolygon: "highLightPolygon"
  },
  control: '环境管控单元',
  zhcx: 'zhcx',
  clickInfo: 'clickInfo',
  wfs: 'wfs',
  bufferResultsLabels: '周边查询结果标注',
  mask: '遮罩',
  province: '省边界图层',
  city: '广东地市',
  county: '区县',
  town: '镇街',
  idw: '插值图',
  nationalControlStation: '国控',
  proControlStation: '省控',
  stationOther: '其他',
  cityStation: '市控',
  smallStation: '微站',
  airAllStation: '大气统计',
};

const stationGlobalParams = {
  // 数据时间（初始使用地图全局参数的时间，所以默认这里不能添加）
  // MONITORTIME: '2024-12-17 10:00:00',
  // 时间类型
  TIME_TYPE: 'hour',
  // 污染物
  POLLUTE: 'AQI',
  // 区域（12位）
  REGION_CODE: '440600000000'
};

/* 左侧图层列表要素分类下的图层，这些图层需要注册点击事件并在点击时向lego发送展示对应弹窗的消息 */
// 图层名与前端key标识的映射
const leftLayerListFeatureLayers = {
  gasStation: '加油站',
  oilDepot: '油库',
  enterprise: '企业',
  primaryRoadNetwork: '一级路网',
  secondaryRoadNetwork: '二级路网',
  tertiaryRoadNetwork: '三级路网',
  otherRoads: '其他道路',
};

// 监听这些图层点击后特有的消息
Tool.subscribeEvent('air-layerlist-feature-layer-clicked', (clickEvent) => {
  if (!clickEvent) return;
  // clickEvent 参数和图层点击事件返回的内容一致
  const { id, feature } = clickEvent;
  socketInstance.sendMessage({
    type: 'showLegoDialog',
    data: {
      // 前端判断图层的标识
      layerName: Object.keys(leftLayerListFeatureLayers).find((key) => leftLayerListFeatureLayers[key] === id),
      dialogName: 'airEssentialFactorComponent',
      dialogParams: {
        // 要素属性
        ...(Tool.isObject(feature.properties) ? feature.properties : {}),
      }
    }
  });
});

// 设置初始时间
TMap.setGlobalParams({
  time: new Promise((resolve, reject) => {
    Tool.ajax({
      url: `${serviceUrl}66ad2ebe9d660295568b05187f34e133&TIME_TYPE=hour`,
      success: (res) => {
        if (res.data?.MONITORTIME) {
          resolve(res.data.MONITORTIME);
        } else {
          reject(new Error('获取初始时间失败'));
        }
      },
      error: (err) => {
        console.error('地图获取初始时间失败!', err);
        reject();
      }
    })
  }),
});

const FIELD_MAPPINGS = {
  LAYER_FIELD: {
    // 行政区编码字段
    REGION_CODE_FIELD: 'XZQDM'
  }
};


// 点击大气统站点之后
Layer.registerEvent(layerNames.airAllStation, {
  click: function (e) {
    if (!e) { return }
    // 图层点击的处理逻辑
    const regionCode = e.attributes.REGION_CODE;
    if (regionCode === '440600000000') {
      sendRegionCodeChangedMessage(regionCode);
    }
  }
});

// 点击区县图层
Layer.registerEvent(layerNames.county, {
  click: function (e) {
    if (!e) { return }
    // 图层点击的处理逻辑
    const regionCode = COMMON_FUNS.getRegionCode(e.attributes.XZQDM);
    sendRegionCodeChangedMessage(regionCode);
    /* Layer.setVisibility(layerNames.county, false);
    Layer.filter(layerNames.town, {
      where: `XZQDM LIKE '${e.attributes.XZQDM}'`,
    }); */
  }
});

// 点击乡镇图层
Layer.registerEvent(layerNames.town, {
  click: function (e) {
    if (!e) { return }
    // 图层点击的处理逻辑
    const regionCode = e.attributes.XZQDM;
    sendRegionCodeChangedMessage(regionCode);
    Layer.filter(layerNames.town, {
      where: `XZQDM='${regionCode}'`,
    });
  }
});

function sendRegionCodeChangedMessage(regionCode) {
  socketInstance.sendMessage({
    type: 'regionCodeChanged',
    data: {
      REGION_CODE: regionCode
    }
  })

}

const defaultRegionCode = windowUrlParams['regionCode'] || '440600000000';

if (defaultRegionCode.substring(4, 6) !== '00') {  // 有市级用户还有区县级用户，区县级用户默认进来是对应的区县，市级用户默认进来是市级的定位
  let countyFeaturesUpdatedHandle = null;
  Layer.registerEvent(layerNames.county, {
    'features-updated': function (e) {
      const countyCode_6 = defaultRegionCode.slice(0, 6);
      const conditions = {
        where: `${FIELD_MAPPINGS.LAYER_FIELD.REGION_CODE_FIELD}='${countyCode_6}'`,
      };
      const features = Layer.query(layerNames.county, conditions);
      if (features.length > 0) {
        const county = features[0];
        Control.setHomeExtent(SpatialAnalysis.getExtent([county]));
        Control.goToHomeExtent();
        debugger;
        Layer.setData(layerNames.mask,
          {
            layer: {
              type: 'GeoJSON',
              data: {
                "type": "FeatureCollection",
                "features": [county]
              }
            }
          });
      }
      Layer.unRegisterEvent(layerNames.county, countyFeaturesUpdatedHandle);
    }
  }, function (handles) {
    if (handles) {
      countyFeaturesUpdatedHandle = handles['features-updated'];
    }
  })
}

window.CommonGlobalParams = {
  /**
   * AREA_CODE对应的是重点区域的编码，REGION_CODE对应的是行政区的编码，WSYSTEM_CODE对应的是流域的编码
      1) defaultTypeCode=region,切换为行政区，后续生效REGION_CODE的值，WSYSTEM_CODE和AREA_CODE的值会清空
      2）defaultTypeCode=wsystem,切换为流域，后续生效WSYSTEM_CODE的值，REGION_CODE会切换为默认行政区，AREA_CODE的值会清空
      3）defaultTypeCode=area，切换为重点区域，后续会生效AREA_CODE的值，WSYSTEM_CODE会清空，REGION_CODE会切换为默认行政区
   */
  CODE_MANAGER: {
    CURRENT: {
      selected: 'REGION_CODE',
      REGION_CODE: defaultRegionCode
    },
    DEFAULT: {
      key: 'shareCode',
      value: 'defaultTypeCode'
    },
    CODE_LIST: {
      wsystem: "WSYSTEM_CODE",
      region: "REGION_CODE",
      area: "AREA_CODE"
    },
    CODE_DEFAULT: [
      {
        "code": "defaultTypeCode",
        "shareCode": "defaultTypeCode",
        "defaultValue": "",
        "runtimeValue": "wsystem"
      }, {
        "code": "WSYSTEM_CODE",
        "shareCode": "WSYSTEM_CODE",
        "defaultValue": "",
        "runtimeValue": ""
      }, {
        "code": "REGION_CODE",
        "shareCode": "REGION_CODE",
        "defaultValue": "",
        "runtimeValue": "441300000000"
      }, {
        "code": "AREA_CODE",
        "shareCode": "AREA_CODE",
        "defaultValue": "",
        "runtimeValue": ""
      }
    ]
  },
  DEFAULT_REGION_CODE: defaultRegionCode,
  /**
      * {
      * province:1,
      * city:2,
      * county:3,
      * town:4,
      * community:5
      * }
      */
  LAST_LEVEL: 4
}

window.APIParams = {
  roomId: wsRoomId,
  socketUrl
}



const highlightLayerName = 'highLight';

// 临时定位实体
let loactionTectEntity = null;
// 点圆和河流缓冲的距离，单位：千米
const POINT_CIRCLE_AND_RIVER_DISTANCE = 0.5;

/**
 * 初始化场景整合对象
 */
const sceneIntegration = window.SceneIntegration({
  notRemoveLayers: [], //不需要删除得图层
})
//图层组件的消息，组件的输入输出
const EVENT_NAMES = {
  LAYERCOMPONENT_STATE_CHANGED: 'layercomponent-state-changed', //图层组件状态变化时，向组件外发送参数
  UPDATE_VISIBILITY: 'update-visibility', //更新图层可见性
  UPDATE_COMMON_INTERNAL_GLOBAL_PARAMS: 'update-common-internal-global-params', //更新公共方法的全局变量
  UPDATE_INTERNAL_GLOBAL_PARAMS: 'update-internal-global-params', //更新组件内参数
  UPDATE_LAYERCOMPONENT_DATA: 'update-layercomponent-data', //更新组件数据源除公共参数之外的可变参数
  UPDATE_LAYERCOMPONENT_COMMON_PARAMS: 'update-layercomponent-common-params', //更新组件数据源的公共参数
  AREA_CHANGED: 'area_changed',//图层组件状态变化时，向组件外发送参数
}

let currentDrawType = null;



Layer.registerEvent(layerNames.wfs, {
  'features-init-before': (evt) => {
    debugger;
  }
})


Tool.subscribeEvent(EVENT_NAMES.AREA_CHANGED, function (params) {
  if (params.feature) {   // 当定位到区县或者乡镇时，跟要查询的图形进行合并，然后根据合并后的数据进行查询
    if (params.feature.properties.XZQDM && params.feature.properties.XZQDM !== '440600') {
      selectedRegionFeature = JSON.parse(JSON.stringify(params.feature));
      if (!Tool.isValidFeatureLongLat(selectedRegionFeature)) {
        project(selectedRegionFeature);
      }
    } else {
      selectedRegionFeature = null;
    }

    borderQuery();
  }
  Layer.setData(layerNames.mask,
    {
      layer: {
        type: 'GeoJSON',
        data: {
          "type": "FeatureCollection",
          "features": [params.feature]
        }
      }
    });
})

function processQueryFeature() {  // 处理要进行查询的要素
  queryFeature = null;
  if (mapDrawedFeature) {
    queryFeature = mapDrawedFeature;
  }
  if (selectedRegionFeature) {
    queryFeature = queryFeature ? SpatialAnalysis.intersect(queryFeature, selectedRegionFeature) : selectedRegionFeature;
  }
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

function simplifyFeature(originFeature) { // 简化面
  return turf.simplify(originFeature, { tolerance: 0.000008, highQuality: true });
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



const handleManager = [];

window.legendClickEvent = (...args) => { // 处理点击图例后筛选数据，主要是WMS图层
  /**
   * 点击图例时的逻辑：
   * 如果传进来的div没有置灰，表示点击之后要隐藏当前分类，第一次点击时，注册可见性修改的事件，并保存句柄，首先要获取当前图层的过滤条件，然后增加当前分类的筛选条件
   * 矢量图层是操作filter，wms图层只支持geoserver的wms，操作cql_filter
   * 如果传进来的div是置灰的，表示点击之后要取消当前分类的筛选条件；
   */
  const div = args[0], layerName = args[1], field = args[2], value = args[3];
  const layer = TMap.getLayer(layerName);
  const esriLayer = tmap.getLayer(layerName);
  let filter = field + '<>\'' + value + '\'';

  let cql_filter = '';
  if (div.style.webkitFilter === 'grayscale(100%)') {// 图例点击下去的时候，此时应该隐藏当前类型 
    if (layer.type === 'Vector') {
      // if (value) {
      //   filter = field + '<>' + value + '';
      // } else {
      //   filter = field + ' IS NOT NULL';
      // }

      // cql_filter = '';
      // if (esriLayer && esriLayer.condition && esriLayer.condition.where) {
      //   cql_filter = esriLayer.condition.where;
      // }

      // if (cql_filter === '') {
      //   cql_filter = filter;
      // } else {
      //   cql_filter += ' AND ' + filter;
      // }
      // const conditions = {
      //   where: cql_filter,
      // };
      // Layer.filter(layerName, conditions);
    } else if (layer.type === 'WMS') { // geoserver的wms服务
      cql_filter = '';
      if (esriLayer && esriLayer.updateParams && esriLayer.updateParams.CQL_FILTER) {
        cql_filter = esriLayer.updateParams.CQL_FILTER;
      }
      if (cql_filter === '') {
        cql_filter = filter;
      } else {
        cql_filter += ' AND ' + filter;
      }
      Layer.setData(layerName, {
        params: {
          CQL_FILTER: cql_filter
        },
        layer: {
          request: {
            type: 'post'
          }
        }
      })
    }
    //div.style.webkitFilter = 'grayscale(100%)';
    const handleCurrentArray = handleManager.filter(handle => handle.layerName === layerName);
    if (handleCurrentArray.length === 0) {
      let visibilityHandle;
      Layer.registerEvent(layerName, {
        'visibility-changed': function (e) {
          const handleFilter = handleManager.filter(handle => handle.layerName === e.id);
          if (!e.visible && handleFilter.length > 0) {
            const handleObj = handleFilter[0];
            Layer.unRegisterEvent(layerName, handleObj.handle);
            const index = handleManager.indexOf(handleObj);
            handleManager.splice(index, 1);
            if (layer.type === 'Vector') {
              Layer.clearFilter(layerName);
            } else if (layer.type === 'WMS') {
              const cql_filter = esriLayer.updateParams.CQL_FILTER;
              const new_cql_filter = extractAndRemoveComparisonFilters(cql_filter);
              Layer.setData(layerName, {
                params: {
                  CQL_FILTER: new_cql_filter
                },
                layer: {
                  request: {
                    type: 'post'
                  }
                }
              })
            }
          }
        }
      }, function (handles) {
        if (handles) {
          visibilityHandle = handles['visibility-changed'];
          handleManager.push({
            layerName,
            handle: visibilityHandle
          })
        }
      });
    }
  } else { // 取消隐藏的时候，此时参数div的重置为正常状态
    //div.style.webkitFilter = '';
    if (layer.type === 'Vector') {
      // if (value) {
      //   filter = field + '<>' + value + '';
      // } else {
      //   filter = field + ' IS NOT NULL';
      // }
      // cql_filter = '';
      // if (esriLayer && esriLayer.condition && esriLayer.condition.where) {
      //   cql_filter = esriLayer.condition.where;
      // }
      // cql_filter = extractAndRemoveComparisonFilters(cql_filter, [filter]);
      // if (cql_filter) {
      //   const conditions = {
      //     where: cql_filter,
      //   };
      //   Layer.filter(layerName, conditions);
      // } else {
      //   Layer.clearFilter(layerName);
      // }
    } else if (layer.type === 'WMS') { // geoserver的wms服务 
      let cql_filter = esriLayer.updateParams.CQL_FILTER;
      cql_filter = extractAndRemoveComparisonFilters(cql_filter, [filter]);
      // 去掉参数时的AND连接符
      Layer.setData(layerName, {
        params: {
          CQL_FILTER: cql_filter
        },
        layer: {
          request: {
            type: 'post'
          }
        }
      })
    }
  }

}
function extractAndRemoveComparisonFilters(cqlFilter, removeConditions = []) {  // 处理查询条件
  // 用 AND 分割 cqlFilter
  let conditions = cqlFilter.split(/\s+AND\s+/);

  // 如果未指定移除的条件，默认移除包含 '<>' 的条件
  if (removeConditions.length === 0) {
    // 过滤掉包含 '<>' 的条件
    conditions = conditions.filter(condition => !condition.includes('<>'));
  } else {
    // 移除空格对条件匹配的影响
    removeConditions = removeConditions.map(cond => cond.replace(/\s+/g, ''));
    conditions = conditions.filter(condition => {
      let normalizedCondition = condition.replace(/\s+/g, '');
      return !removeConditions.some(removeCondition => normalizedCondition.includes(removeCondition));
    });
  }

  // 将剩余的条件重新连接成字符串
  cqlFilter = conditions.join(' AND ');

  return cqlFilter.trim();
}


// 实时监控，几何参数
let realTimeMonitoringGeoParams = {
  distance: '',
  pointValue: '',
  gisType: '', // 地图这边都按照面去处理即可
  CQL_FILTER: '1=1',
  REGION_CODE: defaultRegionCode,
  keyword: '',
  tagJson: '{}'
};

let queryFeature = null; // 最终用来查询的空间数据(行政区与绘制的图形的交集),为了查询关键字的时候，矢量图层的空间查询不被清除


let selectedFeature = null;
let selectedLayerName = null; // 左侧图层面板叠加的时候，点击图层的要素，记录被选中要素的图层，筛选时，过滤掉当前的图层,只有当点击周边查询的时候，才去查询
let borderLayerName = null;
let selectedRegionFeature = null;  // 左上角行政区选择的时候
let mapDrawedFeature = null;// 左侧图层面板叠加时候，点击当前的图层的要素，记录被选中的要素，用于后期查询时候用；在地图上绘制的图形,只有当点击周边查询的时候，才去查询

debugger;

let queryByGeoserver = TMap.getLayer(layerNames.zhcx + '_wfs').config.dataSource.params.typeName.split(','); // 哪些图层可以通过geoserver去查询
let clickInfoQueryByGeoserver = TMap.getLayer(layerNames.clickInfo + '_wfs').config.dataSource.params.typeName.split(',');


// 综合查询已勾选显示的图层
let zhcxShowLayers = [];

const allLayerQueryByIntersectUrlInterfaceUrl = '/service//serviceinterface/search/run.action?interfaceId=3cfd2d4c6a89916671be9d4c50cc23f7&token=dcp&FACE_LAYER=1' // 右侧查询面板有哪些图层可以查询

const allLayerClickInfoInterfaceUrl = '/service//serviceinterface/search/run.action?interfaceId=3cfd2d4c6a89916671be9d4c50cc23f7&token=dcp&SHOW_DIALOG=1' // 左侧图层列表中，有哪些图层有点击事件

let zhcxLayerName = '';//综合查询图层筛选时的图层名字

let layerAllFeatures = [];//{ key:'自然保护区', value: features }

let allLayersQueryByIntersect = [];

let isDrawing = false;

let allLayersClickInfo = [];

/**
 * 地图全局参数变动
 * @param params 全局参数
 */
function changeCommonParams(params) {
  console.log('地图全局参数变动--', params);
  Tool.publishEvent(EVENT_NAMES.UPDATE_LAYERCOMPONENT_COMMON_PARAMS, params);
  const { selected, REGION_CODE } = params;
  if (selected === 'REGION_CODE') {
    let result = null;
    const tempRegionCode = REGION_CODE;
    const condition = {
      where: `XZQDM = ${Number(tempRegionCode.substr(0, 6))}`
    };
    // 行政区不等于全省时更新数据
    if (REGION_CODE.substr(0, 4) !== REGION_CODE.substr(0, 2) + '00') {
      updateStationPointLayer([
        layerNames.nationalControlStation,
        layerNames.proControlStation,
        layerNames.stationOther,
        layerNames.cityStation,
        layerNames.smallStation,
      ], { REGION_CODE: REGION_CODE })

    } else {
      result = Layer.query(layerNames.province, condition);
      if (result.length) {
        Layer.setData(layerNames.mask, {
          layer: {
            type: 'GeoJSON',
            data: {
              "type": "FeatureCollection",
              "features": result
            }
          }
        });
      }
    }
    /**
        * {
        * province:1,
        * city:2,
        * county:3,
        * town:4,
        * community:5
        * }
        */



    //当前定位到地市
    if (COMMON_FUNS.getRegionConfig(REGION_CODE).region_type === 2) {
      result = Layer.query(layerNames.city, condition)


    } else if (COMMON_FUNS.getRegionConfig(REGION_CODE).region_type === 3) {
      //当前定位到区县
      result = Layer.query(layerNames.county, condition)



    } else if (COMMON_FUNS.getRegionConfig(REGION_CODE).region_type === 4) {
      //当前定位到乡镇
      result = Layer.query(layerNames.town, condition)

    }
    //addTempHightBorder(result)

  }
}

function addTempHightBorder(features) {
  const geojson = {
    "type": "FeatureCollection",
    "features": features
  }
  const layerName = 'borderLayer'
  TMap.removeLayer(layerName);
  const layerConfig = {
    id: layerName, // 图层名
    visible: true, // 可见性，可不传，默认为显示
    geometryType: 'line',
    dataSource: { // 数据源信息
      type: 'GeoJSON', // 数据类型
      data: geojson, // url地址
    },
    renderer: {
      type: 'simple',
      symbol: {
        esri: {
          width: 3,
          style: "esriSLSSolid",
          type: "esriSLS",
          color: [255, 255, 255]
        }
      }
    },
  };

  // 添加矢量点位
  TMap.addLayer('Vector', layerConfig);
}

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


let currentModel = 'zhcx'

// 站点类型（key同时也是对应类型图层的id）
const STATION_TYPE = {
  '国控': 'point_gk',
  '省控': 'point_sk',
  '市控': 'point_shik',
  '微站': 'point_wz',
  '其他': 'point_other'
};

// 插值图层的管理对象
class InterpolateLayerManager {
  constructor(layerID) {
    // 图层id
    this.id = layerID;
    // 当前插值图的可见性
    this.visible = false;
    // 行政区类型
    this.REGION_TYPE = {
      PRO: 'province',
      CITY: 'city',
      COUNTY: 'county',
      VILLAGE: 'village',
    };
    // 是否有待更新
    this.isNeedUpdate = false;
    // 当前显示的数据类型
    this._showDataTypes = {
      [STATION_TYPE['国控']]: STATION_TYPE['国控'],
      [STATION_TYPE['省控']]: STATION_TYPE['省控'],
    };
    // 更新图层数据时最终要用的更新参数
    this.updateParams = {
      params: {
        // 数据时间（默认使用地图全局参数的时间，所以这里默认不能设置）
        // MONITORTIME: '2024-12-17 10:00:00',
        // 时间类型
        TIME_TYPE: 'hour',
        // 污染物
        POLLUTE: 'AQI',
        // 数据类型，默认是国控和省控
        DATA_TYPE: this._generateDataTypeParams(),
        // 区域（12位）
        REGION_CODE: '440600000000'
      },
    };
    // 更新插值图边界时的参数
    this.border = undefined;
    // 是否需要更新边界
    this.isNeedUpdateBorder = false;
    // 当污染物为 ZHZS 时需要切换渲染
    this.polluteISZHZS = false;
    // 正常色带
    this.colorRamp = [
      [1, [39, 228, 48]],
      [2, [252, 251, 11]],
      [3, [252, 111, 8]],
      [4, [233, 19, 17]],
      [5, [116, 47, 164]],
      [6, [153, 0, 0]],
    ];
    // ZHCS 时的色带
    this.zhcsColorRamp = [
      [0, [255, 0, 0]],
      [1, [0, 255, 0]],
    ];
    // 当前图层渲染配置
    this.renderer = undefined;
    // 是否需要修改渲染
    this.isNeedUpdateRenderer = false;
    // 当前行政区类型
    this.regionType = this.REGION_TYPE.CITY;
    // 不同级别下的网格大小
    this.cellSize = {
      [this.REGION_TYPE.PRO]: 0.05,
      [this.REGION_TYPE.CITY]: 0.005,
      [this.REGION_TYPE.COUNTY]: 0.0005,
      [this.REGION_TYPE.VILLAGE]: 0.0001
    };
    this.init();
  }

  /**
   * 初始化
   */
  init() {
    // 监听国控、省控、市控、微站、其他图层的可见性，修改数据类型
    Object.keys(STATION_TYPE).forEach((layerId) => {
      Layer.registerEvent(layerId, {
        'visibility-changed': ({ id, visible } = {}) => {
          // 根据可见性更新数据类型
          if (visible) {
            this._showDataTypes[STATION_TYPE[id]] = STATION_TYPE[id];
          } else {
            delete this._showDataTypes[STATION_TYPE[id]];
          }
          // 更新更新参数
          this.updateParams.params.DATA_TYPE = this._generateDataTypeParams();
          this.isNeedUpdate = true;
          // 触发更新
          this.updateLayer();
        }
      })
    });
    // 初始获取下图层的渲染配置
    const layerInstance = TMap.getLayer(this.id);
    if (!layerInstance) {
      console.error('未获取到插值图层：', this.id);
      return;
    }
    const { config } = layerInstance;
    if (!config) {
      console.error('未获取到插值图层的具体配置：', this.id);
      return;
    }
    this.renderer = config.renderer;
  }

  /**
   * 生成 dataType 参数
   * @returns {string}
   */
  _generateDataTypeParams() {
    return Object.values(this._showDataTypes).join(',');
  }

  /**
   * 修改数据时间
   * @param {string} newTime 新的数据时间
   */
  changeTime(newTime) {
    this.updateParams.params.MONITORTIME = newTime;
    this.isNeedUpdate = true;
  }

  /**
   * 修改时间类型
   * @param {string} type 时间类型
   */
  changeTimeType(type) {
    this.updateParams.params.TIME_TYPE = type;
    this.isNeedUpdate = true;
  }

  /**
   * 修改污染物
   * @param {string} POLLUTE 污染物
   */
  changePollute(pollute) {
    if ([this.updateParams.params.POLLUTE, pollute].includes('ZHZS')) {
      // 需要修改渲染
      if (this.updateParams.params.POLLUTE === 'ZHZS') {
        // 切换为正常
        this.renderer.colorRamp = this.colorRamp;
      } else {
        // 切换为ZHCS
        this.renderer.colorRamp = this.zhcsColorRamp;
      }
      this.isNeedUpdateRenderer = true;
    }
    this.updateParams.params.POLLUTE = pollute;
    this.isNeedUpdate = true;
  }

  /**
   * 修改行政区编码, 同时会更新插值边界
   * @param {string} regionCode 12位行政区编码
   */
  changeRegionCode(regionCode) {
    if (this.updateParams.params.REGION_CODE !== regionCode) {
      // 更新点位数据的参数
      this.updateParams.params.REGION_CODE = regionCode;
      this.isNeedUpdate = true;
      /* 更新插值边界 */
      // 根据行政区编码确定其是省还是市还是区县还是乡镇
      const regionType = this._getRegionType(regionCode);
      if (!regionType) {
        // 无效的行政区编码
        console.error('无法识别的行政区编码', regionCode);
        return;
      }
      // 获取边界的数据
      const borderDataSource = this._getBorderDataSource(regionType, regionCode);
      if (!borderDataSource) {
        // 无效的边界数据
        console.error('未正确获取到边界数据', borderDataSource);
        return;
      }

      // 镇街需要加上过滤条件来实现
      if (regionType === 'village') {
        Layer.filter(layerNames.idw, {
          // 镇街数据中的镇街编码是9位
          where: `XZQDM = '${regionCode}'`
        })
      } else {
        // 清除过滤条件
        const idwLayer = tmap.getLayer(layerNames.idw);
        if (idwLayer) {
          idwLayer.condition = undefined;
        }
      }

      /* 不同级别的行政区，使用不同的插值网格大小 */
      if (regionType !== this.regionType) {
        this.renderer.cellSize = this.cellSize[regionType];
        this.regionType = regionType;
        this.isNeedUpdateRenderer = true;
      }
      this.isNeedUpdateBorder = true;
      // 更新边界参数
      this.border = {
        border: borderDataSource
      };
    }
  }

  /**
   * 获取边界数据
   * @param {string} regionType 行政区类型
   * @param {string} regionCode 行政区编码
   * @returns {GeoJSON|null}
   */
  _getBorderDataSource(regionType, regionCode) {
    let regionFeature;
    // 目前
    if (regionType === 'county') {
      regionFeature = Layer.query(layerNames.county, {
        where: `POINT_CODE = '${regionCode.trim()}'`,
      });
    }

    if (regionType === 'city') {
      // 目前只有佛山市
      return {
        type: 'GeoJSON',
        data: '../files/60785f3d34b047f294d33641877acb9f.pbf'
      };
    }

    if (regionType === 'province') {
      // 目前只有广东省
      return {
        type: 'GeoJSON',
        data: '../files/e05e352a020e4193878bc44a24bb3cd7.json'
      }
    }

    if (regionType === 'village') {
      // 镇街
      return {
        type: 'GeoJSON',
        data: '../files/53c4424a68d2496a94c881e945ff9790.pbf'
      }
    }

    if (!regionFeature?.length) return null;

    regionFeature = regionFeature[0];

    const geojson = {
      type: 'FeatureCollection',
      features: []
    };
    // 因为目前不支持多面，因为把多面拆为单面
    if (regionFeature.len && regionFeature.geometry.type === 'MultiPolygon') {
      regionFeature.geometry.coordinates.forEach((coordinates) => {
        geojson.features.push({
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates
          }
        })
      })
    } else {
      geojson.features.push(regionFeature);
    }
    return regionFeature ? {
      type: 'GeoJSON',
      data: geojson,
    } : null;
  }


  /**
   * 获取行政区类型（未考虑全国及直辖市等情况）
   * @param {string} regionCode 12位行政区编码
   * @returns {string}
   */
  _getRegionType(regionCode) {
    // 根据后面0的位数来确定类型
    // 获取字符串最后有多少个 0
    // 使用正则匹配字符串末尾的连续0
    const match = regionCode.trim().match(/0+$/);
    const zeroCount = match ? match[0].length : 0;
    if (zeroCount === 6) {
      // 区县
      return this.REGION_TYPE.COUNTY;
    }

    if (zeroCount < 6) {
      // 镇街
      return this.REGION_TYPE.VILLAGE;
    }

    if (zeroCount === 8) {
      // 市
      return this.REGION_TYPE.CITY;
    }

    if (zeroCount === 10) {
      // 省
      return this.REGION_TYPE.PRO;
    }

    return false;
  }

  /**
   * 更新插值图层
   * 如果当前不显示，不会立刻更新数据，而是等到显示时再更新
   * 因为插值图并不是时刻都会看到的
   */
  updateLayer() {
    // 如果当前不显示，更新数据没有意义
    if (!this.visible) return;
    // 更新点位数据
    const config = TMap.getLayer(this.id)?.config;
    config.dataSource.params = this.updateParams.params;
    config.renderer = this.renderer;
    config.border.data = this.border.border.data;
    config.visible = true;
    TMap.addLayer('IDWLayer', config);
  }

  /**
   * 设置插值图层可见性
   * @param {boolean} visible 是否可见
   */
  setVisibility(visible) {
    this.visible = visible;
    /* 如果设置为显示并且显示之前有需要更新的，需要先更新数据 */
    if (this.visible && this.isNeedUpdate) {
      this.updateLayer();
    }
    Layer.setVisibility(this.id, this.visible);
    // 当插值图显示的时候，行政区面填充改为透明
    Tool.publishEvent('basemap-changed', {
      // 是否只显示边界
      isOnlyShowBoundary: this.visible
    });
  }
}

// 气象图层的管理对象
class WeatherLayerManager {
  constructor() {
    // 所有气象图层的可见性
    this.layers = {
      '风场': false,
      '温度': false,
      '湿度': false,
      '风速': false,
      '气压': false,
    };
    // 当前数据的时间
    this.time = '';
    // 是否需要更新
    this.isNeedUpdates = {
      '风场': false,
      '温度': false,
      '湿度': false,
      '风速': false,
      '气压': false,
    };

    this.init();
  }

  init() {
    // 获取初始时间
    TMap.getGlobalParams({
      path: 'mapGlobalParams.time',
      callback: (newTime) => {
        // 如果当前时间已存在，就不再使用默认时间了
        if (this.time) {
          return;
        }
        // 之前没切换时间，更新当前时间
        this.setTime(newTime);
        this.updateLayers();
      }
    });
  }

  /**
   * 设置时间
   * @param {*} newTime 
   */
  setTime(newTime) {
    this.time = newTime;
    Object.keys(this.isNeedUpdates).forEach((layerId) => {
      this.isNeedUpdates[layerId] = true;
    });
  }

  /**
   * 设置可见性
   * @param {string} layerId 要修改可见性的图层
   * @param {boolean} visible 可见性
   */
  setVisibility(layerId, visible) {
    // 图层id在当前管理对象中才会修改可见性
    if (this.layers[layerId] == undefined) {
      return;
    }
    // 修改内部对应图层的可见性
    this.layers[layerId] = visible;
    // 如果是设置隐藏，就简单设置可见性即可
    if (!visible) {
      Layer.setVisibility(layerId, visible);
      return;
    }
    /* 设置显示 */
    // 如果当前时间不存在，不能处理图层，需等待时间
    if (!this.time) {
      return;
    }
    // 如果图层需要更新
    if (this.isNeedUpdates[layerId]) {
      // 图层对象上获取配置，然后修改时间并重加图层
      const layerInstance = TMap.getLayer(layerId);
      if (!layerInstance) {
        console.error('未获取到气象图层：', layerId);
        return;
      }
      const { config, index } = layerInstance;
      if (!config) {
        console.error('未获取到气象图层的具体配置：', layerId);
        return;
      }
      // 修改配置
      config.dataSource.time = this.time;
      config.index = index;
      // 重加图层
      TMap.addLayer('Weather', config);
      this.isNeedUpdates[layerId] = false;
    }
    Layer.setVisibility(layerId, visible);
  }

  /**
   * 更新图层
   * 时间变化，更新当前显示图层的数据
   */
  updateLayers() {
    Object.keys(this.layers).forEach((layerId) => {
      if (this.layers[layerId]) {
        this.setVisibility(layerId, true);
      }
    });
  }

  /**
   * 隐藏所有图层
   */
  hideALl() {
    for (let key in this.layers) {
      this.layers[key] = false;
      Layer.setVisibility(key, false);
    }
  }
}

// 初始化插值图图层管理对象
const interpolationLayerManager = new InterpolateLayerManager(layerNames.idw);
// 初始化气象图层管理对象
const weatherLayerManager = new WeatherLayerManager();


/**
 * 接收到 socket 消息的回调
 * @param {Object} msg 消息内容
 * @param {string} msg.type 消息类型
 * @param {*} msg.data 消息内容
 */
function receivedSocketMsgCallback(msg) {
  console.log('二维地图接受到了socket消息', msg)
  if (msg && msg.type) {
    switch (msg.type) {
      case 'clear':
        //Control.goToHomeExtent();
        clear();
        break;
      case "clearDraw":
        clearDraw();
        break;
      case 'clearHighLight':
        clearHighLight();
        break;
      case 'eprint':
        print();
        break;
      case 'returnMapHome': //  回到默认位置
        Control.goToHomeExtent()
        break;
      case 'closePopup': //  关闭弹窗
        closePopup();
        break;
      case 'draw':
        isDrawing = true;
        draw(msg.data);
        break;
      //case 'changeZhxcMapParams':
      //changeZhxcMapParams(msg.data);
      //  break;
      // 管控单元
      case 'filter':
        filter(msg.data);
        break;
      case 'goto':
        goto(msg.data);
        break;
      // 业务图层
      case 'setLayersVisibility':
        setLayersVisibility(msg.data);
        break;
      case 'changeCommonParams': // 当前行政区改变
        realTimeMonitoringGeoParams = Object.assign({}, realTimeMonitoringGeoParams, msg.data);
        //Tool.publishEvent(EVENT_NAMES.UPDATE_LAYERCOMPONENT_DATA, { id: zhcxShowLayers, ...realTimeMonitoringGeoParams });
        changeCommonParams(msg.data);
        /* 处理插值图的插值范围 */
        if (msg.data.REGION_CODE) {
          interpolationLayerManager.changeRegionCode(msg.data.REGION_CODE);
          interpolationLayerManager.updateLayer();
        }
        break;
      case 'keywordSearch':
        const keyword = msg.data;
        realTimeMonitoringGeoParams.keyword = keyword;
        serviceFilter(allLayersQueryByIntersect);
        break;
      case 'closeSonLayerInfo': // 关闭图层面板
        // excuteBorderQuery = false;
        clearAll();
        // realTimeMonitoringGeoParams.CQL_FILTER = `1=1`;
        // realTimeMonitoringGeoParams.pointValue = '';
        realTimeMonitoringGeoParams.keyword = ''; // 关键字查询置空
        // realTimeMonitoringGeoParams.gisType = '';
        mapDrawedFeature = null;
        selectedLayerName = null;
        borderLayerName = null;
        serviceFilter(allLayersQueryByIntersect);// selectedFeature, '');  
      //selectedFeature = null;
      //queryFeature = null;

      case 'updatePointCode':
        Layer.setData(layerNames.bufferResultsLabels, {
          layer: {
            data: msg.data
          },
          updateEnd: () => {
            Layer.setVisibility(layerNames.bufferResultsLabels, true);
          }
        })
        break;
      case 'borderQuery': // 周边查询
        // excuteBorderQuery = true;
        mapDrawedFeature = selectedFeature;
        borderLayerName = selectedLayerName;
        borderQuery();
        break;
      case 'getQueryLayerDetails':
        const data = msg.data;
        if (data && data.layerName && resultFeatures) {
          const layerDetails = resultFeatures.get(data.layerName);
          socketInstance.sendMessage({
            type: 'layerDetails',
            data: {
              features: JSON.stringify(layerDetails),
              layerName: data.layerName
            }
          })
        }
        break;
      case 'sendLayerInfo':
        clearAll();
        break;
      case 'showAirSourceTrace': //大气溯源消息
        var bufferLayerPoly = [[[112.83364925113037, 23.188597278973607], [112.83421435020635, 23.183333921845954], [112.83588553650084, 23.178273027856], [112.83859847808925, 23.17360905071357], [112.842248845279, 23.16952117420375], [112.84669633100478, 23.166166433904422], [112.85177004660618, 23.163673691407528], [112.85727508505293, 23.162138691241545], [112.86300000000001, 23.16162038908826], [112.86872491494708, 23.162138691241545], [112.87422995339384, 23.163673691407528], [112.87930366899523, 23.166166433904422], [112.88375115472101, 23.16952117420375], [112.88740152191076, 23.17360905071357], [112.89011446349917, 23.178273027856], [112.89178564979366, 23.183333921845954], [112.89235074886965, 23.188597278973607], [112.89189220137474, 23.192885570919515], [113.01756886321115, 23.25404704728563], [113.16416614615311, 23.324851485471587], [113.3022608030764, 23.377505646615568], [113.4282389604448, 23.41123179697095], [113.53692235795879, 23.429016345481223], [113.63124822212245, 23.42999886376827], [113.72216393401229, 23.416163646526826], [113.82292990809044, 23.396209915064105], [113.82297052465265, 23.396201940652713], [113.93587004162931, 23.374221553484603], [114.06149340384508, 23.347302392313352], [114.19713636479219, 23.310399602357094], [114.34205102805522, 23.26842452400732], [114.34226693944916, 23.268364370876128], [114.48425854847444, 23.230366820830973], [114.48470411692453, 23.23025774944698], [114.61969582509248, 23.200259719873443], [114.62004850260523, 23.200187489328133], [114.74801577967985, 23.176193728217935], [114.86652483239094, 23.15328889647928], [114.97657755664521, 23.121562248592717], [115.08067250165642, 23.07992478666314], [115.18399492391661, 23.027271030800016], [115.2907339106445, 22.964426086739145], [115.29081352507073, 22.964379660907028], [115.40680965872379, 22.897383487918336], [115.40732142821888, 22.897107174289374], [115.54431595410824, 22.828111274470178], [115.54475219959943, 22.82790422898769], [115.71274469004537, 22.752908825616228], [115.71282923453603, 22.752871480285783], [115.91182023447416, 22.665876849438494], [115.91361813626672, 22.66528049632115], [115.91550755403503, 22.665019208492318], [115.91741589206671, 22.665103024913325], [115.91926982822356, 22.665528724940252], [115.92099812950612, 22.66627995203455], [115.92253438756103, 22.66732784189829], [115.92381956930207, 22.668632130961615], [115.92480428484063, 22.670142702738072], [115.92545068567439, 22.67180151276696], [115.9257339201628, 22.673544818321176], [115.92564309020777, 22.675305627332587], [115.92518167212474, 22.677016272526355], [115.92436738521621, 22.678611011892507], [115.92323151276845, 22.680028555551797], [115.92181770126972, 22.68121442184333], [115.92018028377905, 22.68212303197631], [115.72121365524815, 22.769109915113482], [115.55346929011701, 22.84399717174372], [115.41693959402367, 22.91276167316413], [115.30122700264204, 22.979597125056085], [115.19426322208726, 23.04257731023209], [115.19373831204607, 23.042865193920463], [115.0897341610245, 23.09586832880693], [115.08890242259417, 23.096245528863296], [114.98389724154325, 23.138248144225827], [114.98292942765077, 23.138580139399107], [114.87192305611572, 23.170582223150653], [114.87101658167468, 23.170799948837573], [114.75200913112283, 23.19380149273291], [114.75195981618073, 23.193810882428735], [114.6241288445427, 23.217779359228043], [114.48952039476136, 23.247692498547742], [114.34784175901487, 23.28560664480336], [114.20294095016153, 23.327578100329543], [114.20278666446356, 23.32762142620684], [114.06677862180092, 23.3646237871329], [114.06623102389287, 23.36475681174478], [113.94022316840923, 23.391758545503947], [113.9400368920487, 23.391796628183982], [113.82705005504792, 23.41379408690116], [113.7260639661564, 23.433791331261776], [113.72560656051091, 23.433871364980057], [113.63360056735384, 23.447872246721197], [113.63189167359667, 23.447992435345704], [113.53588517594808, 23.446992308208806], [113.53428227484649, 23.446853813221306], [113.42427520736106, 23.428852546008937], [113.4232589506942, 23.428634067214354], [113.29625146885883, 23.394631781357585], [113.29524538773802, 23.394306445586174], [113.15623831940144, 23.341303058240186], [113.15544501738832, 23.340961119561786], [113.00843882588134, 23.26995680355219], [113.00842233296581, 23.26994880728722], [112.88688896208781, 23.210801434106227], [112.96362281416769, 23.341734692232354], [112.96374546329879, 23.34195064301586], [113.05173323074257, 23.50190892682456], [113.1397044587937, 23.657839342540846], [113.22369519543618, 23.80380614451557], [113.2987012272785, 23.933801380667678], [113.29875936088206, 23.933903599484708], [113.36374204759399, 24.0498586211555], [113.42068546754948, 24.148748672568022], [113.47160241478477, 24.233600687031704], [113.51744280422355, 24.306339712791363], [113.56586962200987, 24.3755147307266], [113.62674781756525, 24.436389428526873], [113.70266436815497, 24.490613575567465], [113.79096245676078, 24.540218007911015], [113.8835928719269, 24.58603434287462], [113.98145697816133, 24.630971199634946], [113.98169497592427, 24.63108407515624], [114.0776906531141, 24.678081161507926], [114.07864809930024, 24.67861521894861], [114.16264549862677, 24.7316121434638], [114.16356081494786, 24.73226474053551], [114.20225114915037, 24.76334194117057], [114.20116643284764, 24.75506230475869], [114.20112715707236, 24.753299717130997], [114.20146728322916, 24.751564052845396], [114.20217372562219, 24.749922010157483], [114.20321932439985, 24.74843668711472], [114.20456389106772, 24.747165157454557], [114.20615575393172, 24.74615627826606], [114.20793374392578, 24.74544881351734], [114.20982954449273, 24.745069945396548], [114.21177031533792, 24.745034230519796], [114.213681489471, 24.745343040996183], [114.21548963637785, 24.745984511758273], [114.21712528165644, 24.746933996173084], [114.218525575103, 24.748155012478907], [114.2196367049859, 24.7496006447863], [114.22041596588377, 24.751215344951564], [114.22083340064016, 24.752937066241582], [114.22454624340813, 24.781238484005744], [114.2295599967377, 24.785261923975007], [114.23048062701433, 24.786105272222255], [114.27448126646607, 24.832103121835726], [114.27551432876476, 24.83339951193411], [114.29651571446891, 24.865398335641544], [114.29734035962271, 24.866990671908244], [114.29780755685968, 24.86869818880087], [114.29789941177229, 24.870455539724624], [114.29761239322822, 24.872195468215736], [114.29695747088867, 24.87385138185777], [114.29595969766794, 24.875359901199413], [114.28696002112609, 24.886360365951365], [114.28567920695822, 24.88764566766073], [114.28415041206219, 24.888684265415925], [114.28243039160637, 24.8894375984666], [114.28058300447813, 24.889877696650437], [114.27867684138658, 24.889988219474876], [114.27678267675546, 24.889765063202944], [114.27497083927845, 24.889216513332833], [114.27330859906927, 24.888362936790106], [114.24030758917065, 24.867361719152065], [114.23860665399091, 24.865989201567334], [114.23729569205244, 24.864300813236394], [114.21029787003481, 24.81929926624545], [114.20955991604916, 24.817730181279764], [114.20916171934061, 24.816062849048393], [114.2057672769073, 24.790172496483194], [114.15087501320859, 24.746085784792477], [114.06781329234799, 24.693676365839252], [113.97242260600994, 24.64697369627481], [113.8745377806409, 24.602025844489223], [113.87427735283455, 24.60190167841774], [113.78127323270809, 24.555898828815334], [113.78080798041012, 24.555653322308217], [113.69180463329634, 24.505650319445987], [113.69090056041334, 24.505076157542533], [113.61389890121234, 24.450073102430338], [113.61269713477448, 24.44905628607734], [113.55069774403678, 24.38705334079417], [113.54967581707577, 24.385836837421635], [113.50067853947596, 24.315834186854712], [113.50044353810857, 24.315480535700335], [113.45444682827782, 24.242477981031588], [113.45434892692143, 24.24231877554657], [113.40335296821243, 24.157315915659634], [113.40327612320063, 24.157185178621287], [113.34628101591717, 24.058181960485076], [113.34623422497174, 24.058099581555865], [113.28126878492415, 23.942147183685545], [113.2063045592628, 23.812193917077845], [113.12231103803005, 23.66618810762133], [113.1222791425716, 23.66613211732538], [113.03428684562246, 23.510127190939116], [113.03424596357615, 23.510053789559574], [112.94631371747131, 23.350157602970853], [112.88620072287206, 23.247561832770145], [112.89558408057108, 23.289161607237386], [112.91758780261975, 23.38514735620024], [112.91762611836072, 23.385323037757942], [112.93561558242851, 23.472241360566116], [112.9535777372869, 23.551049921318228], [112.97249079849546, 23.624690419353087], [112.99436810153868, 23.69229602095688], [113.01731871451472, 23.75514832891616], [113.01743766450244, 23.755497352597327], [113.03644166446603, 23.81549619904794], [113.03653168588367, 23.815800066074054], [113.0525018243563, 23.87367643004544], [113.06937608441069, 23.928256770435148], [113.08908740861392, 23.9785115157075], [113.11484031142993, 24.027039379021783], [113.13982267401072, 24.07300111502985], [113.16476716451696, 24.118893224153677], [113.18966957906314, 24.161720366731977], [113.21563329392521, 24.204655554263034], [113.21573457569629, 24.20482735371292], [113.2427232319354, 24.251802041749986], [113.27071175067591, 24.299776751529755], [113.270789643042, 24.299913002474533], [113.2987921874574, 24.349911404025587], [113.29892154315479, 24.350150981711288], [113.32492425594054, 24.400149473471473], [113.32504905235008, 24.40039909608008], [113.34905192698622, 24.45039768218615], [113.34908891819535, 24.45047570456602], [113.37106140339661, 24.497409781257467], [113.39292586749504, 24.54212610558114], [113.41580865901885, 24.58291204774306], [113.41651649632267, 24.584553317890887], [113.41685864114264, 24.586288621879408], [113.41682193040822, 24.58805127544016], [113.4164077592711, 24.589773540565538], [113.41563202986849, 24.591389228675443], [113.41452454237958, 24.592836244647977], [113.41312785144645, 24.59405897388157], [113.41149563165857, 24.595010420536237], [113.40969061478701, 24.59565401462963], [113.40778217805135, 24.595965018379], [113.4058436762508, 24.595931477594945], [113.40394962054974, 24.595554681453468], [113.4021728126752, 24.594849112919785], [113.40058154502013, 24.593841891734204], [113.39923697458131, 24.59257173143311], [113.39819077189745, 24.591087450605645], [113.37519287630518, 24.550086131006992], [113.37496687918627, 24.549655168313944], [113.35296944662116, 24.50465387357662], [113.35290782654371, 24.504525063727456], [113.33092886613271, 24.457562853974306], [113.30701072931343, 24.407726059263037], [113.28114063096031, 24.357969174378518], [113.25324809493729, 24.308154930934105], [113.22529001807652, 24.26022117545741], [113.22526252784333, 24.26017368195396], [113.1983144659702, 24.213258559089425], [113.17236813525881, 24.170342509708526], [113.17229267138806, 24.17021523052919], [113.14729476811702, 24.12721382141531], [113.14717299331302, 24.12699723143788], [113.12217607650639, 24.080997092739192], [113.09717915579432, 24.034996955444967], [113.09713950309126, 24.03492310965248], [113.07114208276366, 23.98592162155061], [113.07073415777207, 23.985034307320845], [113.05073735080146, 23.934033112033244], [113.0505317296808, 23.933445762271067], [113.03353543752269, 23.878444725908526], [113.03346399095382, 23.878200327467358], [113.01751007309417, 23.820352006158053], [112.99861754719379, 23.760677696980217], [112.97568489020098, 23.697849732548665], [112.97558364037914, 23.697555500722718], [112.95358812563278, 23.629554172324585], [112.95344493909067, 23.629060095295415], [112.93445005462847, 23.555058935048475], [112.93439689342212, 23.554839428385858], [112.91640243527695, 23.47583832676542], [112.91636748354709, 23.475677466222123], [112.89839182835172, 23.38876438260707], [112.87641860787656, 23.29285071053908], [112.8764127381781, 23.292824882278545], [112.85891696297448, 23.215209953876823], [112.85727281943846, 23.215061101632603], [112.85176586029662, 23.21352551162215], [112.84669086132806, 23.211031886360654], [112.84224292494392, 23.207676104769565], [112.83859300841317, 23.203587186968072], [112.83588135019221, 23.198922327061254], [112.83421208459252, 23.193860843227018], [112.83364925113037, 23.188597278973607]], [[114.228516776387, 24.811489015255713], [114.22861264176797, 24.81221919681283], [114.25359285251592, 24.853848222922263], [114.27466396044863, 24.867257865452412], [114.25893774643927, 24.843290123845108], [114.228516776387, 24.811489015255713]]];
        // 获取消息中所有参数
        if (msg.data.length > 0) {
          let data = msg.data[0];
          // 获取溯源点位编码
          let pointCode = data.runtimeValue;
          // 获取溯源时间
          let traceTime = data.traceTime;
          //获取溯源方向
          let forward = false;
          // 是否标注企业点位数据
          let isEnters = data.isEnters ? data.isEnters : false;
          // 获取溯源图层名称
          let layerTrace = data.layerName;

          // 初始化溯源配置
          sourceLayer.initConfig(sourceService, serviceURL, vsessionid);
          sourceLayer.traceByPointCode(layerTrace, pointCode, traceTime, defaultRegionCode, forward, isEnters);
          // 给右屏发消息【溯源轨迹】
          //console.log("给右屏发消息【溯源轨迹】:" + sourceLayer.bufferLayerPoly);
          if (sourceLayer.bufferLayerPoly) {
            socketInstance.sendMessage({
              type: 'sendAirSourceTraceData',
              data: {
                regionCode: defaultRegionCode,
                bufferLayerPoly: sourceLayer.bufferLayerPoly
              }
            });
          }
        }

        break;
      case 'closeAirSourceTrace': // 关闭大气溯源
        // 移除溯源点位图层信息
        sourceLayerUtils.clear();
        // 移除溯源轨迹图层信息
        sourceLayer.clear();
        // 移除弹窗
        TMap.hidePopup();
        break;
      case 'gotoAirSTracePoint': // 大气溯源定位点位[企业、加油站、黑烟车、道路]
        // 定位图层切高亮显示
        if (msg.data && msg.data.dataid) {
          sourceLayer.centerEnter(msg.data.dataid);
        }
        break;
      case 'changeInterpolateStatus': // 切换插值图状态
        interpolationLayerManager.setVisibility(msg.data.SHOW);
        break;
      case 'showWeather': // 显示气象图层
        weatherLayerManager.setVisibility(msg.data.type, msg.data.visible);
        break;
      case 'closeWeather': // 关闭气象图层
        weatherLayerManager.hideALl();
        break;
      case 'changeTime': // 仅切换时间
        /* 插值图 */
        // 更新插值图的内部时间
        interpolationLayerManager.changeTime(msg.data.MONITORTIME);
        // 更新插值图
        interpolationLayerManager.updateLayer();
        /* 气象 */
        // 更新气象的内部时间
        weatherLayerManager.setTime(msg.data.MONITORTIME);
        // 更新气象图层
        weatherLayerManager.updateLayers();
        /* 点位 */
        stationGlobalParams.MONITORTIME = msg.data.MONITORTIME;
        updateStationPointLayer([
          layerNames.nationalControlStation,
          layerNames.proControlStation,
          layerNames.airAllStation,
          layerNames.stationOther,
          layerNames.cityStation,
          layerNames.smallStation,
          layerNames.county,
          layerNames.town
        ]);
        break;
      case 'changeTimeType': // 切换时间类型
        /* 
         * data 的参数
         * TIME_TYPE: 'hour/day/month等',
         * POLLUTE: 'AQI/PM25等',
         * MONITORTIME: '时间'
         */
        /* 插值图 */
        // 更新插值图的内部时间
        interpolationLayerManager.changeTime(msg.data.MONITORTIME);
        // 更新插值图内部的污染物
        interpolationLayerManager.changePollute(msg.data.POLLUTE);
        // 更新插值图内部的时间类型
        interpolationLayerManager.changeTimeType(msg.data.TIME_TYPE);
        // 更新插值图
        interpolationLayerManager.updateLayer();
        /* 点位 */
        stationGlobalParams.TIME_TYPE = msg.data.TIME_TYPE;
        stationGlobalParams.MONITORTIME = msg.data.MONITORTIME;
        stationGlobalParams.POLLUTE = msg.data.POLLUTE;
        updateStationPointLayer([
          layerNames.nationalControlStation, layerNames.proControlStation, layerNames.airAllStation, layerNames.stationOther,
          layerNames.cityStation, layerNames.smallStation, layerNames.county, layerNames.town
        ]);
        break;
      case 'changePollute': // 切换污染物
        // 点位更新
        stationGlobalParams.POLLUTE = msg.data.POLLUTE;
        updateStationPointLayer([
          layerNames.nationalControlStation, layerNames.proControlStation, layerNames.airAllStation, layerNames.stationOther,
          layerNames.cityStation,
          layerNames.smallStation,
          layerNames.county,
          layerNames.town
        ]);
        /* 插值图层更新 */
        interpolationLayerManager.changePollute(msg.data.POLLUTE);
        interpolationLayerManager.updateLayer();
        /* 行政区图层 */
        // 当污染物为综合指数时，使用特殊的样式
        Tool.publishEvent('basemap-changed', {
          isZHZS: msg.data.POLLUTE === 'ZHZS',
        })
        break;
      case 'airQualityRankingClicked': // 点击站点排名定位
        goToQualityRanking(msg.data);
    }
  }
}

// 点击站点排名列表定位到站点
function goToQualityRanking(data) {
  TMap.removeLayer(highlightLayerName);
  const type = data.type;
  const attrs = data.attrs;
  const LONGITUDE = attrs.LONGITUDE;
  const LATITUDE = attrs.LATITUDE;
  const params = {
    center: { x: parseFloat(LONGITUDE) + 0.001, y: parseFloat(LATITUDE) }, // 必填，定位点的经度、纬度
    factor: 2
  }
  TMap.goTo(params);
  // showPointRipplePoint(highlightLayerName, {
  //   geometry: {
  //     x: parseFloat(LONGITUDE),
  //     y: parseFloat(LATITUDE)
  //   }
  // }, null, null,
  //   40, 40, {
  //   'z-index': 30
  // }, true)

}

// 更新站点图层
function updateStationPointLayer(layerNames, params) {
  layerNames.forEach(layerName => {
    Layer.setData(layerName, {
      params: Object.assign(stationGlobalParams, params)
    });
  });
}

function dataURLtoBlob(dataurl) {
  var arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
    bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

function print() { // 处理打印消息，打印完之后，将打印结果返回给前端
  Tool.subscribeEvent('eprint-print-result-callback', function (param) {
    socketInstance.sendMessage({
      type: 'eprintResult',
      data: {
        img: dataURLtoBlob((param && param.img) ? param.img : '')
      }
    })
  })
  Tool.publishEvent('eprint-print');
}

function borderQuery() { // 点击地图上的要素，弹出属性框，然后进行周边查询
  addSelectedFeature(mapDrawedFeature);
  processQuery(); // 行政区过滤时会增加面的相交，后来注释掉了，是什么原因待定确认
  serviceFilter(allLayersQueryByIntersect);
  if (mapDrawedFeature) { // 前端会根据传入的feature去进行查询，只有当地图上绘制的图形不为空的时候，才给前端传，因为只有行政区的时候，标签工厂是通过行政区编码去进行筛选的 
    const center = turf.centroid(mapDrawedFeature); //turf.centroid(selectedFeature);
    const geojson = {};
    geojson.centerPoint = {
      x: center.geometry.coordinates[0],
      y: center.geometry.coordinates[1],
    }
    socketInstance.sendMessage({
      type: 'drawEnd',
      data: {
        value: mapDrawedFeature, //selectedFeature,
        geojson,
      }
    })
  }
}

function goto(data) {
  clearHighLight();
  const { layerName, keyField, keyValue, LONGITUDE, LATITUDE, level, feature } = data;
  if (LONGITUDE && LATITUDE && level) {

    if (data.name && data.address) {
      Layer.setDataSource(layerNames.temp.poi,
        {
          layer: {
            type: 'GeoJSON',
            data: {
              "type": "FeatureCollection",
              "features": [
                {
                  "type": "Feature",
                  "geometry": {
                    "type": "Point",
                    "coordinates": [LONGITUDE, LATITUDE]
                  },
                  "properties": {
                  }
                }]
            }
          }
        });
      const params = {
        center: { x: parseFloat(LONGITUDE) + 0.001, y: LATITUDE }, // 必填，定位点的经度、纬度
        factor: 2
      }
      TMap.goTo(params);

      TMap.showPopup(parseFloat(LONGITUDE), parseFloat(LATITUDE), {
        title: '',
        content: `<iframe width='440px' height='118px' style='border:none;'src="http://192.168.24.104:8888/enforce-yzt-ext/pages/dialog/xqdDialog.html?address=${data.address}&name=${data.name}&lon=${LONGITUDE}&lat=${LATITUDE}&roomId=` + wsRoomId + `&socketUrl=` + socketUrl + `"></iframe>`,
        width: 440,
        height: 118,
        xoffset: 0,
        yoffset: 0,
        autoAdjust: true,
        theme: 'pure'
      });
    } else {
      showPointRipplePoint(highlightLayerName, {
        geometry: {
          x: LONGITUDE,
          y: LATITUDE
        }
      }, null, null,
        0, 0, {
        'z-index': 30
      }, true)
      highLightFeatures([
        {
          "type": "Feature",
          "geometry": {
            "type": "Point",
            "coordinates": [LONGITUDE, LATITUDE]
          },
          "properties": {
          }
        }]);
    }

  } else if (feature) {
    highLightFeatures([feature]);
  } else if (layerName && keyField && keyValue !== undefined) {
    const query = keyField + "='" + keyValue + "'";
    Layer.setData(layerNames.wfs, {
      params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
        CQL_FILTER: query,
        typeName: layerNames[layerName] || layerName
      },
      updateEnd: () => {
        const features = TMap.getLayer(layerNames.wfs).features;
        highLightFeatures(features);
      }
    })

  }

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

function setLayersVisibility(data) {
  const layers = data.data;
  if (layers && layers.length > 0) {
    layers.forEach((layer) => {
      Layer.setVisibility(layer.layerName, layer.visible);
    })
  }
}

function clear() {
  clearQueryResult();
  clearAll();
  Layer.setData(layerNames.control, {
    params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
      CQL_FILTER: '1=1'
    },
    updateEnd: () => {

    }
  })
}

function closePopup() {
  TMap.hidePopup();
  Layer.clear(layerNames.temp.poi);
  clearHighLight();
  //TMap.removeLayer(highlightLayerName);
}

function filter(data) {
  const layerName = data.layerName;
  const cqlFilter = data.filter;
  const layer = layerNames[layerName];
  if (layer) {
    Layer.setData(layer, {
      params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
        CQL_FILTER: cqlFilter
      },
      updateEnd: () => {

      }
    })

  }
}

// 连接 socket（连接 socket IO 的例子）
const socketInstance = Tool.initSocket({
  type: 'socketIO',
  customCode: wsRoomId,
  webSocketURL: socketUrl,
  receiveCallback: receivedSocketMsgCallback,
  socketOptions: {
    path: socketPath
  },
  callback: () => {
  },
})

const pointLayers = TMap.getLayersByGeometryType(['point']);
const defaultDialogNames = {
  hour: 'airOverviewSiteForHourDayComponent',
  day: 'airOverviewSiteForHourDayComponent',
  quarter: 'airOverviewSiteForMonQueYearComponent',
  month: 'airOverviewSiteForMonQueYearComponent',
  year: 'airOverviewSiteForMonQueYearComponent',
}

const notShowPopupLayers = [layerNames.airAllStation];
pointLayers.forEach((layerName) => {
  if (!notShowPopupLayers.includes(layerName)) {
    Layer.registerEvent(layerName, {
      click: function (e) {
        const dialogName = defaultDialogNames[stationGlobalParams.TIME_TYPE];
        socketInstance.sendMessage({
          type: 'showLegoDialog',
          data: {
            layerName: layerName,
            dialogName: dialogName,
            dialogParams: e.feature.properties,
          }
        })
        /* const coords = e.feature.geometry.coordinates;
        showPointRipplePoint(highlightLayerName, {
          geometry: {
            x: coords[0],
            y: coords[1]
          }
        }, null, null,
          0, 0, {
          'z-index': 30
        }, true) */
      }
    }, function (handles) {
      if (handles) {
      }
    });

  }


})




for (let i = 0, len = allLayersClickInfo.length; i < len; i++) {  // 左侧图层列表中可以点击的图层，注册事件
  const lyName = allLayersClickInfo[i];
  if (!clickInfoQueryByGeoserver.includes(lyName)) {
    Layer.registerEvent(lyName, {     // 点击时，如果图层的点击事件响应之后，地图的点击事件就不再运行
      click: function (e) {
        if (!isDrawing) {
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
          socketInstance.sendMessage({
            type: 'layerFidInfo',
            data: {
              layerName: e.id,
              type: geometryType,
              fid: (e.feature.properties.ID !== undefined) ? e.feature.properties.ID :
                (e.feature.properties.FID !== undefined) ? e.feature.properties.FID :
                  (e.feature.properties.OBJECTID !== undefined ? e.feature.properties.OBJECTID : null)
            }
          })
        }
      }
    })
  }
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


TMap.registerEvent({
  click: function (evt) {    // 点击时，如果图层的点击事件响应之后，地图的点击事件就不再运行，处理的是geoserver中发布的WMS图层
    if (!isDrawing) {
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
              const lyVisible = TMap.getLayer(lyName).visible;
              if (lyVisible) {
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
                    selectedFeature = SpatialAnalysis.union(bufferFeatures);
                  }
                }
                selectedLayerName = lyName;
                highLightFeatures([feature]);
                //addSelectedFeature(feature);
                socketInstance.sendMessage({  // 将选中的要素的信息发送到前端，弹出属性框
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
  }
}, function (handles) {

});


window.socketInstance = socketInstance

function draw(params) { // 右侧面板中绘制图形是调用的方法
  clearAll();
  if (!Tool.isObject(params)) {
    return;
  }

  const processDrawFuncs = new Map([
    // 点圆-点一个点，以已指定距离画圆
    ['pointCircle', () => {
      // 根据点位
      const { distance } = params;
      if (params.isBorder) {// 周边查询时置空关键字
        realTimeMonitoringGeoParams.keyword = '';
      }
      let endDistance = POINT_CIRCLE_AND_RIVER_DISTANCE;
      if (Number.isFinite(Number(distance))) {
        endDistance = distance;
      }

      if (params.center) {
        pointBuffer(params.center, endDistance);
      } else {
        Tool.draw({
          type: 'point',
          isAddToMap: false, // 绘制结果不添加到地图上
          drawEnd: (feature) => {
            if (feature) {
              project(feature);
              pointBuffer(feature, endDistance);
            }
          }
        })
      }
    }
    ],
    // 矩形
    ['rectangle', () => {

      Tool.draw({
        type: 'extent',
        isAddToMap: false,
        drawEnd: (feature) => {
          project(feature);
          updateDrawFeature(feature);
          processDrawEnd(feature);
        }
      });
    }],
    // 面
    ['polygon', () => {
      Tool.draw({
        type: 'polygon',
        isAddToMap: false,
        drawEnd: (feature) => {
          project(feature);
          updateDrawFeature(feature);
          processDrawEnd(feature);
        }
      });
    }],
    // 点
    ['point', () => {
      Tool.draw({
        type: 'point',
        isAddToMap: false,
        drawEnd: (feature) => {
          project(feature, (feature4326) => {
            updateDrawFeature(feature4326);
            processDrawEnd(feature4326);
          })
        }
      });
    }],
    // 点
    ['layer', () => {  // 处理右侧面板中选择图层的下拉框
      const { layerName } = params;
      const layer = TMap.getLayer(layerName);
      if (layer) {
        if (layer.type === 'Vector') {
          Layer.getDefaultDataSource(layerName, (source) => {
            Layer.setDataSource(layerName, {
              layer: source,
              success: () => {
                if (layerName) {
                  zhcxLayerName = layerName;
                  Layer.setVisibility(layerName, true);
                  const features = TMap.getLayer(layerName).features;
                  processFeatures(features);
                }
              }
            })
          })
        } else if (layer.type === 'WMS') { // geoserver的wms服务，获取到显示的图层，然后通过wfs服务请求所有的features
          const visibleLayers = layer.config.visibleLayers;
          // Layer.setVisibility(layerName, true);
          // Layer.setData(layerName, {
          //   params: {
          //     CQL_FILTER: '1=1'
          //   },
          //   layer: {
          //     request: {
          //       type: 'post'
          //     }
          //   }
          // })

          if (visibleLayers && visibleLayers.length > 0) {
            const typeName = visibleLayers[0];
            Layer.setData(layerNames.zhcx + '_wfs', {
              params: {
                CQL_FILTER: '1=1',
                typeName,
                propertyName: ''
              },
              updateEnd: (layer) => {
                const features = TMap.getLayer(layerNames.zhcx + '_wfs').features;
                if (features && features.length > 0) {
                  Layer.setDataSource(layerNames.temp.drawPolygon,
                    {
                      layer: {
                        type: 'GeoJSON',
                        data: {
                          "type": "FeatureCollection",
                          "features": features
                        }
                      }
                    });
                  Layer.setVisibility(layerNames.temp.drawPolygon, true);
                  processFeatures(features);
                }
              }
            })
          }
        }
      }
    }], [
      'shp', () => { // 处理上传shp文件
        const { layer } = params;
        const features = layer.features;
        Layer.setDataSource(layerNames.temp.drawPolygon,
          {
            layer: {
              type: 'GeoJSON',
              data: layer
            }
          });
        Layer.setVisibility(layerNames.temp.drawPolygon, true);
        processFeatures(features);
      }
    ]
  ]);
  const { type: drawType } = params;
  currentDrawType = drawType;
  const processDrawFunc = processDrawFuncs.get(drawType);
  if (Tool.isFunction(processDrawFunc)) {
    // 清除可能的上一次结果
    clearQueryResult();
    processDrawFunc();
  }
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

Layer.registerEvent(layerNames.temp.drawPolygon, {
  click: function (e) {
    if (currentDrawType && currentDrawType === 'shp') {  // 上传shp文件后，点击shp文件中的要素，弹出提示框
      const properties = e.feature.properties;
      const keys = Object.keys(properties);
      if (keys.length > 0) {
        let content = '';
        for (let i = 0, len = keys.length; i < len; i++) {
          const key = keys[i];
          if (properties[key]) {
            content += key + ':' + properties[key] + '<br/>';
          }
        }
        TMap.showPopup(e.mapPoint.x, e.mapPoint.y, {
          title: '',
          content: content,
          width: 400,
          height: 300,
          xoffset: 0,
          yoffset: 0,
          autoAdjust: true,
          theme: 'default'
        });
      }
    }
  }
})

function processFeatures(features) {
  if (features.length > 0) {
    const ft = features[0];
    if (!Tool.isValidFeatureLongLat(ft)) {
      projectFeatures(features);
    }
  }
  const unionFeature = SpatialAnalysis.union(features);
  // realTimeMonitoringGeoParams.pointValue = JSON.stringify(unionFeature.geometry.coordinates); //JSON.stringify(coordinates);
  // realTimeMonitoringGeoParams.gisType = 'geo_polygon';
  mapDrawedFeature = unionFeature;
  processQueryFeature();
  // realTimeMonitoringGeoParams.CQL_FILTER = `INTERSECTS(the_geom,${convertWKT(unionFeature.geometry)})`;
  processDrawEnd(unionFeature);
}

function pointBuffer(feature, endDistance) {

  updateDrawFeature(feature);
  // 根据点生成一个指定距离的圆
  const bufferFeatures = SpatialAnalysis.buffer(feature, endDistance, {
    units: 'kilometers'
  });
  if (Array.isArray(bufferFeatures) && bufferFeatures.length) {
    updateDrawFeature(bufferFeatures[0]);
  }
  processDrawEnd(bufferFeatures[0]);
}

function clearHighLight() {
  Layer.clear(layerNames.temp.highLightLine);
  Layer.clear(layerNames.temp.highLightPolygon);
  TMap.removeLayer(highlightLayerName);
}

function clearDraw() {
  closePopup();
  Layer.clear(layerNames.temp.drawPoint);
  Layer.clear(layerNames.temp.drawLine);
  Layer.clear(layerNames.temp.drawPolygon);
}

function clearBuffer() {
  Layer.clear(layerNames.temp.buffer);
}

function clearPoi() {
  Layer.clear(layerNames.temp.poi);
}

function clearAll() {
  clearHighLight();
  clearDraw();
  clearBuffer();
  clearPoi();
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

function updateDrawFeature(feature) {
  // 先移除可能得上次结果
  clearQueryResult();
  let layerName = layerNames.temp.drawPolygon;
  if (['LineString', 'MultiLineString'].includes(feature.geometry.type)) {
    layerName = layerNames.temp.drawLine;
  } else if (['Point'].includes(feature.geometry.type)) {
    layerName = layerNames.temp.drawPoint;
  }
  Layer.setDataSource(layerName,
    {
      layer: {
        type: 'GeoJSON',
        data: {
          "type": "FeatureCollection",
          "features": [feature]
        }
      }
    });
}

/**
 * 处理绘制完成
 * @param {Object} drawedFeature 绘制完的 feature
 */
function processDrawEnd(drawedFeature) {
  isDrawing = false;
  Layer.setVisibility(layerNames.temp.drawPolygon, true);
  mapDrawedFeature = drawedFeature;
  processQuery();
  // 对外发送绘制结束的消息
  if (socketInstance && mapDrawedFeature) {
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

function drawEndSendMessage(drawedFeature) {
  const params = {
    features: [drawedFeature], // 必填，图层元素
    factor: 2, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
    offsetX: -400
  }
  TMap.goTo(params);
  const center = turf.centroid(drawedFeature);
  const geojson = {};
  geojson.centerPoint = {
    x: center.geometry.coordinates[0],
    y: center.geometry.coordinates[1],
  }
  serviceFilter(allLayersQueryByIntersect);
  socketInstance.sendMessage({
    type: 'drawEnd',
    data: {
      value: drawedFeature,
      geojson,
    }
  })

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

// 将绘制的feature转为标准的geojson
function convertGeoJSON(feature) {
  try {
    const geojson = {
      "type": "FeatureCollection",
      "features": []
    }
    const pointValue = [];
    if (feature && feature.geometry) {
      if (Array.isArray(feature.geometry.coordinates[0])) {
        feature.geometry.coordinates[0].forEach((pointCoordinate) => {
          pointValue.push([pointCoordinate[0], pointCoordinate[1]]);
        });
      } else {
        pointValue.push(feature.geometry.coordinates[0], feature.geometry.coordinates[1]);
      }
      geojson.features.push({
        "type": "Feature",
        "geometry": {
          "type": feature.geometry.type,
          "coordinates": pointValue
        }
      })
    }
    return geojson;

  } catch (e) {
    console.log(e);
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
function updateZHCXLayer(id) {
  if (id === borderLayerName) {
    return;
  }
  const layer = TMap.getLayer(id);
  const config = layer.config;
  if (config.dataSource.params && config.dataSource.params.hasOwnProperty('pointValue')) {
    Layer.setData(id, {
      params: realTimeMonitoringGeoParams,
      updateEnd: () => {
        Layer.setVisibility(id, true);
      }
    })
  } else {
    Layer.setVisibility(id, true);
    if (id === '河涌') {// 河涌的效果，用两个图层来配置的
      Layer.setVisibility('河涌起点', true);
    }
  }
}

let resultFeatures = null;

function serviceFilter(lyNames) { //根据图形和关键字去筛选图层中哪些图层有符合条件的数据,里面已经对空间数据和关键字的查询条件进行了合并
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
        if (layerName === '河涌') {// 河涌的效果，用两个图层来配置的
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
        }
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
        if (!layer) { return }
        let features = layer.features;
        const config = layer.config;
        let layerFeatures = null;
        if (config.isLoadData === false) {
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
            layerFeatures = TMap.getLayer(layerName).features;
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
    socketInstance.sendMessage({  //  右侧面板中查询完之后，优先把图层和对应的条数返给前端，属性及坐标串没有返回，等待单独的消息，单独返回，因为数据量太大，同时返回会特别慢
      type: 'serviceFilter',
      data: {
        features: JSON.stringify(Object.fromEntries(resultFeaturesOverview))
      }
    })
  }).catch(e => {
    console.log(e);
  })
}

function keywordMatch(feature, keyword) { // JSON数据源的矢量图层，进行关键字查询
  return Object.values(feature.properties).some(value => typeof value === 'string' && value.includes(keyword)); // 查询feature所有的属性
  // if (feature && feature.properties && feature.NAME) {
  //   if (feature.properties.NAME.includes(keyword)) {
  //     return true;
  //   }
  // }
  // return false;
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

// 综合查询
function changeZhxcMapParams(data) {
  if (data) {
    data.forEach((msg) => {
      if (msg && msg.type === 'update-zhcx-layer') {
        Layer.setVisibility(layerNames.bufferResultsLabels, false);
        const { params } = msg;
        // if (!params.isAllEntity) {
        if (params) {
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
        // updateZHCXLayersData();
        // }
      }
      if (msg && msg.type === 'remove-zhcx-layer') {
        Layer.setVisibility(layerNames.bufferResultsLabels, false);
        const { params } = msg;
        const { codes } = params;
        codes.forEach((code) => {
          Layer.setVisibility(code, false);
          if (code === '河涌') {
            Layer.setVisibility('河涌起点', false);
          }
          Layer.clearFilter(code);
          zhcxShowLayers = zhcxShowLayers.filter(item => item !== code);
        })
      }
      if (msg && msg.type === 'remove-all-zhcx-layer') { // 综合查询，点击全部的时候
        realTimeMonitoringGeoParams.keyword = '';
        Layer.setVisibility(layerNames.bufferResultsLabels, false);
        Tool.stopDraw();
        clearQueryResult();
        zhcxShowLayers = [];
      }
      if (msg && msg.type === 'goto-zhcx-point') { // 综合查询，查询列表，点击的时候
        const { params } = msg;
        gotoPoint(params);
      }
    })
  }
}

/**
 * 定位到点
 */
function gotoPoint(msg) {
  // 定位的经纬度以及图层id、弹窗详情
  const { longitude, latitude, ENTITY_CODE, params, addRippleEffect = true, offsetX = 0, offsetY = 0 } = msg;
  if (longitude && latitude) {
    Layer.setVisibility(ENTITY_CODE, true);
    var conditions = {
      where: "id='" + params[Object.keys(params)[0]] + "'"
    };
    var queryResult = Layer.query(ENTITY_CODE, conditions);
    if (queryResult && queryResult.length > 0) {
      const feature = queryResult[0];

      TMap.goTo({
        center: {
          x: longitude,
          y: latitude,
        },
        level: 18,
        offsetX,
        offsetY
      })
      setTimeout(function () {
        Layer.showPopup(ENTITY_CODE, {
          feature
        });
        if (addRippleEffect) {
          showPointRipplePoint(highlightLayerName, {
            geometry: {
              x: longitude,
              y: latitude
            }
          }, null, null,
            40, 40, {
            'z-index': 30
          }, true)
        }
      }, 500)
    }
  }
}

/**
 * 添加底图切换微件
 */
function addBasicMapSwitcherWidget() {
  Control.addWidget({
    uri: 'widgets/MapSwitcherImages/Widget',
    position: {
      left: 15,
      bottom: 100,
    },
    id: 'widgets_MapSwitcherImages',
    name: '底图切换',
    label: '底图切换',
    config: {
      "basemaps": [{
        "name": "无底图",
        "show": true,
        "layerID": "高德地图",
        "image": "../icons/20b180db718f4dfb88bddef3a7b54cea.png",
        "ids": [],
        "label": {
          "enable": false,
          "name": "无底图",
          "show": false,
          "ids": []
        }
      }, {
        "name": "矢量底图",
        "show": true,
        "layerID": "高德地图",
        "image": "../icons/b27d6e1604554087a5c9fe1038fadbbc.png",
        "ids": [{
          "name": "天地图标注-墨卡托（普通地图）",
          "id": "天地图标注-墨卡托（普通地图）",
          "selected": true,
          "coverUrl": "images/base-map/tianditulabelmercator.png",
          "visible": true
        }, {
          "name": "天地图-墨卡托（普通地图）",
          "id": "天地图-墨卡托（普通地图）",
          "selected": true,
          "coverUrl": "images/base-map/tianditumercator.png",
          "visible": true
        }],
        "label": {
          "enable": false,
          "name": "矢量底图",
          "show": false,
          "ids": []
        }
      }, {
        "name": "影像底图",
        "show": true,
        "layerID": "高德地图",
        "image": "../icons/e7c8564e0a614cbbb068cdd32fbf6a29.png",
        "ids": [{
          "name": "天地图-墨卡托（影像地图）",
          "id": "天地图-墨卡托（影像地图）",
          "selected": true,
          "coverUrl": "images/base-map/tianditusatellitemercator.png",
          "visible": true
        }],
        "label": {
          "enable": false,
          "name": "影像底图",
          "show": false,
          "ids": []
        }
      }],
      "expandDirection": "right",
      "onlyShow": true,
      "theme": "default"
    }
  }, function (widgetInstance) {
    console.log('微件创建成功了！', widgetInstance);
  }, function (error) {
    console.error('微件创建失败了！', error)
  });
}

//底图切换微件点击后触发
window.addEventListener('message', function (event) {
  if (event.data.messageType === 'mapSwicher') {
    if (event.data && event.data.data) {
      // 发布底图改变事件，图层接收到后，设置对应的渲染模版
      Tool.publishEvent('basemap-changed', event.data.data)
    }
  }
}, false);
