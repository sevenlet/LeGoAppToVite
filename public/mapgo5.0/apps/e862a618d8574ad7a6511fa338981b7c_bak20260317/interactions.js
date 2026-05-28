//@ sourceURL=佛山-大气环境.js
const sceneName = 'foshan_air'
// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'
const socketPath = windowUrlParams['socketPath']

// socket 的地址
const socketUrl =
  windowUrlParams['socketUrl'] || 'https://stfs.sthj.fs.gdgov.cn/socketPath';
// 接口平台地址
const serviceUrl = 'https://stfs.sthj.fs.gdgov.cn/service/serviceinterface/search/run.action?token=dcp&interfaceId=';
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
  airSourcArbPoint: '大气溯源任意点位',
  mainRoad: '路网_实时30分钟_大气',
  oneRoad: '一级路网',
  twoRoad: '二级路网',
  threeRoad: '三级路网',
  otherRoad: '其他道路'
};

//任意点位渲染配置
const ARB_POINT_SYMBOL = {
  type: 'esriPMS',
  url: '../icons/303b8c5e1ef84c3da131d93f1977df6f/85a5753eae9646ef94d962051ef6eec1_定位图标.png',
  width: 24,
  height: 33,
  angle: 0,
  xoffset: 0,
  yoffset: 0,
}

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

let isOpenZhcx = false;
let importLayerLabels = [];
let drawedImportLayerLabels = 0;

// 监听这些图层点击后特有的消息
/* Tool.subscribeEvent('air-layerlist-feature-layer-clicked', (clickEvent) => {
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
}); */

