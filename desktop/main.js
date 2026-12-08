// SimpleMindMap を Windows デスクトップアプリとして開くための Electron 起動ファイル
// 通常モード: リポジトリ直下の index.html（ビルド済み）を開く
// 開発モード (MINDMAP_DEV=1): web/ の開発サーバー (http://localhost:8080) を開き、
//   ソースを保存すると画面が自動で更新される
const { app, BrowserWindow, shell, session, Menu } = require('electron')
const path = require('path')
const http = require('http')

const isDev = process.env.MINDMAP_DEV === '1'
const DEV_URL = 'http://localhost:8080'

// 開発サーバーが立ち上がるまで待つ
function waitForServer(url, timeoutMs = 180000) {
  const start = Date.now()
  return new Promise((resolve, reject) => {
    const tryOnce = () => {
      http
        .get(url, res => {
          res.resume()
          resolve()
        })
        .on('error', () => {
          if (Date.now() - start > timeoutMs) reject(new Error('dev server timeout'))
          else setTimeout(tryOnce, 1000)
        })
    }
    tryOnce()
  })
}

async function createWindow() {
  // 元のページに入っている外部のアクセス解析 (51.la) を止める
  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ['*://*.51.la/*'] },
    (details, cb) => cb({ cancel: true })
  )

  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    title: 'Mind Map',
    icon: path.join(__dirname, '..', 'dist', 'logo.ico'),
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  })

  // リンクは既定のブラウザで開く
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url)
    return { action: 'deny' }
  })

  if (isDev) {
    await waitForServer(DEV_URL)
    await win.loadURL(DEV_URL)
    win.webContents.openDevTools({ mode: 'detach' })
  } else {
    await win.loadFile(path.join(__dirname, '..', 'index.html'))
  }
}

Menu.setApplicationMenu(
  Menu.buildFromTemplate([
    {
      label: '表示',
      submenu: [
        { role: 'reload', label: '再読み込み' },
        { role: 'toggleDevTools', label: '開発者ツール' },
        { type: 'separator' },
        { role: 'resetZoom', label: '拡大率を戻す' },
        { role: 'zoomIn', label: '拡大' },
        { role: 'zoomOut', label: '縮小' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '全画面' }
      ]
    },
    { role: 'editMenu', label: '編集' }
  ])
)

app.whenReady().then(createWindow)
app.on('window-all-closed', () => app.quit())
