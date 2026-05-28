//@ sourceURL=行业和选址分析-主体.js
const CONSTANT_PARAMS = {
  // 声明场景名称
  SCENE_NAME: "siteSelectingAnalysis",
  RADIUS: 500 // 初始化缓冲区的半径
};


const layerNames = {
  drawPoint: '绘图点', // 选址用的图层，高亮时的要素不要存在这个图层，可以存在featurePolygon或者featurePolyline
  drawPolygon: '绘图多边形',// 选址用的图层，高亮时的要素不要存在这个图层，可以存在featurePolygon或者featurePolyline
  drawLine: '绘图线',// 选址用的图层，高亮时的要素不要存在这个图层，可以存在featurePolygon或者featurePolyline
  bufferPolygon: '缓冲区',
  buildingFilter: '建筑物查询',
  highLight: '高亮面',
  highLightAgain: '再次高亮面',
  featurePolyline: '要素细类_线',
  featurePolygon: '要素细类_面',
  clickLayerNames: [
    '自然生态-环境质量底线-大气环境管控-single',
    '自然生态-生态空间-single',
    '自然生态-环境质量底线-水环境管控-single',
    '土地资源管控分区',
    '1类区',
    '2类区',
    '3类区',
    '4a类区',
    '4b类区',
    '地下水污染防治重点区划定',
    '空气质量功能区划'
  ],
  wfs: 'wfs',// 用于geoserver中图层的查询，typeName,propertyName,CQL_FILTER都可以进行修改
  controlFilter: '管控单元查询',
  control: '环境管控单元',
  control_zoomLarge: '环境管控单元_放大',
  control_select: '环境管控单元_选中',
  land: '2021年国土变更调查同口径',
  industrialZone: '工业园',
  approvalProject: '环评审批项目',
  sensitive: {
    resident: '居民区',
    health: '医疗卫生',
    education: '文化教育',
    government: '政府机关',
    nature: '自然保护地',
    water: '水源地保护区',
    placesInterest: '风景名胜'
  },
  special: {
    redline: '生态红线',
    ybstkj_merge: '一般生态空间_合并'
  },
  restrict: {
    nature: '自然保护地',
    water: '水源地保护区',
    placesInterest: '风景名胜'
  },
  ecoZone: 'ecoZone', // 用于查询生态功能区的图层名字
  env_feature: 'env_feature', // 要素细类
  ecoZoneChildren: [ // 生态功能区
    { key: 'air', value: '自然生态-环境质量底线-大气环境管控-single' }, // value对应的geoserver中的图层的名字
    { key: 'soil', value: '土地资源管控分区' },
    { key: 'stkj', value: '自然生态-生态空间-single' },
    { key: 'water', value: '自然生态-环境质量底线-水环境管控-single' },
    { key: 'groundWater', value: '地下水污染防治重点区划定' },
    { key: '4ab', value: '4ab' },
    { key: '1_3', value: '1_3' },
    { key: 'airPlan', value: '空气质量功能区划' }
  ]
};
const drawSymbolStyleEnum = {// 不同的类型对应的不同图层的样式
  'point': layerNames.drawPoint,
  'polyline': layerNames.drawLine,
  'polygon': layerNames.drawPolygon,
  'shp': layerNames.drawPolygon,
}

const LayerNotShowInLayerList = {
  manage: ['临时图层', 'wfs']
}
const LayerDelete = {
  enterprise: ['人居敏感区', '生态敏感区']
}

const handleManager = [];

// 组件输入输出消息
const EVENT_NAMES = {
  UPDATE_LAYERCOMPONENT_DATA: 'update-layercomponent-data', // 更新图层组件数据
  UPDATE_INTERNAL_GLOBAL_PARAMS: 'update_internal_global_params',
};

const params = Tool.getUrlParams(window.parent.location.href);
const webSocketURL = params.socketUrl || '/lego/';
const customCode = params.roomId || 'weihl_test';
let isAdmin = params.isAdmin || 'false';
let intersectLayers = [];
if (isAdmin == 'true') {
  isAdmin = true;
} else {
  isAdmin = false;
}

if (isAdmin) {

}


function closePopup() {
  TMap.hidePopup();
  Layer.setVisibility(layerNames.approvalProject, false);
  Layer.setVisibility(layerNames.industrialZone, false);
}

let socketIO = Tool.initSocket({
  type: 'socketIO',
  customCode,
  webSocketURL,
  receiveCallback: (msg) => {
    if (msg && msg.type) {
      console.log(msg);
      switch (msg.type) {
        case 'closePopup': //  关闭弹窗
          closePopup();
          break;
        case 'clear':
          BufferManager.clear();
          intersectLayers.forEach(e => {
            Layer.setVisibility(e, false);
          });
          Work.clearControlSelection();
          break;
        case 'draw':
          BufferManager.draw(msg.data);
          break;
        case 'buffer':
          BufferManager.destory();
          const radius = msg.data.radius || 500;
          BufferManager.currentRadius = parseFloat(radius);
          BufferManager.buffer(BufferManager.currentRadius, true);
          break;
        case 'search':
          Work.search();
          break;
        case 'zoomTo':
          Work.zoomTo(msg.data);
          break;
        // 管控单元
        case 'filter':
          filter(msg.data);
          break;
        case 'goto':
          goto(msg.data);
          break;
        case 'removeHighLight':
          Work.removeHighLight();
          break;
        case 'highLightAgain':
          Work.highLightAgain(msg.data);
          break;
        case 'removeHighLightAgain':
          Work.removeHighLightAgain();
          break;
        case 'removeLocation':
          Work.removeLocation();
          break;
        case 'checkLocation':
          Work.checkLocation();
          break;
        case 'inputLocation':
          Work.inputLocation(msg.data);
          break;
        case 'clearControlSelection':
          Work.clearControlSelection();
          break;
        case 'highlightFeature':
          Work.highLightFeature(msg.data);
          break;
      }
    }
  }
});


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

let analysisTypeInfoWindow = 'layout';


function isNumber(str) {
  return !isNaN(parseFloat(str)) && isFinite(str);
}

