// 笔记接口定义
interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  createdAt: number;
  updatedAt: number;
  template?: string;
  kanbanStatus?: 'todo' | 'in-progress' | 'done'; // 看板状态
  isEncrypted: boolean; // 是否加密
  isHidden: boolean; // 是否隐藏
  isDeleted: boolean; // 是否在回收站
  deletedAt: number | null; // 删除时间
}

// 视图类型
type ViewType = 'list' | 'outline' | 'timeline' | 'heatmap' | 'kanban' | 'mindmap';

// 看板列定义
interface KanbanColumn {
  id: 'todo' | 'in-progress' | 'done';
  title: string;
  icon: string;
  color: string;
}

// 看板列配置
const kanbanColumns: KanbanColumn[] = [
  { id: 'todo', title: '待办', icon: '📋', color: '#6b7280' },
  { id: 'in-progress', title: '进行中', icon: '🔄', color: '#f59e0b' },
  { id: 'done', title: '已完成', icon: '✅', color: '#10b981' }
];

// 思维导图节点
interface MindMapNode {
  id: string;
  text: string;
  children: MindMapNode[];
  collapsed?: boolean;
}

// 排序类型
type SortType = 'updated' | 'created' | 'title' | 'pinned';
type SortOrder = 'desc' | 'asc';

// 模板接口
interface NoteTemplate {
  id: string;
  name: string;
  icon: string;
  description: string;
  tags: string[];
  content: string;
}

// 预设模板
const templates: NoteTemplate[] = [
  {
    id: 'today-plan',
    name: '今日计划',
    icon: '📅',
    description: '规划今天的待办事项',
    tags: ['计划', '日常'],
    content: `<h2>📅 今日计划</h2>
<p>${new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
<hr>
<h3>🎯 今日目标</h3>
<ul>
  <li><input type="checkbox"> 任务 1</li>
  <li><input type="checkbox"> 任务 2</li>
  <li><input type="checkbox"> 任务 3</li>
</ul>
<h3>⏰ 时间安排</h3>
<ul>
  <li>08:00 - </li>
  <li>12:00 - </li>
  <li>14:00 - </li>
  <li>18:00 - </li>
</ul>
<h3>📝 备注</h3>
<p></p>`
  },
  {
    id: 'tomorrow-plan',
    name: '明日计划',
    icon: '📆',
    description: '提前规划明天的任务',
    tags: ['计划', '日常'],
    content: `<h2>📆 明日计划</h2>
<p>${new Date(Date.now() + 86400000).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
<hr>
<h3>🎯 明日目标</h3>
<ul>
  <li><input type="checkbox"> 任务 1</li>
  <li><input type="checkbox"> 任务 2</li>
  <li><input type="checkbox"> 任务 3</li>
</ul>
<h3>⏰ 时间安排</h3>
<ul>
  <li>08:00 - </li>
  <li>12:00 - </li>
  <li>14:00 - </li>
  <li>18:00 - </li>
</ul>
<h3>📝 备注</h3>
<p></p>`
  },
  {
    id: 'weekly-plan',
    name: '周计划',
    icon: '📊',
    description: '规划一周的工作和生活',
    tags: ['计划', '周'],
    content: `<h2>📊 本周计划</h2>
<p>第 ${Math.ceil((new Date().getDate()) / 7)} 周 · ${new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })}</p>
<hr>
<h3>周一</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>
<h3>周二</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>
<h3>周三</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>
<h3>周四</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>
<h3>周五</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>
<h3>周末</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>
<h3>💡 本周重点</h3>
<p></p>`
  },
  {
    id: 'trip',
    name: '旅行计划',
    icon: '✈️',
    description: '记录旅行行程和安排',
    tags: ['旅行', '行程'],
    content: `<h2>✈️ 旅行计划</h2>
<p>旅行名称：</p>
<p>目的地：</p>
<p>时间： - </p>
<hr>
<h3>🚆 行程安排</h3>
<h4>Day 1</h4>
<ul>
  <li><strong>上午：</strong></li>
  <li><strong>下午：</strong></li>
  <li><strong>晚上：</strong></li>
</ul>
<h4>Day 2</h4>
<ul>
  <li><strong>上午：</strong></li>
  <li><strong>下午：</strong></li>
  <li><strong>晚上：</strong></li>
</ul>
<h3>🏨 住宿</h3>
<p></p>
<h3>🍜 美食推荐</h3>
<ul>
  <li></li>
</ul>
<h3>🎒 携带物品</h3>
<ul>
  <li><input type="checkbox"> 证件</li>
  <li><input type="checkbox"> 衣物</li>
  <li><input type="checkbox"> 电子设备</li>
  <li><input type="checkbox"> 洗漱用品</li>
</ul>
<h3>💰 预算</h3>
<p>交通：</p>
<p>住宿：</p>
<p>餐饮：</p>
<p>门票：</p>
<p>总计：</p>`
  },
  {
    id: 'meeting',
    name: '会议记录',
    icon: '📝',
    description: '记录会议要点和待办',
    tags: ['工作', '会议'],
    content: `<h2>📝 会议记录</h2>
<p><strong>会议主题：</strong></p>
<p><strong>时间：</strong> ${new Date().toLocaleString('zh-CN')}</p>
<p><strong>地点：</strong></p>
<p><strong>主持人：</strong></p>
<p><strong>参与者：</strong></p>
<hr>
<h3>📌 会议议程</h3>
<ol>
  <li></li>
  <li></li>
</ol>
<h3>💬 讨论内容</h3>
<p></p>
<h3>✅ 决议事项</h3>
<ul>
  <li></li>
</ul>
<h3>📋 待办事项</h3>
<table style="width:100%; border-collapse: collapse;">
  <tr style="background: var(--sidebar-bg);">
    <th style="border: 1px solid var(--border); padding: 8px;">事项</th>
    <th style="border: 1px solid var(--border); padding: 8px;">负责人</th>
    <th style="border: 1px solid var(--border); padding: 8px;">截止日期</th>
  </tr>
  <tr>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
  </tr>
</table>
<h3>📎 附件</h3>
<p></p>`
  },
  {
    id: 'book-notes',
    name: '读书笔记',
    icon: '📚',
    description: '记录阅读心得和摘录',
    tags: ['阅读', '学习'],
    content: `<h2>📚 读书笔记</h2>
<p><strong>书名：</strong></p>
<p><strong>作者：</strong></p>
<p><strong>阅读时间：</strong></p>
<p><strong>豆瓣评分：</strong> ⭐⭐⭐⭐⭐</p>
<hr>
<h3>📖 书籍简介</h3>
<p></p>
<h3>💡 核心观点</h3>
<ul>
  <li></li>
</ul>
<h3>📝 精彩摘录</h3>
<blockquote>
  <p>" "</p>
</blockquote>
<blockquote>
  <p>" "</p>
</blockquote>
<h3>🤔 读后感想</h3>
<p></p>
<h3>📋 行动计划</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>`
  },
  {
    id: 'ideas',
    name: '灵感记录',
    icon: '💡',
    description: '捕捉一闪而过的灵感',
    tags: ['灵感', '创意'],
    content: `<h2>💡 灵感记录</h2>
<p>${new Date().toLocaleDateString('zh-CN')} ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</p>
<hr>
<h3>🎯 问题/需求</h3>
<p></p>
<h3>💭 灵感描述</h3>
<p></p>
<h3>🔍 分析</h3>
<p><strong>优势：</strong></p>
<p></p>
<p><strong>劣势：</strong></p>
<p></p>
<p><strong>机会：</strong></p>
<p></p>
<p><strong>威胁：</strong></p>
<p></p>
<h3>📝 详细想法</h3>
<p></p>
<h3>⚡ 下一步行动</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>`
  },
  {
    id: 'task-list',
    name: '任务清单',
    icon: '✅',
    description: '通用任务清单模板',
    tags: ['任务', '清单'],
    content: `<h2>✅ 任务清单</h2>
<p>创建时间：${new Date().toLocaleDateString('zh-CN')}</p>
<p><strong>优先级说明：</strong> 🔴 高 | 🟡 中 | 🟢 低</p>
<hr>
<h3>🔴 高优先级</h3>
<ul>
  <li><input type="checkbox"> <strong>任务 1</strong> - 截止：</li>
  <li><input type="checkbox"> <strong>任务 2</strong> - 截止：</li>
</ul>
<h3>🟡 中优先级</h3>
<ul>
  <li><input type="checkbox"> 任务 3 - 截止：</li>
  <li><input type="checkbox"> 任务 4 - 截止：</li>
</ul>
<h3>🟢 低优先级</h3>
<ul>
  <li><input type="checkbox"> 任务 5</li>
  <li><input type="checkbox"> 任务 6</li>
</ul>
<h3>📊 进度统计</h3>
<p>已完成：0 / 6</p>`
  },
  {
    id: 'project',
    name: '项目笔记',
    icon: '🚀',
    description: '项目管理和进度跟踪',
    tags: ['项目', '工作'],
    content: `<h2>🚀 项目笔记</h2>
<p><strong>项目名称：</strong></p>
<p><strong>项目周期：</strong> - </p>
<p><strong>项目负责人：</strong></p>
<p><strong>项目成员：</strong></p>
<hr>
<h3>📋 项目概述</h3>
<p></p>
<h3>🎯 项目目标</h3>
<ul>
  <li><input type="checkbox"> </li>
</ul>
<h3>📊 项目阶段</h3>
<table style="width:100%; border-collapse: collapse;">
  <tr style="background: var(--sidebar-bg);">
    <th style="border: 1px solid var(--border); padding: 8px;">阶段</th>
    <th style="border: 1px solid var(--border); padding: 8px;">开始日期</th>
    <th style="border: 1px solid var(--border); padding: 8px;">结束日期</th>
    <th style="border: 1px solid var(--border); padding: 8px;">状态</th>
  </tr>
  <tr>
    <td style="border: 1px solid var(--border); padding: 8px;">规划</td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;">⬜</td>
  </tr>
  <tr>
    <td style="border: 1px solid var(--border); padding: 8px;">执行</td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;">⬜</td>
  </tr>
  <tr>
    <td style="border: 1px solid var(--border); padding: 8px;">验收</td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;">⬜</td>
  </tr>
</table>
<h3>💰 资源需求</h3>
<p>人力资源：</p>
<p>物质资源：</p>
<p>预算：</p>
<h3>⚠️ 风险评估</h3>
<p></p>
<h3>📝 项目日志</h3>
<p><strong>${new Date().toLocaleDateString('zh-CN')}</strong></p>
<p></p>`
  },
  {
    id: 'health',
    name: '健康追踪',
    icon: '💪',
    description: '记录健康和运动数据',
    tags: ['健康', '生活'],
    content: `<h2>💪 健康追踪</h2>
<p>${new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
<hr>
<h3>🏃 运动记录</h3>
<table style="width:100%; border-collapse: collapse;">
  <tr style="background: var(--sidebar-bg);">
    <th style="border: 1px solid var(--border); padding: 8px;">运动项目</th>
    <th style="border: 1px solid var(--border); padding: 8px;">时长</th>
    <th style="border: 1px solid var(--border); padding: 8px;">消耗卡路里</th>
  </tr>
  <tr>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
    <td style="border: 1px solid var(--border); padding: 8px;"></td>
  </tr>
</table>
<h3>🍽️ 饮食记录</h3>
<p><strong>早餐：</strong></p>
<p><strong>午餐：</strong></p>
<p><strong>晚餐：</strong></p>
<p><strong>零食：</strong></p>
<h3>💧 饮水</h3>
<p>今日摄入：__ ml / 目标 2000ml</p>
<h3>😴 睡眠</h3>
<p>睡眠时间： - </p>
<p>睡眠质量：⭐⭐⭐⭐⭐</p>
<h3>❤️ 心情</h3>
<p>😊 开心 | 😐 一般 | 😢 低落 | 😤 烦躁</p>
<h3>📝 备注</h3>
<p></p>`
  },
  {
    id: 'shopping',
    name: '购物清单',
    icon: '🛒',
    description: '整理购物需求和预算',
    tags: ['购物', '生活'],
    content: `<h2>🛒 购物清单</h2>
<p>创建时间：${new Date().toLocaleDateString('zh-CN')}</p>
<p><strong>预算：¥ </strong></p>
<hr>
<h3>🏠 生鲜食品</h3>
<ul>
  <li><input type="checkbox"> 蔬菜 ___ ¥</li>
  <li><input type="checkbox"> 水果 ___ ¥</li>
  <li><input type="checkbox"> 肉类 ___ ¥</li>
  <li><input type="checkbox"> 饮料 ___ ¥</li>
</ul>
<h3>🧴 日用品</h3>
<ul>
  <li><input type="checkbox">  ___ ¥</li>
  <li><input type="checkbox">  ___ ¥</li>
</ul>
<h3>👗 衣物</h3>
<ul>
  <li><input type="checkbox">  ___ ¥</li>
</ul>
<h3>📱 电子产品</h3>
<ul>
  <li><input type="checkbox">  ___ ¥</li>
</ul>
<h3>📦 其他</h3>
<ul>
  <li><input type="checkbox">  ___ ¥</li>
</ul>
<hr>
<h3>💰 结算</h3>
<p>预计花费：¥</p>
<p>实际花费：¥</p>
<p><strong>节省：¥</strong></p>`
  },
  {
    id: 'blank',
    name: '空白笔记',
    icon: '📄',
    description: '从空白开始，随心书写',
    tags: ['通用'],
    content: ''
  }
];

// 应用状态
let notes: Note[] = [];
let selectedNoteId: string | null = null;
let searchQuery = '';
let selectedTag: string | null = null;
let sortType: SortType = 'updated';
let sortOrder: SortOrder = 'desc';
let isDarkMode = false;
let saveTimeout: ReturnType<typeof setTimeout> | null = null;
let hasUnsavedChanges = false;

// 当前视图
let currentView: ViewType = 'list';

// 批量选择状态
let isSelectMode = false;
let selectedNoteIds: Set<string> = new Set();

// 是否显示隐藏的笔记
let showHiddenNotes = false;

// 视图切换按钮
const viewButtons = [
  { id: 'list', icon: '📄', title: '列表视图' },
  { id: 'outline', icon: '📑', title: '目录大纲' },
  { id: 'timeline', icon: '📅', title: '时间线' },
  { id: 'heatmap', icon: '🔥', title: '写作热力图' },
  { id: 'kanban', icon: '🎯', title: '看板模式' },
  { id: 'mindmap', icon: '🌳', title: '思维导图' }
];

// 渲染视图按钮
function renderViewButtons() {
  return `
    <div class="flex items-center gap-1 mb-3 px-1">
      ${viewButtons.map(v => `
        <button
          class="view-btn p-2 rounded-lg transition-all ${currentView === v.id ? 'bg-accent text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}"
          style="${currentView === v.id ? '' : 'color: var(--text-secondary);'}"
          data-view="${v.id}"
          title="${v.title}"
        >
          ${v.icon}
        </button>
      `).join('')}
    </div>
  `;
}

// 渲染目录大纲视图
function renderOutlineView(): string {
  const selectedNote = notes.find(n => n.id === selectedNoteId);
  if (!selectedNote) {
    return `
      <div class="empty-state flex-1">
        <div class="text-6xl mb-4">📑</div>
        <h2 class="text-xl font-semibold mb-2">目录大纲视图</h2>
        <p class="text-sm" style="color: var(--text-secondary);">
          ${notes.length === 0 ? '请先创建笔记' : '选择一个笔记查看大纲'}
        </p>
      </div>
    `;
  }

  // 解析标题生成目录
  const headings = parseHeadings(selectedNote.content);
  if (headings.length === 0) {
    return `
      <div class="p-6">
        <h2 class="text-lg font-semibold mb-4" style="color: var(--foreground);">📑 ${selectedNote.title}</h2>
        <div class="empty-state py-12">
          <div class="text-4xl mb-3">📝</div>
          <p class="text-sm" style="color: var(--text-secondary);">
            笔记中没有发现标题，请使用 H1、H2、H3 等标题格式
          </p>
        </div>
      </div>
    `;
  }

  return `
    <div class="flex h-full">
      <!-- 目录侧边栏 -->
      <div class="w-72 border-r overflow-y-auto p-4" style="background: var(--sidebar-bg); border-color: var(--border);">
        <h2 class="text-lg font-semibold mb-4 px-2" style="color: var(--foreground);">📑 目录</h2>
        <nav class="outline-nav">
          ${headings.map((h, i) => `
            <a
              href="#heading-${i}"
              class="outline-item block py-2 px-3 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
              style="color: var(--foreground); padding-left: ${(h.level - 1) * 16 + 12}px;"
              data-heading-index="${i}"
            >
              <span class="text-xs mr-2" style="color: var(--text-secondary);">H${h.level}</span>
              ${h.text}
            </a>
          `).join('')}
        </nav>
      </div>
      <!-- 内容预览 -->
      <div class="flex-1 overflow-y-auto p-6" style="background: var(--card-bg);">
        <div id="outline-content" class="prose max-w-none">
          ${selectedNote.content}
        </div>
      </div>
    </div>
  `;
}

