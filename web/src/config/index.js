import {
  fontSizeList,
  colorList,
  borderWidthList,
  borderRadiusList,
  lineWidthList,
  lineHeightList,
  store,
  langList,
  shapeListMap,
  lineStyleMap,
  fontFamilyList as fontFamilyListZh,
  borderDasharrayList as borderDasharrayListZh,
  lineStyleList as lineStyleListZh,
  rootLineKeepSameInCurveList as rootLineKeepSameInCurveListZh,
  backgroundRepeatList as backgroundRepeatListZh,
  backgroundPositionList as backgroundPositionListZh,
  shortcutKeyList as shortcutKeyListZh,
  shapeList as shapeListZh,
  sidebarTriggerList as sidebarTriggerListZh,
  backgroundSizeList as backgroundSizeListZh,
  downTypeList as downTypeListZh,
  numberTypeList as numberTypeListZh,
  numberLevelList as numberLevelListZh,
  linearGradientDirList as linearGradientDirListZh,
  alignList as alignListZh,
  layoutGroupList as layoutGroupListZh
} from './zh'
import {
  fontFamilyList as fontFamilyListEn,
  borderDasharrayList as borderDasharrayListEn,
  lineStyleList as lineStyleListEn,
  rootLineKeepSameInCurveList as rootLineKeepSameInCurveListEn,
  backgroundRepeatList as backgroundRepeatListEn,
  backgroundPositionList as backgroundPositionListEn,
  shortcutKeyList as shortcutKeyListEn,
  shapeList as shapeListEn,
  sidebarTriggerList as sidebarTriggerListEn,
  backgroundSizeList as backgroundSizeListEn,
  downTypeList as downTypeListEn,
  numberTypeList as numberTypeListEn,
  numberLevelList as numberLevelListEn,
  linearGradientDirList as linearGradientDirListEn,
  alignList as alignListEn,
  layoutGroupList as layoutGroupListEn
} from './en'
import {
  fontFamilyList as fontFamilyListZhtw,
  borderDasharrayList as borderDasharrayListZhtw,
  lineStyleList as lineStyleListZhtw,
  rootLineKeepSameInCurveList as rootLineKeepSameInCurveListZhtw,
  backgroundRepeatList as backgroundRepeatListZhtw,
  backgroundPositionList as backgroundPositionListZhtw,
  shortcutKeyList as shortcutKeyListZhtw,
  shapeList as shapeListZhtw,
  sidebarTriggerList as sidebarTriggerListZhtw,
  backgroundSizeList as backgroundSizeListZhtw,
  downTypeList as downTypeListZhtw,
  numberTypeList as numberTypeListZhtw,
  numberLevelList as numberLevelListZhtw,
  linearGradientDirList as linearGradientDirListZhtw,
  alignList as alignListZhtw,
  layoutGroupList as layoutGroupListZhtw
} from './zhtw'
import {
  fontFamilyList as fontFamilyListVi,
  borderDasharrayList as borderDasharrayListVi,
  lineStyleList as lineStyleListVi,
  rootLineKeepSameInCurveList as rootLineKeepSameInCurveListVi,
  backgroundRepeatList as backgroundRepeatListVi,
  backgroundPositionList as backgroundPositionListVi,
  shortcutKeyList as shortcutKeyListVi,
  shapeList as shapeListVi,
  sidebarTriggerList as sidebarTriggerListVi,
  backgroundSizeList as backgroundSizeListVi,
  downTypeList as downTypeListVi,
  numberTypeList as numberTypeListVi,
  numberLevelList as numberLevelListVi,
  linearGradientDirList as linearGradientDirListVi,
  alignList as alignListVi,
  layoutGroupList as layoutGroupListVi
} from './vi'
import {
  fontFamilyList as fontFamilyListJa,
  borderDasharrayList as borderDasharrayListJa,
  lineStyleList as lineStyleListJa,
  rootLineKeepSameInCurveList as rootLineKeepSameInCurveListJa,
  backgroundRepeatList as backgroundRepeatListJa,
  backgroundPositionList as backgroundPositionListJa,
  shortcutKeyList as shortcutKeyListJa,
  shapeList as shapeListJa,
  sidebarTriggerList as sidebarTriggerListJa,
  backgroundSizeList as backgroundSizeListJa,
  downTypeList as downTypeListJa,
  numberTypeList as numberTypeListJa,
  numberLevelList as numberLevelListJa,
  linearGradientDirList as linearGradientDirListJa,
  alignList as alignListJa,
  layoutGroupList as layoutGroupListJa
} from './ja'

