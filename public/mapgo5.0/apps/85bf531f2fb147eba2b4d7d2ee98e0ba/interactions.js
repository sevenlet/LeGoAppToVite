//@ sourceURL=综合查询-兴趣点.js
let initZhcxInterestPointModule = function () {
  console.log('初始化综合查询-兴趣点')

  //图层组件的消息，组件的输入输出 （我们定义处理逻辑）
  const EVENT_NAMES = {
    // 移除兴趣点图层
    REMOVE_INTEREST_POINT_LAYER: 'removeZhcxInterestPointLayer',
    // 加载兴趣点图层
    UPDATE_INTEREST_POINT_LAYER: 'updateZhcxInterestPointLayer',
    // 兴趣点定位
    GOTO_ZHCX_INTEREST_POINT: 'gotoZhcxInterestPoint',
  }
  // 兴趣点图层名称
  INTEREST_POINT_LAYER_NAME = 'interest-point-layer',
    // 兴趣点接口
    SERVICE_URL = '/tianditu/search',

    //综合查询-兴趣点图层更新
    Tool.subscribeEvent(EVENT_NAMES.UPDATE_INTEREST_POINT_LAYER, async function (params) {
      //参数为空不进行查询，接口会报错
      if (params.length == 0) {
        console.log(
          '查询参数不存在，终止操作--------------------------------------------------'
        )
        return
      }
      //转换参数，拼接到url后，get请求兴趣点数据
      let tempParam = Object.keys(params).map(key =>
        key + '=' + params[key]
      ).join('&');

      let data = await new Promise((resolve, reject) => {
        Tool.ajax({
          url: SERVICE_URL + "?" + tempParam,
          type: 'GET',
          success: (res) => {
            resolve(res);
          },
          error: (err) => {
            console.error('兴趣点查询失败!', err);
            reject();
          }
        })
      });

      if (data) {
        let pointJson = data.pois;
        if (pointJson) {
          pointJson.forEach(function (poi) {
            if (poi.lonlat) {
              // 拆分 lonlat 字符串为经度和纬度
              let [longitude, latitude] = poi.lonlat.split(',').map(Number);
              // 添加新的 LONGITUDE 和 LATITUDE 属性到对象中
              poi.LONGITUDE = longitude;
              poi.LATITUDE = latitude;
            }
          });
        }
        //隐藏弹窗，移除原兴趣点图层，重新加载
        TMap.hidePopup();
        TMap.removeLayer(INTEREST_POINT_LAYER_NAME);
        var layerOptions = {
          id: INTEREST_POINT_LAYER_NAME,
          geometryType: 'point',
          dataSource: {
            type: 'API',
            data: pointJson,
            xField: 'LONGITUDE', // 经度字段
            yField: 'LATITUDE', // 纬度字段
          },
          renderer: {
            type: 'simple',
            symbol: {
              esri: {
                type: 'esriPMS',
                url: '../icons/9baa6452078146f093e1eb38b804dfc0.png',
                width: 22,
                height: 22,
                angle: 0,
                xoffset: 0,
                yoffset: 0
              }
            }
          },
          opacity: 1,
          visible: true,
        };
        // 添加点位图层
        TMap.addLayer('Vector', layerOptions);
        // 弹框配置
        const popup = {
          title: '',
          content: "<iframe width='440px' height='118px' style='border:none;' src='/lxt-zhcx-foshan-dialog/pages/dialog/xqdDialog.html?address=${address}&name=${name}&lon=${LONGITUDE}&lat=${LATITUDE}&roomId=" + wsRoomId + "&socketUrl=" + socketUrl + "'></iframe>",
          width: 440,
          height: 118,
          xoffset: 0,
          yoffset: 0,
          autoAdjust: true,
          theme: 'pure'
        };
        Layer.setPopup(INTEREST_POINT_LAYER_NAME, popup);

        Control.updateLegend({
          id: 'ELegend',
          layerName: INTEREST_POINT_LAYER_NAME,
          content: {
            config: {
              template: 'default',
              default: [
                {
                  // 普通图例-图片
                  name: '兴趣点', // 图例名称
                  icon: '../icons/9baa6452078146f093e1eb38b804dfc0.png', // 图片路径
                  width: 26, // 图标的宽度（可选）
                  height: 26, // 图标的高度（可选）
                }
              ]
            }
          }
        })
      }
    })

  //综合查询-移除兴趣点图层
  Tool.subscribeEvent(EVENT_NAMES.REMOVE_INTEREST_POINT_LAYER, async function (params) {
    TMap.removeLayer(INTEREST_POINT_LAYER_NAME);
  })

  //综合查询-兴趣点定位
  Tool.subscribeEvent(EVENT_NAMES.GOTO_ZHCX_INTEREST_POINT, async function (params) {
    const { LONGITUDE, LATITUDE } = params;
    if (LONGITUDE && LATITUDE) {
      if (params.name && params.address) {
        const tempParams = {
          center: { x: parseFloat(LONGITUDE) + 0.001, y: LATITUDE }, // 必填，定位点的经度、纬度
          factor: 2
        }
        TMap.goTo(tempParams);
        TMap.showPopup(parseFloat(LONGITUDE), parseFloat(LATITUDE), {
          title: '',
          content: "<iframe width='440px' height='118px' style='border:none;' src='/lxt-zhcx-foshan-dialog/pages/dialog/xqdDialog.html?address="
            + params.address + "&name=" + params.name + "&lon=" + LONGITUDE + "&lat=" + LATITUDE + "&roomId=" + wsRoomId + "&socketUrl=" + socketUrl + "'></iframe>",
          width: 440,
          height: 118,
          xoffset: 0,
          yoffset: 0,
          autoAdjust: true,
          theme: 'pure'
        });
      }
    }
  })
}

window.initZhcxInterestPointModule = initZhcxInterestPointModule




