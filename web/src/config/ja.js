// 字体列表
export const fontFamilyList = [
  { name: '游ゴシック', value: 'Yu Gothic UI, Yu Gothic, YuGothic, sans-serif' },
  { name: 'メイリオ', value: 'Meiryo, sans-serif' },
  { name: 'BIZ UDゴシック', value: 'BIZ UDPGothic, BIZ UDGothic, sans-serif' },
  { name: 'MS ゴシック', value: 'MS PGothic, MS Gothic, sans-serif' },
  { name: '游明朝', value: 'Yu Mincho, YuMincho, serif' },
  { name: 'MS 明朝', value: 'MS PMincho, MS Mincho, serif' },
  { name: 'BIZ UD明朝', value: 'BIZ UDPMincho, BIZ UDMincho, serif' },
  { name: 'Arial', value: 'arial, helvetica, sans-serif' },
  { name: 'Arial Black', value: 'arial black, avant garde' },
  { name: 'Comic Sans MS', value: 'comic sans ms' },
  { name: 'Impact', value: 'impact, chicago' },
  { name: 'Times New Roman', value: 'times new roman' },
  { name: 'ゴシック体（標準）', value: 'sans-serif' },
  { name: '明朝体（標準）', value: 'serif' }
]

// 边框样式
export const borderDasharrayList = [
  {
    name: '実線',
    value: 'none'
  },
  {
    name: '点線1',
    value: '5,5'
  },
  {
    name: '点線2',
    value: '10,10'
  },
  {
    name: '点線3',
    value: '20,10,5,5,5,10'
  },
  {
    name: '点線4',
    value: '5,5,1,5'
  },
  {
    name: '点線5',
    value: '15,10,5,10,15'
  },
  {
    name: '点線6',
    value: '1,5'
  },
  {
    name: '点線7',
    value: '6,4'
  }
]

// 连线风格
export const lineStyleList = [
  {
    name: '直線',
    value: 'straight'
  },
  {
    name: '曲線',
    value: 'curve'
  },
  {
    name: '斜め直線',
    value: 'direct'
  }
]

// 曲线风格中，根节点样式是否和其他节点保持一致
export const rootLineKeepSameInCurveList = [
  {
    name: '角かっこ',
    value: false
  },
  {
    name: '波かっこ',
    value: true
  }
]

// 图片重复方式
export const backgroundRepeatList = [
  {
    name: '繰り返さない',
    value: 'no-repeat'
  },
  {
    name: '繰り返す',
    value: 'repeat'
  },
  {
    name: '横に繰り返す',
    value: 'repeat-x'
  },
  {
    name: '縦に繰り返す',
    value: 'repeat-y'
  }
]

// 背景图片定位
export const backgroundPositionList = [
  {
    name: '標準',
    value: '0% 0%'
  },
  {
    name: '左上',
    value: 'left top'
  },
  {
    name: '左中央',
    value: 'left center'
  },
  {
    name: '左下',
    value: 'left bottom'
  },
  {
    name: '右上',
    value: 'right top'
  },
  {
    name: '右中央',
    value: 'right center'
  },
  {
    name: '右下',
    value: 'right bottom'
  },
  {
    name: '中央上',
    value: 'center top'
  },
  {
    name: '中央',
    value: 'center center'
  },
  {
    name: '中央下',
    value: 'center bottom'
  }
]

const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
const ctrl = isMac ? '⌘' : 'Ctrl'
const enter = isMac ? 'Return' : 'Enter'
const macFn = isMac ? 'fn + ' : ''

// 背景图片大小
export const backgroundSizeList = [
  {
    name: '自動',
    value: 'auto'
  },
  {
    name: '全体を覆う',
    value: 'cover'
  },
  {
    name: '全体を収める',
    value: 'contain'
  }
]

