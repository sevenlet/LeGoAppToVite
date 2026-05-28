undefined
undefined
//@ sourceURL=一张图主体.js


undefined

undefined
// Control.addWidget({
undefined
//   uri: 'widgets/MapSwitcherImages/Widget',
undefined
//   position: {undefined

undefined
//     left: 15,
//     bottom: 100,
//   },
//   id: 'widgets_MapSwitcherImages',
//   name: '底图切换',
//   label: '底图切换',
//   config: {
//     "basemaps": [{
//       "name": "无底图",
//       "show": true,
//       "layerID": "高德地图",
//       "image": "../icons/20b180db718f4dfb88bddef3a7b54cea.png",
//       "ids": [],
//       "label": {
//         "enable": false,
//         "name": "无底图",
//         "show": false,
//         "ids": []
//       }
//     }, {
//       "name": "矢量底图",
//       "show": true,
//       "layerID": "高德地图",
//       "image": "../icons/b27d6e1604554087a5c9fe1038fadbbc.png",
//       "ids": [{
//         "name": "天地图标注-墨卡托（普通地图）",
//         "id": "天地图标注-墨卡托（普通地图）",
//         "selected": true,
//         "coverUrl": "images/base-map/tianditulabelmercator.png",
//         "visible": true
//       }, {
//         "name": "天地图-墨卡托（普通地图）",
//         "id": "天地图-墨卡托（普通地图）",
//         "selected": true,
//         "coverUrl": "images/base-map/tianditumercator.png",
//         "visible": true
//       }],
//       "label": {
//         "enable": false,
//         "name": "矢量底图",
//         "show": false,
//         "ids": []
//       }
//     }, {
//       "name": "影像底图",
//       "show": true,
//       "layerID": "高德地图",
//       "image": "../icons/e7c8564e0a614cbbb068cdd32fbf6a29.png",
//       "ids": [{
//         "name": "天地图-墨卡托（影像地图）",
//         "id": "天地图-墨卡托（影像地图）",
//         "selected": true,
//         "coverUrl": "images/base-map/tianditusatellitemercator.png",
//         "visible": true
//       }],
//       "label": {
//         "enable": false,
//         "name": "影像底图",
//         "show": false,
//         "ids": []
//       }
//     }],
//     "expandDirection": "right",
//     "onlyShow": true,
//     "theme": "default"
//   }
// }, function (widgetInstance) {
//   console.log('微件创建成功了！', widgetInstance);
// }, function (error) {
//   console.error('微件创建失败了！', error)
// });




// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'

// socket 的地址
const socketUrl =
  windowUrlParams['socketUrl'] || 'https://stfs.sthj.fs.gdgov.cn/lego'
// 最大显示二维的地图比例
const maxScale = 2311162

const bufferQueryPolygonLayers = ['主要河道', '主干河涌', '支涌', '支涌(其他)'];

// #start 换肤处理
const skinMap = {
  绿色版: 'green',
  蓝色版: 'blue',
}
const constantSkin = {
  layerName: '图层1',
  basemaps: [
    '普通地图',
    '影像地图',
    '地形地图',
  ],
  themes: {
    blue: {
      widgetClasses: ['ths-blue'],
      layerManagerStyle: `
        :root {
          --color: blue !important; // 按钮图标的颜色
          --text-color: blue !important; // 文本的颜色
          --border-color: #374364 !important; // 边框的颜色
          --bg-color: blue !important; // 背景色
          --first-bg-color: blue !important; // 一级图层/目录背景色
          --first-icon-color: #42527a !important; // 一级图层后的按钮颜色
          --second-bg-color: #222D4D !important; // 二级背景色
          --third-bg-color: #2d3959 !important; // 三级背景色
          --select-bg-color: #1b2540 !important; // 下拉框背景色
        }
      `,
      layerRendererTemplate: '蓝',
      basemap: '普通地图',
    },
    green: {
      widgetClasses: ['ths-green'],
      layerManagerStyle: `
        :root {
          --color: green !important; // 按钮图标的颜色
          --text-color: green !important; // 文本的颜色
          --border-color: #374364 !important; // 边框的颜色
          --bg-color: green !important; // 背景色
          --first-bg-color: green !important; // 一级图层/目录背景色
          --first-icon-color: #42527a !important; // 一级图层后的按钮颜色
          --second-bg-color: #222D4D !important; // 二级背景色
          --third-bg-color: #2d3959 !important; // 三级背景色
          --select-bg-color: #1b2540 !important; // 下拉框背景色
        }
      `,
      layerRendererTemplate: '绿',
      basemap: '影像地图',
    },
  },
}