function goto(data) {
  const { layerName, keyField, keyValue, LONGITUDE, LATITUDE, level, feature, values, analysisType } = data;
  if (LONGITUDE && LATITUDE && level) {
    const params = {
      center: { x: LONGITUDE, y: LATITUDE }, // 必填，定位点的经度、纬度
      level
    }
    TMap.goTo(params);

  } else if (feature) {
    const params = {
      features: [feature],
      factor: 2
    }
    TMap.goTo(params);

  } else if (layerName && [layerNames.approvalProject, layerNames.industrialZone].includes(layerName)) {
    Layer.clearFilter(layerNames.approvalProject);
    Layer.clearFilter(layerNames.industrialZone);
    Layer.setVisibility(layerNames.approvalProject, false);
    Layer.setVisibility(layerNames.industrialZone, false);
    if (keyField && keyValue) {
      analysisTypeInfoWindow = analysisType;
      let filter = keyField + "=" + keyValue + "";
      if (!isNumber(keyValue)) { // 是否可以转成数字
        filter = keyField + "='" + keyValue + "'";
      }
      const conditions = {
        where: filter,
      };
      const queryResult = Layer.query(layerName, conditions);
      if (queryResult && queryResult.length > 0) {
        Layer.setVisibility(layerName, true);
        const ft = queryResult[0];
        const params = {
          features: [ft],
          factor: 2
        }
        TMap.goTo(params);
        Layer.filter(layerName, conditions);
        // setTimeout(function () {
        //   Layer.showPopup(layerName, {
        //     feature: ft
        //   }, { ...TMap.getLayer(layerName).config.popup, ...{ xoffset: -200 } });
        // }, 500);
      }

    } else if (values) {
      let idsValue = [];
      values.forEach((ft) => {
        const keyValueFt = ft[keyField];
        if (!isNumber(keyValueFt)) { // 是否可以转成数字
          idsValue.push("'" + keyValueFt + "'");
        } else {
          idsValue.push(Number.parseInt(keyValueFt));
        }
      })
      let filter = keyField + " in (" + idsValue.join(',') + ")";
      const conditions = {
        where: filter,
      };
      const queryResult = Layer.query(layerName, conditions);
      if (queryResult && queryResult.length > 0) {
        Layer.setVisibility(layerName, true);
        const params = {
          features: queryResult,
          factor: 1.0
        }
        TMap.goTo(params);
        Layer.filter(layerName, conditions);
      }
    }
    else {
      Layer.setVisibility(layerName, false);
    }

  } else if (layerName && keyField && keyValue !== undefined) {
    const query = keyField + "='" + keyValue + "'";
    Layer.setData(layerNames.wfs, {
      params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
        CQL_FILTER: query,
        typeName: layerNames[layerName]
      },
      updateEnd: () => {
        const features = TMap.getLayer(layerNames.wfs).features;
        if (features && features.length > 0) {
          const ft = features[0];
          if (!Tool.isValidFeatureLongLat(ft)) {
            Work.projectFeatures(features);
          }

          Layer.setDataSource(layerNames.featurePolygon,
            {
              layer: {
                type: 'GeoJSON',
                data: {
                  "type": "FeatureCollection",
                  "features": features
                }
              }
            });
          Layer.setVisibility(layerNames.featurePolygon, true);
          const params = {
            features: features, // 必填，图层元素
            factor: 2, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
          }
          TMap.goTo(params);
        }
      }
    })

  }

}


Tool.subscribeEvent('child_loaded', function (evt) {

  debugger;
  Layer.registerEvent(layerNames.approvalProject, { // 环评审批项目
    'before-show-popup': (evt) => {
      const { popup } = evt;
      popup.content = popup.content.replace('${roomId}', customCode);
      popup.content = popup.content.replace('${socketUrl}', webSocketURL);
      popup.content = popup.content.replace('${analysisType}', analysisTypeInfoWindow);
    }
  })

  Layer.registerEvent(layerNames.industrialZone, { // 工业园
    'before-show-popup': (evt) => {
      const { popup } = evt;
      popup.content = popup.content.replace('${roomId}', customCode);
      popup.content = popup.content.replace('${socketUrl}', webSocketURL);
      popup.content = popup.content.replace('${analysisType}', analysisTypeInfoWindow);
    }
  })


  Layer.registerEvent(layerNames.drawPolygon, {
    click: function (e) {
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
  })
});

TMap.registerEvent({
  click: function (e) {
    if (!BufferManager.isEditing) {
      const mapPoint = e.mapPoint;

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
        Work.project(pointFeature);
      }

      const coords = pointFeature.geometry.coordinates;
      const cqlFilter = `INTERSECTS(the_geom,POINT(${coords[0]} ${coords[1]}))`;
      const controlLayer = TMap.getLayer(layerNames.control);
      if (controlLayer && controlLayer.visible) {
        Layer.setData(layerNames.controlFilter, {
          layer: {
            params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
              CQL_FILTER: cqlFilter
            }
          },
          updateEnd: () => {
            const layer = TMap.getLayer(layerNames.controlFilter)
            const features = layer.features;
            if (features.length > 0 && TMap.getLayer(layerNames.control_select).visible) {
              Layer.setVisibility(layerNames.control, false);
              Layer.setVisibility(layerNames.control_zoomLarge, false);
              const feature = features[0];
              if (!Tool.isValidFeatureLongLat(feature)) {
                Work.project(feature);
              }
              Work.zoomTo({
                layerName: 'control',
                keyField: 'UNIT_CODE',
                keyValue: feature.properties['UNIT_CODE']
              }, layerNames.highLightAgain);
              socketIO.sendMessage({
                type: 'showRightPanel',
                data: {
                  layerName: 'contorl',
                  feature: feature
                }
              })
            }
          }
        })
      }

      let strTypeName = '';
      layerNames.clickLayerNames.forEach((name) => {
        const clickLayer = TMap.getLayer(name);
        if (clickLayer && clickLayer.visible) {
          if (strTypeName) {
            strTypeName = strTypeName + ',' + name;
          } else {
            strTypeName = name;
          }
        }
      })
      if (strTypeName) {
        Layer.setData(layerNames.wfs, {
          layer: {
            params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
              CQL_FILTER: cqlFilter,
              typeName: strTypeName
            }
          },
          updateEnd: () => {
            const layer = TMap.getLayer(layerNames.wfs)
            const features = layer.features;
            if (features.length > 0) {
              const feature = features[0];
              if (!Tool.isValidFeatureLongLat(feature)) {
                Work.project(feature);
              }
              let layerName = layerNames.featurePolygon;
              if (['LineString', 'MultiLineString'].includes(feature.geometry.type)) {
                layerName = layerNames.featurePolyline;
              }
              Layer.setDataSource(layerName,
                {
                  layer: {
                    type: 'GeoJSON',
                    data: {
                      'type': 'FeatureCollection',
                      'features': [feature]
                    }
                  }
                });
              Layer.setVisibility(layerName, true);
            }
          }
        })
      }
    }
  }
})