// 快捷键列表
export const shortcutKeyList = [
  {
    type: 'ノードの操作',
    list: [
      {
        icon: 'icontianjiazijiedian',
        name: '子ノードを追加',
        value: 'Tab | Insert'
      },
      {
        icon: 'iconjiedian',
        name: '同じ階層にノードを追加',
        value: enter
      },
      {
        icon: 'icondodeparent',
        name: '親ノードを追加',
        value: 'Shift + Tab'
      },
      {
        icon: 'iconshangyi',
        name: 'ノードを上へ移動',
        value: `${ctrl} + ↑`
      },
      {
        icon: 'iconxiayi',
        name: 'ノードを下へ移動',
        value: `${ctrl} + ↓`
      },
      {
        icon: 'icongaikuozonglan',
        name: 'まとめを追加',
        value: `${ctrl} + G`
      },
      {
        icon: 'iconzhankai',
        name: '展開／折りたたみ',
        value: '/'
      },
      {
        icon: 'iconshanchu',
        name: 'ノードを削除',
        value: 'Delete | Backspace'
      },
      {
        icon: 'iconshanchu',
        name: 'このノードだけ削除',
        value: 'Shift + Backspace'
      },
      {
        icon: 'iconfuzhi',
        name: 'ノードをコピー',
        value: `${ctrl} + C`
      },
      {
        icon: 'iconjianqie',
        name: 'ノードを切り取り',
        value: `${ctrl} + X`
      },
      {
        icon: 'iconniantie',
        name: 'ノードを貼り付け',
        value: `${ctrl} + V`
      },
      {
        icon: 'iconbianji',
        name: 'ノードを編集',
        value: macFn + 'F2'
      },
      {
        icon: 'iconhuanhang',
        name: '改行',
        value: `Shift + ${enter}`
      },
      {
        icon: 'iconhoutui-shi',
        name: '元に戻す',
        value: `${ctrl} + Z`
      },
      {
        icon: 'iconqianjin1',
        name: 'やり直し',
        value: `${ctrl} + Y`
      },
      {
        icon: 'iconquanxuan',
        name: 'すべて選択',
        value: `${ctrl} + A`
      },
      {
        icon: 'iconquanxuan',
        name: '複数選択',
        value: `右ドラッグ / ${ctrl} + クリック`
      },
      {
        icon: 'iconzhengli',
        name: 'レイアウトを整える',
        value: `${ctrl} + L`
      },
      {
        icon: 'iconsousuo',
        name: '検索と置換',
        value: `${ctrl} + F`
      }
    ]
  },
  {
    type: '画面の操作',
    list: [
      {
        icon: 'iconfangda',
        name: '拡大',
        value: `${ctrl} + +`
      },
      {
        icon: 'iconsuoxiao',
        name: '縮小',
        value: `${ctrl} + -`
      },
      {
        icon: 'iconfangda',
        name: '拡大／縮小',
        value: `${ctrl} + マウスホイール`
      },
      {
        icon: 'icondingwei',
        name: 'ルートノードに戻る',
        value: `${ctrl} + ${enter}`
      },
      {
        icon: 'iconquanping1',
        name: '画面に合わせる',
        value: `${ctrl} + i`
      }
    ]
  },
  {
    type: 'アウトラインの操作',
    list: [
      {
        icon: 'iconhuanhang',
        name: '改行',
        value: `Shift + ${enter}`
      },
      {
        icon: 'iconshanchu',
        name: 'このノードだけ削除',
        value: 'Delete'
      },
      {
        icon: 'icontianjiazijiedian',
        name: '子ノードを追加',
        value: 'Tab'
      },
      {
        icon: 'iconjiedian',
        name: '同じ階層にノードを追加',
        value: enter
      },
      {
        icon: 'icondodeparent',
        name: '1つ上の階層へ',
        value: 'Shift + Tab'
      }
    ]
  }
]

// 形状列表
export const shapeList = [
  {
    name: '長方形',
    value: 'rectangle'
  },
  {
    name: 'ひし形',
    value: 'diamond'
  },
  {
    name: '平行四辺形',
    value: 'parallelogram'
  },
  {
    name: '角丸長方形',
    value: 'roundedRectangle'
  },
  {
    name: '八角形',
    value: 'octagonalRectangle'
  },
  {
    name: '外向き矢羽',
    value: 'outerTriangularRectangle'
  },
  {
    name: '内向き矢羽',
    value: 'innerTriangularRectangle'
  },
  {
    name: '楕円',
    value: 'ellipse'
  },
  {
    name: '円',
    value: 'circle'
  }
]

// 侧边栏列表
export const sidebarTriggerList = [
  {
    name: 'ノード',
    value: 'nodeStyle',
    icon: 'iconzhuti'
  },
  {
    name: 'スタイル',
    value: 'baseStyle',
    icon: 'iconyangshi'
  },
  {
    name: 'テーマ',
    value: 'theme',
    icon: 'iconjingzi'
  },
  {
    name: '構造',
    value: 'structure',
    icon: 'iconjiegou'
  },
  {
    name: '箇条書き',
    value: 'outline',
    icon: 'iconfuhao-dagangshu'
  },
  // {
  //   name: 'AI',
  //   value: 'ai',
  //   icon: 'iconAIshengcheng'
  // },
  {
    name: '設定',
    value: 'setting',
    icon: 'iconshezhi'
  },
  // {
  //   name: 'ShortcutKey',
  //   value: 'shortcutKey',
  //   icon: 'iconjianpan'
  // }
]