// 解析标题
function parseHeadings(html: string): { level: number; text: string; id: string }[] {
  const headings: { level: number; text: string; id: string }[] = [];
  // 使用更灵活的正则，能匹配标题内的各种标签和格式
  const regex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match;
  let index = 0;
  while ((match = regex.exec(html)) !== null) {
    // 提取标题内的纯文本，去除所有 HTML 标签
    const innerHtml = match[2];
    const text = innerHtml.replace(/<[^>]*>/g, '').trim();
    if (text) {
      headings.push({
        level: parseInt(match[1]),
        text: text,
        id: `heading-${index++}`
      });
    }
  }
  return headings;
}

// 渲染时间线视图
function renderTimelineView(): string {
  // 按时间分组
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const thisWeek = today - 7 * 24 * 60 * 60 * 1000;
  const thisMonth = today - 30 * 24 * 60 * 60 * 1000;

  const groups = {
    today: [] as Note[],
    thisWeek: [] as Note[],
    thisMonth: [] as Note[],
    older: [] as Note[]
  };

  notes.forEach(note => {
    if (note.updatedAt >= today) {
      groups.today.push(note);
    } else if (note.updatedAt >= thisWeek) {
      groups.thisWeek.push(note);
    } else if (note.updatedAt >= thisMonth) {
      groups.thisMonth.push(note);
    } else {
      groups.older.push(note);
    }
  });

  const renderGroup = (title: string, items: Note[]) => {
    if (items.length === 0) return '';
    return `
      <div class="mb-8">
        <h3 class="text-sm font-semibold mb-4 flex items-center gap-2" style="color: var(--text-secondary);">
          <span class="w-2 h-2 rounded-full" style="background: var(--accent);"></span>
          ${title} (${items.length})
        </h3>
        <div class="space-y-3 pl-4 border-l-2" style="border-color: var(--border);">
          ${items.map(note => `
            <div
              class="timeline-item p-4 rounded-lg cursor-pointer transition-all hover:shadow-md"
              style="background: var(--card-bg); border: 1px solid var(--border);"
              data-note-id="${note.id}"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h4 class="font-medium mb-1" style="color: var(--foreground);">
                    ${note.isPinned ? '📌 ' : ''}${note.title || '无标题'}
                  </h4>
                  <p class="text-sm truncate" style="color: var(--text-secondary);">
                    ${getPlainText(note.content).substring(0, 80) || '暂无内容'}
                  </p>
                </div>
                <span class="text-xs whitespace-nowrap ml-4" style="color: var(--text-secondary);">
                  ${formatDate(note.updatedAt)}
                </span>
              </div>
              ${note.tags.length > 0 ? `
                <div class="flex gap-1 mt-2">
                  ${note.tags.slice(0, 3).map(tag => `
                    <span class="px-2 py-0.5 rounded text-xs" style="background: var(--accent); color: white;">
                      #${tag}
                    </span>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  return `
    <div class="h-full overflow-y-auto p-6" style="background: var(--card-bg);">
      <h2 class="text-xl font-semibold mb-6" style="color: var(--foreground);">📅 笔记时间线</h2>
      <div class="max-w-3xl mx-auto">
        ${renderGroup('今天', groups.today)}
        ${renderGroup('本周', groups.thisWeek)}
        ${renderGroup('本月', groups.thisMonth)}
        ${renderGroup('更早', groups.older)}
        ${notes.length === 0 ? `
          <div class="empty-state py-12">
            <div class="text-4xl mb-3">📅</div>
            <p class="text-sm" style="color: var(--text-secondary);">暂无笔记记录</p>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// 渲染热力图视图
function renderHeatmapView(): string {
  // 生成过去一年的热力图数据
  const today = new Date();
  const days: { date: string; count: number; level: number }[] = [];
  
  // 统计每天的笔记活动
  const dailyActivity: Record<string, number> = {};
  notes.forEach(note => {
    const date = new Date(note.createdAt).toISOString().split('T')[0];
    dailyActivity[date] = (dailyActivity[date] || 0) + 1;
  });
  notes.forEach(note => {
    const date = new Date(note.updatedAt).toISOString().split('T')[0];
    if (date !== new Date(note.createdAt).toISOString().split('T')[0]) {
      dailyActivity[date] = (dailyActivity[date] || 0) + 0.5;
    }
  });

  // 生成过去365天
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const count = dailyActivity[dateStr] || 0;
    let level = 0;
    if (count >= 5) level = 4;
    else if (count >= 3) level = 3;
    else if (count >= 2) level = 2;
    else if (count >= 1) level = 1;
    
    days.push({ date: dateStr, count, level });
  }

  // 计算统计数据
  const totalDays = days.filter(d => d.count > 0).length;
  const totalNotes = notes.length;
  const avgPerDay = totalDays > 0 ? (totalNotes / totalDays).toFixed(1) : '0';

  // 渲染热力图网格
  const weeks: { date: string; count: number; level: number }[][] = [];
  let currentWeek: { date: string; count: number; level: number }[] = [];
  
  days.forEach((day, i) => {
    const dayOfWeek = new Date(day.date).getDay();
    if (i === 0 && dayOfWeek > 0) {
      for (let j = 0; j < dayOfWeek; j++) {
        currentWeek.push({ date: '', count: 0, level: 0 });
      }
    }
    currentWeek.push(day);
    if (dayOfWeek === 6 || i === days.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

  return `
    <div class="h-full overflow-y-auto p-6" style="background: var(--card-bg);">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-xl font-semibold mb-2" style="color: var(--foreground);">🔥 写作热力图</h2>
        <p class="text-sm mb-6" style="color: var(--text-secondary);">
          记录你的写作历程，每一天的努力都值得被看见
        </p>
        
        <!-- 统计卡片 -->
        <div class="grid grid-cols-3 gap-4 mb-6">
          <div class="p-4 rounded-lg" style="background: var(--sidebar-bg);">
            <div class="text-2xl font-bold" style="color: var(--accent);">${totalNotes}</div>
            <div class="text-sm" style="color: var(--text-secondary);">总笔记数</div>
          </div>
          <div class="p-4 rounded-lg" style="background: var(--sidebar-bg);">
            <div class="text-2xl font-bold" style="color: var(--accent);">${totalDays}</div>
            <div class="text-sm" style="color: var(--text-secondary);">活跃天数</div>
          </div>
          <div class="p-4 rounded-lg" style="background: var(--sidebar-bg);">
            <div class="text-2xl font-bold" style="color: var(--accent);">${avgPerDay}</div>
            <div class="text-sm" style="color: var(--text-secondary);">日均笔记</div>
          </div>
        </div>

        <!-- 热力图 -->
        <div class="overflow-x-auto">
          <div class="heatmap-container">
            <div class="flex text-xs mb-1" style="color: var(--text-secondary); padding-left: 30px;">
              ${months.map((m, i) => `<span style="width: ${weeks.length * 14 / 12}px;">${m}</span>`).join('')}
            </div>
            <div class="flex gap-1">
              <div class="flex flex-col gap-1 text-xs" style="color: var(--text-secondary); padding-top: 2px;">
                <span style="height: 14px;"></span>
                <span style="height: 14px;">一</span>
                <span style="height: 14px;"></span>
                <span style="height: 14px;">三</span>
                <span style="height: 14px;"></span>
                <span style="height: 14px;">五</span>
                <span style="height: 14px;"></span>
              </div>
              <div class="heatmap-grid">
                ${weeks.map(week => `
                  <div class="flex flex-col gap-1">
                    ${week.map(day => day.date ? `
                      <div
                        class="heatmap-cell rounded-sm cursor-pointer"
                        style="
                          width: 12px;
                          height: 12px;
                          background: ${getHeatmapColor(day.level)};
                          ${day.level > 0 ? 'cursor: pointer;' : 'cursor: default;'}
                        "
                        data-date="${day.date}"
                        data-count="${day.count}"
                        title="${day.date}: ${day.count} 篇笔记"
                      ></div>
                    ` : `
                      <div style="width: 12px; height: 12px;"></div>
                    `).join('')}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 mt-4 text-xs" style="color: var(--text-secondary);">
            <span>少</span>
            <div class="flex gap-1">
              <div class="w-3 h-3 rounded-sm" style="background: var(--heatmap-0);"></div>
              <div class="w-3 h-3 rounded-sm" style="background: var(--heatmap-1);"></div>
              <div class="w-3 h-3 rounded-sm" style="background: var(--heatmap-2);"></div>
              <div class="w-3 h-3 rounded-sm" style="background: var(--heatmap-3);"></div>
              <div class="w-3 h-3 rounded-sm" style="background: var(--heatmap-4);"></div>
            </div>
            <span>多</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 获取热力图颜色
function getHeatmapColor(level: number): string {
  const colors: Record<number, string> = {
    0: 'var(--heatmap-0)',
    1: 'var(--heatmap-1)',
    2: 'var(--heatmap-2)',
    3: 'var(--heatmap-3)',
    4: 'var(--heatmap-4)'
  };
  return colors[level] || colors[0];
}

// 渲染看板视图
function renderKanbanView(): string {
  const columns = kanbanColumns.map(col => {
    const columnNotes = notes.filter(n => (n.kanbanStatus || 'todo') === col.id);
    return { ...col, notes: columnNotes };
  });

  return `
    <div class="h-full overflow-x-auto p-6" style="background: var(--card-bg);">
      <div class="flex gap-4 h-full min-w-max">
        ${columns.map(col => `
          <div class="kanban-column w-80 flex flex-col rounded-xl" style="background: var(--sidebar-bg);">
            <div class="p-4 border-b flex items-center justify-between" style="border-color: var(--border);">
              <div class="flex items-center gap-2">
                <span class="text-xl">${col.icon}</span>
                <h3 class="font-semibold" style="color: var(--foreground);">${col.title}</h3>
                <span class="px-2 py-0.5 rounded-full text-xs" style="background: ${col.color}; color: white;">
                  ${col.notes.length}
                </span>
              </div>
            </div>
            <div class="flex-1 overflow-y-auto p-3 space-y-3 kanban-cards" data-status="${col.id}">
              ${col.notes.map(note => `
                <div
                  class="kanban-card p-4 rounded-lg cursor-move transition-all hover:shadow-md"
                  style="background: var(--card-bg); border: 1px solid var(--border);"
                  draggable="true"
                  data-note-id="${note.id}"
                >
                  <h4 class="font-medium mb-2" style="color: var(--foreground);">
                    ${note.isPinned ? '📌 ' : ''}${note.title || '无标题'}
                  </h4>
                  <p class="text-sm mb-3 line-clamp-2" style="color: var(--text-secondary);">
                    ${getPlainText(note.content).substring(0, 60) || '暂无内容'}
                  </p>
                  <div class="flex items-center justify-between">
                    <span class="text-xs" style="color: var(--text-secondary);">
                      ${formatDate(note.updatedAt)}
                    </span>
                    ${note.tags.length > 0 ? `
                      <span class="px-2 py-0.5 rounded text-xs" style="background: var(--accent); color: white;">
                        ${note.tags[0]}
                      </span>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
              ${col.notes.length === 0 ? `
                <div class="text-center py-8" style="color: var(--text-secondary);">
                  <p class="text-sm">暂无笔记</p>
                </div>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// 渲染思维导图视图
function renderMindMapView(): string {
  const selectedNote = notes.find(n => n.id === selectedNoteId);
  if (!selectedNote) {
    return `
      <div class="empty-state flex-1">
        <div class="text-6xl mb-4">🌳</div>
        <h2 class="text-xl font-semibold mb-2">思维导图视图</h2>
        <p class="text-sm" style="color: var(--text-secondary);">
          ${notes.length === 0 ? '请先创建笔记' : '选择一个笔记生成思维导图'}
        </p>
      </div>
    `;
  }

  // 解析笔记内容生成思维导图数据
  const mindMapData = parseNoteToMindMap(selectedNote);

  return `
    <div class="h-full overflow-hidden flex flex-col" style="background: var(--card-bg);">
      <div class="p-4 border-b flex items-center justify-between" style="border-color: var(--border);">
        <h2 class="text-lg font-semibold" style="color: var(--foreground);">🌳 ${selectedNote.title || '无标题'}</h2>
        <button
          id="reset-mindmap"
          class="px-3 py-1.5 rounded-lg text-sm"
          style="background: var(--sidebar-bg); color: var(--foreground);"
        >
          重置视图
        </button>
      </div>
      <div id="mindmap-container" class="flex-1 overflow-hidden relative">
        <svg id="mindmap-svg" class="w-full h-full"></svg>
      </div>
    </div>
  `;
}

// 解析笔记为思维导图数据
function parseNoteToMindMap(note: Note): MindMapNode {
  const root: MindMapNode = {
    id: 'root',
    text: note.title || '中心主题',
    children: []
  };

  // 解析标题层级
  const headings = parseHeadings(note.content);
  if (headings.length > 0) {
    // 找到最小层级作为根节点的直接子节点
    const minLevel = Math.min(...headings.map(h => h.level));
    
    // 按层级分组，每层一个数组
    const levelMap: Record<number, MindMapNode[]> = {};
    
    // 初始化所有层级
    for (let i = minLevel; i <= 6; i++) {
      levelMap[i] = [];
    }
    
    // 第一个最小层级的节点作为根的直接子节点
    headings.forEach((h, i) => {
      const node: MindMapNode = {
        id: `node-${i}`,
        text: h.text,
        children: []
      };
      
      if (h.level === minLevel) {
        // 最小层级直接作为根的子节点
        root.children.push(node);
      }
      
      levelMap[h.level].push(node);
      
      // 将当前节点加入父层级的子节点列表
      if (h.level > minLevel) {
        const parentLevel = h.level - 1;
        const parentNodes = levelMap[parentLevel];
        if (parentNodes && parentNodes.length > 0) {
          parentNodes[parentNodes.length - 1].children.push(node);
        } else {
          // 如果没有父节点，作为根的直接子节点
          root.children.push(node);
        }
      }
    });
  } else {
    // 无标题时，按段落生成子节点
    const paragraphs = note.content.split(/<\/p>/i).filter(p => p.trim() && !p.includes('<br'));
    paragraphs.slice(0, 10).forEach((p, i) => {
      const text = p.replace(/<[^>]*>/g, '').trim();
      if (text) {
        root.children.push({
          id: `node-${i}`,
          text: text.substring(0, 50),
          children: []
        });
      }
    });
  }

  return root;
}

// 渲染思维导图
function renderMindMap(node: MindMapNode, svg: SVGSVGElement) {
  // 简单的树形布局
  const centerX = svg.clientWidth / 2;
  const centerY = svg.clientHeight / 2;
  const levelGap = 150;
  const nodeGap = 60;

  // 清空SVG
  svg.innerHTML = '';

  // 创建节点映射
  const nodeMap = new Map<string, { x: number; y: number; el: SVGGElement }>();

  // 绘制根节点
  const rootGroup = createMindMapNode(svg, node.text, centerX, centerY, true);
  nodeMap.set(node.id, { x: centerX, y: centerY, el: rootGroup });

  // 递归绘制子节点
  function drawChildren(parent: MindMapNode, parentX: number, parentY: number, level: number, startAngle: number, endAngle: number) {
    if (parent.children.length === 0) return;

    const angleRange = endAngle - startAngle;
    const angleStep = angleRange / parent.children.length;

    parent.children.forEach((child, i) => {
      const angle = startAngle + angleStep * (i + 0.5);
      const distance = levelGap + (level - 1) * 50;
      const x = parentX + Math.cos(angle) * distance;
      const y = parentY + Math.sin(angle) * distance;

      // 绘制连线
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(parentX));
      line.setAttribute('y1', String(parentY));
      line.setAttribute('x2', String(x));
      line.setAttribute('y2', String(y));
      line.setAttribute('stroke', 'var(--border)');
      line.setAttribute('stroke-width', '2');
      svg.appendChild(line);

      // 绘制节点
      const childGroup = createMindMapNode(svg, child.text, x, y, false);
      nodeMap.set(child.id, { x, y, el: childGroup });

      // 递归绘制
      const childAngleRange = angleStep * 0.8;
      const childStartAngle = angle - childAngleRange / 2;
      const childEndAngle = angle + childAngleRange / 2;
      drawChildren(child, x, y, level + 1, childStartAngle, childEndAngle);
    });
  }

  // 开始绘制
  const startAngle = -Math.PI / 2 - Math.PI / 4;
  const endAngle = Math.PI / 2 + Math.PI / 4;
  drawChildren(node, centerX, centerY, 1, startAngle, endAngle);
}

// 创建思维导图节点
function createMindMapNode(svg: SVGSVGElement, text: string, x: number, y: number, isRoot: boolean): SVGGElement {
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  
  // 限制文本长度
  const displayText = text.length > 15 ? text.substring(0, 15) + '...' : text;
  const textWidth = Math.max(displayText.length * (isRoot ? 14 : 12), 60);
  
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('rx', '8');
  bg.setAttribute('ry', '8');
  bg.setAttribute('fill', isRoot ? 'var(--accent)' : 'var(--card-bg)');
  bg.setAttribute('stroke', 'var(--border)');
  bg.setAttribute('stroke-width', '1');
  bg.setAttribute('x', String(x - textWidth / 2));
  bg.setAttribute('y', String(y - 15));
  bg.setAttribute('width', String(textWidth));
  bg.setAttribute('height', '30');
  group.appendChild(bg);

  const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  textEl.setAttribute('x', String(x));
  textEl.setAttribute('y', String(y + 5));
  textEl.setAttribute('text-anchor', 'middle');
  textEl.setAttribute('fill', isRoot ? 'white' : 'var(--foreground)');
  textEl.setAttribute('font-size', isRoot ? '14' : '12');
  textEl.setAttribute('font-weight', isRoot ? 'bold' : 'normal');
  textEl.textContent = displayText;
  group.appendChild(textEl);

  svg.appendChild(group);
  return group;
}

// 初始化思维导图视图
function initMindMapView() {
  const svg = document.getElementById('mindmap-svg') as unknown as SVGSVGElement;
  const selectedNote = notes.find(n => n.id === selectedNoteId);
  
  if (svg && selectedNote) {
    // 等待容器尺寸计算完成
    setTimeout(() => {
      const mindMapData = parseNoteToMindMap(selectedNote);
      renderMindMap(mindMapData, svg);
    }, 150);
  }
}

// 初始化看板拖拽
function initKanbanView() {
  const cards = document.querySelectorAll('.kanban-card');
  const columns = document.querySelectorAll('.kanban-cards');

  cards.forEach(card => {
    card.addEventListener('dragstart', (e) => {
      const dragEvent = e as DragEvent;
      dragEvent.dataTransfer!.setData('noteId', card.getAttribute('data-note-id') || '');
      (card as HTMLElement).style.opacity = '0.5';
    });

    card.addEventListener('dragend', (e) => {
      (card as HTMLElement).style.opacity = '1';
    });
  });

  columns.forEach(column => {
    column.addEventListener('dragover', (e) => {
      e.preventDefault();
      (column as HTMLElement).style.background = 'rgba(59, 130, 246, 0.1)';
    });

    column.addEventListener('dragleave', () => {
      (column as HTMLElement).style.background = '';
    });

    column.addEventListener('drop', (e) => {
      e.preventDefault();
      (column as HTMLElement).style.background = '';
      const dragEvent = e as DragEvent;
      const noteId = dragEvent.dataTransfer!.getData('noteId');
      const newStatus = column.getAttribute('data-status') as 'todo' | 'in-progress' | 'done';

      if (noteId && newStatus) {
        const note = notes.find(n => n.id === noteId);
        if (note) {
          note.kanbanStatus = newStatus;
          note.updatedAt = Date.now();
          saveNotes();
          render();
          // 重新初始化拖拽
          setTimeout(initKanbanView, 100);
        }
      }
    });
  });
}

// 生成唯一ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 从localStorage加载笔记
function loadNotes(): void {
  const stored = localStorage.getItem('notepad-notes-v2');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      notes = (parsed.notes || []).map(note => ({
        ...note,
        // 迁移旧笔记，添加新字段
        isEncrypted: note.isEncrypted ?? false,
        isHidden: note.isHidden ?? false,
        isDeleted: note.isDeleted ?? false,
        deletedAt: note.deletedAt ?? null,
      }));
      sortType = parsed.sortType || 'updated';
      sortOrder = parsed.sortOrder || 'desc';
    } catch (e) {
      notes = [];
    }
  }
}

// 保存笔记到localStorage
function saveNotes(): void {
  localStorage.setItem('notepad-notes-v2', JSON.stringify({
    notes,
    sortType,
    sortOrder
  }));
}

// 获取所有标签
function getAllTags(): string[] {
  const tagSet = new Set<string>();
  notes.forEach(note => {
    note.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}

// 格式化时间
function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  } else if (days === 1) {
    return '昨天 ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  } else if (days < 7) {
    return `${days}天前`;
  } else {
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  }
}

// Toast 提示
function showToast(message: string, type: 'success' | 'error' | 'warning' = 'success'): void {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  
  const bgColors: Record<string, string> = {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
  };
  
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    padding: 12px 24px;
    border-radius: 8px;
    color: white;
    font-size: 14px;
    z-index: 10000;
    background: ${bgColors[type] || bgColors.success};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    animation: toast-slide-up 0.3s ease-out;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'toast-slide-down 0.3s ease-out forwards';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// 获取纯文本内容
function getPlainText(html: string): string {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
}

// 过滤和排序笔记
function getFilteredNotes(): Note[] {
  // 默认只显示未隐藏、未删除的笔记（除非用户开启显示隐藏笔记）
  let filtered = notes.filter(note => {
    if (note.isDeleted) return false; // 回收站始终不显示
    if (note.isHidden && !showHiddenNotes) return false; // 隐藏的笔记根据状态显示
    return true;
  });

  // 搜索过滤
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(note =>
      note.title.toLowerCase().includes(query) ||
      getPlainText(note.content).toLowerCase().includes(query)
    );
  }

  // 标签过滤
  if (selectedTag) {
    filtered = filtered.filter(note => note.tags.includes(selectedTag));
  }

  // 排序
  filtered.sort((a, b) => {
    // 置顶优先
    if (sortType === 'pinned') {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.updatedAt - a.updatedAt;
    }

    switch (sortType) {
      case 'title':
        return sortOrder === 'asc'
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title);
      case 'created':
        return sortOrder === 'asc'
          ? a.createdAt - b.createdAt
          : b.createdAt - a.createdAt;
      case 'updated':
      default:
        return sortOrder === 'asc'
          ? a.updatedAt - b.updatedAt
          : b.updatedAt - a.updatedAt;
    }
  });

  return filtered;
}

// 获取回收站中的笔记
function getTrashedNotes(): Note[] {
  return notes.filter(note => note.isDeleted);
}

// 获取隐藏的笔记
function getHiddenNotes(): Note[] {
  return notes.filter(note => note.isHidden);
}

// 声明全局变量
declare global {
  interface Window {
    currentSharedNoteId: string | null;
    currentSharedNoteLiked: boolean;
  }
}

window.currentSharedNoteId = null;
window.currentSharedNoteLiked = false;

// 加载公开分享列表
async function loadPublicShares(search: string = ''): Promise<void> {
  const communityList = document.getElementById('community-list');
  const communityLoading = document.getElementById('community-loading');
  const communityEmpty = document.getElementById('community-empty');

  try {
    const url = search ? `/api/share/public/list?search=${encodeURIComponent(search)}` : '/api/share/public/list';
    const response = await fetch(url);
    const data = await response.json();

    if (communityLoading) communityLoading.style.display = 'none';

    if (data.success && data.data && data.data.length > 0) {
      if (communityList) {
        communityList.style.display = 'flex';
        communityList.innerHTML = data.data.map((share: any) => `
          <div class="p-4 rounded-lg cursor-pointer transition-all hover:scale-[1.01]" 
               style="background: var(--card-bg); border: 1px solid var(--border);"
               data-share-code="${share.share_code}">
            <div class="flex items-start justify-between mb-2">
              <h3 class="font-medium" style="color: var(--foreground);">${escapeHtml(share.title)}</h3>
              <span class="text-xs px-2 py-0.5 rounded" style="background: var(--sidebar-bg); color: var(--text-secondary);">
                👁 ${share.view_count || 0}
              </span>
            </div>
            <div class="flex items-center gap-4 text-xs" style="color: var(--text-secondary);">
              <span>🤍 ${share.like_count || 0}</span>
              <span>📅 ${formatDate(new Date(share.created_at).getTime())}</span>
            </div>
          </div>
        `).join('');

        communityList.querySelectorAll('[data-share-code]').forEach(el => {
          el.addEventListener('click', () => {
            const shareCode = el.getAttribute('data-share-code');
            if (shareCode) openSharedNote(shareCode);
          });
        });
      }
      if (communityEmpty) communityEmpty.style.display = 'none';
    } else {
      if (communityList) communityList.style.display = 'none';
      if (communityEmpty) communityEmpty.style.display = 'flex';
    }
  } catch (error) {
    if (communityLoading) communityLoading.style.display = 'none';
    showToast('加载公开分享失败', 'error');
  }
}

// 打开分享笔记详情
async function openSharedNote(shareCode: string): Promise<void> {
  const sharedNoteModal = document.getElementById('shared-note-modal');
  const sharedNoteLoading = document.getElementById('shared-note-loading');
  const sharedNoteContent = document.getElementById('shared-note-content');

  if (!sharedNoteModal) return;

  sharedNoteModal.style.display = 'flex';
  if (sharedNoteLoading) sharedNoteLoading.style.display = 'flex';
  if (sharedNoteContent) sharedNoteContent.style.display = 'none';

  try {
    // 并行获取笔记详情和评论
    const [noteRes, commentsRes] = await Promise.all([
      fetch(`/api/share/${shareCode}`),
      fetch(`/api/share/${shareCode}/comments`)
    ]);
    const noteData = await noteRes.json();
    const commentsData = await commentsRes.json();

    if (noteData.success) {
      window.currentSharedNoteId = shareCode;
      window.currentSharedNoteLiked = false;

      if (sharedNoteLoading) sharedNoteLoading.style.display = 'none';
      if (sharedNoteContent) sharedNoteContent.style.display = 'block';

      const titleEl = document.getElementById('shared-note-title');
      const authorEl = document.getElementById('shared-note-author');
      const dateEl = document.getElementById('shared-note-date');
      const descEl = document.getElementById('shared-note-desc');
      const bodyEl = document.getElementById('shared-note-body');
      const viewsEl = document.getElementById('view-count');
      const likesEl = document.getElementById('like-count');
      const likeIconEl = document.getElementById('like-icon');
      const commentsEl = document.getElementById('shared-note-comments');

      const note = noteData.data;
      if (titleEl) titleEl.textContent = note.title;
      if (authorEl) authorEl.textContent = `作者：${note.author_name || '匿名用户'}`;
      if (dateEl) dateEl.textContent = formatDate(new Date(note.created_at).getTime());
      if (descEl) {
        descEl.textContent = note.description || '';
        descEl.style.display = note.description ? 'block' : 'none';
      }
      if (bodyEl) bodyEl.innerHTML = note.content;
      if (viewsEl) viewsEl.textContent = `👁 ${note.view_count || 0}`;
      if (likesEl) likesEl.textContent = String(note.like_count || 0);
      if (likeIconEl) likeIconEl.textContent = '🤍';

      // 渲染评论
      if (commentsEl) {
        const commentList = commentsData.success ? (commentsData.data || []) : [];
        if (commentList.length > 0) {
          commentsEl.innerHTML = commentList.map((c: any) => `
            <div class="p-3 rounded-lg" style="background: var(--sidebar-bg);">
              <div class="flex items-center gap-2 mb-1">
                <span class="font-medium text-sm" style="color: var(--foreground);">${escapeHtml(c.author_name || '访客')}</span>
                <span class="text-xs" style="color: var(--text-secondary);">${formatDate(new Date(c.created_at).getTime())}</span>
              </div>
              <p class="text-sm" style="color: var(--foreground);">${escapeHtml(c.content)}</p>
            </div>
          `).join('');
        } else {
          commentsEl.innerHTML = '<p class="text-sm text-center py-4" style="color: var(--text-secondary);">暂无评论</p>';
        }
      }
    } else {
      showToast(noteData.error || '加载分享失败', 'error');
      sharedNoteModal.style.display = 'none';
    }
  } catch (error) {
    showToast('加载分享失败', 'error');
    sharedNoteModal.style.display = 'none';
  }
}

// 提交评论
async function submitCommentAction(shareCode: string): Promise<void> {
  const commentInput = document.getElementById('comment-input') as HTMLInputElement;
  if (!commentInput?.value.trim()) return;

  try {
    const response = await fetch(`/api/share/${shareCode}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: commentInput.value.trim(),
        author_name: localStorage.getItem('userName') || '访客',
      }),
    });
    const data = await response.json();
    if (data.success) {
      commentInput.value = '';
      showToast('评论成功', 'success');
      await openSharedNote(shareCode);
    } else {
      showToast(data.error || '评论失败', 'error');
    }
  } catch (error) {
    showToast('评论失败', 'error');
  }
}

// 点赞分享笔记
async function likeSharedNote(): Promise<void> {
  if (!window.currentSharedNoteId) return;
  const shareCode = window.currentSharedNoteId;

  try {
    const response = await fetch(`/api/share/${shareCode}/like`, {
      method: 'POST',
    });
    const data = await response.json();
    if (data.success) {
      window.currentSharedNoteLiked = !window.currentSharedNoteLiked;
      const likeIconEl = document.getElementById('like-icon');
      const likeCountEl = document.getElementById('like-count');
      if (likeIconEl) likeIconEl.textContent = window.currentSharedNoteLiked ? '❤️' : '🤍';
      if (likeCountEl) likeCountEl.textContent = String(data.like_count);
    }
  } catch (error) {
    showToast('操作失败', 'error');
  }
}

// 检查并处理分享链接
function checkSharedLink(): void {
  // 从 query 参数获取分享码
  const params = new URLSearchParams(window.location.search);
  const shareCode = params.get('share');
  
  if (shareCode && /^[A-Za-z0-9]+$/.test(shareCode)) {
    // 延迟打开分享详情，确保 DOM 已渲染
    setTimeout(() => {
      openSharedNote(shareCode);
    }, 100);
    // 清理 URL
    window.history.replaceState({}, '', '/');
  }
}

// ==================== 隐私与安全功能 ====================

// 简单的加密函数（基于 Base64 + ROT13）
function simpleEncrypt(text: string, password: string): string {
  const key = password.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const encoded = btoa(unescape(encodeURIComponent(text)));
  return encoded.split('').map((char, i) => {
    return String.fromCharCode(char.charCodeAt(0) ^ ((key >> (i % 8)) & 0xFF));
  }).join('');
}

function simpleDecrypt(encrypted: string, password: string): string {
  try {
    const key = password.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const decrypted = encrypted.split('').map((char, i) => {
      return String.fromCharCode(char.charCodeAt(0) ^ ((key >> (i % 8)) & 0xFF));
    }).join('');
    return decodeURIComponent(escape(atob(decrypted)));
  } catch {
    return '';
  }
}

// 加密笔记
function encryptNote(noteId: string, password: string): boolean {
  const note = notes.find(n => n.id === noteId);
  if (!note) return false;
  
  note.content = simpleEncrypt(note.content, password);
  note.isEncrypted = true;
  note.updatedAt = Date.now();
  saveNotes();
  return true;
}

// 解密笔记
function decryptNote(noteId: string, password: string): boolean {
  const note = notes.find(n => n.id === noteId);
  if (!note) return false;
  
  const decrypted = simpleDecrypt(note.content, password);
  if (!decrypted) return false;
  
  note.content = decrypted;
  note.isEncrypted = false;
  note.updatedAt = Date.now();
  saveNotes();
  return true;
}

// 检查笔记是否已加密
function isNoteEncrypted(noteId: string): boolean {
  const note = notes.find(n => n.id === noteId);
  return note?.isEncrypted || false;
}

// 获取解密后的内容
function getDecryptedContent(noteId: string, password: string): string | null {
  const note = notes.find(n => n.id === noteId);
  if (!note) return null;
  
  if (!note.isEncrypted) return note.content;
  return simpleDecrypt(note.content, password);
}

// 隐藏笔记
function hideNote(noteId: string): void {
  const note = notes.find(n => n.id === noteId);
  if (note) {
    note.isHidden = true;
    note.updatedAt = Date.now();
    saveNotes();
    if (selectedNoteId === noteId) {
      selectedNoteId = null;
    }
  }
}

// 取消隐藏笔记
function unhideNote(noteId: string): void {
  const noteIndex = notes.findIndex(n => n.id === noteId);
  if (noteIndex !== -1) {
    notes[noteIndex].isHidden = false;
    notes[noteIndex].updatedAt = Date.now();
    saveNotes();
  }
}

// 移动到回收站
function moveToTrash(noteId: string): void {
  const note = notes.find(n => n.id === noteId);
  if (note) {
    note.isDeleted = true;
    note.deletedAt = Date.now();
    note.updatedAt = Date.now();
    saveNotes();
    if (selectedNoteId === noteId) {
      selectedNoteId = null;
    }
  }
}

// 恢复笔记
function restoreNote(noteId: string): void {
  const note = notes.find(n => n.id === noteId);
  if (note) {
    note.isDeleted = false;
    note.deletedAt = null;
    note.updatedAt = Date.now();
    saveNotes();
  }
}

// 永久删除笔记
function permanentlyDeleteNote(noteId: string): void {
  notes = notes.filter(n => n.id !== noteId);
  saveNotes();
  if (selectedNoteId === noteId) {
    selectedNoteId = null;
  }
}

// 清空回收站
function emptyTrash(): void {
  notes = notes.filter(n => !n.isDeleted);
  saveNotes();
}

// 导出所有笔记为备份文件
function exportAllNotes(): void {
  const backup = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    notes: notes.filter(n => !n.isDeleted).map(n => ({
      ...n,
      // 解密所有加密笔记后再导出
      content: n.isEncrypted ? simpleDecrypt(n.content, '') : n.content,
      isEncrypted: false,
    })),
  };
  
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `notepad-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// 导入备份
function importBackup(file: File): Promise<boolean> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data.notes && Array.isArray(data.notes)) {
          // 合并导入的笔记
          const importedNotes = data.notes.map((n: any) => ({
            ...n,
            id: generateId(), // 生成新ID避免冲突
            isEncrypted: false,
            isHidden: false,
            isDeleted: false,
            deletedAt: null,
          }));
          notes = [...notes, ...importedNotes];
          saveNotes();
          resolve(true);
        } else {
          resolve(false);
        }
      } catch {
        resolve(false);
      }
    };
    reader.onerror = () => resolve(false);
    reader.readAsText(file);
  });
}

// HTML转义
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 渲染整个应用
function render(): void {
  const app = document.getElementById('app');
  if (!app) return;

  const filteredNotes = getFilteredNotes();
  const selectedNote = notes.find(n => n.id === selectedNoteId);
  const allTags = getAllTags();

  app.innerHTML = `
    <div class="flex h-screen" style="background: var(--background);">
      <!-- 侧边栏 -->
      <aside class="w-80 border-r flex flex-col" style="background: var(--sidebar-bg); border-color: var(--border);">
        <!-- 头部 -->
        <div class="p-4 border-b" style="border-color: var(--border);">
          <div class="flex items-center justify-between mb-3">
            <h1 class="text-xl font-bold" style="color: var(--foreground);">
              📝 记事本
              <button
                id="show-hidden-btn"
                class="ml-2 px-2 py-0.5 rounded text-xs"
                style="background: var(--sidebar-bg); color: var(--text-secondary);"
                title="显示/隐藏隐藏的笔记"
              >
                🙈
              </button>
            </h1>
            <div class="flex items-center gap-2">
              <button
                id="stats-btn"
                class="toolbar-btn text-sm"
                style="color: var(--text-secondary);"
                title="写作统计"
              >
                📊
              </button>
              <button
                id="theme-toggle"
                class="toolbar-btn"
                style="color: var(--text-secondary);"
                title="切换主题"
              >
                ${isDarkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>

          <!-- 视图切换 -->
          <div class="flex items-center gap-1 mb-3 px-1">
            ${viewButtons.map(v => `
              <button
                class="view-btn p-2 rounded-lg transition-all ${currentView === v.id ? 'bg-accent text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}"
                style="${currentView === v.id ? '' : 'color: var(--text-secondary);'}"
                data-view="${v.id}"
                title="${v.title}"
              >
                ${v.icon}
              </button>
            `).join('')}
          </div>

          <!-- 新建按钮 -->
          <button
            id="new-note-btn"
            class="w-full py-2 px-4 rounded-lg text-white font-medium btn-hover flex items-center justify-center gap-2"
            style="background: var(--accent);"
          >
            <span>＋</span>
            <span>新建笔记</span>
          </button>
        </div>

        <!-- 搜索和排序 -->
        <div class="p-4 space-y-3">
          <!-- 搜索框 -->
          <div class="relative">
            <input
              type="text"
              id="search-input"
              placeholder="搜索笔记..."
              value="${searchQuery}"
              class="w-full py-2 px-4 rounded-lg border outline-none transition-colors text-sm"
              style="
                background: var(--card-bg);
                border-color: var(--border);
                color: var(--foreground);
              "
            />
            ${searchQuery ? `
              <button
                id="clear-search"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-sm"
                style="color: var(--text-secondary);"
              >
                ✕
              </button>
            ` : ''}
          </div>

          <!-- 排序选项 -->
          <div class="flex gap-2">
            <select
              id="sort-select"
              class="flex-1 py-1.5 px-3 rounded-lg border text-sm outline-none"
              style="
                background: var(--card-bg);
                border-color: var(--border);
                color: var(--foreground);
              "
            >
              <option value="updated" ${sortType === 'updated' ? 'selected' : ''}>按修改时间</option>
              <option value="created" ${sortType === 'created' ? 'selected' : ''}>按创建时间</option>
              <option value="title" ${sortType === 'title' ? 'selected' : ''}>按标题</option>
              <option value="pinned" ${sortType === 'pinned' ? 'selected' : ''}>置顶优先</option>
            </select>
            <button
              id="sort-order-btn"
              class="px-3 py-1.5 rounded-lg border text-sm"
              style="
                background: var(--card-bg);
                border-color: var(--border);
                color: var(--foreground);
              "
              title="切换排序方向"
            >
              ${sortOrder === 'desc' ? '↓' : '↑'}
            </button>
          </div>
        </div>

        <!-- 标签筛选 -->
        ${allTags.length > 0 ? `
          <div class="px-4 pb-3">
            <div class="flex flex-wrap gap-1.5">
              <button
                class="px-2.5 py-1 rounded-full text-xs transition-colors ${!selectedTag ? 'text-white' : ''}"
                style="
                  ${!selectedTag ? 'background: var(--accent);' : 'background: var(--card-bg); color: var(--text-secondary);'}
                  border: 1px solid var(--border);
                "
                data-tag-filter=""
              >
                全部
              </button>
              ${allTags.map(tag => `
                <button
                  class="px-2.5 py-1 rounded-full text-xs transition-colors ${selectedTag === tag ? 'text-white' : ''}"
                  style="
                    ${selectedTag === tag ? 'background: var(--accent);' : 'background: var(--card-bg); color: var(--text-secondary);'}
                    border: 1px solid var(--border);
                  "
                  data-tag-filter="${tag}"
                >
                  #${tag}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- 批量选择模式工具栏 -->
        ${isSelectMode ? `
          <div class="px-4 py-2 border-b flex items-center justify-between" style="background: var(--accent); color: white; border-color: var(--accent);">
            <div class="flex items-center gap-2">
              <input
                type="checkbox"
                id="select-all-notes"
                class="w-4 h-4 rounded"
                ${selectedNoteIds.size === filteredNotes.length && filteredNotes.length > 0 ? 'checked' : ''}
              />
              <label for="select-all-notes" class="text-sm cursor-pointer">
                全选
              </label>
              <span class="text-sm ml-2">
                已选 ${selectedNoteIds.size} 项
              </span>
            </div>
            <div class="flex items-center gap-1">
              <button
                id="batch-pin-btn"
                class="p-1.5 rounded hover:bg-white/20 transition-colors"
                title="批量置顶"
              >
                📌
              </button>
              <button
                id="batch-tag-btn"
                class="p-1.5 rounded hover:bg-white/20 transition-colors"
                title="批量添加标签"
              >
                🏷️
              </button>
              <button
                id="batch-delete-btn"
                class="p-1.5 rounded hover:bg-white/20 transition-colors"
                title="批量删除"
              >
                🗑️
              </button>
              <button
                id="exit-select-mode"
                class="p-1.5 rounded hover:bg-white/20 transition-colors"
                title="退出选择模式"
              >
                ✕
              </button>
            </div>
          </div>
        ` : `
          <div class="px-4 pb-3">
            <button
              id="enter-select-mode"
              class="w-full py-1.5 px-3 rounded-lg border text-sm flex items-center justify-center gap-2 transition-colors"
              style="
                border-color: var(--border);
                color: var(--text-secondary);
              "
              ${notes.length === 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}
            >
              ☑️ 批量管理
            </button>
          </div>
        `}

        <!-- 笔记列表 -->
        <div class="flex-1 overflow-y-auto">
          ${
            filteredNotes.length === 0
              ? `
                <div class="empty-state">
                  <div class="text-4xl mb-3">📄</div>
                  <p class="text-sm">${searchQuery || selectedTag ? '没有找到匹配的笔记' : '暂无笔记'}</p>
                  ${
                    !searchQuery && !selectedTag
                      ? '<p class="text-xs mt-1">点击上方按钮创建第一篇笔记</p>'
                      : ''
                  }
                </div>
              `
              : filteredNotes
                  .map(
                    note => `
                      <div
                        class="note-card p-4 cursor-pointer border-b animate-fadeIn ${selectedNoteId === note.id && !isSelectMode ? 'active' : ''} ${isSelectMode ? 'pl-2' : ''}"
                        style="border-color: var(--border); ${selectedNoteIds.has(note.id) ? 'background: var(--accent); background: rgba(59, 130, 246, 0.1);' : ''}"
                        data-note-id="${note.id}"
                      >
                        <div class="flex items-start gap-2">
                          ${isSelectMode ? `
                            <input
                              type="checkbox"
                              class="note-checkbox w-4 h-4 mt-1 rounded flex-shrink-0"
                              data-note-id="${note.id}"
                              ${selectedNoteIds.has(note.id) ? 'checked' : ''}
                            />
                          ` : ''}
                          <div class="flex-1 min-w-0">
                            <div class="flex items-start justify-between gap-2">
                              <h3 class="font-medium mb-1 truncate flex items-center gap-1" style="color: var(--foreground);">
                                ${note.isPinned ? '📌 ' : ''}${note.template ? templates.find(t => t.id === note.template)?.icon + ' ' : ''}${note.title || '无标题'}
                                ${note.isEncrypted ? '<span class="text-yellow-500" title="已加密">🔒</span>' : ''}
                              </h3>
                              ${!isSelectMode ? `
                                <div class="flex items-center gap-1">
                                  <button
                                    class="pin-btn text-xs px-1.5 py-0.5 rounded transition-colors ${note.isPinned ? 'text-yellow-500' : 'opacity-0'}"
                                    style="background: transparent; flex-shrink: 0;"
                                    data-note-id="${note.id}"
                                    title="${note.isPinned ? '取消置顶' : '置顶笔记'}"
                                  >
                                    📌
                                  </button>
                                  <button
                                    class="note-more-btn text-xs px-1.5 py-0.5 rounded opacity-0 hover:opacity-100"
                                    style="background: transparent; flex-shrink: 0;"
                                    data-note-id="${note.id}"
                                    title="更多操作"
                                  >
                                    ⋮
                                  </button>
                                </div>
                              ` : ''}
                            </div>
                            <p class="text-sm truncate mb-2" style="color: var(--text-secondary);">
                              ${getPlainText(note.content).substring(0, 60) || '暂无内容'}
                            </p>
                            <div class="flex items-center justify-between">
                              <span class="text-xs" style="color: var(--text-secondary);">
                                ${formatDate(note.updatedAt)}
                              </span>
                              ${
                                note.tags.length > 0
                                  ? `
                                    <div class="flex gap-1">
                                      ${note.tags.slice(0, 2).map(tag => `
                                        <span
                                          class="px-1.5 py-0.5 rounded text-xs"
                                          style="background: var(--accent); color: white; opacity: 0.8;"
                                        >
                                          ${tag}
                                        </span>
                                      `).join('')}
                                      ${note.tags.length > 2 ? `
                                        <span class="text-xs" style="color: var(--text-secondary);">
                                          +${note.tags.length - 2}
                                        </span>
                                      ` : ''}
                                    </div>
                                  `
                                  : ''
                              }
                            </div>
                          </div>
                        </div>
                      </div>
                    `
                  )
                  .join('')
          }
        </div>

        <!-- 底部统计 -->
        <div class="p-4 border-t text-sm" style="border-color: var(--border); color: var(--text-secondary);">
          共 ${getFilteredNotes().length} 篇笔记 ${selectedTag ? `· #${selectedTag}` : ''}
        </div>
      </aside>

      <!-- 主内容区 -->
      <main class="flex-1 flex flex-col">
        ${
          currentView !== 'list' && currentView !== 'kanban' && currentView !== 'heatmap' && currentView !== 'timeline'
            ? `
              <!-- 非列表视图 -->
              ${currentView === 'outline' ? renderOutlineView() : ''}
              ${currentView === 'mindmap' ? renderMindMapView() : ''}
            `
            : currentView === 'kanban'
            ? `
              <!-- 看板视图 -->
              ${renderKanbanView()}
            `
            : currentView === 'timeline'
            ? `
              <!-- 时间线视图 -->
              ${renderTimelineView()}
            `
            : currentView === 'heatmap'
            ? `
              <!-- 热力图视图 -->
              ${renderHeatmapView()}
            `
            : selectedNote && !isSelectMode
            ? `
              <!-- 编辑器头部 -->
              <header
                class="p-4 border-b flex items-center justify-between"
                style="background: var(--card-bg); border-color: var(--border);"
              >
                <div class="flex items-center gap-3 flex-1">
                  <input
                    type="text"
                    id="note-title"
                    value="${selectedNote.title}"
                    placeholder="笔记标题..."
                    class="text-xl font-semibold bg-transparent outline-none flex-1"
                    style="color: var(--foreground);"
                  />
                  <!-- 保存状态 -->
                  <span
                    id="save-status"
                    class="text-sm px-2 py-1 rounded ${hasUnsavedChanges ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'}"
                    style="opacity: ${hasUnsavedChanges ? '1' : '0.7'}; transition: opacity 0.3s;"
                  >
                    ${hasUnsavedChanges ? '● 未保存' : '✓ 已保存'}
                  </span>
                </div>
                <div class="flex items-center gap-2">
                  <button
                    id="ai-summarize-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover flex items-center gap-1"
                    style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;"
                    title="AI 智能摘要"
                  >
                    🤖 AI摘要
                  </button>
                  <button
                    id="export-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover flex items-center gap-1"
                    style="background: var(--sidebar-bg); color: var(--foreground);"
                    title="导出笔记"
                  >
                    📤 导出
                  </button>
                  <button
                    id="share-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover flex items-center gap-1"
                    style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white;"
                    title="分享笔记"
                  >
                    🔗 分享
                  </button>
                  <button
                    id="community-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover flex items-center gap-1"
                    style="background: var(--sidebar-bg); color: var(--foreground);"
                    title="公开笔记本"
                  >
                    🌍 社区
                  </button>
                  <button
                    id="privacy-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover flex items-center gap-1"
                    style="background: var(--sidebar-bg); color: var(--foreground);"
                    title="隐私与安全"
                  >
                    🔐 隐私
                  </button>
                  <button
                    id="pin-note-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover"
                    style="background: ${selectedNote.isPinned ? 'var(--accent)' : 'var(--sidebar-bg)'}; color: ${selectedNote.isPinned ? 'white' : 'var(--foreground)'};"
                    title="${selectedNote.isPinned ? '取消置顶' : '置顶笔记'}"
                  >
                    📌
                  </button>
                  <button
                    id="encrypt-note-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover"
                    style="background: var(--sidebar-bg); color: var(--foreground);"
                    title="${selectedNote.isEncrypted ? '解锁笔记' : '加密笔记'}"
                  >
                    ${selectedNote.isEncrypted ? '🔓' : '🔒'}
                  </button>
                  <button
                    id="hide-note-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover"
                    style="background: var(--sidebar-bg); color: var(--foreground);"
                    title="隐藏笔记"
                  >
                    🙈
                  </button>
                  <button
                    id="delete-note-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover"
                    style="background: var(--sidebar-bg); color: var(--danger);"
                    title="删除笔记"
                  >
                    🗑️
                  </button>
                  <button
                    id="duplicate-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover"
                    style="background: var(--sidebar-bg); color: var(--foreground);"
                    title="复制笔记"
                  >
                    📋
                  </button>
                  <button
                    id="save-btn"
                    class="px-4 py-2 rounded-lg font-medium btn-hover flex items-center gap-2"
                    style="background: var(--accent); color: white;"
                  >
                    💾 保存
                  </button>
                  <button
                    id="delete-btn"
                    class="px-3 py-2 rounded-lg font-medium btn-hover"
                    style="background: var(--danger); color: white;"
                  >
                    🗑️
                  </button>
                </div>
              </header>

              <!-- 标签管理 -->
              <div
                class="px-4 py-2 border-b flex items-center gap-2"
                style="background: var(--card-bg); border-color: var(--border);"
              >
                <span class="text-sm" style="color: var(--text-secondary);">标签:</span>
                <div id="note-tags" class="flex flex-wrap gap-1.5">
                  ${selectedNote.tags.map(tag => `
                    <span
                      class="px-2 py-0.5 rounded-full text-xs flex items-center gap-1"
                      style="background: var(--accent); color: white;"
                    >
                      #${tag}
                      <button class="remove-tag-btn hover:opacity-70" data-tag="${tag}">×</button>
                    </span>
                  `).join('')}
                  <button
                    id="add-tag-btn"
                    class="px-2 py-0.5 rounded-full text-xs border transition-colors"
                    style="border-color: var(--border); color: var(--text-secondary);"
                  >
                    + 添加标签
                  </button>
                </div>
              </div>

              <!-- 编辑器工具栏 -->
              <div
                class="px-4 py-2 border-b flex items-center gap-1"
                style="background: var(--card-bg); border-color: var(--border);"
              >
                <button class="toolbar-btn" data-command="bold" title="加粗 (Ctrl+B)">
                  <strong>B</strong>
                </button>
                <button class="toolbar-btn" data-command="italic" title="斜体 (Ctrl+I)">
                  <em>I</em>
                </button>
                <button class="toolbar-btn" data-command="underline" title="下划线 (Ctrl+U)">
                  <u>U</u>
                </button>
                <span class="w-px h-6 mx-2" style="background: var(--border);"></span>
                <button class="toolbar-btn" data-command="insertUnorderedList" title="无序列表">
                  ☰
                </button>
                <button class="toolbar-btn" data-command="insertOrderedList" title="有序列表">
                  ☱
                </button>
                <span class="w-px h-6 mx-2" style="background: var(--border);"></span>
                <button class="toolbar-btn" data-command="formatBlock" data-value="H1" title="标题1">
                  H1
                </button>
                <button class="toolbar-btn" data-command="formatBlock" data-value="H2" title="标题2">
                  H2
                </button>
                <button class="toolbar-btn" data-command="formatBlock" data-value="H3" title="标题3">
                  H3
                </button>
                <span class="w-px h-6 mx-2" style="background: var(--border);"></span>
                <button class="toolbar-btn" data-command="createLink" title="插入链接">
                  🔗
                </button>
                <button class="toolbar-btn" data-command="removeFormat" title="清除格式">
                  ⌫
                </button>
              </div>

              <!-- 编辑器内容 -->
              <div
                id="editor-container"
                class="flex-1 overflow-y-auto p-6"
                style="background: var(--card-bg);"
              >
                <div
                  id="note-content"
                  class="editor-content outline-none"
                  contenteditable="true"
                  style="color: var(--foreground); line-height: 1.8;"
                >${selectedNote.content || '<p><br></p>'}</div>
              </div>

              <!-- 底部信息 -->
              <footer
                class="px-6 py-3 border-t flex items-center justify-between"
                style="background: var(--card-bg); border-color: var(--border); color: var(--text-secondary);"
              >
                <div class="flex items-center gap-4 text-sm">
                  <span>最后保存: ${formatDate(selectedNote.updatedAt)}</span>
                  ${
                    selectedNote.template
                      ? `<span>模板: ${templates.find(t => t.id === selectedNote.template)?.name || ''}</span>`
                      : ''
                  }
                </div>
                <div class="flex items-center gap-4 text-sm">
                  <span id="char-count">${getPlainText(selectedNote.content).length} 字符</span>
                  <span id="word-count">${getPlainText(selectedNote.content).split(/\s+/).filter(w => w).length} 词</span>
                  <span id="para-count">${selectedNote.content.split(/<p[^>]*>/i).filter(p => p && !p.includes('<br')).length} 段落</span>
                </div>
              </footer>
            `
            : !isSelectMode ? `
              <div class="empty-state flex-1">
                <div class="text-6xl mb-4">📝</div>
                <h2 class="text-xl font-semibold mb-2" style="color: var(--foreground);">
                  ${notes.length === 0 ? '开始记录你的想法' : '选择一个笔记开始编辑'}
                </h2>
                <p class="text-sm mb-6" style="color: var(--text-secondary);">
                  ${notes.length === 0 ? '点击左侧「新建笔记」按钮创建第一篇笔记' : '或者创建一个新的笔记'}
                </p>
                <div class="flex flex-wrap gap-3 justify-center">
                  <button
                    id="quick-new-note"
                    class="px-4 py-2 rounded-lg font-medium btn-hover"
                    style="background: var(--accent); color: white;"
                  >
                    + 新建笔记
                  </button>
                </div>
              </div>
            ` : `
              <div class="empty-state flex-1">
                <div class="text-6xl mb-4">☑️</div>
                <h2 class="text-xl font-semibold mb-2" style="color: var(--foreground);">
                  批量管理模式
                </h2>
                <p class="text-sm mb-4" style="color: var(--text-secondary);">
                  选择要操作的笔记
                </p>
                ${selectedNoteIds.size > 0 ? `
                  <div class="flex flex-wrap gap-3 justify-center">
                    <div class="px-4 py-2 rounded-lg" style="background: var(--accent); color: white;">
                      已选择 ${selectedNoteIds.size} 篇笔记
                    </div>
                  </div>
                ` : ''}
              </div>
            `
        }
      </main>
    </div>

    <!-- 模板选择模态框 -->
    <div id="template-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold" style="color: var(--foreground);">
            ✨ 选择笔记模板
          </h2>
          <p class="text-sm" style="color: var(--text-secondary);">
            选择一个模板快速开始，或创建空白笔记
          </p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 overflow-y-auto flex-1 p-1">
          ${templates.map(template => `
            <button
              class="template-card p-4 rounded-xl border-2 text-left transition-all hover:scale-105"
              style="background: var(--card-bg); border-color: var(--border);"
              data-template-id="${template.id}"
            >
              <div class="text-3xl mb-2">${template.icon}</div>
              <h3 class="font-medium mb-1" style="color: var(--foreground);">${template.name}</h3>
              <p class="text-xs" style="color: var(--text-secondary);">${template.description}</p>
            </button>
          `).join('')}
        </div>
        <div class="mt-4 flex justify-end">
          <button
            id="close-template"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            取消
          </button>
        </div>
      </div>
    </div>

    <!-- 统计模态框 -->
    <div id="stats-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-md">
        <h2 class="text-lg font-semibold mb-4" style="color: var(--foreground);">📊 写作统计</h2>
        <div class="grid grid-cols-2 gap-4 mb-4">
          <div class="p-4 rounded-lg" style="background: var(--sidebar-bg);">
            <div class="text-2xl font-bold" style="color: var(--accent);">${notes.length}</div>
            <div class="text-sm" style="color: var(--text-secondary);">总笔记数</div>
          </div>
          <div class="p-4 rounded-lg" style="background: var(--sidebar-bg);">
            <div class="text-2xl font-bold" style="color: var(--accent);">${notes.filter(n => n.isPinned).length}</div>
            <div class="text-sm" style="color: var(--text-secondary);">置顶笔记</div>
          </div>
          <div class="p-4 rounded-lg" style="background: var(--sidebar-bg);">
            <div class="text-2xl font-bold" style="color: var(--accent);">${getAllTags().length}</div>
            <div class="text-sm" style="color: var(--text-secondary);">使用标签</div>
          </div>
          <div class="p-4 rounded-lg" style="background: var(--sidebar-bg);">
            <div class="text-2xl font-bold" style="color: var(--accent);">
              ${notes.reduce((sum, n) => sum + getPlainText(n.content).length, 0).toLocaleString()}
            </div>
            <div class="text-sm" style="color: var(--text-secondary);">总字符数</div>
          </div>
        </div>
        ${
          getAllTags().length > 0
            ? `
              <div class="mb-4">
                <h3 class="text-sm font-medium mb-2" style="color: var(--foreground);">标签分布</h3>
                <div class="flex flex-wrap gap-2">
                  ${getAllTags().map(tag => {
                    const count = notes.filter(n => n.tags.includes(tag)).length;
                    return `
                      <span
                        class="px-2 py-1 rounded text-xs flex items-center gap-1"
                        style="background: var(--accent); color: white;"
                      >
                        #${tag} (${count})
                      </span>
                    `;
                  }).join('')}
                </div>
              </div>
            `
            : ''
        }
        <div class="flex justify-end">
          <button
            id="close-stats"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            关闭
          </button>
        </div>
      </div>
    </div>

    <!-- AI 摘要模态框 -->
    <div id="ai-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold" style="color: var(--foreground);">
            🤖 AI 智能摘要
          </h2>
          <button
            id="close-ai-modal"
            class="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            ✕
          </button>
        </div>
        <div id="ai-loading" class="flex flex-col items-center justify-center py-8">
          <div class="text-4xl mb-4 animate-bounce">🤖</div>
          <p class="text-sm" style="color: var(--text-secondary);">AI 正在分析笔记内容...</p>
          <div class="mt-3 flex gap-1">
            <span class="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style="animation-delay: 0s;"></span>
            <span class="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style="animation-delay: 0.1s;"></span>
            <span class="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style="animation-delay: 0.2s;"></span>
          </div>
        </div>
        <div id="ai-result" class="flex-1 overflow-y-auto" style="display: none;">
          <div id="ai-content" class="prose prose-sm max-w-none" style="color: var(--foreground); line-height: 1.8;"></div>
        </div>
        <div class="mt-4 flex gap-3 justify-end" id="ai-actions" style="display: none;">
          <button
            id="copy-summary"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            📋 复制摘要
          </button>
          <button
            id="apply-summary"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--accent); color: white;"
          >
            ✨ 插入到笔记
          </button>
        </div>
      </div>
    </div>

    <!-- 删除确认模态框 -->
    <div id="delete-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content">
        <h2 class="text-lg font-semibold mb-2" style="color: var(--foreground);">确认删除</h2>
        <p class="text-sm mb-4" style="color: var(--text-secondary);">
          确定要删除这篇笔记吗？此操作无法撤销。
        </p>
        <div class="flex gap-3 justify-end">
          <button
            id="cancel-delete"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            取消
          </button>
          <button
            id="confirm-delete"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--danger); color: white;"
          >
            删除
          </button>
        </div>
      </div>
    </div>

    <!-- 批量删除确认模态框 -->
    <div id="batch-delete-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content">
        <h2 class="text-lg font-semibold mb-2" style="color: var(--foreground);">确认批量删除</h2>
        <p class="text-sm mb-4" style="color: var(--text-secondary);">
          确定要删除选中的 ${selectedNoteIds.size} 篇笔记吗？此操作无法撤销。
        </p>
        <div class="flex gap-3 justify-end">
          <button
            id="cancel-batch-delete"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            取消
          </button>
          <button
            id="confirm-batch-delete"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--danger); color: white;"
          >
            删除 ${selectedNoteIds.size} 篇
          </button>
        </div>
      </div>
    </div>

    <!-- 隐私设置模态框 -->
    <div id="privacy-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-md">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold" style="color: var(--foreground);">
            🔐 隐私与安全
          </h2>
          <button
            id="close-privacy-modal"
            class="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            ✕
          </button>
        </div>
        
        <div class="space-y-4">
          <!-- 回收站 -->
          <div class="p-4 rounded-lg" style="background: var(--card-bg); border: 1px solid var(--border);">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-2">
                <span class="text-xl">🗑️</span>
                <span class="font-medium" style="color: var(--foreground);">回收站</span>
              </div>
              <button
                id="empty-trash-btn"
                class="px-3 py-1.5 rounded text-sm font-medium"
                style="background: var(--danger); color: white;"
              >
                清空
              </button>
            </div>
            <div id="trash-list" class="space-y-2 max-h-48 overflow-y-auto"></div>
            <div id="trash-empty" class="text-center py-4" style="color: var(--text-secondary);">
              回收站为空
            </div>
          </div>
          
          <!-- 隐藏笔记 -->
          <div class="p-4 rounded-lg" style="background: var(--card-bg); border: 1px solid var(--border);">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-2">
                <span class="text-xl">🙈</span>
                <span class="font-medium" style="color: var(--foreground);">隐藏的笔记</span>
              </div>
            </div>
            <div id="hidden-list" class="space-y-2 max-h-48 overflow-y-auto"></div>
            <div id="hidden-empty" class="text-center py-4" style="color: var(--text-secondary);">
              没有隐藏的笔记
            </div>
          </div>
          
          <!-- 数据备份 -->
          <div class="p-4 rounded-lg" style="background: var(--card-bg); border: 1px solid var(--border);">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-2">
                <span class="text-xl">💾</span>
                <span class="font-medium" style="color: var(--foreground);">数据备份</span>
              </div>
            </div>
            <div class="flex gap-2">
              <button
                id="export-backup-btn"
                class="flex-1 py-2 rounded-lg font-medium btn-hover"
                style="background: var(--accent); color: white;"
              >
                📤 导出备份
              </button>
              <label class="flex-1 py-2 rounded-lg font-medium text-center cursor-pointer btn-hover" style="background: var(--sidebar-bg); color: var(--foreground);">
                📥 导入备份
                <input type="file" id="import-backup-input" accept=".json" class="hidden" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 加密/解锁模态框 -->
    <div id="encrypt-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-sm">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold" style="color: var(--foreground);" id="encrypt-modal-title">
            🔒 加密笔记
          </h2>
          <button
            id="close-encrypt-modal"
            class="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            ✕
          </button>
        </div>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-2" style="color: var(--foreground);">
              输入密码
            </label>
            <input
              type="password"
              id="encrypt-password"
              placeholder="设置密码"
              class="w-full py-2 px-4 rounded-lg border outline-none"
              style="
                background: var(--card-bg);
                border-color: var(--border);
                color: var(--foreground);
              "
            />
          </div>
          <div>
            <label class="block text-sm font-medium mb-2" style="color: var(--foreground);">
              确认密码
            </label>
            <input
              type="password"
              id="encrypt-password-confirm"
              placeholder="确认密码"
              class="w-full py-2 px-4 rounded-lg border outline-none"
              style="
                background: var(--card-bg);
                border-color: var(--border);
                color: var(--foreground);
              "
            />
          </div>
          <button
            id="confirm-encrypt-btn"
            class="w-full py-2.5 rounded-lg font-medium text-white btn-hover"
            style="background: var(--accent);"
          >
            确定
          </button>
        </div>
      </div>
    </div>

    <!-- 笔记操作菜单 -->
    <div id="note-action-menu" class="fixed bg-white dark:bg-gray-800 rounded-lg shadow-lg border py-2 z-50" style="display: none; min-width: 160px;">
      <button class="menu-action w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2" data-action="encrypt" style="color: var(--foreground);">
        <span>🔒</span> <span class="encrypt-text">加密笔记</span>
      </button>
      <button class="menu-action w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2" data-action="hide" style="color: var(--foreground);">
        <span>🙈</span> <span class="hide-text">隐藏笔记</span>
      </button>
      <button class="menu-action w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2" data-action="delete" style="color: var(--foreground);">
        <span>🗑️</span> 删除笔记
      </button>
    </div>

    <!-- 分享模态框 -->
    <div id="share-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-lg">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold" style="color: var(--foreground);">
            🔗 分享笔记
          </h2>
          <button
            id="close-share-modal"
            class="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            ✕
          </button>
        </div>
        
        <div id="share-content">
          <div id="share-form" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-2" style="color: var(--foreground);">
                分享标题
              </label>
              <input
                type="text"
                id="share-title-input"
                placeholder="给分享起个标题..."
                class="w-full py-2 px-4 rounded-lg border outline-none"
                style="
                  background: var(--card-bg);
                  border-color: var(--border);
                  color: var(--foreground);
                "
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2" style="color: var(--foreground);">
                分享说明
              </label>
              <textarea
                id="share-desc-input"
                placeholder="简单介绍一下这篇笔记..."
                rows="3"
                class="w-full py-2 px-4 rounded-lg border outline-none resize-none"
                style="
                  background: var(--card-bg);
                  border-color: var(--border);
                  color: var(--foreground);
                "
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2" style="color: var(--foreground);">
                分享方式
              </label>
              <div class="flex gap-3">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="share-type" value="public" checked class="accent-emerald-500" />
                  <span class="text-sm" style="color: var(--foreground);">🌍 公开分享</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="share-type" value="private" class="accent-emerald-500" />
                  <span class="text-sm" style="color: var(--foreground);">🔒 私密分享</span>
                </label>
              </div>
            </div>
            <button
              id="create-share-btn"
              class="w-full py-2.5 rounded-lg font-medium text-white btn-hover"
              style="background: linear-gradient(135deg, #10b981 0%, #059669 100%);"
            >
              创建分享链接
            </button>
          </div>
          
          <div id="share-result" style="display: none;">
            <div class="text-center mb-4">
              <div class="text-4xl mb-2">✅</div>
              <p class="font-medium" style="color: var(--foreground);">分享创建成功！</p>
            </div>
            <div class="mb-4">
              <label class="block text-sm font-medium mb-2" style="color: var(--foreground);">
                分享链接
              </label>
              <div class="flex gap-2">
                <input
                  type="text"
                  id="share-link-input"
                  readonly
                  class="flex-1 py-2 px-4 rounded-lg border outline-none text-sm"
                  style="
                    background: var(--sidebar-bg);
                    border-color: var(--border);
                    color: var(--foreground);
                  "
                />
                <button
                  id="copy-share-link"
                  class="px-4 py-2 rounded-lg font-medium btn-hover"
                  style="background: var(--accent); color: white;"
                >
                  复制
                </button>
              </div>
            </div>
            <div id="share-stats" class="text-center text-sm p-4 rounded-lg" style="background: var(--sidebar-bg);">
              <div class="flex justify-around">
                <div>
                  <div class="text-2xl font-bold" style="color: var(--accent);" id="share-views">0</div>
                  <div class="text-xs" style="color: var(--text-secondary);">浏览</div>
                </div>
                <div>
                  <div class="text-2xl font-bold" style="color: #f59e0b;" id="share-likes">0</div>
                  <div class="text-xs" style="color: var(--text-secondary);">点赞</div>
                </div>
                <div>
                  <div class="text-2xl font-bold" style="color: #8b5cf6;" id="share-comments">0</div>
                  <div class="text-xs" style="color: var(--text-secondary);">评论</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 社区页面模态框 -->
    <div id="community-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold" style="color: var(--foreground);">
            🌍 公开笔记本社区
          </h2>
          <button
            id="close-community-modal"
            class="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            ✕
          </button>
        </div>
        <div class="mb-4">
          <input
            type="text"
            id="community-search"
            placeholder="搜索公开笔记..."
            class="w-full py-2 px-4 rounded-lg border outline-none"
            style="
              background: var(--card-bg);
              border-color: var(--border);
              color: var(--foreground);
            "
          />
        </div>
        <div id="community-loading" class="flex flex-col items-center justify-center py-8">
          <div class="text-4xl mb-4 animate-spin">🌍</div>
          <p class="text-sm" style="color: var(--text-secondary);">加载中...</p>
        </div>
        <div id="community-list" class="flex-1 overflow-y-auto space-y-3" style="display: none;"></div>
        <div id="community-empty" class="flex flex-col items-center justify-center py-12" style="display: none;">
          <div class="text-5xl mb-4">📭</div>
          <p class="text-sm" style="color: var(--text-secondary);">暂无公开笔记</p>
        </div>
      </div>
    </div>

    <!-- 分享详情模态框 -->
    <div id="shared-note-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold" style="color: var(--foreground);" id="shared-note-title">
            分享笔记
          </h2>
          <button
            id="close-shared-note-modal"
            class="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            ✕
          </button>
        </div>
        <div id="shared-note-loading" class="flex flex-col items-center justify-center py-8">
          <div class="text-4xl mb-4 animate-bounce">📄</div>
          <p class="text-sm" style="color: var(--text-secondary);">加载中...</p>
        </div>
        <div id="shared-note-content" class="flex-1 overflow-y-auto" style="display: none;">
          <div class="mb-4 flex items-center justify-between">
            <div>
              <p class="text-sm" style="color: var(--text-secondary);" id="shared-note-author"></p>
              <p class="text-xs mt-1" style="color: var(--text-secondary);" id="shared-note-date"></p>
            </div>
            <div class="flex items-center gap-3">
              <button id="like-shared-note" class="flex items-center gap-1 px-3 py-1.5 rounded-lg btn-hover" style="background: var(--sidebar-bg); color: var(--foreground);">
                <span id="like-icon">🤍</span>
                <span id="like-count">0</span>
              </button>
              <span class="text-sm" style="color: var(--text-secondary);" id="view-count">👁 0</span>
            </div>
          </div>
          <div id="shared-note-desc" class="mb-4 p-3 rounded-lg text-sm" style="background: var(--sidebar-bg); color: var(--foreground);"></div>
          <div id="shared-note-body" class="prose prose-sm max-w-none" style="color: var(--foreground); line-height: 1.8;"></div>
          
          <!-- 评论区域 -->
          <div class="mt-6 pt-4 border-t" style="border-color: var(--border);">
            <h3 class="font-medium mb-3" style="color: var(--foreground);">💬 评论</h3>
            <div id="shared-note-comments" class="space-y-3 mb-4"></div>
            <div class="flex gap-2">
              <input
                type="text"
                id="comment-input"
                placeholder="写下你的评论..."
                class="flex-1 py-2 px-4 rounded-lg border outline-none"
                style="
                  background: var(--card-bg);
                  border-color: var(--border);
                  color: var(--foreground);
                "
              />
              <button
                id="submit-comment"
                class="px-4 py-2 rounded-lg font-medium btn-hover"
                style="background: var(--accent); color: white;"
              >
                发送
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 添加标签模态框 -->
    <div id="tag-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content">
        <h2 class="text-lg font-semibold mb-2" style="color: var(--foreground);">
          ${selectedNoteIds.size > 0 ? `为 ${selectedNoteIds.size} 篇笔记添加标签` : '添加标签'}
        </h2>
        <input
          type="text"
          id="tag-input"
          placeholder="输入标签名称..."
          class="w-full py-2 px-4 rounded-lg border outline-none mb-4"
          style="
            background: var(--card-bg);
            border-color: var(--border);
            color: var(--foreground);
          "
        />
        ${
          getAllTags().length > 0
            ? `
              <div class="mb-4">
                <p class="text-xs mb-2" style="color: var(--text-secondary);">已有标签:</p>
                <div class="flex flex-wrap gap-1.5">
                  ${getAllTags()
                    .filter(tag => !notes.find(n => n.id === selectedNoteId)?.tags.includes(tag))
                    .map(tag => `
                      <button
                        class="existing-tag-btn px-2 py-1 rounded text-xs transition-colors"
                        style="background: var(--sidebar-bg); color: var(--foreground);"
                        data-tag="${tag}"
                      >
                        #${tag}
                      </button>
                    `).join('')}
                </div>
              </div>
            `
            : ''
        }
        <div class="flex gap-3 justify-end">
          <button
            id="cancel-tag"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            取消
          </button>
          <button
            id="confirm-tag"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--accent); color: white;"
          >
            添加
          </button>
        </div>
      </div>
    </div>

    <!-- 导出模态框 -->
    <div id="export-modal" class="modal-overlay" style="display: none;">
      <div class="modal-content">
        <h2 class="text-lg font-semibold mb-4" style="color: var(--foreground);">📤 导出笔记</h2>
        <div class="space-y-3">
          <button
            id="export-txt"
            class="w-full py-3 px-4 rounded-lg font-medium btn-hover flex items-center gap-3"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            <span class="text-xl">📄</span>
            <div class="text-left">
              <div>导出为 TXT</div>
              <div class="text-xs" style="color: var(--text-secondary);">纯文本格式，适合打印</div>
            </div>
          </button>
          <button
            id="export-md"
            class="w-full py-3 px-4 rounded-lg font-medium btn-hover flex items-center gap-3"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            <span class="text-xl">📝</span>
            <div class="text-left">
              <div>导出为 Markdown</div>
              <div class="text-xs" style="color: var(--text-secondary);">保留格式，适合开发文档</div>
            </div>
          </button>
          <button
            id="export-html"
            class="w-full py-3 px-4 rounded-lg font-medium btn-hover flex items-center gap-3"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            <span class="text-xl">🌐</span>
            <div class="text-left">
              <div>导出为 HTML</div>
              <div class="text-xs" style="color: var(--text-secondary);">网页格式，可直接浏览器打开</div>
            </div>
          </button>
        </div>
        <div class="flex justify-end mt-4">
          <button
            id="close-export"
            class="px-4 py-2 rounded-lg font-medium btn-hover"
            style="background: var(--sidebar-bg); color: var(--foreground);"
          >
            取消
          </button>
        </div>
      </div>
    </div>
  `;

  // 绑定事件
  bindEvents();
}

// 创建带模板的笔记
// 创建笔记的基础对象（包含所有新字段）
function createBaseNote(): Omit<Note, 'title' | 'content' | 'tags' | 'template'> {
  return {
    id: generateId(),
    isPinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    isEncrypted: false,
    isHidden: false,
    isDeleted: false,
    deletedAt: null,
  };
}

function createNoteWithTemplate(templateId: string): void {
  const template = templates.find(t => t.id === templateId);
  if (!template) return;

  const newNote: Note = {
    ...createBaseNote(),
    title: template.name,
    content: template.content,
    tags: [...template.tags],
    template: template.id,
  };

  notes.push(newNote);
  saveNotes();
  selectedNoteId = newNote.id;
  hasUnsavedChanges = false;

  // 关闭模态框
  const templateModal = document.getElementById('template-modal');
  if (templateModal) {
    templateModal.style.display = 'none';
  }

  render();
}

// 绑定事件处理
function bindEvents(): void {
  // ==================== 视图切换 ====================
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view') as ViewType;
      if (view) {
        currentView = view;
        render();
        // 视图切换后的特殊处理
        setTimeout(() => {
          if (currentView === 'mindmap') {
            initMindMapView();
          } else if (currentView === 'kanban') {
            initKanbanView();
          }
        }, 100);
      }
    });
  });

  // ==================== 时间线视图事件 ====================
  document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('click', () => {
      const noteId = item.getAttribute('data-note-id');
      if (noteId) {
        selectedNoteId = noteId;
        currentView = 'list';
        render();
      }
    });
  });

  // ==================== 热力图视图事件 ====================
  document.querySelectorAll('.heatmap-cell[data-date]').forEach(cell => {
    cell.addEventListener('click', () => {
      const date = cell.getAttribute('data-date');
      const count = parseInt(cell.getAttribute('data-count') || '0');
      if (count > 0 && date) {
        // 切换到时间线视图并筛选该日期
        currentView = 'timeline';
        render();
      }
    });
  });

  // ==================== 看板视图事件 ====================
  document.querySelectorAll('.kanban-card').forEach(card => {
    card.addEventListener('click', () => {
      const noteId = card.getAttribute('data-note-id');
      if (noteId) {
        selectedNoteId = noteId;
        currentView = 'list';
        render();
      }
    });
  });

  // ==================== 目录大纲视图事件 ====================
  document.querySelectorAll('.outline-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const headingIndex = parseInt(item.getAttribute('data-heading-index') || '0');
      const content = document.getElementById('outline-content');
      if (content) {
        const headings = content.querySelectorAll('h1, h2, h3, h4, h5, h6');
        if (headings[headingIndex]) {
          headings[headingIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // 思维导图重置按钮
  const resetMindmapBtn = document.getElementById('reset-mindmap');
  if (resetMindmapBtn) {
    resetMindmapBtn.addEventListener('click', initMindMapView);
  }

  // 新建笔记 - 显示模板选择
  const newNoteBtn = document.getElementById('new-note-btn');
  const quickNewNote = document.getElementById('quick-new-note');
  const templateModal = document.getElementById('template-modal');

  const showTemplateModal = () => {
    if (templateModal) {
      templateModal.style.display = 'flex';
    }
  };

  if (newNoteBtn) newNoteBtn.addEventListener('click', showTemplateModal);
  if (quickNewNote) quickNewNote.addEventListener('click', showTemplateModal);

  // 模板选择
  document.querySelectorAll('.template-card').forEach(card => {
    card.addEventListener('click', () => {
      const templateId = card.getAttribute('data-template-id');
      if (templateId) {
        createNoteWithTemplate(templateId);
      }
    });
  });

  // 关闭模板模态框
  const closeTemplate = document.getElementById('close-template');
  if (closeTemplate) {
    closeTemplate.addEventListener('click', () => {
      if (templateModal) {
        templateModal.style.display = 'none';
      }
    });
  }

  if (templateModal) {
    templateModal.addEventListener('click', (e) => {
      if (e.target === templateModal) {
        templateModal.style.display = 'none';
      }
    });
  }

  // ==================== 批量选择模式 ====================
  
  // 进入批量选择模式
  const enterSelectMode = document.getElementById('enter-select-mode');
  if (enterSelectMode) {
    enterSelectMode.addEventListener('click', () => {
      isSelectMode = true;
      selectedNoteIds.clear();
      render();
    });
  }

  // 退出批量选择模式
  const exitSelectMode = document.getElementById('exit-select-mode');
  if (exitSelectMode) {
    exitSelectMode.addEventListener('click', () => {
      isSelectMode = false;
      selectedNoteIds.clear();
      render();
    });
  }

  // 全选
  const selectAllNotes = document.getElementById('select-all-notes');
  if (selectAllNotes) {
    selectAllNotes.addEventListener('change', (e) => {
      const isChecked = (e.target as HTMLInputElement).checked;
      const filteredNotes = getFilteredNotes();
      if (isChecked) {
        filteredNotes.forEach(note => selectedNoteIds.add(note.id));
      } else {
        selectedNoteIds.clear();
      }
      render();
    });
  }

  // 单个笔记选择
  document.querySelectorAll('.note-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
      const noteId = (e.target as HTMLElement).getAttribute('data-note-id');
      if (noteId) {
        if ((e.target as HTMLInputElement).checked) {
          selectedNoteIds.add(noteId);
        } else {
          selectedNoteIds.delete(noteId);
        }
        render();
      }
    });
  });

  // 笔记卡片点击（批量模式）
  document.querySelectorAll('.note-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // 忽略点击复选框和置顶按钮
      if ((e.target as HTMLElement).closest('.note-checkbox') || 
          (e.target as HTMLElement).closest('.pin-btn')) return;

      const noteId = card.getAttribute('data-note-id');
      
      if (isSelectMode && noteId) {
        // 切换选择状态
        if (selectedNoteIds.has(noteId)) {
          selectedNoteIds.delete(noteId);
        } else {
          selectedNoteIds.add(noteId);
        }
        render();
      } else if (noteId) {
        selectedNoteId = noteId;
        hasUnsavedChanges = false;
        render();
      }
    });
  });

  // 批量置顶
  const batchPinBtn = document.getElementById('batch-pin-btn');
  if (batchPinBtn) {
    batchPinBtn.addEventListener('click', () => {
      if (selectedNoteIds.size === 0) {
        alert('请先选择要操作的笔记');
        return;
      }
      selectedNoteIds.forEach(id => {
        const note = notes.find(n => n.id === id);
        if (note) {
          note.isPinned = true;
          note.updatedAt = Date.now();
        }
      });
      saveNotes();
      isSelectMode = false;
      selectedNoteIds.clear();
      render();
    });
  }

  // 批量添加标签
  const batchTagBtn = document.getElementById('batch-tag-btn');
  const tagModal = document.getElementById('tag-modal');
  if (batchTagBtn && tagModal) {
    batchTagBtn.addEventListener('click', () => {
      tagModal.style.display = 'flex';
    });
  }

  // 批量删除
  const batchDeleteBtn = document.getElementById('batch-delete-btn');
  const batchDeleteModal = document.getElementById('batch-delete-modal');
  if (batchDeleteBtn && batchDeleteModal) {
    batchDeleteBtn.addEventListener('click', () => {
      if (selectedNoteIds.size === 0) {
        alert('请先选择要删除的笔记');
        return;
      }
      batchDeleteModal.style.display = 'flex';
    });

    const cancelBatchDelete = document.getElementById('cancel-batch-delete');
    const confirmBatchDelete = document.getElementById('confirm-batch-delete');

    if (cancelBatchDelete) {
      cancelBatchDelete.addEventListener('click', () => {
        batchDeleteModal.style.display = 'none';
      });
    }

    if (confirmBatchDelete) {
      confirmBatchDelete.addEventListener('click', () => {
        selectedNoteIds.forEach(id => {
          moveToTrash(id);
        });
        isSelectMode = false;
        selectedNoteIds.clear();
        selectedNoteId = null;
        batchDeleteModal.style.display = 'none';
        showToast(`已将 ${selectedNoteIds.size + 1} 篇笔记移入回收站`, 'success');
        render();
      });
    }

    batchDeleteModal.addEventListener('click', (e) => {
      if (e.target === batchDeleteModal) {
        batchDeleteModal.style.display = 'none';
      }
    });
  }

  // ==================== 常规功能 ====================

  // 主题切换
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      isDarkMode = !isDarkMode;
      document.documentElement.classList.toggle('dark', isDarkMode);
      localStorage.setItem('notepad-theme', isDarkMode ? 'dark' : 'light');
      render();
    });
  }

  // 搜索
  const searchInput = document.getElementById('search-input') as HTMLInputElement;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = (e.target as HTMLInputElement).value;
      render();
    });
  }

  // 清除搜索
  const clearSearch = document.getElementById('clear-search');
  if (clearSearch) {
    clearSearch.addEventListener('click', () => {
      searchQuery = '';
      render();
    });
  }

  // 排序选项
  const sortSelect = document.getElementById('sort-select') as HTMLSelectElement;
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortType = (e.target as HTMLSelectElement).value as SortType;
      saveNotes();
      render();
    });
  }

  // 排序方向
  const sortOrderBtn = document.getElementById('sort-order-btn');
  if (sortOrderBtn) {
    sortOrderBtn.addEventListener('click', () => {
      sortOrder = sortOrder === 'desc' ? 'asc' : 'desc';
      saveNotes();
      render();
    });
  }

  // 标签筛选
  document.querySelectorAll('[data-tag-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedTag = btn.getAttribute('data-tag-filter') || null;
      render();
    });
  });

  // 置顶按钮
  document.querySelectorAll('.pin-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const noteId = btn.getAttribute('data-note-id');
      const note = notes.find(n => n.id === noteId);
      if (note) {
        note.isPinned = !note.isPinned;
        note.updatedAt = Date.now();
        saveNotes();
        render();
      }
    });
  });

  // 标题输入
  const noteTitle = document.getElementById('note-title') as HTMLInputElement;
  if (noteTitle) {
    noteTitle.addEventListener('input', (e) => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        note.title = (e.target as HTMLInputElement).value;
        note.updatedAt = Date.now();
        markUnsaved();
      }
    });
  }

  // 富文本编辑器命令
  document.querySelectorAll('.toolbar-btn[data-command]').forEach(btn => {
    btn.addEventListener('click', () => {
      const command = btn.getAttribute('data-command');
      const value = btn.getAttribute('data-value') || null;

      if (command === 'createLink') {
        const url = prompt('请输入链接地址:');
        if (url) {
          document.execCommand('createLink', false, url);
        }
      } else if (command === 'formatBlock') {
        document.execCommand('formatBlock', false, value);
      } else {
        document.execCommand(command!, false, value);
      }

      // 保存内容
      const editor = document.getElementById('note-content');
      if (editor) {
        const note = notes.find(n => n.id === selectedNoteId);
        if (note) {
          note.content = editor.innerHTML;
          note.updatedAt = Date.now();
          markUnsaved();
          updateStats();
        }
      }
    });
  });

  // 编辑器内容变化
  const noteContent = document.getElementById('note-content');
  if (noteContent) {
    noteContent.addEventListener('input', () => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        note.content = noteContent.innerHTML;
        note.updatedAt = Date.now();
        markUnsaved();
        updateStats();
      }
    });

    // 粘贴时清除格式
    noteContent.addEventListener('paste', (e) => {
      e.preventDefault();
      const text = e.clipboardData?.getData('text/plain') || '';
      document.execCommand('insertText', false, text);
    });
  }

  // 保存按钮
  const saveBtn = document.getElementById('save-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      saveNotes();
      hasUnsavedChanges = false;
      updateSaveStatus();
      render();
    });
  }

  // 置顶笔记按钮
  const pinNoteBtn = document.getElementById('pin-note-btn');
  if (pinNoteBtn) {
    pinNoteBtn.addEventListener('click', () => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        note.isPinned = !note.isPinned;
        note.updatedAt = Date.now();
        saveNotes();
        render();
      }
    });
  }

  // 复制笔记按钮
  const duplicateBtn = document.getElementById('duplicate-btn');
  if (duplicateBtn) {
    duplicateBtn.addEventListener('click', () => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        const newNote: Note = {
          ...createBaseNote(),
          title: note.title + ' (副本)',
          content: note.content,
          tags: [...note.tags],
          template: note.template,
        };
        notes.push(newNote);
        saveNotes();
        selectedNoteId = newNote.id;
        render();
      }
    });
  }

  // 导出按钮
  const exportBtn = document.getElementById('export-btn');
  const exportModal = document.getElementById('export-modal');
  if (exportBtn && exportModal) {
    exportBtn.addEventListener('click', () => {
      exportModal.style.display = 'flex';
    });

    const closeExport = document.getElementById('close-export');
    if (closeExport) {
      closeExport.addEventListener('click', () => {
        exportModal.style.display = 'none';
      });
    }

    exportModal.addEventListener('click', (e) => {
      if (e.target === exportModal) {
        exportModal.style.display = 'none';
      }
    });
  }

  // 导出TXT
  const exportTxt = document.getElementById('export-txt');
  if (exportTxt) {
    exportTxt.addEventListener('click', () => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        downloadFile(
          `${note.title || '无标题'}.txt`,
          getPlainText(note.content),
          'text/plain'
        );
      }
      document.getElementById('export-modal')!.style.display = 'none';
    });
  }

  // 导出MD
  const exportMd = document.getElementById('export-md');
  if (exportMd) {
    exportMd.addEventListener('click', () => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        let md = `# ${note.title || '无标题'}\n\n`;
        md += `> 创建时间: ${new Date(note.createdAt).toLocaleString('zh-CN')}\n`;
        md += `> 更新时间: ${new Date(note.updatedAt).toLocaleString('zh-CN')}\n`;
        if (note.tags.length > 0) {
          md += `> 标签: ${note.tags.map(t => '#' + t).join(' ')}\n`;
        }
        md += '\n---\n\n';
        md += htmlToMd(note.content);
        downloadFile(
          `${note.title || '无标题'}.md`,
          md,
          'text/markdown'
        );
      }
      document.getElementById('export-modal')!.style.display = 'none';
    });
  }

  // 导出HTML
  const exportHtml = document.getElementById('export-html');
  if (exportHtml) {
    exportHtml.addEventListener('click', () => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${note.title || '无标题'}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; line-height: 1.8; color: #333; }
    h1 { border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
    .meta { color: #666; font-size: 14px; }
    .tags { margin: 10px 0; }
    .tag { display: inline-block; background: #3b82f6; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px; margin-right: 5px; }
    hr { border: none; border-top: 1px solid #e5e7eb; margin: 20px 0; }
  </style>
</head>
<body>
  <h1>${note.title || '无标题'}</h1>
  <div class="meta">
    <p>创建时间: ${new Date(note.createdAt).toLocaleString('zh-CN')}</p>
    <p>更新时间: ${new Date(note.updatedAt).toLocaleString('zh-CN')}</p>
  </div>
  ${note.tags.length > 0 ? `<div class="tags">${note.tags.map(t => `<span class="tag">#${t}</span>`).join('')}</div>` : ''}
  <hr>
  ${note.content}
</body>
</html>`;
        downloadFile(
          `${note.title || '无标题'}.html`,
          html,
          'text/html'
        );
      }
      document.getElementById('export-modal')!.style.display = 'none';
    });
  }

  // 删除按钮
  const deleteBtn = document.getElementById('delete-btn');
  const deleteModal = document.getElementById('delete-modal');
  if (deleteBtn && deleteModal) {
    deleteBtn.addEventListener('click', () => {
      deleteModal.style.display = 'flex';
    });

    const cancelDelete = document.getElementById('cancel-delete');
    const confirmDelete = document.getElementById('confirm-delete');

    if (cancelDelete) {
      cancelDelete.addEventListener('click', () => {
        deleteModal.style.display = 'none';
      });
    }

    if (confirmDelete) {
      confirmDelete.addEventListener('click', () => {
        if (selectedNoteId) {
          moveToTrash(selectedNoteId);
          showToast('笔记已移入回收站', 'success');
        }
        hasUnsavedChanges = false;
        deleteModal.style.display = 'none';
        render();
      });
    }

    deleteModal.addEventListener('click', (e) => {
      if (e.target === deleteModal) {
        deleteModal.style.display = 'none';
      }
    });
  }

  // ==================== AI 摘要功能 ====================
  
  // AI 摘要按钮
  const aiSummarizeBtn = document.getElementById('ai-summarize-btn');
  const aiModal = document.getElementById('ai-modal');
  
  if (aiSummarizeBtn && aiModal) {
    aiSummarizeBtn.addEventListener('click', async () => {
      const note = notes.find(n => n.id === selectedNoteId);
      if (!note) {
        alert('请先选择一个笔记');
        return;
      }
      
      const plainText = getPlainText(note.content);
      if (plainText.length < 10) {
        alert('笔记内容太少，无法生成摘要');
        return;
      }
      
      // 显示模态框
      aiModal.style.display = 'flex';
      document.getElementById('ai-loading')!.style.display = 'flex';
      document.getElementById('ai-result')!.style.display = 'none';
      document.getElementById('ai-actions')!.style.display = 'none';
      document.getElementById('ai-content')!.innerHTML = '';
      
      try {
        // 调用 AI 摘要 API
        const response = await fetch('/api/ai/summarize', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            content: note.content,
            title: note.title
          })
        });
        
        if (!response.ok) {
          throw new Error('API 请求失败');
        }
        
        // 处理 SSE 流式响应
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';
        
        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value);
            const lines = chunk.split('\n');
            
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                try {
                  const data = JSON.parse(line.substring(6));
                  if (data.content) {
                    fullContent += data.content;
                    // 实时更新显示
                    document.getElementById('ai-content')!.innerHTML = formatMarkdown(fullContent);
                  }
                  if (data.done) {
                    // 显示结果区域
                    document.getElementById('ai-loading')!.style.display = 'none';
                    document.getElementById('ai-result')!.style.display = 'block';
                    document.getElementById('ai-actions')!.style.display = 'flex';
                  }
                } catch (e) {
                  // 忽略解析错误
                }
              }
            }
          }
        }
      } catch (error) {
        console.error('AI 摘要生成失败:', error);
        document.getElementById('ai-loading')!.innerHTML = `
          <div class="text-4xl mb-4">😢</div>
          <p class="text-sm" style="color: var(--danger);">AI 服务暂时不可用，请稍后重试</p>
        `;
      }
    });
    
    // 关闭模态框
    const closeAiModal = document.getElementById('close-ai-modal');
    if (closeAiModal) {
      closeAiModal.addEventListener('click', () => {
        aiModal.style.display = 'none';
      });
    }
    
    aiModal.addEventListener('click', (e) => {
      if (e.target === aiModal) {
        aiModal.style.display = 'none';
      }
    });
    
    // 复制摘要
    const copySummary = document.getElementById('copy-summary');
    if (copySummary) {
      copySummary.addEventListener('click', () => {
        const content = document.getElementById('ai-content')!.innerText;
        navigator.clipboard.writeText(content).then(() => {
          copySummary.textContent = '✓ 已复制';
          setTimeout(() => {
            copySummary.innerHTML = '📋 复制摘要';
          }, 2000);
        });
      });
    }
    
    // 插入到笔记
    const applySummary = document.getElementById('apply-summary');
    if (applySummary) {
      applySummary.addEventListener('click', () => {
        const note = notes.find(n => n.id === selectedNoteId);
        if (note) {
          const currentContent = note.content || '';
          const summaryContent = document.getElementById('ai-content')!.innerHTML;
          note.content = currentContent + '<hr><h2>🤖 AI 摘要</h2>' + summaryContent;
          note.updatedAt = Date.now();
          saveNotes();
          hasUnsavedChanges = false;
          aiModal.style.display = 'none';
          render();
        }
      });
    }
  }

  // 显示隐藏笔记按钮
  const showHiddenBtn = document.getElementById('show-hidden-btn');
  showHiddenBtn?.addEventListener('click', () => {
    showHiddenNotes = !showHiddenNotes;
    if (showHiddenBtn) {
      showHiddenBtn.style.background = showHiddenNotes ? 'var(--accent)' : 'var(--sidebar-bg)';
      showHiddenBtn.style.color = showHiddenNotes ? 'white' : 'var(--text-secondary)';
    }
    render();
  });

  // 统计按钮
  const statsBtn = document.getElementById('stats-btn');
  const statsModal = document.getElementById('stats-modal');
  if (statsBtn && statsModal) {
    statsBtn.addEventListener('click', () => {
      statsModal.style.display = 'flex';
    });

    const closeStats = document.getElementById('close-stats');
    if (closeStats) {
      closeStats.addEventListener('click', () => {
        statsModal.style.display = 'none';
      });
    }

    statsModal.addEventListener('click', (e) => {
      if (e.target === statsModal) {
        statsModal.style.display = 'none';
      }
    });
  }

  // 分享按钮
  // 隐私设置按钮
  const privacyBtn = document.getElementById('privacy-btn');
  const privacyModal = document.getElementById('privacy-modal');
  const closePrivacyModal = document.getElementById('close-privacy-modal');

  if (privacyBtn && privacyModal) {
    privacyBtn.addEventListener('click', () => {
      privacyModal.style.display = 'flex';
      renderPrivacyModal();
    });

    closePrivacyModal?.addEventListener('click', () => {
      privacyModal.style.display = 'none';
    });

    privacyModal.addEventListener('click', (e) => {
      if (e.target === privacyModal) {
        privacyModal.style.display = 'none';
      }
    });
  }

  // 加密笔记按钮
  const encryptNoteBtn = document.getElementById('encrypt-note-btn');
  encryptNoteBtn?.addEventListener('click', () => {
    if (!selectedNoteId) {
      showToast('请先选择笔记', 'warning');
      return;
    }
    const note = notes.find(n => n.id === selectedNoteId);
    if (!note) return;

    currentEncryptNoteId = selectedNoteId;
    isUnlocking = note.isEncrypted;
    
    if (isUnlocking) {
      // 解锁
      if (encryptModalTitle) encryptModalTitle.textContent = '🔓 解锁笔记';
      if (encryptPassword) encryptPassword.placeholder = '输入密码解锁';
      if (encryptPasswordConfirm) {
        encryptPasswordConfirm.style.display = 'none';
        const label = encryptPasswordConfirm.parentElement?.querySelector('label');
        if (label) label.style.display = 'none';
      }
    } else {
      // 加密
      if (encryptModalTitle) encryptModalTitle.textContent = '🔒 加密笔记';
      if (encryptPassword) encryptPassword.placeholder = '设置密码';
      if (encryptPasswordConfirm) {
        encryptPasswordConfirm.style.display = 'block';
        const label = encryptPasswordConfirm.parentElement?.querySelector('label');
        if (label) label.style.display = 'block';
      }
    }
    
    encryptModal!.style.display = 'flex';
  });

  // 隐藏笔记按钮
  const hideNoteBtn = document.getElementById('hide-note-btn');
  hideNoteBtn?.addEventListener('click', () => {
    if (!selectedNoteId) {
      showToast('请先选择笔记', 'warning');
      return;
    }
    hideNote(selectedNoteId);
    render();
    showToast('笔记已隐藏', 'success');
  });

  // 删除笔记按钮
  const deleteNoteBtn = document.getElementById('delete-note-btn');
  deleteNoteBtn?.addEventListener('click', () => {
    if (!selectedNoteId) {
      showToast('请先选择笔记', 'warning');
      return;
    }
    deleteModal.style.display = 'flex';
  });

  // 渲染隐私设置模态框内容
  function renderPrivacyModal(): void {
    const trashList = document.getElementById('trash-list');
    const trashEmpty = document.getElementById('trash-empty');
    const hiddenList = document.getElementById('hidden-list');
    const hiddenEmpty = document.getElementById('hidden-empty');

    const currentTrashedNotes = getTrashedNotes();
    const currentHiddenNotes = getHiddenNotes();

    if (trashList && trashEmpty) {
      // 先清空内容
      trashList.innerHTML = '';
      
      if (currentTrashedNotes.length > 0) {
        trashList.style.display = 'block';
        trashEmpty.style.display = 'none';
        
        const html = currentTrashedNotes.map(note => `
          <div class="flex items-center justify-between p-2 rounded" style="background: var(--sidebar-bg);">
            <div class="flex-1 min-w-0">
              <p class="text-sm truncate" style="color: var(--foreground);">${escapeHtml(note.title || '无标题')}</p>
              <p class="text-xs" style="color: var(--text-secondary);">${note.deletedAt ? formatDate(note.deletedAt) : ''}</p>
            </div>
            <div class="flex gap-1">
              <button class="restore-note-btn px-2 py-1 text-xs rounded" data-note-id="${note.id}" style="background: var(--accent); color: white;">恢复</button>
              <button class="delete-forever-btn px-2 py-1 text-xs rounded" data-note-id="${note.id}" style="background: var(--danger); color: white;">删除</button>
            </div>
          </div>
        `).join('');
        
        trashList.innerHTML = html;

        trashList.querySelectorAll('.restore-note-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const noteId = btn.getAttribute('data-note-id');
            if (noteId) {
              restoreNote(noteId);
              renderPrivacyModal();
              render();
              showToast('笔记已恢复', 'success');
            }
          });
        });

        trashList.querySelectorAll('.delete-forever-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const noteId = btn.getAttribute('data-note-id');
            if (noteId && confirm('确定要永久删除吗？此操作不可恢复！')) {
              permanentlyDeleteNote(noteId);
              renderPrivacyModal();
              render();
              showToast('笔记已永久删除', 'success');
            }
          });
        });
      } else {
        trashList.style.display = 'none';
        trashEmpty.style.display = 'block';
      }
    }

    if (hiddenList && hiddenEmpty) {
      // 先清空内容
      hiddenList.innerHTML = '';
      
      const currentHiddenNotes = getHiddenNotes();
      
      if (currentHiddenNotes.length > 0) {
        hiddenList.style.display = 'block';
        hiddenEmpty.style.display = 'none';
        
        const html = currentHiddenNotes.map(note => `
          <div class="flex items-center justify-between p-2 rounded" style="background: var(--sidebar-bg);">
            <div class="flex-1 min-w-0">
              <p class="text-sm truncate" style="color: var(--foreground);">${escapeHtml(note.title || '无标题')}</p>
            </div>
            <button class="unhide-note-btn px-2 py-1 text-xs rounded" data-note-id="${note.id}" style="background: var(--accent); color: white;">显示</button>
          </div>
        `).join('');
        
        hiddenList.innerHTML = html;
        
        // 重新绑定事件
        hiddenList.querySelectorAll('.unhide-note-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const noteId = btn.getAttribute('data-note-id');
            if (noteId) {
              unhideNote(noteId);
              render();
              renderPrivacyModal();
              showToast('笔记已显示', 'success');
            }
          });
        });
      } else {
        hiddenList.style.display = 'none';
        hiddenEmpty.style.display = 'block';
      }
    } else {
      // DOM 元素不存在时强制刷新整个模态框
      const modal = document.getElementById('privacy-modal');
      if (modal) {
        modal.classList.add('active');
        renderPrivacyModal();
      }
    }
  }

  // 清空回收站
  const emptyTrashBtn = document.getElementById('empty-trash-btn');
  emptyTrashBtn?.addEventListener('click', () => {
    if (confirm('确定要清空回收站吗？所有回收站中的笔记将被永久删除！')) {
      emptyTrash();
      renderPrivacyModal();
      render();
      showToast('回收站已清空', 'success');
    }
  });

  // 导出备份
  const exportBackupBtn = document.getElementById('export-backup-btn');
  exportBackupBtn?.addEventListener('click', () => {
    exportAllNotes();
    showToast('备份已导出', 'success');
  });

  // 导入备份
  const importBackupInput = document.getElementById('import-backup-input') as HTMLInputElement;
  importBackupInput?.addEventListener('change', async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
      const success = await importBackup(file);
      if (success) {
        render();
        showToast('备份导入成功', 'success');
      } else {
        showToast('备份导入失败', 'error');
      }
      importBackupInput.value = '';
    }
  });

  // 加密/解锁模态框
  const encryptModal = document.getElementById('encrypt-modal');
  const closeEncryptModal = document.getElementById('close-encrypt-modal');
  const confirmEncryptBtn = document.getElementById('confirm-encrypt-btn');
  const encryptPassword = document.getElementById('encrypt-password') as HTMLInputElement;
  const encryptPasswordConfirm = document.getElementById('encrypt-password-confirm') as HTMLInputElement;
  const encryptModalTitle = document.getElementById('encrypt-modal-title');

  let currentEncryptNoteId: string | null = null;
  let isUnlocking: boolean = false;

  closeEncryptModal?.addEventListener('click', () => {
    encryptModal!.style.display = 'none';
    currentEncryptNoteId = null;
  });

  encryptModal?.addEventListener('click', (e) => {
    if (e.target === encryptModal) {
      encryptModal.style.display = 'none';
      currentEncryptNoteId = null;
    }
  });

  confirmEncryptBtn?.addEventListener('click', () => {
    if (!currentEncryptNoteId) return;
    const note = notes.find(n => n.id === currentEncryptNoteId);
    if (!note) return;

    if (isUnlocking) {
      // 解锁
      const decrypted = getDecryptedContent(currentEncryptNoteId, encryptPassword.value);
      if (decrypted !== null && decrypted !== '') {
        note.content = decrypted;
        note.isEncrypted = false;
        saveNotes();
        encryptModal!.style.display = 'none';
        render();
        showToast('笔记已解锁', 'success');
      } else {
        showToast('密码错误', 'error');
      }
    } else {
      // 加密
      if (!encryptPassword.value) {
        showToast('请输入密码', 'warning');
        return;
      }
      if (encryptPassword.value !== encryptPasswordConfirm.value) {
        showToast('两次密码不一致', 'warning');
        return;
      }
      encryptNote(currentEncryptNoteId, encryptPassword.value);
      encryptModal!.style.display = 'none';
      render();
      showToast('笔记已加密', 'success');
    }
    currentEncryptNoteId = null;
    if (encryptPassword) encryptPassword.value = '';
    if (encryptPasswordConfirm) encryptPasswordConfirm.value = '';
  });

  // 笔记操作菜单
  const noteActionMenu = document.getElementById('note-action-menu');
  let currentActionNoteId: string | null = null;

  document.querySelectorAll('.note-more-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const noteId = btn.getAttribute('data-note-id');
      if (!noteId || !noteActionMenu) return;

      currentActionNoteId = noteId;
      const note = notes.find(n => n.id === noteId);
      if (!note) return;

      // 更新菜单文本
      const encryptText = noteActionMenu.querySelector('.encrypt-text');
      const hideText = noteActionMenu.querySelector('.hide-text');
      if (encryptText) encryptText.textContent = note.isEncrypted ? '🔓 解锁笔记' : '🔒 加密笔记';
      if (hideText) hideText.textContent = '🙈 隐藏笔记';
      isUnlocking = note.isEncrypted;

      // 显示菜单
      const rect = (btn as HTMLElement).getBoundingClientRect();
      noteActionMenu.style.display = 'block';
      noteActionMenu.style.top = `${rect.bottom + 5}px`;
      noteActionMenu.style.left = `${Math.min(rect.right, window.innerWidth - 180)}px`;
    });
  });

  // 菜单操作
  noteActionMenu?.querySelectorAll('.menu-action').forEach(menuBtn => {
    menuBtn.addEventListener('click', () => {
      if (!currentActionNoteId) return;
      const action = menuBtn.getAttribute('data-action');
      const note = notes.find(n => n.id === currentActionNoteId);
      if (!note) return;

      switch (action) {
        case 'encrypt':
          if (note.isEncrypted) {
            // 解锁
            currentEncryptNoteId = currentActionNoteId;
            isUnlocking = true;
            if (encryptModalTitle) encryptModalTitle.textContent = '🔓 解锁笔记';
            if (encryptPassword) encryptPassword.placeholder = '输入密码解锁';
            if (encryptPasswordConfirm) {
              encryptPasswordConfirm.style.display = 'none';
              encryptPasswordConfirm.parentElement!.querySelector('label')!.style.display = 'none';
            }
            encryptModal!.style.display = 'flex';
          } else {
            // 加密
            currentEncryptNoteId = currentActionNoteId;
            isUnlocking = false;
            if (encryptModalTitle) encryptModalTitle.textContent = '🔒 加密笔记';
            if (encryptPassword) encryptPassword.placeholder = '设置密码';
            if (encryptPasswordConfirm) {
              encryptPasswordConfirm.style.display = 'block';
              encryptPasswordConfirm.parentElement!.querySelector('label')!.style.display = 'block';
            }
            encryptModal!.style.display = 'flex';
          }
          break;
        case 'hide':
          hideNote(currentActionNoteId);
          render();
          showToast('笔记已隐藏', 'success');
          break;
        case 'delete':
          moveToTrash(currentActionNoteId);
          render();
          showToast('笔记已移入回收站', 'success');
          break;
      }

      noteActionMenu!.style.display = 'none';
      currentActionNoteId = null;
    });
  });

  // 点击其他地方关闭菜单
  document.addEventListener('click', () => {
    if (noteActionMenu) noteActionMenu.style.display = 'none';
  });

  const shareBtn = document.getElementById('share-btn');
  const shareModal = document.getElementById('share-modal');
  const closeShareModal = document.getElementById('close-share-modal');
  const createShareBtn = document.getElementById('create-share-btn');
  const copyShareLink = document.getElementById('copy-share-link');
  const shareForm = document.getElementById('share-form');
  const shareResult = document.getElementById('share-result');

  if (shareBtn && shareModal) {
    shareBtn.addEventListener('click', () => {
      const selectedNote = notes.find(n => n.id === selectedNoteId);
      if (!selectedNote) {
        showToast('请先选择要分享的笔记', 'warning');
        return;
      }
      shareModal.style.display = 'flex';
      if (shareForm) shareForm.style.display = 'block';
      if (shareResult) shareResult.style.display = 'none';
      const titleInput = document.getElementById('share-title-input') as HTMLInputElement;
      const descInput = document.getElementById('share-desc-input') as HTMLTextAreaElement;
      if (titleInput) titleInput.value = selectedNote.title;
      if (descInput) descInput.value = '';
    });

    closeShareModal?.addEventListener('click', () => {
      shareModal.style.display = 'none';
    });

    shareModal.addEventListener('click', (e) => {
      if (e.target === shareModal) {
        shareModal.style.display = 'none';
      }
    });

    createShareBtn?.addEventListener('click', async () => {
      const selectedNote = notes.find(n => n.id === selectedNoteId);
      if (!selectedNote) return;
      const titleInput = document.getElementById('share-title-input') as HTMLInputElement;
      const descInput = document.getElementById('share-desc-input') as HTMLTextAreaElement;
      const shareType = (document.querySelector('input[name="share-type"]:checked') as HTMLInputElement)?.value || 'public';

      if (!titleInput?.value.trim()) {
        showToast('请输入分享标题', 'warning');
        return;
      }

      createShareBtn.textContent = '创建中...';
      createShareBtn.setAttribute('disabled', 'true');

      try {
        const response = await fetch('/api/share', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            note_id: selectedNote.id,
            title: titleInput.value.trim(),
            content: selectedNote.content,
            description: descInput?.value.trim() || '',
            author_name: localStorage.getItem('userName') || '匿名用户',
            tags: selectedNote.tags,
            is_public: shareType === 'public',
          }),
        });
        const data = await response.json();
        if (data.success) {
          if (shareForm) shareForm.style.display = 'none';
          if (shareResult) shareResult.style.display = 'block';
          const linkInput = document.getElementById('share-link-input') as HTMLInputElement;
          const shareLink = `${window.location.origin}/shared/${data.share_code}`;
          if (linkInput) linkInput.value = shareLink;
          showToast('分享创建成功！', 'success');
        } else {
          showToast(data.error || '分享创建失败', 'error');
        }
      } catch (error) {
        showToast('分享创建失败', 'error');
      } finally {
        if (createShareBtn) {
          createShareBtn.textContent = '创建分享链接';
          createShareBtn.removeAttribute('disabled');
        }
      }
    });

    copyShareLink?.addEventListener('click', () => {
      const linkInput = document.getElementById('share-link-input') as HTMLInputElement;
      if (linkInput) {
        navigator.clipboard.writeText(linkInput.value);
        showToast('链接已复制到剪贴板', 'success');
      }
    });
  }

  // 社区按钮
  const communityBtn = document.getElementById('community-btn');
  const communityModal = document.getElementById('community-modal');
  const closeCommunityModal = document.getElementById('close-community-modal');
  const communityList = document.getElementById('community-list');
  const communityLoading = document.getElementById('community-loading');
  const communityEmpty = document.getElementById('community-empty');
  const communitySearch = document.getElementById('community-search') as HTMLInputElement;

  if (communityBtn && communityModal) {
    communityBtn.addEventListener('click', async () => {
      communityModal.style.display = 'flex';
      if (communityLoading) communityLoading.style.display = 'flex';
      if (communityList) communityList.style.display = 'none';
      if (communityEmpty) communityEmpty.style.display = 'none';
      await loadPublicShares('');
    });

    closeCommunityModal?.addEventListener('click', () => {
      communityModal.style.display = 'none';
    });

    communityModal.addEventListener('click', (e) => {
      if (e.target === communityModal) {
        communityModal.style.display = 'none';
      }
    });

    let searchTimeout: number;
    communitySearch?.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = window.setTimeout(() => {
        loadPublicShares(communitySearch?.value || '');
      }, 300);
    });
  }

  // 分享详情模态框
  const sharedNoteModal = document.getElementById('shared-note-modal');
  const closeSharedNoteModal = document.getElementById('close-shared-note-modal');
  const submitComment = document.getElementById('submit-comment');
  const commentInput = document.getElementById('comment-input') as HTMLInputElement;

  if (sharedNoteModal) {
    closeSharedNoteModal?.addEventListener('click', () => {
      sharedNoteModal.style.display = 'none';
    });

    sharedNoteModal.addEventListener('click', (e) => {
      if (e.target === sharedNoteModal) {
        sharedNoteModal.style.display = 'none';
      }
    });
  }

  // 点赞按钮
  const likeSharedNoteBtn = document.getElementById('like-shared-note');
  likeSharedNoteBtn?.addEventListener('click', () => {
    likeSharedNote();
  });

  if (submitComment && commentInput) {
    submitComment.addEventListener('click', async () => {
      if (!commentInput.value.trim() || !window.currentSharedNoteId) return;
      await submitCommentAction(window.currentSharedNoteId);
    });
    commentInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && window.currentSharedNoteId) {
        e.preventDefault();
        submitCommentAction(window.currentSharedNoteId);
      }
    });
  }

  // 添加标签按钮
  const addTagBtn = document.getElementById('add-tag-btn');
  const tagInput = document.getElementById('tag-input') as HTMLInputElement;
  if (addTagBtn && tagModal) {
    addTagBtn.addEventListener('click', () => {
      tagModal.style.display = 'flex';
      if (tagInput) {
        tagInput.value = '';
        tagInput.focus();
      }
    });

    const cancelTag = document.getElementById('cancel-tag');
    const confirmTag = document.getElementById('confirm-tag');

    if (cancelTag) {
      cancelTag.addEventListener('click', () => {
        tagModal.style.display = 'none';
      });
    }

    if (confirmTag) {
      confirmTag.addEventListener('click', () => {
        const tag = tagInput?.value.trim();
        if (tag) {
          addTagToCurrentNote(tag);
        }
        tagModal.style.display = 'none';
      });
    }

    if (tagInput) {
      tagInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const tag = tagInput.value.trim();
          if (tag) {
            addTagToCurrentNote(tag);
          }
          tagModal.style.display = 'none';
        }
      });
    }

    tagModal.addEventListener('click', (e) => {
      if (e.target === tagModal) {
        tagModal.style.display = 'none';
      }
    });
  }

  // 已有标签按钮
  document.querySelectorAll('.existing-tag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-tag');
      if (tag) {
        if (isSelectMode && selectedNoteIds.size > 0) {
          // 批量添加标签
          batchAddTag(tag);
        } else {
          addTagToCurrentNote(tag);
        }
        tagModal!.style.display = 'none';
      }
    });
  });

  // 移除标签按钮
  document.querySelectorAll('.remove-tag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-tag');
      if (tag) {
        removeTagFromCurrentNote(tag);
      }
    });
  });
}

// 批量添加标签
function batchAddTag(tag: string): void {
  selectedNoteIds.forEach(id => {
    const note = notes.find(n => n.id === id);
    if (note && !note.tags.includes(tag)) {
      note.tags.push(tag);
      note.updatedAt = Date.now();
    }
  });
  saveNotes();
  isSelectMode = false;
  selectedNoteIds.clear();
  render();
}

// 添加标签到当前笔记
function addTagToCurrentNote(tag: string): void {
  const note = notes.find(n => n.id === selectedNoteId);
  if (note && !note.tags.includes(tag)) {
    note.tags.push(tag);
    note.updatedAt = Date.now();
    saveNotes();
    render();
  }
}

// 从当前笔记移除标签
function removeTagFromCurrentNote(tag: string): void {
  const note = notes.find(n => n.id === selectedNoteId);
  if (note) {
    note.tags = note.tags.filter(t => t !== tag);
    note.updatedAt = Date.now();
    saveNotes();
    render();
  }
}

// 标记为未保存
function markUnsaved(): void {
  hasUnsavedChanges = true;
  updateSaveStatus();

  // 清除之前的定时器
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }

  // 3秒后自动保存
  saveTimeout = setTimeout(() => {
    saveNotes();
    hasUnsavedChanges = false;
    updateSaveStatus();
  }, 3000);
}

// 更新保存状态
function updateSaveStatus(): void {
  const statusEl = document.getElementById('save-status');
  if (statusEl) {
    statusEl.textContent = hasUnsavedChanges ? '● 未保存' : '✓ 已保存';
    statusEl.className = `text-sm px-2 py-1 rounded ${hasUnsavedChanges ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'}`;
    statusEl.style.opacity = '1';
  }
}

// 更新统计
function updateStats(): void {
  const note = notes.find(n => n.id === selectedNoteId);
  if (note) {
    const charCount = document.getElementById('char-count');
    const wordCount = document.getElementById('word-count');
    const paraCount = document.getElementById('para-count');

    const plainText = getPlainText(note.content);

    if (charCount) {
      charCount.textContent = `${plainText.length} 字符`;
    }
    if (wordCount) {
      const words = plainText.split(/\s+/).filter(w => w).length;
      wordCount.textContent = `${words} 词`;
    }
    if (paraCount) {
      const paras = note.content.split(/<p[^>]*>/i).filter(p => p && !p.includes('<br')).length;
      paraCount.textContent = `${paras} 段落`;
    }
  }
}

// 下载文件
function downloadFile(filename: string, content: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// HTML转Markdown
function htmlToMd(html: string): string {
  let text = html;

  // 替换标题
  text = text.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n');
  text = text.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n');
  text = text.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n');

  // 替换段落
  text = text.replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n');

  // 替换换行
  text = text.replace(/<br\s*\/?>/gi, '\n');

  // 替换列表
  text = text.replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n');

  // 替换加粗
  text = text.replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**');
  text = text.replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**');

  // 替换斜体
  text = text.replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*');
  text = text.replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*');

  // 替换下划线
  text = text.replace(/<u[^>]*>(.*?)<\/u>/gi, '_$1_');

  // 替换链接
  text = text.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)');

  // 移除所有HTML标签
  text = text.replace(/<[^>]+>/g, '');

  // 清理多余空白
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.trim();

  return text;
}

// 简单的 Markdown 格式化（用于 AI 输出）
function formatMarkdown(text: string): string {
  let html = text;
  
  // 转义 HTML 特殊字符
  html = html.replace(/&/g, '&amp;');
  html = html.replace(/</g, '&lt;');
  html = html.replace(/>/g, '&gt;');
  
  // 处理标题
  html = html.replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold mt-3 mb-2">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="text-lg font-semibold mt-3 mb-2">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 class="text-xl font-bold mt-3 mb-2">$1</h1>');
  
  // 处理加粗和斜体
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  
  // 处理列表项（需要在换行之后）
  html = html.replace(/^- (.+)$/gm, '<li class="ml-4">$1</li>');
  html = html.replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4">$2</li>');
  
  // 整理列表 - 将连续的 <li> 包装成 <ul>
  html = html.replace(/(<li.*>.*<\/li>\n?)+/g, (match) => {
    return '<ul class="list-disc ml-4 my-2">' + match + '</ul>';
  });
  
  // 处理段落
  html = html.replace(/\n\n/g, '</p><p class="my-2">');
  html = '<p class="my-2">' + html + '</p>';
  
  // 清理空段落
  html = html.replace(/<p class="my-2"><\/p>/g, '');
  
  // 处理换行
  html = html.replace(/\n/g, '<br>');
  
  return html;
}

// 初始化应用
export function initApp(): void {
  // 加载主题
  const savedTheme = localStorage.getItem('notepad-theme');
  if (savedTheme === 'dark') {
    isDarkMode = true;
    document.documentElement.classList.add('dark');
  }

  // 加载笔记
  loadNotes();

  // 检查是否是分享链接
  checkSharedLink();

  // 渲染应用
  render();

  // 键盘快捷键
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      saveNotes();
      hasUnsavedChanges = false;
      updateSaveStatus();
      render();
    }
    // ESC 退出批量选择模式
    if (e.key === 'Escape' && isSelectMode) {
      isSelectMode = false;
      selectedNoteIds.clear();
      render();
    }
  });
}
