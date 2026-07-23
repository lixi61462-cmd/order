import App from './App'
import { createSSRApp } from 'vue'
import GoEasy from 'goeasy'

import './style/animat.css'
import './style/goods.css'

import moment from 'moment'
moment.locale('zh-cn')
import store from './store/store.js'

export function createApp() {
  const app = createSSRApp(App)

  app.config.globalProperties.$Time = moment
  app.config.globalProperties.$store = store
  app.config.globalProperties.goeasy = GoEasy.getInstance({
      host:"hangzhou.goeasy.io",
      appkey:"改为你自己的",
      modules:['pubsub']
  });

  return { app }
}