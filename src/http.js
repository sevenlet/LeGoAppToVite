/**
 * HTTP 请求封装
 */
import axios from 'axios';

const http = axios.create({
  // 可以在这里配置 baseURL、timeout 等
  // baseURL: '/api',
  // timeout: 10000,
});

export default http;