//
// 地图上缓冲区输入框操作,使用条件：应用中添加  绘图点、绘图矩形、绘图多边形、缓冲区四个图层 
// 
const BufferManager = {

  bufferInputPointLongLat: null,//[113,22.3]
  currentRadius: CONSTANT_PARAMS.RADIUS,// 单位是米
  bufferInputLeft: null,
  bufferInputTop: null,
  createInput: true,
  bufferGeometryType: 'Polyline',// 'Point' | 'Polygon' 点进行缓冲区时是拖动的按钮,线和面进行缓冲区时是输入框的样式
  beforeBufferFeature: null,
  afterBufferFeature: null,
  isEditing: false,
  drawFeature: null,//进行完绘制操作并投影转换之后的要素 
  radiusInputHtmlParams: {
    divHtmlNonPoint: `
        <div id='radius' style="display: '';color:white; padding: 3px; background: rgb(0,0,255);width:75px;height:25px;z-index:9999;position:fixed;">
          <input type="text" title="回车确定修改" value=${CONSTANT_PARAMS.RADIUS} style='width:50px;border-radius:4px;border:0px;text-align:center;'/>
          米
        </div>`,
    divHtmlPoint: `
       <div id='radius' style="display: '';width:120px;z-index:9999;position:fixed;">
          <button id='dragBufferRadius' title="鼠标按下,拖动修改" style="width: 30px;height: 16px;text-align: center;line-height: 14px;background-color: #efefef;font-size: 13px;border-radius: 10px;margin-bottom: 3px;color: #5375cd;font-weight: 700;cursor: pointer;border:none;">&lt;&gt;</button>
          <input type="text" id="editable-distance" value=${CONSTANT_PARAMS.RADIUS} readonly style="display:none;padding: 4px 2px;width:70px;background-color: #fff;color: #000;border-radius: 5px;margin-left: 25px;font-size: 14px; box-shadow: none; outline: none;border:none;">
      </div>
    `,
    divNode: null
  },

  destory: () => {
    if (BufferManager.radiusInputHtmlParams.divNode) {
      BufferManager.radiusInputHtmlParams.divNode.parentNode.remove();
      BufferManager.radiusInputHtmlParams.divNode = null;
    }
  },
  init: () => {
    TMap.registerEvent({
      'pan-start': function (evt) {
        if (BufferManager.radiusInputHtmlParams.divNode && BufferManager.bufferInputPointLongLat) {
          BufferManager.bufferInputLeft = parseFloat(BufferManager.radiusInputHtmlParams.divNode.style.getPropertyValue('left').replace('px', ''));
          BufferManager.bufferInputTop = parseFloat(BufferManager.radiusInputHtmlParams.divNode.style.getPropertyValue('top').replace('px', ''));
        }
      },
      pan: function (evt) {
        if (BufferManager.radiusInputHtmlParams.divNode && BufferManager.bufferInputPointLongLat) {
          BufferManager.radiusInputHtmlParams.divNode.style.left = (BufferManager.bufferInputLeft + evt.delta.x) + 'px';
          BufferManager.radiusInputHtmlParams.divNode.style.top = (BufferManager.bufferInputTop + evt.delta.y) + 'px';
        }
      },
      'zoom-start': function (evt) {
        if (BufferManager.radiusInputHtmlParams.divNode && BufferManager.bufferInputPointLongLat) {
          BufferManager.radiusInputVisible(false);
          BufferManager.updateBufferInput(BufferManager.bufferInputPointLongLat[0], BufferManager.bufferInputPointLongLat[1]);
        }
      },
      'zoom-end': function (evt) {
        if (BufferManager.radiusInputHtmlParams.divNode && BufferManager.bufferInputPointLongLat) {
          BufferManager.radiusInputVisible(true);
          BufferManager.updateBufferInput(BufferManager.bufferInputPointLongLat[0], BufferManager.bufferInputPointLongLat[1]);
        }
      },
      'extent-change': function (evt) {
        if (evt.lod.level > 18) {
          TMap.setLevel(18);
        }
        if (BufferManager.radiusInputHtmlParams.divNode && BufferManager.bufferInputPointLongLat) {
          BufferManager.updateBufferInput(BufferManager.bufferInputPointLongLat[0], BufferManager.bufferInputPointLongLat[1]);
        }
      }
    })
  },
  // 设置输入框的可见性
  radiusInputVisible: (visible) => {
    if (BufferManager.createInput && !BufferManager.radiusInputHtmlParams.divNode) {
      const mapDiv = document.getElementById('map');
      const bufferContainDiv = document.createElement('DIV');
      bufferContainDiv.innerHTML = BufferManager.bufferGeometryType === 'Point' ? BufferManager.radiusInputHtmlParams.divHtmlPoint : BufferManager.radiusInputHtmlParams.divHtmlNonPoint;
      mapDiv.append(bufferContainDiv);
      BufferManager.radiusInputHtmlParams.divNode = document.getElementById('radius');
      if (BufferManager.bufferGeometryType === 'Point') {
        const dragButton = BufferManager.radiusInputHtmlParams.divNode.querySelector('#dragBufferRadius');
        const radiusInput = BufferManager.radiusInputHtmlParams.divNode.getElementsByTagName('input')[0];

        let isDragging = false;
        let offsetX, offsetY;
        let initialLeft;
        let initialTop;
        let radius = 0;
        let xMapStart = 0;
        let xMapCurrent = 0;

        // 鼠标按下时记录当前元素的位置以及鼠标位置
        dragButton.addEventListener('mousedown', (e) => {
          isDragging = true;
          radiusInput.style.display = '';
          initialLeft = parseInt(window.getComputedStyle(BufferManager.radiusInputHtmlParams.divNode).left);
          initialTop = parseInt(window.getComputedStyle(BufferManager.radiusInputHtmlParams.divNode).top);
          radius = BufferManager.currentRadius;
          radiusInput.value = radius + "米";
          xMapStart = TMap.toMap(initialLeft, initialTop).x;
          offsetX = e.clientX - dragButton.offsetLeft;
          offsetY = e.clientY - dragButton.offsetTop;
        });

        // 鼠标移动时如果正在拖拽则更新元素的位置
        document.addEventListener('mousemove', (e) => {
          if (!isDragging) return;
          const left = initialLeft + (e.clientX - offsetX);
          const top = initialTop + (e.clientY - offsetY);

          xMapCurrent = TMap.toMap(left, top).x;
          const rs = (radius + (xMapCurrent - xMapStart)).toFixed(2);

          radiusInput.value = rs + "米";
          BufferManager.currentRadius = parseFloat(rs);

          // 更新位置
          BufferManager.radiusInputHtmlParams.divNode.style.left = `${left}px`;
          BufferManager.radiusInputHtmlParams.divNode.style.top = `${top}px`;
          BufferManager.buffer(parseFloat(BufferManager.currentRadius));
        });

        // 鼠标释放时停止拖拽
        document.addEventListener('mouseup', () => {
          if (!isDragging) return;
          radiusInput.style.display = 'none';
          Work.search();
          socketIO.sendMessage({
            type: 'bufferDistance', // GIS=>前端：意向选址完之后，返回意向选址的geojson以及意向选址和管控单元之间的距离，以及意向选址和限制区各图层之间相交的情况
            data: {
              value: BufferManager.currentRadius,
            }
          })
          isDragging = false;
        });
      } else {
        const inputElement = BufferManager.radiusInputHtmlParams.divNode.getElementsByTagName('input')[0];
        inputElement.value = BufferManager.currentRadius;
        let enteredValue = null;
        inputElement.addEventListener('input', (event) => {
          enteredValue = event.target.value;
        });
        inputElement.addEventListener('keydown', (event) => {
          if (enteredValue != null && event.key === 'Enter') {
            BufferManager.currentRadius = parseFloat(inputElement.value);
            BufferManager.buffer(BufferManager.currentRadius);
            event.preventDefault(); // 阻止默认的回车事件，以防止表单提交或页面刷新
            enteredValue = null;
            Work.search();
            socketIO.sendMessage({
              type: 'bufferDistance', // GIS=>前端：意向选址完之后，返回意向选址的geojson以及意向选址和管控单元之间的距离，以及意向选址和限制区各图层之间相交的情况
              data: {
                value: BufferManager.currentRadius,
              }
            })
          }
        });
      }
    }
    if (BufferManager.radiusInputHtmlParams.divNode) {
      if (visible) {
        BufferManager.radiusInputHtmlParams.divNode.style.display = 'block';
      } else {
        BufferManager.radiusInputHtmlParams.divNode.style.display = 'none';
      }
    }
  },
  // 更新缓冲区输入框的位置
  updateBufferInput: (long, lat) => {
    if (BufferManager.createInput) {
      const screenPoint = TMap.toScreen(long, lat);
      BufferManager.radiusInputHtmlParams.divNode.style.left = screenPoint.x + 'px';
      BufferManager.radiusInputHtmlParams.divNode.style.top = screenPoint.y + 'px';
    }
  },
  //寻找面最右侧的点
  findRightmostPointInPolygon: (features) => {
    let rightmostPoint = null;

    features.forEach((feature) => {
      const coordinates = feature.geometry.coordinates;
      const geometryType = feature.geometry.type;
      coordinates.forEach((polygon) => {
        if (geometryType === 'Polygon') {
          polygon = [polygon]; // 将单个ring转换为一个ring数组
        }
        polygon.forEach((ring) => {
          ring.forEach((point) => {
            if (!rightmostPoint || point[0] > rightmostPoint[0]) {
              rightmostPoint = point;
            }
          });
        });
      });
    });

    return rightmostPoint;
  },
  buffer: (bufferRadius, isZoomTo) => {
    BufferManager.bufferGeometryType = BufferManager.beforeBufferFeature.geometry.type;
    BufferManager.radiusInputVisible(true);
    bufferRadius = bufferRadius ? bufferRadius : BufferManager.createInput ? parseFloat(BufferManager.currentRadius) : 500;
    BufferManager.afterBufferFeature = SpatialAnalysis.buffer(BufferManager.beforeBufferFeature, bufferRadius / 1000, {
      kilometers: 'kilometers'
    })[0]; // buffer方法返回的是数组，所以这里得取到feature对象
    const features = [BufferManager.afterBufferFeature];

    BufferManager.bufferInputPointLongLat = BufferManager.findRightmostPointInPolygon(features);
    BufferManager.updateBufferInput(BufferManager.bufferInputPointLongLat[0], BufferManager.bufferInputPointLongLat[1]);

    Layer.setDataSource(layerNames.bufferPolygon,
      {
        layer: {
          type: 'GeoJSON',
          data: {
            "type": "FeatureCollection",
            "features": JSON.parse(JSON.stringify(features))
          }
        }
      });
    Layer.setVisibility(layerNames.bufferPolygon, true);

    if (isZoomTo) {
      Work.zoomTo({
        feature: BufferManager.afterBufferFeature,
        isHighLight: false
      })
    }
  },
  draw: (data) => {
    BufferManager.clear();
    intersectLayers.forEach(e => {
      Layer.setVisibility(e, false);
    })
    BufferManager.isEditing = true;
    const drawType = data.drawType || 'point';
    const symbolStyle = TMap.getLayer(drawSymbolStyleEnum[drawType]);

    if (drawType === 'shp') {
      if (data.feature) {
        // 绘制添加的shp文件
        Layer.setDataSource(drawSymbolStyleEnum[drawType],
          {
            layer: {
              type: 'GeoJSON',
              data: {
                "type": "FeatureCollection",
                "features": data.feature.features
              }
            }
          });
        Layer.setVisibility(drawSymbolStyleEnum[drawType], true);
        let unionFeature = null;
        data.feature.features.forEach(e => {
          if (unionFeature) {
            unionFeature = SpatialAnalysis.union(e, unionFeature);
          } else {
            unionFeature = e;
          }
        })
        // TMap.goTo({
        //   features: data.feature.features
        // })
        drawEndSelect(unionFeature);
      }
    } else {
      Tool.draw({
        type: drawType,
        symbol: symbolStyle.config.renderer.rendererInfo.symbol,
        isAddToMap: false,
        drawEnd: (feature) => {
          drawEndSelect(feature);
        }
      })
    }

    function drawEndSelect(feature) {
      //BufferManager.radiusInputVisible(true);//如果绘制缓冲的功能单独使用时，这里取消注释
      //const bufferRadius = BufferManager.createInput ? parseFloat(BufferManager.radiusInputHtmlParams.divNode.getElementsByTagName('input')[0].value) : 500;

      // if (isProjWkid) {
      //   feature.geometry = Tool.proj4Geometry('+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs', // 102100转4326
      //     '+proj=longlat +datum=WGS84 +no_defs +type=crs', feature.geometry);
      // }
      if (!Tool.isValidFeatureLongLat(feature)) {
        Work.project(feature);
      }

      BufferManager.drawFeature = feature;
      BufferManager.beforeBufferFeature = feature;
      Work.select(BufferManager.drawFeature); // 如果绘制缓冲的功能单独使用时，这里注释掉
      //BufferManager.buffer(bufferRadius);//如果绘制缓冲的功能单独使用时，这里取消注释
      BufferManager.isEditing = false;
    }
  },
  clear: () => {
    Layer.clear(layerNames.drawPoint);
    Layer.clear(layerNames.drawLine);
    Layer.clear(layerNames.drawPolygon);
    Layer.clear(layerNames.bufferPolygon);
    Layer.clear(layerNames.featurePolyline);
    Layer.clear(layerNames.featurePolygon);
    BufferManager.destory();
  }
}

