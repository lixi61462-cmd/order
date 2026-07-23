'use strict';
const uniStatCron = require('uni-stat').initStat()
//手动跑批任务，需要先关联uni-stat公共模块
exports.main = async (event, context) => {
  const date = new Date()
  const thisTime = date.getTime() + 86400000

  let res = await uniStatCron.stat({
    type: 'error', //任务类型，stat:基础统计、page:页面统计。。。，任务类型及跑批时间可查看文档(https://uniapp.dcloud.net.cn/uni-stat-v2.html#%E5%AE%9A%E6%97%B6%E4%BB%BB%E5%8A%A1%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E)
    date: thisTime, //运行时间，设置为当日，跑昨天的数据
    dimension: 'day', //批次类型，hour：小时 day：天  week：周 month：月
    reset: true //是否重置数据，设置为true后，若存在该批次数据则会删除后重新跑批
  })

  //返回数据给客户端
  return res
};