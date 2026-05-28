//@ sourceURL=综合查询-面.js

// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'

// socket 的地址
const socketUrl = windowUrlParams['socketUrl'] || 'https://stfs.sthj.fs.gdgov.cn/lowcode'

// 连接 socket（连接 socket IO 的例子）
const socketInstance = Tool.initSocket({
  type: 'socketIO',
  customCode: wsRoomId,
  webSocketURL: socketUrl,
  receiveCallback: receivedSocketMsgCallback,
  callback: () => {
  },
})

// 注册地图点击事件，用于拾取综合查询面图层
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
                /* if (lyName === '水环境控制单元') {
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
                } */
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