window.legendClickEvent = (...args) => {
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
function extractAndRemoveComparisonFilters(cqlFilter, removeConditions = []) {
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


const Work = {
  highLightFeature: function (data) {
    if (data) {
      let lyName = layerNames.env_feature;
      const typeName = data.TYPENAME;
      Layer.clear(layerNames.featurePolygon);
      Layer.clear(layerNames.featurePolyline);
      if (['4ab', '1_3'].includes(typeName)) {//噪声定位
        const ID = data.HJYSGKFQBM;
        let filter = 'ID=\'' + ID + '\'';
        lyName = typeName;
        let isIntersect = false;
        if (data.HJGKDYBM) {
          lyName = 'env_' + typeName;
          const HJGKDYBM = data.HJGKDYBM;
          filter = filter + ' and HJGKDYBM=\'' + HJGKDYBM + '\'';
        } else {
          if (typeName === '1_3') { // 因为4ab是线，接口不支持面和线求交集
            isIntersect = true;
          }
        }

        Work.gotoFeature(layerNames.wfs, { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
          CQL_FILTER: filter,
          propertyName: '',
          typeName: lyName
        }, isIntersect);
      } else { // 三线一单的其他要素定位：大气、水环境、土地、生态空间
        const HJYSGKFQBM = data.HJYSGKFQBM;
        let filter = 'HJYSGKFQBM=\'' + HJYSGKFQBM + '\'';
        let isIntersect = false;
        if (data.HJGKDYBM) {
          lyName = layerNames.env_feature;
          const HJGKDYBM = data.HJGKDYBM;
          filter = filter + ' and HJGKDYBM=\'' + HJGKDYBM + '\'';
        } else {
          isIntersect = true;
          lyName = layerNames.ecoZone;
        }

        Work.gotoFeature(lyName, { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
          CQL_FILTER: filter,
          propertyName: ''
        }, isIntersect);
      }
    }
  },
  gotoFeature: function (lyName, params, isIntersect) { // 定位到要素细类
    Layer.setData(lyName, {
      layer: {
        params: params
      },
      updateEnd: () => {
        let features = TMap.getLayer(lyName).features;
        let newFeatures = [];
        if (isIntersect) {
          for (const feature of features) {
            if (!Tool.isValidFeatureLongLat(feature)) {
              Work.project(feature);
            }

            const intersectPolygon = SpatialAnalysis.intersect(BufferManager.afterBufferFeature, feature);
            if (intersectPolygon) {
              newFeatures.push(intersectPolygon);
            }
          }
        } else {
          newFeatures = features;
        }
        if (newFeatures.length > 0) {
          const feature = newFeatures[0];
          let layerName = layerNames.featurePolygon;
          if (['LineString', 'MultiLineString'].includes(feature.geometry.type)) {
            layerName = layerNames.featurePolyline;
          }
          Layer.setDataSource(layerName,
            {
              layer: {
                type: 'GeoJSON',
                data: {
                  'type': 'FeatureCollection',
                  'features': newFeatures
                }
              }
            });
          Layer.setVisibility(layerName, true);
          const params = {
            features: newFeatures, // 必填，图层元素
            factor: 1.5, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
          }
          TMap.goTo(params);
        }
      }
    })
  },
  //用于判断生态空间和管控单元的交集，用于判定环境敏感区的空间范围判定中的是否涉及具体某个管控单元的一般生态空间及生态红线，因为一般生态空间分着计算的太慢，所以把一般生态空间合并后进行计算
  stkjJudge: function () {
    return new Promise((resolve, reject) => {
      try {
        const stkj_merge = TMap.getLayer(layerNames.special.ybstkj_merge).features[0];
        const redlineFeatures = TMap.getLayer(layerNames.special.redline).features;

        if (redlineFeatures && redlineFeatures.length > 0) {
          const ft = redlineFeatures[0];
          if (!Tool.isValidFeatureLongLat(ft)) {
            Work.projectFeatures(redlineFeatures);
          }
        }
        if (!Tool.isValidFeatureLongLat(stkj_merge)) {
          Work.project(stkj_merge);
        }

        const stkj = {
          redline: [],
          stkjControl: []
        }

        if (!BufferManager.afterBufferFeature) {
          debugger;
        }

        let intersectFeature = SpatialAnalysis.intersect(BufferManager.afterBufferFeature, stkj_merge);

        redlineFeatures.forEach(e => {
          if (SpatialAnalysis.isIntersect(BufferManager.afterBufferFeature, e)) {
            stkj.redline.push(e);
          }
        })

        if (intersectFeature) {
          const drawFeatureWKT = Work.stringify(intersectFeature.geometry);
          const cqlFilter = `INTERSECTS(the_geom,${drawFeatureWKT})`;

          Layer.setData(layerNames.controlFilter, {
            layer: {
              params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
                CQL_FILTER: cqlFilter
              },
              request: {
                type: 'post'
              }
            },
            updateEnd: () => {
              const controlFeatures = TMap.getLayer(layerNames.controlFilter).features;
              if (controlFeatures.length > 0) {
                stkj.stkjControl = controlFeatures;
              }
              resolve(stkj);
            }
          })
        } else {
          resolve(stkj);
        }

      } catch (e) {
        reject(e);
      }
    })

  },
  project(feature, isConvert2LatLong = true, targetProj4) {
    const geometry = feature.geometry;
    let projectProj4 = '+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs';

    // const projectProj4='+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs';// 佛山底图坐标系
    const wgs84Proj4 = '+proj=longlat +datum=WGS84 +no_defs +type=crs';
    if (isConvert2LatLong) {
      feature.geometry = Tool.proj4Geometry(projectProj4, wgs84Proj4, geometry);
    } else {
      if (targetProj4) {
        projectProj4 = targetProj4;
      }
      feature.geometry = Tool.proj4Geometry(wgs84Proj4, projectProj4, geometry);
    }
  }
  , projectFeatures(features, isConvert2LatLong = true, targetProj4) {
    features.forEach(feature => {
      Work.project(feature, isConvert2LatLong, targetProj4);
    })
  },
  clearControlSelection: function () {
    //Control.goToHomeExtent();
    Layer.clear(layerNames.highLightAgain);
    Layer.clear(layerNames.drawPolygon);
    Layer.setVisibility(layerNames.drawPolygon, false);
    Layer.clear(layerNames.featurePolygon);
    Layer.setVisibility(layerNames.featurePolygon, false);
    Layer.clear(layerNames.featurePolyline);
    Layer.setVisibility(layerNames.featurePolyline, false);
    Layer.setVisibility(layerNames.control, true);
    Layer.setVisibility(layerNames.control_zoomLarge, true);
  },
  /**
   * 将geojson的geometry转成WKT
   */
  stringify: function (geometryData) {
    if (geometryData.type === "Point") {
      return `POINT (${geometryData.coordinates.join(' ')})`;
    } else if (geometryData.type === "LineString") {
      const points = geometryData.coordinates.map(coord => coord.join(' '));
      return `LINESTRING (${points.join(', ')})`;
    } else if (geometryData.type === "MultiLineString") {
      const lines = geometryData.coordinates.map(line => `(${line.map(coord => coord.join(' ')).join(', ')})`);
      return `MULTILINESTRING (${lines.join(', ')})`;
    } else if (geometryData.type === "Polygon") {
      const rings = geometryData.coordinates.map(ring => `(${ring.map(coord => coord.join(' ')).join(', ')})`);
      return `POLYGON (${rings.join(', ')})`;
    } else if (geometryData.type === "MultiPolygon") {
      const polygons = geometryData.coordinates.map(polygon => {
        const rings = polygon.map(ring => `(${ring.map(coord => coord.join(' ')).join(', ')})`);
        return `(${rings.join(', ')})`;
      });
      return `MULTIPOLYGON (${polygons.join(', ')})`;
    }
    return '';
  },
  checkLocation: function () {
    const count = TMap.getLayer(layerNames.drawLine).features.length +
      TMap.getLayer(layerNames.drawPoint).features.length +
      TMap.getLayer(layerNames.drawPolygon).features.length;
    socketIO.sendMessage({
      type: 'isExistLocation', // GIS=>前端 ： 敏感区与周边缓冲之后的判断，并添加了意向选址与敏感区相交的元素的距离；
      data: {
        value: !!count
      }
    })
  },
  inputLocation: function (data) {
    const { lon, lat } = data;
    const feature = {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [Number(lon), Number(lat)]
      },
      "properties": {
      }
    }
    BufferManager.drawFeature = feature;
    BufferManager.beforeBufferFeature = feature;
    Work.select(BufferManager.drawFeature); // 如果绘制缓冲的功能单独使用时，这里注释掉
    //BufferManager.buffer(bufferRadius);//如果绘制缓冲的功能单独使用时，这里取消注释
    BufferManager.isEditing = false;
  },
  removeHighLight: function () {
    Layer.clear(layerNames.highLight);
  },
  removeHighLightAgain: function () {
    Layer.clear(layerNames.highLightAgain);
  },
  removeLocation: function () {
    BufferManager.clear();
    intersectLayers.forEach(e => {
      Layer.setVisibility(e, false);
    })
    intersectLayers = [];
  },
  highLightAgain: function (data) {
    data.isZoomTo = false;
    Work.zoomTo(data, layerNames.highLightAgain);
  },
  setCenter: function (feature) {
    const center = turf.center(feature).geometry.coordinates;
    const params = {
      center: {
        x: center[0],
        y: center[1]
      }
    }
    TMap.goTo(params);

  },
  zoomTo: function (data, highlightLayerName) {
    highlightLayerName = highlightLayerName ? highlightLayerName : layerNames.highLight;
    const layerLabel = data.layerName + 'Filter';
    const isZoomTo = data.isZoomTo === undefined ? true : data.isZoomTo;
    const isHighLight = data.isHighLight === undefined ? true : data.isHighLight;
    const layerName = layerNames[layerLabel];
    let cqlFilter = '';
    if (layerName) {
      const keyValue = data['keyValue'];
      if (typeof keyValue === 'string') {
        cqlFilter = data['keyField'] + "='" + keyValue + "'";
      } else {
        cqlFilter = data['keyField'] + " in ('" + keyValue.join("','") + "')";
      }
      Layer.setData(layerName, {
        layer: {
          params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
            CQL_FILTER: cqlFilter
          }
        },
        updateEnd: () => {
          const features = TMap.getLayer(layerName).features;

          if (isZoomTo) {
            const params = {
              features: features, // 必填，图层元素
              factor: 1.5, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
            }
            TMap.goTo(params);
          }

          if (layerName === layerNames.buildingFilter && features.length > 0) { // 建筑物搜索定位
            BufferManager.beforeBufferFeature = features[0];
            if (isHighLight) {
              Work.drawLocation();
            }
          } else if (layerName === layerNames.controlFilter && features.length > 0) {
            if (isHighLight) {
              if (highlightLayerName === layerNames.highLightAgain) {
                Work.setCenter(features[0]);
              }
              Layer.setDataSource(highlightLayerName,
                {
                  layer: {
                    type: 'GeoJSON',
                    data: {
                      "type": "FeatureCollection",
                      "features": features
                    }
                  }
                });
            }
          }
        }
      });
    } else if (data.feature) {
      const params = {
        features: [data.feature], // 必填，图层元素
        factor: 3, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
      }
      TMap.goTo(params);
    }
  },
  /**
   * 敏感区查询
   * 查询的区域为BufferManager.afterBufferFeature,缓冲之后的区域
   * 被查询的图层为layerNames中的sensitive对象
   */
  search: () => {
    const drawFeatureWKT = Work.stringify(BufferManager.afterBufferFeature.geometry);
    const cqlFilter = `INTERSECTS(the_geom,${drawFeatureWKT})`;
    Promise.all([Work.searchOneType('sensitive', BufferManager.afterBufferFeature, { isCalDisLocationAndIntersection: true }), Work.stkjJudge(),
    new Promise((resolve, reject) => {
      Layer.setData(layerNames.ecoZone, {
        layer: {
          params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
            CQL_FILTER: cqlFilter,
            propertyName: 'YSXL,NAME,HJYSGKFQBM'
          }
        },
        updateEnd: () => {
          const features = TMap.getLayer(layerNames.ecoZone).features;
          resolve(features);
        }
      });
    }), new Promise((resolve, reject) => {
      Layer.setData(layerNames.wfs, {
        layer: {
          params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
            CQL_FILTER: cqlFilter,
            propertyName: 'ID,NAME,type',
            typeName: '4ab,1_3'
          }
        },
        updateEnd: () => {
          const features = TMap.getLayer(layerNames.wfs).features;
          resolve(features);
        }
      });
    })
    ]).then((data) => {
      if (data[0].length > 0) {
        data[0].forEach(layerInfo => {
          const layerName = layerInfo.layerName;
          intersectLayers.push(layerName);
          Layer.setVisibility(layerName, true);
        })
      }

      let ecoQueryResult = Work.formatFeature(data[2]);
      const voice = Work.formatFeature(data[3]);
      ecoQueryResult = { ...ecoQueryResult, ...voice };

      socketIO.sendMessage({
        type: 'identifySensitiveAreas', // GIS=>前端 ： 敏感区与周边缓冲之后的判断，并添加了意向选址与敏感区相交的元素的距离；
        data: {
          value: data[0],
          stkj: data[1] || {
            redline: [],
            stkjControl: []
          },
          eco: ecoQueryResult
        }
      })
    })
  },
  /**
   * options.isCalDisLocationAndIntersection 默认false，是否计算意向选址和相交图层中的要素的距离
   */
  searchOneType: (typeName, intersectFeature, options = { isCalDisLocationAndIntersection: false }) => {
    const typeContent = layerNames[typeName];
    const locationPromise = new Promise((resolve, reject) => {
      const projBeforeBufferFeature = { ...BufferManager.beforeBufferFeature };
      if (Tool.isValidFeatureLongLat(projBeforeBufferFeature)) {
        Work.project(projBeforeBufferFeature, false, '+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs'); // 坐标转换之后，求距离，误差更小
      }

      resolve(projBeforeBufferFeature);
    });
    const promiseAll = [];
    promiseAll.push(locationPromise);
    for (const key in typeContent) {
      if (typeContent.hasOwnProperty(key)) {
        const layerName = typeContent[key];
        const drawFeatureWKT = Work.stringify(intersectFeature.geometry);
        const cqlFilter = `INTERSECTS(the_geom,${drawFeatureWKT})`;
        let p = new Promise((resolve, reject) => {
          Layer.setData(layerName, {
            layer: {
              params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
                CQL_FILTER: cqlFilter
              }
            },
            updateEnd: () => {
              const l = TMap.getLayer(layerName);
              const features = l.features;
              const projFeatures = JSON.parse(JSON.stringify(features));
              Work.projectFeatures(projFeatures, false, '+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs');
              resolve({
                layerName,
                features: projFeatures,
                features4326: features
              })
            }
          });
        })
        promiseAll.push(p);
      }
    }
    return new Promise((resolve, reject) => {
      Promise.all(promiseAll).then((data) => {
        const locationFeature = data[0];
        const layerAndLocationDis = [];
        for (let i = 1, len = data.length; i < len; i++) {
          const layer = data[i];
          const layerName = layer['layerName'];
          const features = layer['features'];
          const feature4326 = layer['features4326'];
          const layerInfo = {
            layerName,
            features: []
          };
          if (options.isCalDisLocationAndIntersection) {
            for (let index = 0, len = features.length; index < len; index++) {
              const feature = features[index];
              const distance = SpatialAnalysis.minDistance(locationFeature.geometry, feature.geometry);
              layerInfo.features.push({
                distance,
                feature: feature4326[index]
              })
            }
          } else {
            layerInfo.features = feature4326;
          }
          if (features.length > 0) {
            layerAndLocationDis.push(layerInfo);
          }
        }
        resolve(layerAndLocationDis);
      })
    })
  },
  /**
   * 根据绘制的区域进行选择，如果是点，则与建筑物图层求交集，相交的建筑物即为意向的选址；如果是线或者面，则几何图形即为意向的选址；
   */
  select: (drawFeature) => {
    if (drawFeature.geometry.type === 'Point') {
      // 根据BufferManager.drawFeature 去选择建筑物，将结果赋值给BufferManager.beforeBufferFeature
      const drawFeatureWKT = Work.stringify(drawFeature.geometry);
      const cqlFilter = `INTERSECTS(the_geom,${drawFeatureWKT})`;
      Layer.setData(layerNames.buildingFilter, {
        layer: {
          params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
            CQL_FILTER: cqlFilter
          }
        },
        updateEnd: () => {
          const features = TMap.getLayer(layerNames.buildingFilter).features;

          const filterFeature = features[0];

          if (filterFeature) {

            if (!Tool.isValidFeatureLongLat(filterFeature)) {
              Work.project(filterFeature);
            }
            BufferManager.beforeBufferFeature = filterFeature;
          } else {
            BufferManager.beforeBufferFeature = drawFeature;
          }
          Work.drawLocation();
        }
      });
    } else {
      let layerName = layerNames.drawLine;
      if (['Polygon', 'MultiPolygon'].includes(drawFeature.geometry.type)) {
        layerName = layerNames.drawPolygon;
      }
      BufferManager.beforeBufferFeature = drawFeature;
      // 绘制线和面时，不和建筑物求相交，直接用绘制的图形即可
      Work.drawLocation();
    }
  },
  drawLocation: () => {
    let layerName = layerNames.drawPolygon;
    if (BufferManager.beforeBufferFeature.geometry.type === 'Point') {
      layerName = layerNames.drawPoint;
    } else if (['LineString', 'MultiLineString'].includes(BufferManager.beforeBufferFeature.geometry.type)) {
      layerName = layerNames.drawLine;
    }
    Layer.setDataSource(layerName,
      {
        layer: {
          type: 'GeoJSON',
          data: {
            "type": "FeatureCollection",
            "features": [JSON.parse(JSON.stringify(BufferManager.beforeBufferFeature))]
          }
        }
      });
    Layer.setVisibility(layerName, true);
    Work.calDistanceBetweenControlAndLocation();
  }
  ,
  calDistanceBetweenControlAndLocation: () => { // 计算控制单元与意向选址(beforeBufferFeature)之间的距离
    // const locationPromise = new Promise((resolve, reject) => {
    //   const projBeforeBufferFeature = { ...BufferManager.beforeBufferFeature };
    //   projBeforeBufferFeature.geometry = Tool.proj4Geometry('+proj=longlat +datum=WGS84 +no_defs +type=crs', // 4326转32649(WGS 84 / UTM zone 49N)，深圳那块求距离误差最小
    //     '+proj=utm +zone=49 +datum=WGS84 +units=m +no_defs +type=crs', projBeforeBufferFeature.geometry);
    //   resolve(projBeforeBufferFeature);
    // });
    // Layer.setData(layerNames.controlFilter, {
    //   layer: {
    //     params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
    //       CQL_FILTER: ''
    //     }
    //   },
    // updateEnd: () => {
    // const controlLocationDistance = []
    // const features = TMap.getLayer(layerNames.controlFilter).features;
    // const controlPromise = new Promise((resolve, reject) => {
    //   const projFeatures = [];
    //   features.forEach((feature) => {
    //     const projFeature = { ...feature };
    //     projFeature.geometry = Tool.proj4Geometry('+proj=longlat +datum=WGS84 +no_defs +type=crs', // 4326转32649(WGS 84 / UTM zone 49N)，深圳那块求距离误差最小
    //       '+proj=utm +zone=49 +datum=WGS84 +units=m +no_defs +type=crs', feature.geometry);
    //     projFeatures.push(projFeature);
    //   })
    //   resolve(projFeatures);
    // });

    const wpsXML = `<?xml version="1.0" encoding="UTF-8"?><wps:Execute version="1.0.0" service="WPS" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.opengis.net/wps/1.0.0" xmlns:wfs="http://www.opengis.net/wfs" xmlns:wps="http://www.opengis.net/wps/1.0.0" xmlns:ows="http://www.opengis.net/ows/1.1" xmlns:gml="http://www.opengis.net/gml" xmlns:ogc="http://www.opengis.net/ogc" xmlns:wcs="http://www.opengis.net/wcs/1.1.1" xmlns:xlink="http://www.w3.org/1999/xlink" xsi:schemaLocation="http://www.opengis.net/wps/1.0.0 http://schemas.opengis.net/wps/1.0.0/wpsAll.xsd">
                                          <ows:Identifier>gs:Distance</ows:Identifier>
                                          <wps:DataInputs>
                                            <wps:Input>
                                              <ows:Identifier>features</ows:Identifier>
                                              <wps:Reference mimeType="text/xml" xlink:href="http://geoserver/wfs" method="POST">
                                                <wps:Body>
                                                  <wfs:GetFeature service="WFS" version="1.0.0" outputFormat="GML2" xmlns:ns="/geoserver/foshan">
                                                    <wfs:Query typeName="foshan:环境管控单元"/>
                                                  </wfs:GetFeature>
                                                </wps:Body>
                                              </wps:Reference>
                                            </wps:Input>
                                            <wps:Input>
                                              <ows:Identifier>geoJsonPoint</ows:Identifier>
                                              <wps:Data>
                                                <wps:LiteralData>${JSON.stringify(BufferManager.beforeBufferFeature.geometry)}</wps:LiteralData>
                                              </wps:Data>
                                            </wps:Input>
                                            <wps:Input>
                                              <ows:Identifier>sourceProj4</ows:Identifier>
                                              <wps:Data>
                                                <wps:LiteralData>EPSG:4326</wps:LiteralData>
                                              </wps:Data>
                                            </wps:Input>
                                            <wps:Input>
                                              <ows:Identifier>targetProj4</ows:Identifier>
                                              <wps:Data>
                                                <wps:LiteralData>EPSG:32649</wps:LiteralData>
                                              </wps:Data>
                                            </wps:Input>
                                            <wps:Input>
                                              <ows:Identifier>outputField</ows:Identifier>
                                              <wps:Data>
                                                <wps:LiteralData>UNIT_CODE,REMARKS,HJGKDYMC</wps:LiteralData>
                                              </wps:Data>
                                            </wps:Input>
                                          </wps:DataInputs>
                                          <wps:ResponseForm>
                                            <wps:RawDataOutput>
                                              <ows:Identifier>result</ows:Identifier>
                                            </wps:RawDataOutput>
                                          </wps:ResponseForm>
                                        </wps:Execute>
        `;

    const distancePromise = new Promise((resolve, reject) => {
      Tool.ajax({
        url: '/geoserver/ows',
        type: 'POST',
        contentType: "application/json",
        data: 'json',
        data: wpsXML,
        success: function (data) {
          resolve(data);
        }
      })
    });

    const allPromise = [distancePromise, Work.searchOneType('restrict', BufferManager.beforeBufferFeature)];
    const locationFeatureWKT = Work.stringify(BufferManager.beforeBufferFeature.geometry);
    const cqlFilter = `INTERSECTS(the_geom,${locationFeatureWKT})`;

    if (isAdmin) {
      allPromise.push(new Promise((resolve, reject) => {
        Layer.setData(layerNames.land, {
          layer: {
            params: { // 这里设置的 key 必须是在添加图层时在 dataSource -> params 中已经声明过的，否则将视为无效参数
              CQL_FILTER: cqlFilter
            }
          },
          updateEnd: () => {
            const features = TMap.getLayer(layerNames.land).features;
            resolve(features);
          }
        });
      }))
    }

    Promise.all(allPromise).then((data) => {
      const controlLocationDistance = data[0];

      controlLocationDistance.sort((a, b) => a.distance - b.distance);
      if (!BufferManager.beforeBufferFeature.properties) {
        BufferManager.beforeBufferFeature.properties = {};
      }
      if (isAdmin) { // 管理端会去查土地利用，然后赋值给意向选址
        const landFeatures = data[2];
        if (landFeatures && landFeatures.length > 0) {
          const fs = Array.from(new Map(landFeatures.map(feature => [feature.properties.DLBM, feature])).values());
          const resultArray = fs.map(item => `${item.properties.DLMC},${item.properties.DLBM}`);

          const resultDLMC = resultArray.map(item => item.split(',')[0]).join(',');
          const resultDLBM = resultArray.map(item => item.split(',')[1]).join(',');
          BufferManager.beforeBufferFeature.properties.DLMC = resultDLMC;
          BufferManager.beforeBufferFeature.properties.DLBM = resultDLBM;
        }
      }

      const center = turf.center(BufferManager.beforeBufferFeature).geometry.coordinates;
      BufferManager.beforeBufferFeature.properties.INSIDE_X = center[0];
      BufferManager.beforeBufferFeature.properties.INSIDE_Y = center[1];
      socketIO.sendMessage({
        type: 'distanceBetweenControlAndLocation', // GIS=>前端：意向选址完之后，返回意向选址的geojson以及意向选址和管控单元之间的距离，以及意向选址和限制区各图层之间相交的情况
        data: {
          value: controlLocationDistance,
          restrict: data[1],
          location: BufferManager.beforeBufferFeature
        }
      })

    })
    //   }
    // });
  },
  formatFeature: function (features) {
    const ecoQueryResult = {};
    if (features && features.length > 0) {
      let nextLyName = null;
      let nextLyKey = null;
      let lyContent = [];
      for (let i = 0, len = features.length; i < len; i++) {
        const ecoFeature = features[i];
        const id = ecoFeature.id;
        const lyName = id.split('.')[0];
        if (nextLyName === lyName) {
          lyContent.push(ecoFeature);
        } else {
          if (nextLyKey) {
            ecoQueryResult[nextLyKey] = lyContent;
          }

          const ecoFilter = layerNames.ecoZoneChildren.filter(e => e.value === lyName)[0];
          nextLyKey = ecoFilter.key;
          nextLyName = ecoFilter.value;
          lyContent = [];
          lyContent.push(ecoFeature);
        }
      }
      if (nextLyKey) {
        ecoQueryResult[nextLyKey] = lyContent;
      }
    }
    return ecoQueryResult;
  }
}

