//@ sourceURL=地下水-模拟预警.js

Control.addWidget({
  uri: 'widgets/MapSwitcherImages/Widget',
  position: {
    left: 15,
    bottom: 150,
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


// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'

const layerNames = {
  enterprise: "enterprise",
  waterStation: "waterStation",
  analysisPoint: "analysisPoint",
  contourLine: "contourLine",
  contourMap: "contourMap",
  yjdw: "yjdw"

}

// 粒子追踪点位接口
const pointUrl = "https://stfs.sthj.fs.gdgov.cn/service/serviceinterface/search/run.action?interfaceId=5b9eade43951fdbade50b906635a200b&token=dcp&imitateId="


// socket 的地址
const socketUrl =
  windowUrlParams['socketUrl'] || 'https://stfs.sthj.fs.gdgov.cn/lowcode'



// 连接 socket（连接 socket IO 的例子）
const socketInstance = Tool.initSocket({
  type: 'socketIO',
  customCode: wsRoomId,
  webSocketURL: socketUrl,
  receiveCallback: receivedSocketMsgCallback,
  callback: () => {
  },
})

let isPick = false;

TMap.loaded(function () {
  //先隐藏或清除残留图层信息
  clearLayer();
  socketInstance.sendMessage({
    type: 'mapLoaded',
  })
});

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
      case 'pickUp':
        isPick = true;
        break;

      case 'setData':
        setData(msg.data.params);
        break;

      case "analysis":
        analysis(msg.data);
        break;

      case "startChoose":
        startChoose();
        break;

      case "endChoose":
        endChoose();
        break;

      case "showPoint":
        // 创建新对象并填充数据
        let pointFeatures = {
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: [parseFloat(msg.data.LONGITUDE), parseFloat(msg.data.LATITUDE)]
          },
          properties: {
            "pointName": msg.data.PARTICLE_NAME
          }
        };
        if (msg.data.PKID) {
          addPointLayer(msg.data.PKID, pointFeatures);
        }
        break;

      case "deletePoint":
        if (msg.data.PKID) {
          let arr = msg.data.PKID.split(",");
          // 遍历删除点位图层
          arr.forEach(function (item) {
            TMap.removeLayer(item);
          });
        }
        break;

      case "loadedPoint":
        loadedPoint(msg.data);
        break;

    }
  }
}


Layer.registerEvent(layerNames.yjdw, {
  click: function (e) {
    // 图层点击的处理逻辑
    console.log(e);
    console.log('row===' + e.feature.properties.row);
    console.log('col===' + e.feature.properties.col);
    let row = e.feature.properties.row;
    let col = e.feature.properties.col;
    socketInstance.sendMessage({
      type: 'startPoint',
      data: {
        row: row,
        col: col
      }
    });
  },
});

//隐藏或清除残留图层信息
function clearLayer() {
  //隐藏等值线&等值图&选点图层
  Layer.setVisibility(layerNames.contourLine, false);
  Layer.setVisibility(layerNames.contourMap, false);
  Layer.setVisibility(layerNames.yjdw, false);
  //清除粒子追踪图层
  const xhr = new XMLHttpRequest();
  xhr.open("GET", pointUrl, false); // 第三个参数设置为false表示同步
  try {
    xhr.send();
    if (xhr.status === 200) {
      // 遍历原始数据中的每一个元素
      JSON.parse(xhr.responseText).data.forEach(item => {
        //清除点位
        TMap.removeLayer(item.PKID);
      });
    } else {
      console.error("粒子追踪点位接口请求出现错误!");
    }
  } catch (error) {
    console.error(error);
  }
}

function startChoose() {
  Layer.setVisibility(layerNames.yjdw, true);
  // let params = {
  //   center: {
  //      x: 704492.6799,
  //      y: 2558681.3059
  //   },
  //   layerName: layerNames.yjdw,
  //   factor: 5
  // }
  let params = {
    center: {
      x: 113.043945,
      y: 23.127608
    },
    factor: 5
  }
  TMap.goTo(params);
}

function endChoose() {
  Layer.setVisibility(layerNames.yjdw, false);
  Control.setHomeExtent(params.extent);
}

