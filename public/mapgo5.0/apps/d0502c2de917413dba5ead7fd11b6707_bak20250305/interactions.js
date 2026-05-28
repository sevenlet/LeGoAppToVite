//@ sourceURL=地下水-模拟预警.js

const params = {
  extent: {
    xmin: 616232.2195638742,
    xmax: 794789.4747920514,
    ymin: 2495497.018375856,
    ymax: 2599451.5847758222,
    spatialReference: {
      wkid: 'useMap'
    }
  }, // 必填，范围
  factor: 1, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
}
TMap.goTo(params);
Control.setHomeExtent(params.extent);


// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'

const layerNames = {
  enterprise: "enterprise",
  waterStation: "waterStation",
  analysisPoint: "analysisPoint",
  contourLine: "contourLine"

}

debugger;

// socket 的地址
const socketUrl =
  windowUrlParams['socketUrl'] || '/lego'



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

    }
  }
}

function analysis(data) {
  Layer.setVisibility(layerNames.contourLine, true);
  Layer.setData(layerNames.contourLine, {
    layer: {
      params: {
        date: data.date
      }
    },
    success: function () {
      const features = TMap.getLayer(layerNames.waterStation).features;
      debugger;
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
      project2000113ToWGS84(feature);
      const coords = feature.geometry.coordinates;
      socketInstance.sendMessage({
        type: 'pickUpResult',
        data: {
          x: coords[0],
          y: coords[1]
        }
      })
      isPick = false;
    }
  }
}, function (handles) {
});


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
  debugger;
  TMap.addLayer("IDWLayer", layerConfig);

}
//addIDWLayer();



