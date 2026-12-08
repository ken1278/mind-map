<template>
  <div
    class="ganttPanel"
    v-if="show"
    :style="{ height: panelHeight + 'px' }"
    @mousedown.stop
    @keydown.stop
  >
    <div class="resizeBar" @mousedown="startResize"></div>
    <div class="ganttHeader">
      <div class="ganttTitle">ガントチャート</div>
      <el-radio-group v-model="viewMode" size="mini" @change="changeView">
        <el-radio-button label="Day">日</el-radio-button>
        <el-radio-button label="Week">週</el-radio-button>
        <el-radio-button label="Month">月</el-radio-button>
      </el-radio-group>
      <el-button size="mini" @click="scrollToday">今日</el-button>
      <el-button size="mini" type="primary" plain @click="addSelected"
        >選択中のノードを追加</el-button
      >
      <el-button size="mini" plain @click="chainChildren"
        >子ノードを順番につなぐ</el-button
      >
      <span class="hint"
        >棒をドラッグで移動・端で期間変更。つながった後ろのタスクも一緒にずれます。行をダブルクリックで詳細設定</span
      >
      <div class="closeBtn" @click="close" title="閉じる">×</div>
    </div>
    <div class="ganttBody" ref="body">
      <div class="leftCol" :style="{ width: leftWidth + 'px' }">
        <div class="leftHead" :style="{ height: headerHeight + 'px' }">
          <span class="colName">項目</span>
          <span class="colDate">開始</span>
          <span class="colDate">終了</span>
        </div>
        <div class="leftRows" ref="leftRows" @wheel="onLeftWheel">
          <div
            class="leftRow"
            v-for="row in rows"
            :key="row.uid"
            :style="{ height: rowHeight + 'px' }"
            :class="{
              active: activeUids.includes(row.uid),
              summary: rowKind(row) === 'summary'
            }"
            @click="selectNode(row.uid)"
            @dblclick="openEdit(row.uid)"
          >
            <span
              class="colName"
              :style="{ paddingLeft: 6 + row.depth * 14 + 'px' }"
              :title="row.text"
              >{{ row.text }}</span
            >
            <template v-if="rowKind(row) === 'own'">
              <span class="colDate">{{ shortDate(row.data.gantt.start) }}</span>
              <span class="colDate">{{ shortDate(row.data.gantt.end) }}</span>
            </template>
            <template v-else-if="rowKind(row) === 'summary'">
              <span class="colDate muted">{{
                shortDate(summaries[row.uid].start)
              }}</span>
              <span class="colDate muted">{{
                shortDate(summaries[row.uid].end)
              }}</span>
            </template>
            <template v-else>
              <span class="addBtn" @click.stop="scheduleRow(row.uid)"
                >＋日程</span
              >
            </template>
          </div>
        </div>
      </div>
      <div class="chartCol" ref="chartWrap"></div>
    </div>

    <el-dialog
      title="タスクの設定"
      :visible.sync="editVisible"
      width="520px"
      append-to-body
    >
      <el-form label-width="130px" size="small" v-if="editUid">
        <el-form-item label="項目">
          <span>{{ editName }}</span>
        </el-form-item>
        <el-form-item label="期間">
          <el-date-picker
            v-model="editRange"
            type="daterange"
            value-format="yyyy-MM-dd"
            range-separator="〜"
            start-placeholder="開始日"
            end-placeholder="終了日"
            :clearable="false"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="進み具合">
          <el-slider
            v-model="editProgress"
            :step="5"
            show-input
            input-size="mini"
          ></el-slider>
        </el-form-item>
        <el-form-item label="前のタスク">
          <el-select
            v-model="editDeps"
            multiple
            filterable
            placeholder="これが終わってから始めるタスク"
            style="width: 100%"
          >
            <el-option
              v-for="opt in depOptions"
              :key="opt.uid"
              :label="opt.text"
              :value="opt.uid"
            ></el-option>
          </el-select>
          <div class="formTip">
            前のタスクがずれると、このタスクも同じだけずれます
          </div>
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button size="small" type="danger" plain @click="removeSchedule"
          >日程を外す</el-button
        >
        <el-button size="small" @click="editVisible = false"
          >キャンセル</el-button
        >
        <el-button size="small" type="primary" @click="saveEdit"
          >OK</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import Gantt from 'frappe-gantt/dist/frappe-gantt.umd.js'
