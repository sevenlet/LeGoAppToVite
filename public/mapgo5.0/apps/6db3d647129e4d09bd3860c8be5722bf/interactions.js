//@ sourceURL=地图概览.js
const layerNames = {
  checkList: '清单申报核查',
  archiveList: '清单档案管理',
  highLight: '高亮点'
}

const params = Tool.getUrlParams(window.parent.location.href);
const webSocketURL = params.socketUrl || 'http://192.168.0.202:7309/lowcode/';
const customCode = params.roomId || 'weihl_test';


const socketIO = Tool.initSocket({
  type: 'socketIO',
  customCode: customCode,
  webSocketURL: webSocketURL,
  receiveCallback: (msg) => {
    if (msg && msg.type) {
      debugger;
      switch (msg.type) {
        case 'zoomTo':
          Work.zoomTo(msg.data);
          break;
        case 'switchModel':
          Work.switchModel(msg.data);
          break;
        case 'filter':
          Work.filter(msg.data);
          break;
        case 'closePopup':
          Work.closePopup();
          break;
      }
    }
  }
});

TMap.registerEvent({
  'extent-change': function (evt) {
    if (evt.lod.level > 18) {
      TMap.setLevel(18);
    }
  }
});

Layer.registerEvent(layerNames.checkList, {
  'before-show-popup': (evt) => {
    const { popup } = evt;
    popup.content = popup.content.replace('${roomId}', customCode);
  }
})
Layer.registerEvent(layerNames.archiveList, {
  'before-show-popup': (evt) => {
    const { popup } = evt;
    popup.content = popup.content.replace('${roomId}', customCode);
  }
})

Layer.registerEvent(layerNames.checkList, {
  click: function (e) {
    socketIO.sendMessage({
      type: 'showRightPanel',
      data: {
        layerName: 'checkList',
        feature: e.feature
      }
    })
  }
});
Layer.registerEvent(layerNames.archiveList, {
  click: function (e) {
    socketIO.sendMessage({
      type: 'showRightPanel',
      data: {
        layerName: 'archiveList',
        feature: e.feature
      }
    })
  }
});

const Work = {
  closePopup: () => {
    TMap.hidePopup();
    Layer.clear(layerNames.highLight);
  },
  filter: (data) => {
    Layer.setData(layerNames.checkList, {
      layer: {
        params: data.params
      }
    });
    Layer.setData(layerNames.archiveList, {
      layer: {
        params: data.params
      }
    });
  },
  zoomTo: (data) => {
    const isZoomTo = data.isZoomTo === undefined ? true : data.isZoomTo;
    const isHighLight = data.isHighLight === undefined ? true : data.isHighLight;

    const keyField = data.keyField;
    const keyValue = data.keyValue;
    const layerName = layerNames[data.layerName];
    const conditions = {
      where: `${keyField}='${keyValue}'`
    };
    Layer.clear(layerNames.highLight);
    const queryResult = Layer.query(layerName, conditions);
    if (queryResult.length > 0) {
      if (isZoomTo) {
        const params = {
          features: queryResult, // 必填，图层元素
          factor: 2, // 可选，缩放系数，默认为1（如1.5表示放大1.5倍,0.5表示缩小0.5倍）
        }
        TMap.goTo(params);
      }
      if (isHighLight) {
        Layer.setDataSource(layerNames.highLight,
          {
            layer: {
              type: 'GeoJSON',
              data: {
                "type": "FeatureCollection",
                "features": queryResult
              }
            }
          });
      }
    }
  },
  switchModel: (data) => {
    if (data.model == 'checkList') {
      Layer.setVisibility(layerNames.checkList, true);
      Layer.setVisibility(layerNames.archiveList, false);
    } else {
      Layer.setVisibility(layerNames.checkList, false);
      Layer.setVisibility(layerNames.archiveList, true);
    }
  }
}