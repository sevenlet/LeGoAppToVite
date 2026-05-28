//@ sourceURL=鹿小图消息监听转发.js
/*let lxtSocketListening = (() => {
    const EVENT_NAMES = {
        // 发送socket消息，主要用于与大屏通讯
        SEND_SOCKET_MSG: 'send-socket-msg',
    }
    const ZHCX_SETING = {
        // 综合查询页面是否打开
        IS_OPEN: true,
        // 内部消息订阅类型
        IS_OPEN_MESSAGE: 'isOpenZhcx',
        // 转发消息到综合查询类型
        SEND_ZHCX_MESSAGE_TYPE: 'lxtSocketMessage',
        // 鹿小图完成指令
        FINISH_LXT_ORDER: 'finishLxtOrder',
    };
    // 连接智能小鹿时需要的参数
    const ZNXL_PARAMS = {
        URL: 'ws://192.168.0.202:7777',
        PATH: '/znxlsocketio',
        LOGIN_NAME: '',
        USER_TOKEN: '',
    }
    // 获取页面地址中的参数
    const windowUrlParams = Tool.getUrlParams(window.location.href);
    // 因为模型那边用户名后面是加了下划线的，所以这边组装时也需要加上
    //ZNXL_PARAMS.URL = windowUrlParams.socketUrl ? windowUrlParams.socketUrl.replace('/lowcode/', '') : 'ws://192.168.0.202:7777'
    // 因为现场暂无智能小鹿项目，所以智能小鹿为现场互联网地址的话，需要改成222.212.88.209这个地址(后期智能小鹿部署到正式环境后，需要删除下一行代码)
    //ZNXL_PARAMS.URL = ZNXL_PARAMS.URL.replace('103.203.219.138:9211', '222.212.88.209:9600')
    ZNXL_PARAMS.LOGIN_NAME = (windowUrlParams.loginName || 'ys_510000_admin') + '_';
    ZNXL_PARAMS.USER_TOKEN = windowUrlParams.userToken || '';

    //初始化与智能小鹿后端socket监听
    const socket = io.connect(ZNXL_PARAMS.URL + '?connectId=' + ZNXL_PARAMS.LOGIN_NAME + '-lxtView&userToken=' + ZNXL_PARAMS.USER_TOKEN, {
        'reconnection delay': 2000,
        'force new connection': true,
        'path': ZNXL_PARAMS.PATH,
        'transports': ["websocket"]
    });

    socket.on('lxtMessage', function (data) {
        console.log('lxtMessage接收到结果----->' + data);
        console.log('socket接收消息时综合查询页面是否打开------------------------>' + ZHCX_SETING.IS_OPEN)
        openZhcx(data);
        // alert(data)
    });


    async function openZhcx(data) {
        //综合查询页面是否打开
        let msg = {
            type: 'showZhcxPage',
            data: {
                showQuery: true,
                params: {
                    pointName: "",
                    businessType: null,
                    tagJsons: null,
                    queryInfo: null
                },
            }
        };
        console.log('综合查询页面是否打开------------------------>' + ZHCX_SETING.IS_OPEN)

        if (!ZHCX_SETING.IS_OPEN) {
            Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, msg);
            await waitTime(2000);
        };


        // 再发送消息给综合查询，执行其他逻辑
        let sendZhcxMsg = {
            type: ZHCX_SETING.SEND_ZHCX_MESSAGE_TYPE,
            data: data,
        }
        //发布页面回显消息事件（该事件一般在主体场景接收，然后通过socket发送给页面）
        Tool.publishEvent(EVENT_NAMES.SEND_SOCKET_MSG, sendZhcxMsg);

    }
*/
    /**
     * 等候一段时间
     * @param millisecond 延后毫秒数
     * @returns {Promise<void>}
     */
 /*   async function waitTime(millisecond) {
        await new Promise(resolve => {
            setTimeout(function () {
                resolve();
            }, millisecond);
        });
    }

    async function setIsOpen(params) {
        console.log('isOpenZhcx-------->' + params)
        ZHCX_SETING.IS_OPEN = params;
        // window.ZHCX_SETING.IS_OPEN = params;
    }

    Tool.subscribeEvent(ZHCX_SETING.IS_OPEN_MESSAGE, async function (params) {
        await setIsOpen(params);
    });

    Tool.subscribeEvent(ZHCX_SETING.FINISH_LXT_ORDER, async function (params) {
        // 发送消息通知卡片关闭
        console.log('鹿小图指令完成操作------------------>data:' + params);

        socket.emit('lxtFinishOrder', '{"type":"finish", "loginName":"' + ZNXL_PARAMS.LOGIN_NAME + '"}');
    });


    new function () {
        socket.on('connect', function () {
            console.log('已连接智能小鹿socket');
        });
        // 将变量放入window中，将ZHCX_SETING设置为全局变量
        window.ZHCX_SETING = ZHCX_SETING;
    }

})();


window.lxtSocketListening = lxtSocketListening;
*/