import 'frappe-gantt/dist/frappe-gantt.css'
import {
  collectRows,
  computeSummaries,
  buildTasks,
  scheduledMap,
  applyChange,
  enforceDependencies,
  wouldCreateCycle,
  hasSchedule,
  formatDate,
  addDays,
  today
} from '@/utils/gantt'

const BAR_HEIGHT = 24
const PADDING = 14
const UPPER_HEADER = 40
const LOWER_HEADER = 28
const DEFAULT_DAYS = 3

export default {
  name: 'GanttPanel',
  props: {
    mindMap: {
      type: Object
    }
  },
  data() {
    let h = 360
    try {
      h = Number(localStorage.getItem('GANTT_PANEL_HEIGHT')) || 360
    } catch (e) {}
    return {
      show: false,
      panelHeight: h,
      leftWidth: 300,
      viewMode: 'Day',
      rows: [],
      summaries: {},
      activeUids: [],
      rowHeight: BAR_HEIGHT + PADDING,
      headerHeight: UPPER_HEADER + LOWER_HEADER + 10,
      editVisible: false,
      editUid: '',
      editName: '',
      editRange: [],
      editProgress: 0,
      editDeps: []
    }
  },
  computed: {
    depOptions() {
      if (!this.editUid) return []
      const scheduled = scheduledMap(this.rows)
      return this.rows.filter(
        r =>
          r.uid !== this.editUid &&
          hasSchedule(r.data) &&
          !wouldCreateCycle(scheduled, r.uid, this.editUid)
      )
    }
  },
  created() {
    this.$bus.$on('toggleGantt', this.toggle)
    this.$bus.$on('data_change', this.onDataChange)
    this.$bus.$on('back_forward', this.onDataChange)
    this.$bus.$on('node_active', this.onNodeActive)
  },
  beforeDestroy() {
    this.$bus.$off('toggleGantt', this.toggle)
    this.$bus.$off('data_change', this.onDataChange)
    this.$bus.$off('back_forward', this.onDataChange)
    this.$bus.$off('node_active', this.onNodeActive)
    this.destroyChart()
  },
  methods: {
    toggle() {
      if (this.show) {
        this.close()
      } else {
        this.show = true
        this.$nextTick(() => this.render(true))
      }
    },

    close() {
      this.destroyChart()
      this.show = false
    },

    root() {
      return this.mindMap && this.mindMap.renderer
        ? this.mindMap.renderer.renderTree
        : null
    },

    rowKind(row) {
      if (hasSchedule(row.data)) return 'own'
      if (this.summaries[row.uid]) return 'summary'
      return 'none'
    },

    shortDate(str) {
      if (!str) return ''
      const [, m, d] = str.split('-')
      return `${Number(m)}/${Number(d)}`
    },

    onDataChange() {
      if (!this.show) return
      clearTimeout(this.renderTimer)
      this.renderTimer = setTimeout(() => this.render(false), 50)
    },

    onNodeActive(node, list) {
      this.activeUids = (list || []).map(n => n.getData('uid'))
    },

    // マインドマップの最新データからガントを描き直す
    render(first) {
      const root = this.root()
      if (!root) return
      this.rows = collectRows(root)
      this.summaries = computeSummaries(this.rows)
      const tasks = buildTasks(this.rows)
      const wrap = this.$refs.chartWrap
      if (!wrap) return
      const height = Math.max(
        120,
        this.$refs.body ? this.$refs.body.clientHeight : this.panelHeight - 50
      )
      if (!this.gantt || first) {
        this.destroyChart()
        wrap.innerHTML = ''
        this.gantt = new Gantt(wrap, tasks, {
          bar_height: BAR_HEIGHT,
          padding: PADDING,
          upper_header_height: UPPER_HEADER,
          lower_header_height: LOWER_HEADER,
          container_height: height,
          view_mode: this.viewMode,
          language: 'ja',
          today_button: false,
          view_mode_select: false,
          move_dependencies: false,
          infinite_padding: false,
          popup_on: 'click',
          popup: ctx => this.makePopup(ctx),
          on_date_change: (task, start, end) =>
            this.onBarDateChange(task, start, end),
          on_progress_change: (task, progress) =>
            this.onBarProgress(task, progress),
          on_double_click: task => this.openEdit(task.id),
          on_click: task => this.selectNode(task.id, true)
        })
        this.bindScrollSync()
      } else {
        const c = this.container()
        const left = c ? c.scrollLeft : 0
        const top = c ? c.scrollTop : 0
        this.gantt.options.scroll_to = null
        this.gantt.refresh(tasks)
        this.$nextTick(() => {
          const c2 = this.container()
          if (c2) {
            c2.scrollLeft = left
            c2.scrollTop = top
          }
          this.bindScrollSync()
        })
      }
    },

    container() {
      return this.$refs.chartWrap
        ? this.$refs.chartWrap.querySelector('.gantt-container') ||
            this.$refs.chartWrap
        : null
    },

    bindScrollSync() {
      const c = this.container()
      if (!c || c._ganttSyncBound) return
      c._ganttSyncBound = true
      c.addEventListener('scroll', () => {
        if (this.$refs.leftRows) this.$refs.leftRows.scrollTop = c.scrollTop
      })
    },

    onLeftWheel(e) {
      const c = this.container()
      if (c) c.scrollTop += e.deltaY
    },

    destroyChart() {
      if (this.$refs.chartWrap) this.$refs.chartWrap.innerHTML = ''
      this.gantt = null
    },

    makePopup(ctx) {
      const row = this.rows.find(r => r.uid === ctx.task.id)
      ctx.set_title(ctx.task.name)
      if (!row) return
      if (hasSchedule(row.data)) {
        const g = row.data.gantt
        const deps = (g.deps || [])
          .map(d => (this.rows.find(r => r.uid === d) || {}).text)
          .filter(Boolean)
        ctx.set_subtitle(
          `${this.shortDate(g.start)} 〜 ${this.shortDate(g.end)}`
        )
        ctx.set_details(
          `進み具合: ${Math.round(g.progress || 0)}%` +
            (deps.length ? `<br/>前のタスク: ${deps.join('、')}` : '')
        )
      } else {
        ctx.set_subtitle('下の階層の日程から自動で計算しています')
        ctx.set_details('')
      }
    },

    // 変更をマインドマップに記録（保存・元に戻すに対応）
    commit() {
      this.mindMap.command.addHistory()
      this.render(false)
    },

    onBarDateChange(task, start, end) {
      const scheduled = scheduledMap(this.rows)
      if (!scheduled[task.id]) {
        // まとめ行は動かせないので元に戻す
        this.render(false)
        return
      }
      const newStart = formatDate(start)
      const newEnd = formatDate(end)
      const changed = applyChange(scheduled, task.id, newStart, newEnd)
      this.commit()
      this.notifyMoved(changed)
    },

    // ドラッグ中に何度か呼ばれても、お知らせは1回にまとめる
    notifyMoved(changed) {
      changed.forEach(u => (this.movedUids = this.movedUids || new Set()).add(u))
      clearTimeout(this.notifyTimer)
      this.notifyTimer = setTimeout(() => {
        const n = this.movedUids ? this.movedUids.size - 1 : 0
        this.movedUids = null
        if (n > 0) {
          this.$message.success(
            `つながっている ${n} 件のタスクも一緒にずらしました`
          )
        }
      }, 400)
    },

    onBarProgress(task, progress) {
      const scheduled = scheduledMap(this.rows)
      if (!scheduled[task.id]) return this.render(false)
      scheduled[task.id].gantt.progress = Math.round(progress)
      this.commit()
    },

    selectNode(uid, fromChart) {
      if (!this.mindMap) return
      this.mindMap.execCommand('GO_TARGET_NODE', uid)
      if (!fromChart && this.gantt) {
        // 行をクリックしたらその棒の位置までスクロール
        const row = this.rows.find(r => r.uid === uid)
        const target =
          row && (hasSchedule(row.data) ? row.data.gantt : this.summaries[uid])
        if (target) this.gantt.set_scroll_position(target.start)
      }
    },

    // 日程のないノードに日程を入れる（同じ階層の直前のタスクの翌日から）
    scheduleRow(uid, silent) {
      const row = this.rows.find(r => r.uid === uid)
      if (!row || hasSchedule(row.data)) return false
      let start = today()
      const parent = this.rows.find(r => r.uid === row.parentUid)
      if (parent) {
        const idx = parent.childUids.indexOf(uid)
        for (let i = idx - 1; i >= 0; i--) {
          const prev = this.rows.find(r => r.uid === parent.childUids[i])
          if (prev && hasSchedule(prev.data)) {
            start = addDays(prev.data.gantt.end, 1)
            break
          }
        }
      }
      this.$set(row.data, 'gantt', {
        start,
        end: addDays(start, DEFAULT_DAYS - 1),
        progress: 0,
        deps: []
      })
      if (!silent) this.commit()
      return true
    },

    selectedUids() {
      const list = this.mindMap.renderer.activeNodeList || []
      return list.map(n => n.getData('uid'))
    },

    addSelected() {
      const uids = this.selectedUids()
      if (!uids.length) {
        this.$message.warning('マインドマップでノードを選択してください')
        return
      }
      let n = 0
      uids.forEach(uid => {
        if (this.scheduleRow(uid, true)) n++
      })
      if (n) {
        this.commit()
        this.$message.success(`${n} 件をガントチャートに追加しました`)
      } else {
        this.$message.info('選択中のノードはすでに追加済みです')
      }
    },

    // 選択中のノードの子を上から順に「前のタスク」でつなぐ
    chainChildren() {
      const uids = this.selectedUids()
      if (uids.length !== 1) {
        this.$message.warning('親にあたるノードを1つ選択してください')
        return
      }
      const parent = this.rows.find(r => r.uid === uids[0])
      if (!parent || !parent.childUids.length) {
        this.$message.warning('選択中のノードには子ノードがありません')
        return
      }
      const children = parent.childUids.map(u =>
        this.rows.find(r => r.uid === u)
      )
      children.forEach(c => this.scheduleRow(c.uid, true))
      for (let i = 1; i < children.length; i++) {
        const g = children[i].data.gantt
        const prevUid = children[i - 1].uid
        if (!g.deps) this.$set(g, 'deps', [])
        if (!g.deps.includes(prevUid)) g.deps.push(prevUid)
      }
      enforceDependencies(scheduledMap(this.rows))
      this.commit()
      this.$message.success(
        `${children.length} 件の子ノードを順番につなぎました`
      )
    },

    openEdit(uid) {
      const row = this.rows.find(r => r.uid === uid)
      if (!row) return
      if (!hasSchedule(row.data)) {
        if (this.summaries[uid]) {
          this.$message.info(
            'この行は下の階層の日程から自動計算しています。日程を入れる場合は「＋日程」の付いた行を使ってください'
          )
          return
        }
        this.scheduleRow(uid)
      }
      const g = row.data.gantt
      this.editUid = uid
      this.editName = row.text
      this.editRange = [g.start, g.end]
      this.editProgress = Number(g.progress) || 0
      this.editDeps = [...(g.deps || [])]
      this.editVisible = true
    },

    saveEdit() {
      const scheduled = scheduledMap(this.rows)
      const data = scheduled[this.editUid]
      if (!data) return (this.editVisible = false)
      data.gantt.progress = this.editProgress
      this.$set(
        data.gantt,
        'deps',
        this.editDeps.filter(
          d => !wouldCreateCycle(scheduled, d, this.editUid)
        )
      )
      const [s, e] = this.editRange || []
      const changed = applyChange(
        scheduled,
        this.editUid,
        s || data.gantt.start,
        e || data.gantt.end
      )
      this.editVisible = false
      this.commit()
      this.notifyMoved(changed)
    },

    removeSchedule() {
      const uid = this.editUid
      this.rows.forEach(r => {
        if (hasSchedule(r.data) && (r.data.gantt.deps || []).includes(uid)) {
          r.data.gantt.deps = r.data.gantt.deps.filter(d => d !== uid)
        }
      })
      const row = this.rows.find(r => r.uid === uid)
      if (row) this.$delete(row.data, 'gantt')
      this.editVisible = false
      this.commit()
    },

    changeView() {
      if (this.gantt) this.gantt.change_view_mode(this.viewMode)
    },

    scrollToday() {
      if (this.gantt) this.gantt.scroll_current()
    },

    startResize(e) {
      const startY = e.clientY
      const startH = this.panelHeight
      const move = ev => {
        this.panelHeight = Math.min(
          window.innerHeight - 80,
          Math.max(200, startH + (startY - ev.clientY))
        )
      }
      const up = () => {
        window.removeEventListener('mousemove', move)
        window.removeEventListener('mouseup', up)
        try {
          localStorage.setItem('GANTT_PANEL_HEIGHT', this.panelHeight)
        } catch (err) {}
        this.render(true)
      }
      window.addEventListener('mousemove', move)
      window.addEventListener('mouseup', up)
    }
  }
}
</script>

