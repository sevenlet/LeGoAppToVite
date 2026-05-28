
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

Tool.publishEvent('child_loaded');