function setTheme(theme) {
  if (constantSkin.themes[theme]) {
    // 设置微件的主题
    const allWidgets = Control.getWidgets()
    Object.keys(allWidgets).forEach((widgetID) => {
      Control.setWidgetTheme({
        id: widgetID,
        themeClasses: constantSkin.themes[theme].widgetClasses,
        iframeThemeStyles: constantSkin.themes[theme].layerManagerStyle,
      })
    })
    // 设置图层渲染
    Layer.switchRenderer(
      constantSkin.layerName,
      constantSkin.themes[theme].layerRendererTemplate
    )
    constantSkin.basemaps.forEach((basemapID) => {
      Layer.setVisibility(
        basemapID,
        basemapID === constantSkin.themes[theme].basemap
      )
    })
  }
}

if (windowUrlParams['theme']) {
  setTheme(skinMap[decodeURI(windowUrlParams['theme'])])
} else {
  setTheme(skinMap['蓝色版'])
}
// #end 换肤处理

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
  county: '区县图层'
}

const FIELD_MAPPINGS = {
  LAYER_FIELD: {
    // 行政区编码字段
    REGION_CODE_FIELD: 'XZQDM'
  }
};

let exportTitleList;
let exportDataList;

//let ExcelJS = null;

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

  }
})


bufferQueryPolygonLayers.forEach(layer => {
  Layer.registerEvent(layer, {
    'before-show-popup': (e) => {
      selectedLayerName = e.id;
      selectedFeature = e.feature;
      highLightFeatures([e.feature]);
    }
  });
})

