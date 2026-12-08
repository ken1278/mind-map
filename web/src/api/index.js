// 自分用: 初期データを日本語のシンプルなマップにする
const exampleData = {
  root: {
    data: { text: '中心テーマ' },
    children: [
      { data: { text: 'メイントピック 1' }, children: [{ data: { text: 'サブトピック' }, children: [] }] },
      { data: { text: 'メイントピック 2' }, children: [{ data: { text: 'サブトピック' }, children: [] }] },
      { data: { text: 'メイントピック 3' }, children: [] }
    ]
  },
  theme: {
    template: 'classic4',
    config: {
      root: { fontFamily: "'Yu Gothic UI', 'Yu Gothic', Meiryo, sans-serif" },
      second: { fontFamily: "'Yu Gothic UI', 'Yu Gothic', Meiryo, sans-serif" },
      node: { fontFamily: "'Yu Gothic UI', 'Yu Gothic', Meiryo, sans-serif" },
      generalization: { fontFamily: "'Yu Gothic UI', 'Yu Gothic', Meiryo, sans-serif" },
      associativeLineTextFontFamily: "'Yu Gothic UI', 'Yu Gothic', Meiryo, sans-serif"
    }
  },
  layout: 'logicalStructure',
  config: {},
  view: null
}
import { simpleDeepClone } from 'simple-mind-map/src/utils/index'
import Vue from 'vue'
import vuexStore from '@/store'

const SIMPLE_MIND_MAP_DATA = 'SIMPLE_MIND_MAP_DATA'
const SIMPLE_MIND_MAP_CONFIG = 'SIMPLE_MIND_MAP_CONFIG'
const SIMPLE_MIND_MAP_LANG = 'SIMPLE_MIND_MAP_LANG'
const SIMPLE_MIND_MAP_LOCAL_CONFIG = 'SIMPLE_MIND_MAP_LOCAL_CONFIG'

let mindMapData = null

// 获取缓存的思维导图数据
export const getData = () => {
  // 接管模式
  if (window.takeOverApp) {
    mindMapData = window.takeOverAppMethods.getMindMapData()
    return mindMapData
  }
  // 操作本地文件模式
  if (vuexStore.state.isHandleLocalFile) {
    return Vue.prototype.getCurrentData()
  }
  let store = localStorage.getItem(SIMPLE_MIND_MAP_DATA)
  if (store === null) {
    return simpleDeepClone(exampleData)
  } else {
    try {
      return JSON.parse(store)
    } catch (error) {
      return simpleDeepClone(exampleData)
    }
  }
}

// 存储思维导图数据
export const storeData = data => {
  try {
    let originData = null
    if (window.takeOverApp) {
      originData = mindMapData
    } else {
      originData = getData()
    }
    if (!originData) {
      originData = {}
    }
    originData = {
      ...originData,
      ...data
    }
    if (window.takeOverApp) {
      mindMapData = originData
      window.takeOverAppMethods.saveMindMapData(originData)
      return
    }
    Vue.prototype.$bus.$emit('write_local_file', originData)
    if (vuexStore.state.isHandleLocalFile) {
      return
    }
    localStorage.setItem(SIMPLE_MIND_MAP_DATA, JSON.stringify(originData))
  } catch (error) {
    console.log(error)
    if ('exceeded') {
      Vue.prototype.$bus.$emit('localStorageExceeded')
    }
  }
}

// 获取思维导图配置数据
export const getConfig = () => {
  if (window.takeOverApp) {
    window.takeOverAppMethods.getMindMapConfig()
    return
  }
  let config = localStorage.getItem(SIMPLE_MIND_MAP_CONFIG)
  if (config) {
    return JSON.parse(config)
  }
  return null
}

// 存储思维导图配置数据
export const storeConfig = config => {
  try {
    if (window.takeOverApp) {
      window.takeOverAppMethods.saveMindMapConfig(config)
      return
    }
    localStorage.setItem(SIMPLE_MIND_MAP_CONFIG, JSON.stringify(config))
  } catch (error) {
    console.log(error)
  }
}

// 存储语言
export const storeLang = lang => {
  if (window.takeOverApp) {
    window.takeOverAppMethods.saveLanguage(lang)
    return
  }
  localStorage.setItem(SIMPLE_MIND_MAP_LANG, lang)
}

// 获取存储的语言
export const getLang = () => {
  if (window.takeOverApp) {
    return window.takeOverAppMethods.getLanguage() || 'ja'
  }
  // 自分用: 初回だけ日本語に切り替える（以前の保存値が中国語でも上書き）
  if (!localStorage.getItem('SIMPLE_MIND_MAP_JA_INIT')) {
    localStorage.setItem('SIMPLE_MIND_MAP_JA_INIT', '1')
    // 中国語のサンプルのままなら日本語の初期データに置き換える
    try {
      const saved = JSON.parse(localStorage.getItem(SIMPLE_MIND_MAP_DATA))
      if (saved && saved.root && saved.root.data.text === '根节点') {
        localStorage.removeItem(SIMPLE_MIND_MAP_DATA)
      }
    } catch (e) {}
    storeLang('ja')
    return 'ja'
  }
  let lang = localStorage.getItem(SIMPLE_MIND_MAP_LANG)
  if (lang) {
    return lang
  }
  storeLang('ja')
  return 'ja'
}

// 存储本地配置
export const storeLocalConfig = config => {
  if (window.takeOverApp) {
    return window.takeOverAppMethods.saveLocalConfig(config)
  }
  localStorage.setItem(SIMPLE_MIND_MAP_LOCAL_CONFIG, JSON.stringify(config))
}

// 获取本地配置
export const getLocalConfig = () => {
  if (window.takeOverApp) {
    return window.takeOverAppMethods.getLocalConfig()
  }
  let config = localStorage.getItem(SIMPLE_MIND_MAP_LOCAL_CONFIG)
  if (config) {
    return JSON.parse(config)
  }
  return null
}
