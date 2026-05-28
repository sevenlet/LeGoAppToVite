//@ sourceURL=地下水-溯源分析.js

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


const layerNames = {
  enterprise: "enterprise",
  waterStation: "waterStation",
  modelEnterprise: "modelEnterprise"
}


// 获取页面地址中的参数
const windowUrlParams = Tool.getUrlParams(window.location.href)
// 从页面地址中获取房间号
const wsRoomId = windowUrlParams['roomId'] || '55555'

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
      case 'goto':
        goto(msg.data);
        break;
      case "setData":
        setData(msg.data);
        break;
      case 'clearHighLight':
        clearHighLight();
        break;
      case 'appendData':
        appendData(msg.data);
        break;
    }
  }
}
function appendData(data) {
  const { layerName, features } = data;
  Layer.setData(layerName,
    {
      layer: {
        data: {
          "type": "FeatureCollection",
          "features": features
        }
      }
    });
}

function clearHighLight() {
  TMap.removeLayer(highlightLayerName);
  TMap.hidePopup();
}

function setData(data) {
  const { layerName, params } = data;
  Layer.setVisibility(layerName, true);
  Layer.setData(layerName, {
    layer: {
      params
    },
    success: function () {
      const features = TMap.getLayer(layerName).features;
      let params = {
        features: features, // 必填，图层元素
        factor: 1, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
      }
      if (features.length === 1) {
        const coords = features[0].geometry.coordinates;
        params = {
          center: { x: coords[0], y: coords[1] }, // 必填，定位点的经度、纬度
          level: 12, // 可选，地图级别（和 factor 二选一）
        }
      }
      TMap.goTo(params);
    }
  });
}

let highlightLayerName = 'highLight';

function goto(data) {
  const { LONGITUDE, LATITUDE, level } = data;
  if (LONGITUDE && LATITUDE) {

    const params = {
      center: { x: LONGITUDE, y: LATITUDE }, // 必填，定位点的经度、纬度
      level: level || 14
    }
    TMap.goTo(params);

    showPointRipplePoint(highlightLayerName, {
      geometry: {
        x: LONGITUDE,
        y: LATITUDE
      }
    }, null, null,
      0, 0, {
      'z-index': 30
    }, true)
  }
}


function project(feature) {
  const geometry = feature.geometry;
  /*feature.geometry = Tool.proj4Geometry('+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs',
    '+proj=longlat +datum=WGS84 +no_defs +type=crs',
    geometry);*/
  feature.geometry = Tool.proj4Geometry('+proj=tmerc +lat_0=0 +lon_0=113 +k=1 +x_0=700000 +y_0=0 +ellps=CGCS2000 +units=m +no_defs',
    '+proj=longlat +datum=WGS84 +no_defs +type=crs',
    geometry);  // 佛山现场坐标系 2000113
}


