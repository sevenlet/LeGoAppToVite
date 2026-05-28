
window.getWaterLevelColor = (value) => {
let color = '';
// 水质级别
if (value === 'I类' || value === 'Ⅰ类') {
  color = '#ccffff';
} else if (value === 'II类' || value === 'Ⅱ类') {
  color = '#00ccff';
} else if (value === 'III类' || value === 'Ⅲ类') {
  color = '#00ff00';
} else if (value === 'IV类' || value === 'Ⅳ类') {
  color = '#ffff00';
} else if (value === 'Ⅴ类') {
  color = '#ff9b00';
} else if (value === '劣Ⅴ类') {
  color = '#ff0000';
}

// 是否达标
if (value === '不达标') {
  color = '#FF2B2B';
} else if (value === '达标') {
  color = '#009914';
}
return color;
};
window.getParamsFromUrl = (variable) => {
// 获取 URL 的哈希部分，并提取查询字符串部分
const query = window.location.hash.split("?")[1];

// 如果没有查询字符串，直接返回 null
if (!query) {
  return null;
}

// 如果找到对应的变量，返回其值；否则返回 null
return new URLSearchParams(query).get(variable) || null;

};
window.setColor = (value,prefix,state) => {
    const numValue = Number(value);
    console.log(value)
    if (numValue < 0) {
        state[`isWhite${prefix}`] = false;
        state[`isRed${prefix}`] = true;
        state[`isGreen${prefix}`] = false;
    } else if (numValue > 0) {
        state[`isWhite${prefix}`] = false;
        state[`isRed${prefix}`] = false;
        state[`isGreen${prefix}`] = true;
    } else {
        state[`isWhite${prefix}`] = true;
        state[`isRed${prefix}`] = false;
        state[`isGreen${prefix}`] = false;
    }
};
window.dateFormat = (date,sFormat) => {
/**
 * 格式化日期
 */
const curDate = new Date(date);
const time = {
  Year: 0,
  TYear: '0',
  Month: 0,
  TMonth: '0',
  Day: 0,
  TDay: '0',
  Hour: 0,
  THour: '0',
  hour: 0,
  Thour: '0',
  Minute: 0,
  TMinute: '0',
  Second: 0,
  TSecond: '0',
  Millisecond: 0,
};
time.Year = curDate.getFullYear();
time.TYear = String(time.Year).substring(2);
time.Month = curDate.getMonth() + 1;
time.TMonth = time.Month < 10 ? '0' + time.Month : String(time.Month);
time.Day = curDate.getDate();
time.TDay = time.Day < 10 ? '0' + time.Day : String(time.Day);
time.Hour = curDate.getHours();
time.THour = time.Hour < 10 ? '0' + time.Hour : String(time.Hour);
time.hour = time.Hour < 13 ? time.Hour : time.Hour - 12;
time.Thour = time.hour < 10 ? '0' + time.hour : String(time.hour);
time.Minute = curDate.getMinutes();
time.TMinute = time.Minute < 10 ? '0' + time.Minute : String(time.Minute);
time.Second = curDate.getSeconds();
time.TSecond = time.Second < 10 ? '0' + time.Second : String(time.Second);
time.Millisecond = curDate.getMilliseconds();

return sFormat
  .replace(/yyyy/gi, String(time.Year))
  .replace(/yyy/gi, String(time.Year))
  .replace(/yy/gi, time.TYear)
  .replace(/y/gi, time.TYear)
  .replace(/MM/g, time.TMonth)
  .replace(/M/g, String(time.Month))
  .replace(/dd/gi, time.TDay)
  .replace(/d/gi, String(time.Day))
  .replace(/HH/g, time.THour)
  .replace(/H/g, String(time.Hour))
  .replace(/hh/g, time.Thour)
  .replace(/h/g, String(time.hour))
  .replace(/mm/g, time.TMinute)
  .replace(/m/g, String(time.Minute))
  .replace(/ss/gi, time.TSecond)
  .replace(/s/gi, String(time.Second))
  .replace(/fff/gi, String(time.Millisecond));
};
window.handleNoVal = (value) => {
  window.noDataText = '--';
  if (value === null || value === undefined || value === '' || Number.isNaN(value)) {
    return window.noDataText;
  }
  return value;
};
window.handleUpOrDownValue = (value) => {
/**
 * 处理上升下降值
 * @params value 需要处理的值
 * @returns text-处理后的值，status-上升、下降、持平、无数据状态
 */
window.noDataText = '--';
if (value === null || value === undefined || value === '' || Number.isNaN(value)) {
  return {
    text: noDataText,
    status: 'noData',
  };
}
if (Number(value) > 0) {
  return {
    text: `↑${value}`,
    status: 'up',
  };
}
if (Number(value) < 0) {
  return {
    text: `↓${value.toString().replace('-', '')}`,
    status: 'down',
  };
}
return {
  text: value,
  status: 'flat',
};
};
window.getRegionLevel = (selectRegionCode) => {
/**
 * 获取行政区等级
 * @params selectRegionCode 行政区code
 * @return 返回对应的等级英文
 */
let regionType;
if (selectRegionCode.substr(6, 3) !== '000') {
  // 镇街
  regionType = 'street';
} else if (selectRegionCode.substr(4, 2) !== '00') {
  // 县
  regionType = 'county';
} else if (selectRegionCode.substr(2, 2) !== '00') {
  // 市
  regionType = 'city';
} else {
  // 省
  regionType = 'province';
}
return regionType;
};
window.getCssVariable = (key) => {
/**
 * 获取css主题变量的值
 */
const element = document.querySelector('body'); // 获取元素
const styles = window.getComputedStyle(element); // 获取计算后的样式对象
const value = styles.getPropertyValue(key);

let src = '';
if(value){
  src = value.replace('url(','').replace(')','');
}
return src;
};
window.getEl = () => {

setTimeout(() => {
  document.querySelector('.el-table__empty-text').style.color = 'rgba(255,255,255,0.9)';
  document.querySelector('.el-table__empty-text').style.fontSize = '14px';
})
};