// 下载类型列表
export const downTypeList = [
  {
    name: 'SMMファイル',
    type: 'smm',
    icon: 'iconwenjian',
    desc:
      'このアプリ専用の形式。読み込み直して編集を続けられます'
  },
  {
    name: '画像',
    type: 'png',
    icon: 'iconPNG',
    desc: '一般的な画像形式。閲覧や共有に向いています'
  },
  {
    name: 'SVG',
    type: 'svg',
    icon: 'iconSVG',
    desc: '拡大しても荒れない画像形式'
  },
  {
    name: 'PDF',
    type: 'pdf',
    icon: 'iconpdf',
    desc: '閲覧や印刷に向いています'
  },
  {
    name: 'Markdown',
    type: 'md',
    icon: 'iconmarkdown',
    desc: 'Markdown形式。ほかのソフトでも開けます'
  },
  {
    name: 'XMind',
    type: 'xmind',
    icon: 'iconxmind',
    desc: 'XMindで開けるファイル'
  },
  {
    name: 'テキスト',
    type: 'txt',
    icon: 'iconTXT',
    desc: '書式なしのテキストファイル'
  },
  {
    name: 'Excel',
    type: 'xlsx',
    icon: 'iconfile-excel',
    desc: '表形式。Excelで編集できます'
  },
  {
    name: 'FreeMind',
    type: 'mm',
    icon: 'iconfreemind',
    desc: 'FreeMindで開けるファイル'
  },
  {
    name: 'JSON',
    type: 'json',
    icon: 'iconjson',
    desc: 'データ交換用の形式。読み込み直せます'
  },
]

// 编号类型列表
export const numberTypeList = [
  {
    name: 'なし',
    value: ''
  },
  {
    name: '1, 2, 3',
    value: 1
  },
  {
    name: '1., 2., 3.',
    value: 2
  },
  {
    name: '(1), (2), (3)',
    value: 3
  },
  {
    name: 'a., b., c.',
    value: 4
  },
  {
    name: 'A., B., C.',
    value: 5
  },
  {
    name: 'i., ii., iii.',
    value: 6
  },
  {
    name: 'I., II., III.',
    value: 7
  },
  {
    name: '一、二、三、',
    value: 8
  }
]

// 编号层级列表
export const numberLevelList = [
  {
    name: '1階層',
    value: 1
  },
  {
    name: '2階層',
    value: 2
  },
  {
    name: '3階層',
    value: 3
  },
  {
    name: 'すべての階層',
    value: 0
  }
]

// 背景渐变方向
export const linearGradientDirList = [
  {
    name: '左から右',
    value: '1',
    start: [0, 0],
    end: [1, 0]
  },
  {
    name: '右から左',
    value: '2',
    start: [1, 0],
    end: [0, 0]
  },
  {
    name: '上から下',
    value: '3',
    start: [0, 0],
    end: [0, 1]
  },
  {
    name: '下から上',
    value: '4',
    start: [0, 1],
    end: [0, 0]
  },
  {
    name: '左上から右下',
    value: '5',
    start: [0, 0],
    end: [1, 1]
  },
  {
    name: '左下から右上',
    value: '6',
    start: [0, 1],
    end: [1, 0]
  },
  {
    name: '右上から左下',
    value: '7',
    start: [1, 0],
    end: [0, 1]
  },
  {
    name: '右下から左上',
    value: '8',
    start: [1, 1],
    end: [0, 0]
  }
]

// 文本对齐方式
export const alignList = [
  {
    name: '左揃え',
    value: 'left'
  },
  {
    name: '中央揃え',
    value: 'center'
  },
  {
    name: '右揃え',
    value: 'right'
  }
]

// 结构列表
export const layoutGroupList = [
  {
    name: 'ロジック図',
    list: ['logicalStructure', 'logicalStructureLeft']
  },
  {
    name: 'マインドマップ',
    list: ['mindMap']
  },
  {
    name: '組織図',
    list: ['organizationStructure']
  },
  {
    name: 'ツリー（目次）',
    list: ['catalogOrganization']
  },
  {
    name: 'タイムライン',
    list: [
      'timeline',
      'timeline2',
      'verticalTimeline'
    ]
  },
  {
    name: 'フィッシュボーン',
    list: ['fishbone']
  }
]
