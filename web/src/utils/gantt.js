// ガントチャート用のデータ処理（マインドマップのノードと連動）
// 各ノードの data.gantt に { start, end, progress, deps } を保存する
//   start / end : 'YYYY-MM-DD'（end はその日を含む）
//   progress    : 0〜100
//   deps        : 先行タスク（このタスクの前に終わるべきノード）の uid の配列

const DAY = 24 * 60 * 60 * 1000

export const parseDate = str => {
  const [y, m, d] = String(str)
    .split('-')
    .map(Number)
  return new Date(y, m - 1, d)
}

export const formatDate = date => {
  const d = date instanceof Date ? date : parseDate(date)
  const p = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export const today = () => formatDate(new Date())

export const addDays = (str, n) => {
  const d = parseDate(str)
  d.setDate(d.getDate() + n)
  return formatDate(d)
}

// b - a の日数
export const diffDays = (a, b) =>
  Math.round((parseDate(b) - parseDate(a)) / DAY)

export const stripHtml = text => {
  if (!text) return ''
  const s = String(text)
  if (!/[<&]/.test(s)) return s
  const div = document.createElement('div')
  div.innerHTML = s
  return (div.textContent || '').trim()
}

// ツリーを上から順に並べた行の一覧
export const collectRows = root => {
  const rows = []
  const walk = (node, depth, parentUid) => {
    if (!node || !node.data) return
    const uid = node.data.uid
    if (!uid) return
    const children = (node.children || []).filter(c => c && c.data)
    rows.push({
      uid,
      text: stripHtml(node.data.text) || '（無題）',
      depth,
      parentUid,
      data: node.data,
      childUids: children.map(c => c.data.uid)
    })
    children.forEach(c => walk(c, depth + 1, uid))
  }
  walk(root, 0, null)
  return rows
}

export const hasSchedule = data =>
  !!(data && data.gantt && data.gantt.start && data.gantt.end)

// 自分に日程がなく、下の階層に日程があるノードは「まとめ行」として期間を計算する
export const computeSummaries = rows => {
  const byUid = {}
  rows.forEach(r => (byUid[r.uid] = r))
  const span = {}
  const calc = uid => {
    if (span[uid] !== undefined) return span[uid]
    const r = byUid[uid]
    let s = null
    let e = null
    if (hasSchedule(r.data)) {
      s = r.data.gantt.start
      e = r.data.gantt.end
    }
    r.childUids.forEach(c => {
      const cs = calc(c)
      if (!cs) return
      if (!s || cs.start < s) s = cs.start
      if (!e || cs.end > e) e = cs.end
    })
    span[uid] = s ? { start: s, end: e } : null
    return span[uid]
  }
  rows.forEach(r => calc(r.uid))
  return span
}

// 先行タスクの一覧から、ある uid の後ろにつながるタスクを全部集める
const dependentsOf = (scheduled, uid) => {
  const result = []
  const seen = new Set([uid])
  const queue = [uid]
  while (queue.length) {
    const cur = queue.shift()
    Object.keys(scheduled).forEach(k => {
      const g = scheduled[k].gantt
      if (!seen.has(k) && (g.deps || []).includes(cur)) {
        seen.add(k)
        result.push(k)
        queue.push(k)
      }
    })
  }
  return result
}

// a を b の先行タスクにすると循環するか
export const wouldCreateCycle = (scheduled, fromUid, toUid) => {
  if (fromUid === toUid) return true
  return dependentsOf(scheduled, toUid).includes(fromUid)
}

// 先行タスクが終わる前に始まっているタスクを後ろにずらす（finish-to-start）
export const enforceDependencies = scheduled => {
  const moved = new Set()
  for (let i = 0; i < 200; i++) {
    let changed = false
    Object.keys(scheduled).forEach(uid => {
      const g = scheduled[uid].gantt
      const deps = (g.deps || []).filter(d => scheduled[d])
      if (!deps.length) return
      let earliest = null
      deps.forEach(d => {
        const next = addDays(scheduled[d].gantt.end, 1)
        if (!earliest || next > earliest) earliest = next
      })
      if (g.start < earliest) {
        const shift = diffDays(g.start, earliest)
        g.start = addDays(g.start, shift)
        g.end = addDays(g.end, shift)
        moved.add(uid)
        changed = true
      }
    })
    if (!changed) break
  }
  return moved
}

// あるタスクの日程を変えたときに、後ろにつながるタスクを一緒にずらす
// scheduled: { uid: data } （data.gantt を直接書き換える）
export const applyChange = (scheduled, uid, newStart, newEnd) => {
  const g = scheduled[uid].gantt
  const endDelta = diffDays(g.end, newEnd)
  g.start = newStart
  g.end = newEnd < newStart ? newStart : newEnd
  const changed = new Set([uid])
  if (endDelta !== 0) {
    dependentsOf(scheduled, uid).forEach(k => {
      const dg = scheduled[k].gantt
      dg.start = addDays(dg.start, endDelta)
      dg.end = addDays(dg.end, endDelta)
      changed.add(k)
    })
  }
  enforceDependencies(scheduled).forEach(k => changed.add(k))
  return changed
}

// rows から frappe-gantt 用のタスク一覧を作る
export const buildTasks = rows => {
  const span = computeSummaries(rows)
  const scheduledUids = new Set(
    rows.filter(r => hasSchedule(r.data)).map(r => r.uid)
  )
  const t = today()
  return rows.map(r => {
    if (hasSchedule(r.data)) {
      const g = r.data.gantt
      return {
        id: r.uid,
        name: r.text,
        start: g.start,
        end: g.end,
        progress: Number(g.progress) || 0,
        dependencies: (g.deps || []).filter(d => scheduledUids.has(d)),
        custom_class: 'g-own'
      }
    }
    if (span[r.uid]) {
      return {
        id: r.uid,
        name: r.text,
        start: span[r.uid].start,
        end: span[r.uid].end,
        progress: 0,
        dependencies: [],
        custom_class: 'g-summary'
      }
    }
    // 日程なし: 行だけ確保して棒は隠す
    return {
      id: r.uid,
      name: r.text,
      start: t,
      end: t,
      progress: 0,
      dependencies: [],
      custom_class: 'g-unscheduled'
    }
  })
}

// 日程を持つノードを { uid: data } にまとめる
export const scheduledMap = rows => {
  const map = {}
  rows.forEach(r => {
    if (hasSchedule(r.data)) map[r.uid] = r.data
  })
  return map
}