Tool.subscribeEvent('eprint-print-result-callback', function (param) {
  debugger;
  const base64Blob = dataURLtoBlob(param.img);
  /* socketInstance.sendMessage({
    type: 'eprintResult',
    data: {
      img: dataURLtoBlob((param && param.img) ? param.img : '')
    }
  }) */

  // 先把整个 base64 转为 二进制格式
  /* const base64Blob = dataURLtoBlob(param.img);
  // 等待 arrayBuffer 生成
  base64Blob.arrayBuffer().then((base64ArrayBuffer) => {
    // 为了避免一个太大，分为两个
    const [part1, part2] = splitArrayBuffer(base64ArrayBuffer);
    socketInstance.sendMessage({
      type: 'eprintResult1',
      data: {
        img: part1
      }
    });
    socketInstance.sendMessage({
      type: 'eprintResult2',
      data: {
        img: part2
      }
    });
  }); */
  // 使用方式
  ZhcxExportUtil.exportExcel(JSON.parse(exportTitleList), JSON.parse(exportDataList), base64Blob);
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

const allLayerQueryByIntersectUrlInterfaceUrl = 'https://stfs.sthj.fs.gdgov.cn/commonService//serviceinterface/search/run.action?interfaceId=3cfd2d4c6a89916671be9d4c50cc23f7&token=dcp&FACE_LAYER=1' // 右侧查询面板有哪些图层可以查询

const allLayerClickInfoInterfaceUrl = 'https://stfs.sthj.fs.gdgov.cn/commonService//serviceinterface/search/run.action?interfaceId=3cfd2d4c6a89916671be9d4c50cc23f7&token=dcp&SHOW_DIALOG=1' // 左侧图层列表中，有哪些图层有点击事件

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
}


const xhr = new XMLHttpRequest();
xhr.open("GET", allLayerQueryByIntersectUrlInterfaceUrl, false); // 第三个参数设置为false表示同步
try {
  xhr.send();
  if (xhr.status === 200) {
    debugger;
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
    debugger;
    allLayersClickInfo = JSON.parse(xhrClick.responseText).data.map(m => m.ID);
  } else {
    console.error("获取可以点击的图层接口请求出现错误!");
  }
} catch (error) {
  console.error(error);
}


let currentModel = 'zhcx'

// let excuteBorderQuery = false;

/**
 * 接收postmassage
 */
window.parent.addEventListener('message', (msg) => {
  console.log('二维地图接受到了postMassage消息', msg)
  if (msg && msg.data && msg.data.data && msg.data.type) {
    switch (msg.data.type) {
      case 'eprint':
        print(msg.data.data);
        break;
      case 'updatePointCode':
        Layer.setData(layerNames.bufferResultsLabels, {
          layer: {
            data: msg.data.data
          },
          updateEnd: () => {
            Layer.setVisibility(layerNames.bufferResultsLabels, true);
          }
        })
        break;
    }
  }
})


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
        print(msg.data);
        break;
      case 'returnMapHome': //  回到默认位置
        Control.goToHomeExtent()
        break;
      case 'closePopup': //  关闭弹窗
        const closePopupParams = msg.data;
        closePopup(closePopupParams);
        break;
      case 'draw':
        isDrawing = true;
        draw(msg.data);
        break;
      case 'changeZhxcMapParams':
        changeZhxcMapParams(msg.data);
        break;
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
      case 'changeCommonParams':
        realTimeMonitoringGeoParams = Object.assign({}, realTimeMonitoringGeoParams, msg.data);
        //Tool.publishEvent(EVENT_NAMES.UPDATE_LAYERCOMPONENT_DATA, { id: zhcxShowLayers, ...realTimeMonitoringGeoParams });
        changeCommonParams(msg.data);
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
        const borderParams = msg.data;
        borderQuery(borderParams);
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
      case 'taskSituation':
        showTask(msg);
        break;
    }
  }
}
function showTask(obj) {
  // 1. 定义调度点位图层名（需替换为项目实际图层名！）
  const dispatchLayerName = "调度点位"; // 示例：若用现有临时POI图层，可改为 layerNames.temp.poi

  // 2. 显示调度点位图层（设置 visible 为 true）
  Layer.setVisibility(dispatchLayerName, obj.data.show);
  if (obj.data.show) {
    console.log(obj, '调度点位图层显示*******************************');
    Layer.setData(dispatchLayerName, {
      layer: {
        params: {
          REGION_CODE: obj.data.regionCode,
          TYPE_ID: obj.data.TYPE_ID,
          TASK_REGION_LEVEL: obj.data.TASK_REGION_LEVEL,
          START_DATE: obj.data.START_DATE,
          END_DATE: obj.data.END_DATE,
        }
      }
    });
  }

}

