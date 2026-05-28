const layerNames = {
  Point: '绘图点',
  Polyline: '绘图线',
  Polygon: '绘图多边形'
}

const typeLayer = {
  'Point': layerNames.Point,
  'Polyline': layerNames.Polyline,
  'Polygon': layerNames.Polygon,
  'MultiPolygon': layerNames.Polygon
}

const params = Tool.getUrlParams(window.parent.location.href);
const webSocketURL = params.socketUrl || 'http://192.168.0.202:7309/lowcode/';
const customCode = params.roomId || 'weihl_test';


let socketIO = Tool.initSocket({
  type: 'socketIO',
  customCode,
  webSocketURL,
  receiveCallback: (msg) => {
    if (msg && msg.type) {
      debugger;
      switch (msg.type) {
        case 'drawLocation':
          drawLocation(msg.data.feature);
          break;
      }
    }
  }
});
socketIO.sendMessage({
  type: 'mapLoaded'
})

TMap.registerEvent({
  'extent-change': function (evt) {
    if (evt.lod.level > 18) {
      TMap.setLevel(18);
    }
  }
});

function drawLocation(feature) {
  Layer.clear(layerNames.point);
  Layer.clear(layerNames.polyline);
  Layer.clear(layerNames.polygon);
  if (typeof feature == 'string') {
    feature = JSON.parse(feature);
  }
  const params = {
    features:[feature],
    factor:1.5
  }
  TMap.goTo(params);
  const layerName = typeLayer[feature.geometry.type];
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