<style lang="less" scoped>
.ganttPanel {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1500;
  background: #fff;
  border-top: 1px solid #dcdfe6;
  box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;

  .resizeBar {
    position: absolute;
    top: -4px;
    left: 0;
    right: 0;
    height: 8px;
    cursor: ns-resize;
  }

  .ganttHeader {
    height: 44px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 12px;
    border-bottom: 1px solid #ebeef5;

    .ganttTitle {
      font-weight: bold;
      font-size: 14px;
      margin-right: 6px;
    }

    .el-button + .el-button {
      margin-left: 0;
    }

    .hint {
      color: #909399;
      font-size: 12px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      flex: 1;
    }

    .closeBtn {
      font-size: 22px;
      cursor: pointer;
      color: #909399;
      padding: 0 6px;

      &:hover {
        color: #303133;
      }
    }
  }

  .ganttBody {
    flex: 1;
    display: flex;
    overflow: hidden;
    min-height: 0;
  }

  .leftCol {
    flex-shrink: 0;
    border-right: 1px solid #dcdfe6;
    display: flex;
    flex-direction: column;
    font-size: 12px;

    .leftHead {
      display: flex;
      align-items: flex-end;
      padding-bottom: 6px;
      border-bottom: 1px solid #c7c7c7;
      color: #606266;
      font-weight: bold;
      flex-shrink: 0;
    }

    .leftRows {
      flex: 1;
      overflow: hidden;
    }

    .leftRow {
      display: flex;
      align-items: center;
      border-bottom: 1px solid #ebeff2;
      cursor: pointer;
      box-sizing: border-box;

      &:hover {
        background: #f5f7fa;
      }

      &.active {
        background: #ecf5ff;
      }

      &.summary .colName {
        font-weight: bold;
      }
    }

    .colName {
      flex: 1;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      padding-left: 6px;
    }

    .colDate {
      width: 52px;
      text-align: center;
      color: #303133;

      &.muted {
        color: #909399;
      }
    }

    .addBtn {
      width: 104px;
      text-align: center;
      color: #409eff;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .chartCol {
    flex: 1;
    min-width: 0;
    overflow: hidden;
  }

  .formTip {
    color: #909399;
    font-size: 12px;
    line-height: 1.5;
  }
}
</style>

<style lang="less">
/* frappe-gantt の棒の見た目 */
.ganttPanel .gantt {
  .g-unscheduled {
    display: none;
  }

  .g-own .bar {
    fill: #a3d5f7;
  }

  .g-own .bar-progress {
    fill: #409eff;
  }

  .g-summary {
    pointer-events: none;

    .bar {
      fill: #606266;
      height: 10px;
      transform: translateY(7px);
    }

    .bar-progress {
      display: none;
    }

    .bar-label {
      fill: #303133;
      font-weight: bold;
    }
  }

  .bar-label {
    font-family: 'Yu Gothic UI', 'Yu Gothic', Meiryo, sans-serif;
    font-size: 12px;
  }
}
</style>