// 设置初始时间
TMap.setGlobalParams({
  time: new Promise((resolve, reject) => {
    Tool.ajax({
      url: `${serviceUrl}66ad2ebe9d660295568b05187f34e133&TIME_TYPE=hour`,
      success: (res) => {
        if (res.data?.MONITORTIME) {
          interpolationLayerManager.updateParams.params.MONITORTIME = res.data.MONITORTIME;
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

//let ExcelJS = null;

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
    if (!e || isDrawing || isOpenZhcx) { return }
    // 图层点击的处理逻辑
    const regionCode = COMMON_FUNS.getRegionCode(e.attributes.XZQDM);
    const regionName = e.attributes.XZQMC;
    sendRegionCodeChangedMessage(regionCode, regionName);
    /* Layer.setVisibility(layerNames.county, false);
    Layer.filter(layerNames.town, {
      where: `XZQDM LIKE '${e.attributes.XZQDM}'`,
    }); */
  }
});

// 点击乡镇图层
Layer.registerEvent(layerNames.town, {
  click: function (e) {
    if (!e || isDrawing || isOpenZhcx) { return }
    // 图层点击的处理逻辑
    const regionCode = e.attributes.XZQDM;
    const regionName = e.attributes.XZQMC;
    sendRegionCodeChangedMessage(regionCode, regionName);
    Layer.filter(layerNames.town, {
      where: `XZQDM='${regionCode}'`,
    });
  }
});

function sendRegionCodeChangedMessage(regionCode, regionName) {
  Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, {
    type: 'regionCodeChanged',
    data: {
      REGION_CODE: regionCode,
      REGION_NAME: regionName
    }
  });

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

/* window.APIParams = {
  roomId: wsRoomId,
  socketUrl
} */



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
  // 绘画缓冲区
  DRAW_ZHCX_BUFFER: 'draw-zhcx-buffer',
  // 回显缓冲区组合数据
  REVIEW_ZHCX_BUFFER_DATA: 'review-zhcx-buffer-data',
  // 发送socket消息，主要用于与大屏通讯
  SEND_SOCKET_MSG: 'send-socket-msg',
  // 综合查询页面是否打开
  ISOPENZHCX: 'isOpenZhcx',
}

let currentDrawType = null;


Layer.registerEvent(layerNames.wfs, {
  'features-init-before': (evt) => {
  }
})


Tool.subscribeEvent(EVENT_NAMES.AREA_CHANGED, function (params) {
  /* if (params.feature) {   // 当定位到区县或者乡镇时，跟要查询的图形进行合并，然后根据合并后的数据进行查询
    if (params.feature.properties.XZQDM && params.feature.properties.XZQDM !== '440600') {
      selectedRegionFeature = JSON.parse(JSON.stringify(params.feature));
      if (!Tool.isValidFeatureLongLat(selectedRegionFeature)) {
        project(selectedRegionFeature);
      }
    } else {
      selectedRegionFeature = null;
    }

    borderQuery();
  } */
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

Tool.subscribeEvent(EVENT_NAMES.DRAW_ZHCX_BUFFER, async function () {
  isDrawing = true;
})
Tool.subscribeEvent(EVENT_NAMES.SEND_SOCKET_MSG, async function (params) {
  if (params.type === EVENT_NAMES.REVIEW_ZHCX_BUFFER_DATA) {
    isDrawing = false;
  }
})
Tool.subscribeEvent(EVENT_NAMES.ISOPENZHCX, async function (params) {
  isOpenZhcx = params.IS_OPEN;
})


function simplifyFeature(originFeature) { // 简化面
  return turf.simplify(originFeature, { tolerance: 0.000008, highQuality: true });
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

let queryByGeoserver = TMap.getLayer(layerNames.zhcx + '_wfs').config.dataSource.params.typeName.split(','); // 哪些图层可以通过geoserver去查询
let clickInfoQueryByGeoserver = TMap.getLayer(layerNames.clickInfo + '_wfs').config.dataSource.params.typeName.split(',');


// 综合查询已勾选显示的图层
let zhcxShowLayers = [];

const allLayerQueryByIntersectUrlInterfaceUrl = 'https://stfs.sthj.fs.gdgov.cn/service//serviceinterface/search/run.action?interfaceId=3cfd2d4c6a89916671be9d4c50cc23f7&token=dcp&FACE_LAYER=1' // 右侧查询面板有哪些图层可以查询

const allLayerClickInfoInterfaceUrl = 'https://stfs.sthj.fs.gdgov.cn/service//serviceinterface/search/run.action?interfaceId=3cfd2d4c6a89916671be9d4c50cc23f7&token=dcp&SHOW_DIALOG=1' // 左侧图层列表中，有哪些图层有点击事件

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
    this.border = {
      border: {
        type: 'GeoJSON',
        data: '../files/60785f3d34b047f294d33641877acb9f.pbf'
      }
    };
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
      [this.REGION_TYPE.VILLAGE]: 0.0003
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
        /* this.border = {
          border: {
            data: borderDataSource
          }
        } */
        /* Layer.filter(layerNames.idw, {
          // 镇街数据中的镇街编码是9位
          where: `XZQDM = '${regionCode}'`
        }) */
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
    // 区县
    if (regionType === 'county') {
      const contyQueryResult = Layer.query(layerNames.county, {
        where: `POINT_CODE = '${regionCode.trim()}'`,
      });
      if (contyQueryResult.length) {
        // 这里必须克隆下，因为 插值图图层会修改几何信息，导致区县图层本身的几何信息和几何信息的坐标系对不上，导致区县丢失
        regionFeature = JSON.parse(JSON.stringify(contyQueryResult[0]));
      }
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
      const town = Layer.query(layerNames.town, {
        'where': `XZQDM = '${regionCode}'`
      })
      return {
        data: {
          type: 'FeatureCollection',
          features: town
        }
      }
      /* return {
        type: 'GeoJSON',
        data: '../files/53c4424a68d2496a94c881e945ff9790.pbf'
      } */
    }

    /* if (!regionFeature?.length) return null; */

    //regionFeature = regionFeature[0];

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
    /* Tool.publishEvent('add-catalogs', [{
      path: undefined,
      config,
    }]); */
    /* if (this.isNeedUpdate) {
      // 这里使用cloneObject是为了防止 setData 方法内部被修改
      Layer.setData(this.id, Tool.cloneObject(this.updateParams));
      this.isNeedUpdate = false;
    }
    // 更新渲染
    if (this.isNeedUpdateRenderer && this.renderer) {
      Layer.setRenderer(this.id, this.renderer);
      this.isNeedUpdateRenderer = false;
    }
    // 更新边界
    if (this.isNeedUpdateBorder) {
      Layer.setDataSource(this.id, this.border);
      this.isNeedUpdateBorder = false;
    } */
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
  console.log('二维地图接受到了socket消息00000', msg)
  if (msg && msg.type) {
    switch (msg.type) {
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
      case 'showAirSourceTrace': //大气溯源消息
        // 获取消息中所有参数
        if (msg.data.length > 0) {
          let data = msg.data[0];
          // 获取溯源点位编码
          let pointCode = data.runtimeValue;
          // 获取溯源时间
          let traceTime = data.traceTime;
          // 是否标注企业点位数据
          let isEnters = data.isEnters ? data.isEnters : false;
          // 获取溯源图层名称
          let layerTrace = data.layerName;
          //获取溯源方向 [默认向后]
          let forward = data.forward ? data.forward : false;
          // 获取溯源高度 [默认 10,500,1000 ]
          let height = data.height ? data.height : '10,500,1000';
          // 获取溯源点位默认缓冲半径 [默认 3 km]
          let pointBufferLen = data.pointBufferLen ? data.pointBufferLen : '3';
          // 设置获取溯源轨迹与点位半径内的面积及缓冲区【全部缓冲区：union，缓冲区相交：inner】
          let bufferType = data.bufferType ? data.bufferType : 'union';
          // 初始化溯源配置
          sourceLayer.initConfig(sourceService, serviceURL, vsessionid);
          sourceLayer.traceByPointCode(layerTrace, pointCode, traceTime, defaultRegionCode, forward, height, pointBufferLen, bufferType, isEnters);
          // 给右屏发消息【溯源轨迹】
          //console.log("给右屏发消息【溯源轨迹】:" + sourceLayer.bufferLayerPoly);
          if (sourceLayer.bufferLayerPoly) {
            if (typeof data.forward === 'undefined') {
              socketInstance.sendMessage({
                type: 'sendAirSourceTraceData',
                data: {
                  regionCode: defaultRegionCode,
                  bufferLayerPoly: sourceLayer.bufferLayerPoly
                }
              });
            } else { // 点击溯源分析按钮 [轨迹方向必定存在]
              socketInstance.sendMessage({
                type: 'sendAirSourceTraceAnalyData',
                data: {
                  regionCode: defaultRegionCode,
                  bufferLayerPoly: sourceLayer.bufferLayerPoly
                }
              });
            }
          }
        }
        break;
      case 'setAirSourcArbPoint': // 设置任意点位获取大气溯源信息（跟随操作）
        // 绘制任意点位
        drawAirSourcArbPoint();
        break;
      case 'closeAirSourceTrace': // 关闭大气溯源
        // 清理定义任意点位溯源图层
        TMap.removeLayer(layerNames.airSourcArbPoint);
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
        TMap.setGlobalParams({
          time: new Promise((resolve) => { resolve(msg.data.MONITORTIME) }),
        });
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
        Tool.publishEvent('mapTransferChangeTime', stationGlobalParams);
        updateStationPointLayer([
          layerNames.nationalControlStation,
          layerNames.proControlStation,
          layerNames.airAllStation,
          layerNames.stationOther,
          layerNames.cityStation,
          layerNames.smallStation,
          layerNames.county,
          layerNames.town,
          layerNames.mainRoad,
          layerNames.oneRoad,
          layerNames.twoRoad,
          layerNames.threeRoad,
          layerNames.otherRoad
        ]);
        break;
      case 'changeTimeType': // 切换时间类型
        TMap.setGlobalParams({
          time: new Promise((resolve) => { resolve(msg.data.MONITORTIME) }),
        });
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
        // 当污染物为综合指数时，使用特殊的样式
        Tool.publishEvent('basemap-changed', {
          isZHZS: msg.data.POLLUTE === 'ZHZS',
        })
        Tool.publishEvent('mapTransferChangeTime', stationGlobalParams);
        updateStationPointLayer([
          layerNames.nationalControlStation, layerNames.proControlStation, layerNames.airAllStation, layerNames.stationOther,
          layerNames.cityStation, layerNames.smallStation, layerNames.county, layerNames.town,
          layerNames.mainRoad, layerNames.oneRoad, layerNames.twoRoad, layerNames.threeRoad, layerNames.otherRoad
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
      case 'layerStatus':
        if (msg.data[0]?.visible) {
          Tool.publishEvent('mapTransferChangeTime', stationGlobalParams);
        }
        break;
      case 'aerialMsg':
        showTask(msg);
        break;
      case 'goPosition':
        console.log(msg.data.data, 'goPosition');
        const params = {
          center: { x: parseFloat(msg.data.data[0]), y: msg.data.data[1] }, // 必填，定位点的经度、纬度
          factor: 1
        }
        TMap.goTo(params);
        break;
      case 'selectTable':
        // 处理点位数据并添加到地图
        if (msg.data.UAV_TASK_CODE) {
          console.log(msg.data, '接收到走航点位消息');
          // 处理点位数据并保留数值信息
          const features = msg.data.pointData.map((item, index) => {
            // 将字符串格式的经纬度转为数字
            const longitude = Number(item.LONGITUDE); // 经度
            const latitude = Number(item.LATITUDE);   // 纬度
            // 创建单个点要素，包含数值属性
            return {
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: [longitude, latitude]
              },
              properties: {
                "pointName": item.DATA_VALUE,
                "value": item.DATA_VALUE, // 假设数值存储在VALUE字段
                "index": index       // 点位索引，用于标识
              }
            };
          });
          let pointFeatures = {
            type: "FeatureCollection",
            features: features,
            pointType: "zhdw",
          };
          if (msg.data.show) {
            addPointLayer(msg.data.UAV_TASK_CODE, pointFeatures);
            setArea(msg.data.pointData)
          } else {
            TMap.removeLayer(msg.data.UAV_TASK_CODE);
          }
        }//粒子追踪-在地图上添加点位
        break;
      case 'selectHeigth':
        // 处理点位数据并添加到地图
        if (msg.data.UAV_TASK_CODE) {
          console.log(msg.data, '接收到高值区消息');
          const features = msg.data.heightData.map((item, index) => {
            // 将字符串格式的经纬度转为数字
            const longitude = Number(item.LONGITUDE); // 经度
            const latitude = Number(item.LATITUDE);   // 纬度

            // 创建单个点要素，包含数值属性
            return {
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: [longitude, latitude]
              },
              properties: {
                "pointName": item.CONCENTRATION,
                "value": item.CONCENTRATION, // 假设数值存储在VALUE字段
                "index": index       // 点位索引，用于标识
              }
            };
          });
          let pointFeatures = {
            type: "FeatureCollection",
            features: features,
            pointType: "gzq",
          };
          const layerId = msg.data.UAV_TASK_CODE + '高值区';

          if (msg.data.show && msg.data.heightData.length > 0) {
            addPointLayer(layerId, pointFeatures);
          } else {
            TMap.removeLayer(layerId);
          }
        }
        break;
      case 'selectCheck':
        // 处理点位数据并添加到地图
        if (msg.data.checkData.length > 0) {
          console.log(msg.data, '接收到检查记录消息');
          const features = msg.data.checkData.map((item, index) => {
            // 将字符串格式的经纬度转为数字
            const longitude = Number(item.LONGITUDE); // 经度
            const latitude = Number(item.LATITUDE);   // 纬度

            // 创建单个点要素，包含数值属性
            return {
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: [longitude, latitude]
              },
              properties: {
                "pointName": '',
                "index": index,       // 点位索引，用于标识
                ...item,
              }
            };
          });
          let pointFeatures = {
            type: "FeatureCollection",
            features: features,
            pointType: "jcjl",
          };
          const layerId = msg.data.UAV_TASK_CODE + '检查记录';

          if (msg.data.show && msg.data.checkData.length > 0) {
            console.log(msg.data.checkData, pointFeatures, '添加图层前');
            addCheckPointLayer(layerId, pointFeatures);
            Layer.registerEvent(layerId, {
              click: function (e) {
                const dialogName = 'businessMessageComponent';
                socketInstance.sendMessage({
                  type: 'showLegoDialog',
                  data: {
                    layerName: layerId,
                    dialogName: dialogName,
                    dialogParams: e.feature.properties,
                  }
                })
              }
            }, function (handles) {
              if (handles) {
              }
            });
          } else {
            TMap.removeLayer(layerId);
          }
        }
        break;
      case 'removePoint':
        console.log(msg.data.pointData, msg.data.pointData.length, '移出图层点位');
        if (msg.data.pointData.length > 0) {
          msg.data.pointData.forEach((item) => {
            TMap.removeLayer(item.UAV_TASK_CODE);
          })
        }
        TMap.removeLayer('gzq高值区');
        TMap.removeLayer('jcjl检查记录');
        break;
      case 'closePopup': //  关闭弹窗
        TMap.hidePopup();
        break;
    }
  }
}

function addPointLayer(layerName, featureCollection) {
  console.log(layerName, '图层名称');
  // 移除已存在的同名图层
  TMap.removeLayer(layerName);
  console.log(featureCollection, 'featureCollection')
  // 点图层配置
  var pointLayerConfig = {
    id: layerName, // 图层名
    visible: true, // 可见性
    dataSource: {
      type: 'GeoJSON',
      data: featureCollection
    },
    geometryType: 'Point', // 改为Point类型，因为每个点都需要单独标注
    renderer: {
      type: 'simple',
      symbol: {
        esri: {
          "type": "esriSMS",
          "style": featureCollection.pointType === 'gzq' ? "esriSMSCircle" : "esriSMSSquare",
          "color": featureCollection.pointType === 'gzq' ? [255, 0, 0, 255] : [0, 255, 0, 255],
          "size": 25,
          "angle": 0,
          "xoffset": 0,
          "yoffset": 0,
          "outline": {
            "color": [255, 255, 255, 150],
            "width": 1
          }
        },
      }
    },
  };
  // 添加点图层
  TMap.addLayer("Vector", pointLayerConfig);
  Layer.setLabel(layerName, {
    labelPlacement: 'below-left',
    minScale: 0,
    maxScale: 0,
    labelExpressionInfo: {
      expression: '$feature.pointName',
    },
    symbol: {
      color: [0, 0, 0, 255],
      angle: 0,
      xoffset: 20,
      yoffset: 15,
      keining: true,
      type: 'esriTS',
      font: {
        family: '微软雅黑',
        size: 10,
        weight: 'normal',
        decoration: 'none',
      },
    },
  })
  console.log(`已添加带数值的点位图层: ${layerName}`);
}

function addCheckPointLayer(layerName, featureCollection) {
  // 移除已存在的同名图层
  TMap.removeLayer(layerName);
  console.log(featureCollection, 'featureCollection')
  // 点图层配置
  var pointLayerConfig = {
    id: layerName, // 图层名
    visible: true, // 可见性
    dataSource: {
      type: 'GeoJSON',
      data: featureCollection
    },
    geometryType: 'Point', // 改为Point类型，因为每个点都需要单独标注
    renderer: {
      type: 'simple',
      symbol: {
        esri: {
          "type": "esriPMS",
          "url": "../icons/09cd1fe4fca4465a9a3d6f89c40934cc.png",
          "contentType": "image/png",
          "width": 22,
          "height": 22,
          "angle": 0,
          "xoffset": 0,
          "yoffset": 0
        }
      }
    },
  };
  // 添加点图层
  TMap.addLayer("Vector", pointLayerConfig);

  console.log(`已添加带数值的点位图层: ${layerName}`);
}

function setArea(pointData) {
  // 计算并设置地图视野以显示所有点位
  if (pointData && pointData.length > 0) {
    // 计算边界范围
    let minLng = Number.MAX_VALUE,
      maxLng = Number.MIN_VALUE,
      minLat = Number.MAX_VALUE,
      maxLat = Number.MIN_VALUE;

    // 遍历所有点计算最小最大经纬度
    pointData.forEach(item => {
      const lng = Number(item.LONGITUDE);
      const lat = Number(item.LATITUDE);

      minLng = Math.min(minLng, lng);
      maxLng = Math.max(maxLng, lng);
      minLat = Math.min(minLat, lat);
      maxLat = Math.max(maxLat, lat);
    });

    // 添加适当的边距，让显示更美观
    const padding = 0.01; // 根据实际坐标范围调整
    minLng -= padding;
    maxLng += padding;
    minLat -= padding;
    maxLat += padding;

    const params = {
      extent: { xmin: minLng, ymin: minLat, xmax: maxLng, ymax: maxLat }, // 必填，范围
      factor: 1.2, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
    }
    TMap.goTo(params);
  }
}

function showTask(obj) {
  // 1. 定义调度点位图层名（需替换为项目实际图层名！）
  const dispatchLayerName = "航拍点位"; // 示例：若用现有临时POI图层，可改为 layerNames.temp.poi

  // 2. 显示调度点位图层（设置 visible 为 true）
  Layer.setVisibility(dispatchLayerName, obj.data.show);
  if (obj.data.show) {
    console.log(obj.data, '航拍点位*******************************');
    Layer.setData(dispatchLayerName, {
      layer: {
        params: {
          START_TIME: obj.data.START_TIME,
          END_TIME: obj.data.END_TIME,
        }
      }
    });
  }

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
    socketInstance.sendMessage({
      type: 'mapLoaded',//消息名称
      data: true//消息参数
    })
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
        console.log(e, stationGlobalParams.TIME_TYPE, layerName, defaultDialogNames[stationGlobalParams.TIME_TYPE], '点击点位');
        const dialogName = e.id === '航拍点位' ? 'aerialPopComponent' : defaultDialogNames[stationGlobalParams.TIME_TYPE];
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

TMap.registerEvent({
  /* 'zoom-end': function (evt) {
    const level = TMap.getLevel();
    if (level < 10) {
      // 全省层级
      Layer.setData(layerNames.airAllStation, {
        params: Object.assign(stationGlobalParams, {
          REGION_CODE: '440000000000',
          REGION_TYPE: 'province'
        }),
        updateEnd: () => {
          Layer.setVisibility(layerNames.airAllStation, true);
        }
      })
      Layer.setVisibility(layerNames.nationalControlStation, false);
      Layer.setVisibility(layerNames.proControlStation, false);
      Layer.setVisibility(layerNames.cityStation, false);
      Layer.setVisibility(layerNames.smallStation, false);
      Layer.setVisibility(layerNames.stationOther, false);
    }
    if (level === 10) {
      // 佛山市层级
      Layer.setData(layerNames.airAllStation, {
        params: Object.assign(stationGlobalParams, {
          REGION_CODE: '440600000000',
          REGION_TYPE: 'city'
        }),
        updateEnd: () => {
          Layer.setVisibility(layerNames.airAllStation, true);
        }
      })
      Layer.setData(layerNames.nationalControlStation, {
        params: Object.assign(stationGlobalParams, {
          REGION_CODE: '440000000000',
        }),
        updateEnd: () => {
          Layer.filter(layerNames.nationalControlStation, {
            where: "REGION_CODE NOT LIKE '%4406%'"
          })
          Layer.setVisibility(layerNames.nationalControlStation, true);
        }
      })
      Layer.setData(layerNames.proControlStation, {
        params: Object.assign(stationGlobalParams, {
          REGION_CODE: '440000000000',
        }),
        updateEnd: () => {
          Layer.filter(layerNames.proControlStation, {
            where: "REGION_CODE NOT LIKE '%4406%'"
          })
          Layer.setVisibility(layerNames.proControlStation, true);
        }
      })
    }
    if (level === 11) {
      // 街道层级
      Layer.setData(layerNames.airAllStation, {
        params: Object.assign(stationGlobalParams, {
          REGION_CODE: '440600000000',
          REGION_TYPE: 'street'
        }),
        updateEnd: () => {
          Layer.setVisibility(layerNames.airAllStation, true);
        }
      })
      Layer.setData(layerNames.nationalControlStation, {
        params: Object.assign(stationGlobalParams, {
          REGION_CODE: '440000000000',
        }),
        updateEnd: () => {
          Layer.filter(layerNames.nationalControlStation, {
            where: "REGION_CODE NOT LIKE '%4406%'"
          })
          Layer.setVisibility(layerNames.nationalControlStation, true);
        }
      })
      Layer.setData(layerNames.proControlStation, {
        params: Object.assign(stationGlobalParams, {
          REGION_CODE: '440000000000',
        }),
        updateEnd: () => {
          Layer.filter(layerNames.proControlStation, {
            where: "REGION_CODE NOT LIKE '%4406%'"
          })
          Layer.setVisibility(layerNames.proControlStation, true);
        }
      })
    }
    if (level > 11) {
      // 站点层级
      Layer.setVisibility(layerNames.airAllStation, false);
      Layer.clearFilter(layerNames.nationalControlStation);
      Layer.clearFilter(layerNames.proControlStation);
      Layer.setVisibility(layerNames.nationalControlStation, true);
      Layer.setVisibility(layerNames.proControlStation, true);
    }
  } */
}, function (handles) {

});


window.socketInstance = socketInstance

/* Layer.registerEvent(layerNames.temp.drawPolygon, {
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
}) */

//底图切换微件点击后触发
window.addEventListener('message', function (event) {
  if (event.data.messageType === 'mapSwicher') {
    if (event.data && event.data.data) {
      // 发布底图改变事件，图层接收到后，设置对应的渲染模版
      Tool.publishEvent('basemap-changed', event.data.data)
    }
  }
}, false);

//订阅销毁场景的事件
var subscribeHandler = null
subscribeEvent(
  'scene_destroy',
  function (sceneObj) {
    // console.log(pageParams.sceneName + '===地表水-1', isDestroy)
    //注意一定要根据场景名称判断
    if (sceneObj.name === sceneName) {
      console.log(sceneName + '场景开始场景销毁事件===大气环境');
      // 取消订阅的销毁场景事件
      if (subscribeHandler) {
        unsubscribe(subscribeHandler)
      }
      // 取消连接
      if (socketInstance) {
        // water要和建立WebSocket方法的第二个参数的key一致
        socketInstance.close();
        //socketInstance = null;
      }
    }
  },
  function (event) {
    subscribeHandler = event
  }
)

// 定义大气溯源中任意点位溯源功能
async function drawAirSourcArbPoint() {
  // 清理定义任意点位溯源图层
  TMap.removeLayer(layerNames.airSourcArbPoint);
  //绘画任意点位位置信息
  let pointFeature = await new Promise((resolve) => {
    Tool.draw({
      type: 'point',
      isAddToMap: false,
      showDistance: true,
      drawEnd: async function (polygonFeature) {
        resolve(polygonFeature);
      },
    })
  });
  //坐标系转换，墨卡托坐标转WGS84坐标
  let geoJson = handleMercatorToWGS84(
    pointFeature.geometry.coordinates[0],
    pointFeature.geometry.coordinates[1]
  );
  pointFeature.properties.POINT_CODE = 'ARB_AIR_CODE';
  pointFeature.properties.POINT_TYPE = '';
  pointFeature.properties.LONGITUDE = geoJson.longitude;
  pointFeature.properties.LATITUDE = geoJson.latitude;
  //对绘制的点位位置添加到图层上
  TMap.addLayer('Vector', {
    id: layerNames.airSourcArbPoint,
    geometryType: 'point',
    dataSource: {
      type: 'GeoJSON',
      data: {
        type: 'FeatureCollection',
        features: [pointFeature],
      },
    },
    renderer: {
      type: 'simple',
      symbol: {
        esri: ARB_POINT_SYMBOL,
      },
    },
  });
  let regionName = await getOnLineReginCity(geoJson.longitude, geoJson.latitude);
  // 发送消息告诉大屏点位相关信息,并弹窗
  socketInstance.sendMessage({
    type: "runInteractiveChange",
    data: [
      {
        shareCode: "showLegoDialog",
        runtimeValue: "true"
      },
      {
        code: "dialogName",
        shareCode: "dialogName",
        runtimeValue: "anyPointDialogComponent"
      },
      {
        code: "dialogParmas",
        shareCode: "dialogParmas",
        runtimeValue: {
          regionCode: '',
          layerName: layerNames.airSourcArbPoint,
          pointCode: 'ARB_AIR_CODE',
          regionName: regionName,
          pointValue: [geoJson.longitude, geoJson.latitude]
        }
      }
    ]
  });
}

/**
 * 
 */
async function getOnLineReginCity(lon, lat) {
  const rdata = await $.ajax({
    url: "https://stfs.sthj.fs.gdgov.cn/tianditu/geocoder?postStr={'lon':" + lon + ",'lat':" + lat + ",'ver':1}&type=geocode&tk=76dc90bfcab13597a1787e51cbfe96bb",
    type: "post",
    cache: false,
    async: false,
    dataType: "json",
    crossDomain: true,
    dataType: 'json'
  });
  let rname = '未获取到信息';
  if (rdata && rdata.result && rdata.result.addressComponent) {
    let _region = rdata.result.addressComponent
    if (_region.province && _region.city && _region.county && _region.town) {
      rname = _region.province + '\\' + _region.city + '\\' + _region.county + '\\' + _region.town;
    } else if (_region.province && _region.city && _region.county) {
      rname = _region.province + '\\' + _region.city + '\\' + _region.county;
    } else if (_region.province && _region.county && _region.town) {
      rname = _region.province + '\\' + _region.county + '\\' + _region.town;
    } else if (_region.province && _region.county) {
      rname = _region.province + '\\' + _region.county;;
    } else if (_region.province && _region.city) {
      rname = _region.province + '\\' + _region.city;
    } else if (_region.province) {
      rname = _region.province;
    }
  }
  return rname;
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