const fontFamilyList = {
  zh: fontFamilyListZh,
  en: fontFamilyListEn,
  zhtw: fontFamilyListZhtw,
  vi: fontFamilyListVi,
  ja: fontFamilyListJa
}

const borderDasharrayList = {
  zh: borderDasharrayListZh,
  en: borderDasharrayListEn,
  zhtw: borderDasharrayListZhtw,
  vi: borderDasharrayListVi,
  ja: borderDasharrayListJa
}

const lineStyleList = {
  zh: lineStyleListZh,
  en: lineStyleListEn,
  zhtw: lineStyleListZhtw,
  vi: lineStyleListVi,
  ja: lineStyleListJa
}

const rootLineKeepSameInCurveList = {
  zh: rootLineKeepSameInCurveListZh,
  en: rootLineKeepSameInCurveListEn,
  zhtw: rootLineKeepSameInCurveListZhtw,
  vi: rootLineKeepSameInCurveListVi,
  ja: rootLineKeepSameInCurveListJa
}

const backgroundRepeatList = {
  zh: backgroundRepeatListZh,
  en: backgroundRepeatListEn,
  zhtw: backgroundRepeatListZhtw,
  vi: backgroundRepeatListVi,
  ja: backgroundRepeatListJa
}

const backgroundPositionList = {
  zh: backgroundPositionListZh,
  en: backgroundPositionListEn,
  zhtw: backgroundPositionListZhtw,
  vi: backgroundPositionListVi,
  ja: backgroundPositionListJa
}

const backgroundSizeList = {
  zh: backgroundSizeListZh,
  en: backgroundSizeListEn,
  zhtw: backgroundSizeListZhtw,
  vi: backgroundSizeListVi,
  ja: backgroundSizeListJa
}

const shortcutKeyList = {
  zh: shortcutKeyListZh,
  en: shortcutKeyListEn,
  zhtw: shortcutKeyListZhtw,
  vi: shortcutKeyListVi,
  ja: shortcutKeyListJa
}

const shapeList = {
  zh: shapeListZh,
  en: shapeListEn,
  zhtw: shapeListZhtw,
  vi: shapeListVi,
  ja: shapeListJa
}

const sidebarTriggerList = {
  zh: sidebarTriggerListZh,
  en: sidebarTriggerListEn,
  zhtw: sidebarTriggerListZhtw,
  vi: sidebarTriggerListVi,
  ja: sidebarTriggerListJa
}

const downTypeList = {
  zh: downTypeListZh,
  en: downTypeListEn,
  zhtw: downTypeListZhtw,
  vi: downTypeListVi,
  ja: downTypeListJa
}

const numberTypeList = {
  zh: numberTypeListZh,
  en: numberTypeListEn,
  zhtw: numberTypeListZhtw,
  vi: numberTypeListVi,
  ja: numberTypeListJa
}

const numberLevelList = {
  zh: numberLevelListZh,
  en: numberLevelListEn,
  zhtw: numberLevelListZhtw,
  vi: numberLevelListVi,
  ja: numberLevelListJa
}

const linearGradientDirList = {
  zh: linearGradientDirListZh,
  en: linearGradientDirListEn,
  zhtw: linearGradientDirListZhtw,
  vi: linearGradientDirListVi,
  ja: linearGradientDirListJa
}

const alignList = {
  zh: alignListZh,
  en: alignListEn,
  zhtw: alignListZhtw,
  vi: alignListVi,
  ja: alignListJa
}

const layoutGroupList = {
  zh: layoutGroupListZh,
  en: layoutGroupListEn,
  zhtw: layoutGroupListZhtw,
  vi: layoutGroupListVi,
  ja: layoutGroupListJa
}

export {
  fontSizeList,
  borderWidthList,
  borderRadiusList,
  lineWidthList,
  lineHeightList,
  store,
  colorList,
  langList,
  fontFamilyList,
  borderDasharrayList,
  lineStyleList,
  lineStyleMap,
  rootLineKeepSameInCurveList,
  backgroundRepeatList,
  backgroundPositionList,
  backgroundSizeList,
  shortcutKeyList,
  shapeList,
  shapeListMap,
  sidebarTriggerList,
  downTypeList,
  numberTypeList,
  numberLevelList,
  linearGradientDirList,
  alignList,
  layoutGroupList
}
