/*js 错误日志收集*/
import { jsErrorCollection } from 'js-error-collection'
import axiosReq from '@/utils/axios-req'
import pack from '../../package.json'
import settings from '@/settings.js'
import bus from '@/utils/bus'
const reqUrl = '/integration-front/errorCollection/insert'
let repeatErrorLogJudge = ''
const errorLogReq = (errLog: string) => {
  axiosReq({
    url: reqUrl,
    data: {
      pageUrl: window.location.href,
      errorLog: errLog,
      browserType: navigator.userAgent,
      version: pack.version
    },
    method: 'post',
    isNotTipErrorMsg: true,
    reqLoading: false
  }).then(() => {
    bus.emit('reloadErrorPage', {})
  }).catch((err) => {
    console.error('错误日志上报失败:', err)
  })
}

export const useErrorLog = () => {
  //判断该环境是否需要收集错误日志,由settings配置决定
  if (settings.errorLog?.includes(import.meta.env.VITE_APP_ENV)) {
    jsErrorCollection({ runtimeError: true, rejectError: true, consoleError: true }, (errLog) => {
      if (!repeatErrorLogJudge || !errLog.includes(repeatErrorLogJudge)) {
        errorLogReq(errLog)
        //移除重复日志，fix重复提交错误日志，避免造成死循环
        repeatErrorLogJudge = errLog.slice(0, 20)
      }
    })
  }
}