function analysis(data) {
  console.log(data);
  console.log(data.lineFileName);
  console.log(data.surfaceFileName);
  Layer.setVisibility(layerNames.contourLine, true);
  Layer.setData(layerNames.contourLine, {
    layer: {
      params: {
        lineFileName: data.lineFileName
      }
    },
    success: function () {
      const features = TMap.getLayer(layerNames.waterStation).features;
    }
  });

  Layer.setVisibility(layerNames.contourMap, true);
  Layer.setData(layerNames.contourMap, {
    layer: {
      params: {
        surfaceFileName: data.surfaceFileName
      }
    },
    success: function () {
      const features = TMap.getLayer(layerNames.waterStation).features;
    }
  });
}

function setData(params) {
  Layer.setData(layerNames.waterStation, {
    layer: {
      params
    },
    success: function () {
      const features = TMap.getLayer(layerNames.waterStation).features;
      let params = {
        features: features, // 必填，图层元素
        factor: 1, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
      }
      if (features.length === 1) {
        const coords = features[0].geometry.coordinates;
        params = {
          center: { x: coords[0], y: coords[1] }, // 必填，定位点的经度、纬度
          level: 15, // 可选，地图级别（和 factor 二选一）
        }
      }
      TMap.goTo(params);
    }
  });
}

TMap.registerEvent({
  click: function (evt) {
    if (isPick) {
      const mapPoint = evt.mapPoint;
      const feature = {
        "type": "Feature",
        "geometry": {
          "type": "Point",
          "coordinates": [mapPoint.x, mapPoint.y]
        },
        "properties": {

        }
      };
      //project2000113ToWGS84(feature);
      project(feature);

      const coords = feature.geometry.coordinates;
      console.log("coords====" + coords);
      socketInstance.sendMessage({
        type: 'pickUpResult',
        data: {
          x: coords[0],
          y: coords[1]
        }
      });
      isPick = false;
    }
  }
}, function (handles) {
});


function project(feature) {
  const geometry = feature.geometry;
  feature.geometry = Tool.proj4Geometry('+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs',
    '+proj=longlat +datum=WGS84 +no_defs +type=crs',
    geometry);
  /*feature.geometry = Tool.proj4Geometry('+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs',
    '+proj=longlat +datum=WGS84 +no_defs +type=crs',
    geometry);*/  // 佛山现场坐标系 2000113
}


function project2000113ToWGS84(feature) {
  const geometry = feature.geometry;
  /*feature.geometry = Tool.proj4Geometry('+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs',
    '+proj=longlat +datum=WGS84 +no_defs +type=crs',
    geometry);*/
  feature.geometry = Tool.proj4Geometry('+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs',
    '+proj=longlat +datum=WGS84 +no_defs +type=crs',
    geometry);  // 佛山现场坐标系 2000113
}

function projectWGS84To2000113(feature) {
  const geometry = feature.geometry;
  /*feature.geometry = Tool.proj4Geometry('+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs',
    '+proj=longlat +datum=WGS84 +no_defs +type=crs',
    geometry);*/
  feature.geometry = Tool.proj4Geometry('+proj=longlat +datum=WGS84 +no_defs +type=crs',
    '+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs',
    geometry);
}