BufferManager.init();

// 初始向应用中的组件发送当前应用的场景标识
Tool.publishEvent(EVENT_NAMES.UPDATE_INTERNAL_GLOBAL_PARAMS, addInfoSceneTag({
  sceneName: CONSTANT_PARAMS.SCENE_NAME
}));

/**
 * 向消息内容中添加场景唯一标识的标签
 * @param {Object} messageContent 消息的内容
 * @returns {Object}
 */
function addInfoSceneTag(messageContent) {
  if (Tool.isObject(messageContent)) {
    messageContent.tag = CONSTANT_PARAMS.SCENE_NAME;
  }
  return messageContent;
}

Tool.subscribeEvent('scene-destroy', (options) => {
  if (options.name === CONSTANT_PARAMS.SCENE_NAME) {
    TMap.setPopupMultiple(multi);
    if (socketIO) {
      socketIO.close();
      // 执行其他场景销毁操作
    }
  }
})



// 化场景整合相关
const sceneIntegration = window.SceneIntegration({
  customConfigsProcess: (configs) => {
    //if (isAdmin) {
    const layers = configs.layerManager.layers;
    layers.filter(item => LayerNotShowInLayerList.manage.includes(item.name)).forEach(item => item.showInLayerList = false);
    //} else {
    // configs.layerManager.layers = configs.layerManager.layers.filter(item => !LayerDelete.enterprise.includes(item.name));
    //}
  },
});
const mainOptions = {
  curScene: '',
  location: {
    code: '选址和行业分析',
    url: '/mapgo5.0/preview.html?appID=bf3906c978954aa3b784e2a4bf34a3ff&appType=2D&appName=行业和选址分析'
  }
};
/**
 * 场景数据
 */
function switchScene(sceneData) {
  let sceneCode = sceneData.code;
  let sceneUrl = sceneData.url;
  let sceneOption = {
    init: {
      name: sceneCode,
      url: sceneUrl
    }
  }
  //切换场景
  sceneIntegration.addProcessCommand(sceneOption);
  //记录当前场景
  mainOptions.curScene = sceneCode;
}
switchScene(mainOptions.location);