function dataURLtoBlob(dataurl) {
  var arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
    bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

/**
 * 差不多等分 ArrayBuffer 为两个 ArrayBuffer
 * @param {ArrayBuffer} buffer
 * @returns [ArrayBuffer, ArrayBuffer]
 */
function splitArrayBuffer(buffer) {
  const length = buffer.byteLength;
  const mid = Math.floor(length / 2); // 计算中点，约分为两半
  // 分割为两部分
  const part1 = buffer.slice(0, mid);
  const part2 = buffer.slice(mid);
  return [part1, part2];
}

/**
 * 合并两个 ArrayBuffer 为一个 ArrayBuffer
 * @param {ArrayBuffer} buffer1
 * @param {ArrayBuffer} buffer2
 * @returns ArrayBuffer
 */
function mergeArrayBuffers(buffer1, buffer2) {
  const totalLength = buffer1.byteLength + buffer2.byteLength;
  // 创建新的 ArrayBuffer
  const mergedBuffer = new ArrayBuffer(totalLength);
  const mergedView = new Uint8Array(mergedBuffer);
  // 拷贝两个 buffer 的内容
  mergedView.set(new Uint8Array(buffer1), 0); // 拷贝第一个
  mergedView.set(new Uint8Array(buffer2), buffer1.byteLength); // 拷贝第二个
  return mergedBuffer;
}

function print(data) { // 处理打印消息，打印完之后，将打印结果返回给前端
  exportTitleList = data.exportTitleList;
  exportDataList = data.exportDataList;
  Tool.publishEvent('eprint-print');
}

function borderQuery(data) { // 点击地图上的要素，弹出属性框，然后进行周边查询
  let isClearHight = true;
  if (data && data.distance) {
    isClearHight = false;
    const bufferFeatures = SpatialAnalysis.buffer(mapDrawedFeature, data.distance);
    if (bufferFeatures.length > 1) {
      mapDrawedFeature = bufferFeatures[0];
      for (let index = 1, len = bufferFeatures.length; i < len; i++) {
        mapDrawedFeature = SpatialAnalysis.union([mapDrawedFeature, bufferFeatures[index]]);
      }
    } else {
      mapDrawedFeature = bufferFeatures[0];
    }
  }
  addSelectedFeature(mapDrawedFeature, isClearHight);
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
        //geojson,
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
        content: `<iframe width='440px' height='118px' style='border:none;'src="https://stfs.sthj.fs.gdgov.cn/enforce-yzt-ext/pages/dialog/xqdDialog.html?address=${data.address}&name=${data.name}&lon=${LONGITUDE}&lat=${LATITUDE}&roomId=` + wsRoomId + `&socketUrl=` + socketUrl + `"></iframe>`,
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

function closePopup(closePopupParams) {
  TMap.hidePopup();
  Layer.clear(layerNames.temp.poi);
  if (!closePopupParams || (closePopupParams && closePopupParams.keepHighLight == false)) {
    clearHighLight();
  }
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
  callback: () => {
  },
})

const pointLayers = TMap.getLayersByGeometryType(['point']);
pointLayers.forEach((layerName) => {
  Layer.registerEvent(layerName, {
    click: function (e) {
      const coords = e.feature.geometry.coordinates;
      showPointRipplePoint(highlightLayerName, {
        geometry: {
          x: coords[0],
          y: coords[1]
        }
      }, null, null,
        0, 0, {
        'z-index': 30
      }, true)
    }
  }, function (handles) {
    if (handles) {
    }
  });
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


function addSelectedFeature(feature, isClearHight) {
  if (!feature) return;
  //clearAll();
  if (isClearHight) {
    clearHighLight();
  }
  clearDraw(isClearHight);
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
                if (lyName === '水环境控制单元') {
                  const center = turf.centerOfMass(turf.polygon(feature.geometry.coordinates[0]));
                  const x = center.geometry.coordinates[0];
                  const y = center.geometry.coordinates[1];
                  TMap.showPopup(x, y, {
                    title: `<span>${feature.properties.NAME}</span>`,
                    content: `单元编码：${feature.properties.ID}<br/>所在区：${feature.properties.region}<br/>街道：${feature.properties.jd}`,
                    width: 250,
                    height: 300,
                    xoffset: 0,
                    yoffset: 0,
                    autoAdjust: true,
                    theme: 'default'
                  });
                }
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
  processDrawEnd(bufferFeatures[0], feature);
}

function clearHighLight() {
  Layer.clear(layerNames.temp.highLightLine);
  Layer.clear(layerNames.temp.highLightPolygon);
  TMap.removeLayer(highlightLayerName);
}

function clearDraw(isClearHight) {
  closePopup({ keepHighLight: !isClearHight });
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
function processDrawEnd(drawedFeature, pointFeature) {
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
    drawEndSendMessage(mapDrawedFeature, pointFeature);
  }
}

function drawEndSendMessage(drawedFeature, pointFeature) {
  const params = {
    features: [drawedFeature], // 必填，图层元素
    factor: 2, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
    offsetX: -400
  }
  TMap.goTo(params);
  let center = {};
  if (pointFeature) {
    center = pointFeature;
  } else {
    center = turf.centroid(drawedFeature);
  }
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
      geojson: pointFeature ? geojson : {},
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
        if (msg.params.removeAll) {
          mapDrawedFeature = null;
          realTimeMonitoringGeoParams.CQL_FILTER = '1=1';
          serviceFilter(allLayersQueryByIntersect);
        }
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