function addIDWLayer() {
  const pointDataSource = {
    type: 'GeoJSON',
    data: {
      "type": "FeatureCollection", "features": [
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695115.3552999999, 2566663.5293000005] }, "properties": { "OBJECTID": 1, "value": 0.02 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695022.7510000002, 2566364.5494999997] }, "properties": { "OBJECTID": 2, "value": 0.03 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695136.5219999999, 2566544.466499999] }, "properties": { "OBJECTID": 3, "value": 0.018 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [694842.8339, 2566568.279100001] }, "properties": { "OBJECTID": 4, "value": 0.2 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695456.6684999997, 2566287.8202] }, "properties": { "OBJECTID": 5, "value": 0.4 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695543.9812000003, 2566705.8627000004] }, "properties": { "OBJECTID": 6, "value": 0.6 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695340.2516000001, 2566777.3003000002] }, "properties": { "OBJECTID": 7, "value": 0.5 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695557.2104000002, 2566510.0705999993] }, "properties": { "OBJECTID": 8, "value": 0.435 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695184.1470999997, 2566205.7992000002] }, "properties": { "OBJECTID": 9, "value": 0.145 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [695416.9808999998, 2566081.4448000006] }, "properties": { "OBJECTID": 10, "value": 0.168 } },
        { "type": "Feature", "geometry": { "type": "Point", "coordinates": [694853.4172999999, 2566216.3825000003] }, "properties": { "OBJECTID": 11, "value": 0.345 } }
      ]
    }
  }

  const border = {
    type: "GeoJSON",
    data: {
      type: "FeatureCollection", features: [
        {
          "type": "Feature",
          "properties": {},
          "geometry": {
            "coordinates": [
              [
                [
                  694031.8844,
                  2565457.6658
                ],
                [
                  694031.8844,
                  2567273.3951
                ],
                [
                  696480.8739,
                  2567273.3951
                ],
                [
                  696480.8739,
                  2565457.6658
                ],
                [
                  694031.8844,
                  2565457.6658
                ]
              ]
            ],
            "type": "Polygon"
          }
        }
      ]
    }
  }

  const layerConfig = {
    id: 'idw',
    type: 'IDWLayer',
    visible: true,
    opacity: 0.65,
    dataSource: pointDataSource,
    border: border,
    renderer: {
      type: 'gradient',
      field: "value",
      cellSize: 10,
      colorRamp: [
        [0.1, [55, 174, 242]],
        [0.2, [61, 194, 0]],
        [0.5, [60, 214, 224]],
        [0.6, [52, 0, 226]],
      ],
      maxDistance: 100000,
      numberOfPoints: 30,
    }
  }
  TMap.addLayer("IDWLayer", layerConfig);

}
//addIDWLayer();


//粒子追踪-在地图上添加点位
function addPointLayer(layerName, feature) {
  // 移除图层
  TMap.removeLayer(layerName);

  var layerConfig = {
    id: layerName, // 图层名
    visible: true, // 可见性
    dataSource: {
      type: 'GeoJSON', // 数据类型
      data: {
        type: "FeatureCollection",
        features: [feature]
      }, // 数据url地址 或者 GeoJSON 数据
    },
    geometryType: "point", // 几何类型（点线面）
    renderer: {
      type: 'simple',
      symbol: {
        esri: {
          "type": "esriPMS",
          "url": "../images/layer/default-icon.png",
          "contentType": "image/png",
          "width": 22,
          "height": 22,
          "angle": 0,
          "xoffset": 0,
          "yoffset": 0
        }
      }
    }, // renderer 配置是可选的，可不传，点线面有各自默认的renderer
    label: {
      labelPlacement: 'below-center',
      minScale: 0,
      maxScale: 0,
      labelExpressionInfo: {
        expression: '$feature.pointName',
      },
      symbol: {
        color: [78, 78, 78, 255],
        haloSize: 1,
        haloColor: [255, 255, 255, 255],
        angle: 0,
        xoffset: 0,
        yoffset: 0,
        keining: true,
        type: 'esriTS',
        font: {
          family: '微软雅黑',
          size: 10,
          style: 'italic',
          weight: 'bold',
          decoration: 'none',
        },
      },
    }
  };
  console.log("layerName", layerName);
  console.log("feature", feature);
  console.log("layerConfig", layerConfig);
  // 添加图层
  TMap.addLayer("Vector", layerConfig);
}

//粒子追踪-初始化点位
function loadedPoint(data) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", pointUrl + data.ANALYSIS_ID, false); // 第三个参数设置为false表示同步
  try {
    xhr.send();
    if (xhr.status === 200) {
      // 遍历原始数据中的每一个元素
      JSON.parse(xhr.responseText).data.forEach(item => {
        // 创建新对象并填充数据
        let pointFeatures = {
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: [parseFloat(item.LONGITUDE), parseFloat(item.LATITUDE)]
          },
          properties: {
            "pointName": item.PARTICLE_NAME
          }
        };
        //添加点位
        addPointLayer(item.PKID, pointFeatures);
      });
    } else {
      console.error("粒子追踪点位接口请求出现错误!");
    }
  } catch (error) {
    console.error(error);
  }
}

