import type { Scene } from './types';

export const scenes: Scene[] = [
  {
    id: 'scene-0',
    chapter: '第 0 章',
    title: '邀请函',
    panorama: '/assets/panoramas/scene-0.svg',
    promptId: 'scene-0-invitation',
    entryText:
      '环形会客厅的灯光像一圈缓慢合拢的潮水。五个人从不同方向看向你，桌上的水果、温水和摄影灯都在提醒你：这不是普通聚会。',
    focus: ['wanqing', 'ke', 'ruoyu', 'nanqiao', 'xiaoman'],
    hotspots: [
      { id: 'scene-0-water', label: '温水', description: '杯壁没有酒味，林晚晴似乎先注意到你没吃晚饭。', yaw: -38, pitch: -8 },
      { id: 'scene-0-fruit', label: '水果盘', description: '许可把水果叉递到你面前，笑得像已经认识你很久。', yaw: 24, pitch: -10 },
      { id: 'scene-0-camera', label: '摄像灯', description: '角落的灯比装饰灯更冷，像是在等待某个反应。', yaw: 154, pitch: 2 }
    ],
    choices: [
      {
        id: 'scene-0-ke-fruit',
        text: '接过许可递来的水果',
        description: '用轻松方式进入这场局。',
        effects: { ke: 2, sincerity: 1 },
        nextScene: 'scene-1'
      },
      {
        id: 'scene-0-wanqing-water',
        text: '先接过林晚晴的温水',
        description: '你承认自己确实有点疲惫。',
        effects: { wanqing: 2, sincerity: 1, pressure: -1 },
        nextScene: 'scene-1'
      },
      {
        id: 'scene-0-camera-watch',
        text: '注意角落的隐藏摄像灯',
        description: '比起热闹，你更在意规则。',
        effects: { xiaoman: 1, insight: 2 },
        nextScene: 'scene-1'
      }
    ]
  },
  {
    id: 'scene-1',
    chapter: '第 1 章',
    title: '天台风向',
    panorama: '/assets/panoramas/scene-1.svg',
    promptId: 'scene-1-rooftop',
    entryText:
      '夜风从玻璃护栏外绕进来。林晚晴把温水推近一点，顾南乔则举起香槟，像把整个城市都递成了邀请。',
    focus: ['wanqing', 'nanqiao'],
    hotspots: [
      { id: 'scene-1-water', label: '温水杯', description: '林晚晴没有催你，只是把选择留在你手边。', yaw: -42, pitch: -12 },
      { id: 'scene-1-champagne', label: '香槟杯', description: '顾南乔的笑意很稳，像早就知道你会犹豫。', yaw: 34, pitch: -8 },
      { id: 'scene-1-screen', label: '广告屏', description: '远处屏幕短暂闪过“真实选择测试”的字样，又被灯光吞没。', yaw: 138, pitch: 4 }
    ],
    choices: [
      {
        id: 'scene-1-wanqing',
        text: '喝温水，坦白自己还没适应热闹',
        description: '清醒地承认不自在。',
        effects: { wanqing: 3, sincerity: 2, pressure: -1 },
        nextScene: 'scene-2'
      },
      {
        id: 'scene-1-nanqiao',
        text: '接过香槟，陪顾南乔走进人群',
        description: '你决定先顺着场面走。',
        effects: { nanqiao: 3, pressure: 1 },
        nextScene: 'scene-2'
      },
      {
        id: 'scene-1-insight',
        text: '先问广告屏刚才闪过的内容',
        description: '你开始怀疑这场企划的外壳。',
        effects: { insight: 2, xiaoman: 1, pressure: 1 },
        nextScene: 'scene-2'
      }
    ]
  },
  {
    id: 'scene-2',
    chapter: '第 2 章',
    title: '练舞室的节拍',
    panorama: '/assets/panoramas/scene-2.svg',
    promptId: 'scene-2-dance-studio',
    entryText:
      '练舞室的镜子把每一次迟疑都放大。许可向你伸手，音响里的鼓点刚好停在一个等待回答的位置。',
    focus: ['ke'],
    hotspots: [
      { id: 'scene-2-hand', label: '伸来的手', description: '许可的手停在半空，没有催促，却很认真。', yaw: 2, pitch: -8 },
      { id: 'scene-2-speaker', label: '音响', description: '下一段节拍已经准备好，只差你的动作。', yaw: 74, pitch: -16 },
      { id: 'scene-2-mirror', label: '镜中表情', description: '镜子里，几个人的期待显得比现实更明显。', yaw: -126, pitch: 0 }
    ],
    choices: [
      {
        id: 'scene-2-ke-hand',
        text: '握住许可的手，认真学一遍',
        description: '你把笨拙交给她，也把信任交出去一点。',
        effects: { ke: 3, sincerity: 1, pressure: -1 },
        nextScene: 'scene-3'
      },
      {
        id: 'scene-2-ruoyu-observe',
        text: '先观察大家，再说自己需要慢一点',
        description: '你没有逃开，只是给自己留出节奏。',
        effects: { ruoyu: 2, sincerity: 2, insight: 1 },
        nextScene: 'scene-3'
      },
      {
        id: 'scene-2-joke',
        text: '用玩笑带过，让气氛别太认真',
        description: '短暂轻松了，但有些话也被你绕开了。',
        effects: { nanqiao: 1, pressure: 2 },
        nextScene: 'scene-3'
      }
    ]
  },
  {
    id: 'scene-3',
    chapter: '第 3 章',
    title: '雨夜画室',
    panorama: '/assets/panoramas/scene-3.svg',
    promptId: 'scene-3-rain-studio',
    entryText:
      '雨声让画室变得很近。沈若予递来一块橙子，问你一幅还没命名的画应该叫什么。',
    focus: ['ruoyu'],
    hotspots: [
      { id: 'scene-3-orange', label: '橙子', description: '橙子的边缘切得很整齐，像她没有说出口的照顾。', yaw: -6, pitch: -14 },
      { id: 'scene-3-covered', label: '盖住的画', description: '白布下露出一点城市夜色，似乎和你有关。', yaw: -82, pitch: -2 },
      { id: 'scene-3-photo', label: '旧照片', description: '照片背面写着一行日期，正是企划开始前一天。', yaw: 112, pitch: -18 }
    ],
    choices: [
      {
        id: 'scene-3-look-first',
        text: '先认真看画，再回答她',
        description: '你把评价放慢，让她知道你看见了细节。',
        effects: { ruoyu: 3, sincerity: 1, insight: 1 },
        nextScene: 'scene-4'
      },
      {
        id: 'scene-3-praise',
        text: '直接夸她画得很好',
        description: '好听，但她似乎还在等更具体的答案。',
        effects: { ruoyu: 1, pressure: 1 },
        nextScene: 'scene-4'
      },
      {
        id: 'scene-3-covered-painting',
        text: '询问那幅被盖住的画',
        description: '你触到了她藏起来的心事。',
        effects: { ruoyu: 2, insight: 2, sincerity: 1 },
        nextScene: 'scene-4'
      }
    ]
  },
  {
    id: 'scene-4',
    chapter: '第 4 章',
    title: '酒店酒廊的局',
    panorama: '/assets/panoramas/scene-4.svg',
    promptId: 'scene-4-lounge',
    entryText:
      '酒廊的圆形吧台像一枚被擦亮的棋盘。顾南乔微笑着说只是随便聚聚，可每个人都带来了你之前留下的答案。',
    focus: ['nanqiao', 'wanqing', 'ke', 'ruoyu', 'xiaoman'],
    hotspots: [
      { id: 'scene-4-bar', label: '圆形吧台', description: '所有座位都朝向中心，你忽然理解了“被观察”的意思。', yaw: 10, pitch: -18 },
      { id: 'scene-4-glass', label: '香槟杯', description: '顾南乔的手指轻点杯沿，像在给你倒计时。', yaw: 38, pitch: -12 },
      { id: 'scene-4-tablet', label: '平板', description: '唐小满把屏幕按灭得太快，反而暴露了什么。', yaw: -144, pitch: -10 }
    ],
    choices: [
      {
        id: 'scene-4-honest',
        text: '坦白每个人给你的真实印象',
        description: '不讨巧，但你不想再用场面话消耗她们。',
        effects: { sincerity: 3, pressure: 1, wanqing: 1, ruoyu: 1 },
        nextScene: 'scene-5'
      },
      {
        id: 'scene-4-polish',
        text: '用体面的话把气氛稳住',
        description: '场面被你接住了，代价是自己更累。',
        effects: { nanqiao: 2, pressure: 2 },
        nextScene: 'scene-5'
      },
      {
        id: 'scene-4-chase',
        text: '追出去安慰最沉默的人',
        description: '你选了一个方向，也让其他方向安静下来。',
        effects: { ke: 1, ruoyu: 2, sincerity: 1 },
        nextScene: 'scene-5'
      }
    ]
  },
  {
    id: 'scene-5',
    chapter: '第 5 章',
    title: '异常样本',
    panorama: '/assets/panoramas/scene-5.svg',
    promptId: 'scene-5-tech-hall',
    entryText:
      '科技展厅的屏幕亮起，唐小满说这只是情绪识别测试。可当系统给出“异常匹配”时，她比你更先红了耳尖。',
    focus: ['xiaoman'],
    hotspots: [
      { id: 'scene-5-device', label: '识别装置', description: '装置没有故障提示，却把你的心跳曲线放大了三倍。', yaw: 0, pitch: -7 },
      { id: 'scene-5-tablet', label: '小满的平板', description: '平板上有一份被锁住的最终规则。', yaw: 28, pitch: -14 },
      { id: 'scene-5-wave', label: '异常波形', description: '波形不是文字，却像在拼出一个问题。', yaw: -68, pitch: 3 }
    ],
    choices: [
      {
        id: 'scene-5-logic',
        text: '认真询问模型逻辑',
        description: '你不是逗她，而是真的尊重她的专业。',
        effects: { xiaoman: 3, insight: 2, sincerity: 1 },
        nextScene: 'scene-6'
      },
      {
        id: 'scene-5-test',
        text: '配合她完成测试',
        description: '你把主动权交给她一次。',
        effects: { xiaoman: 2, ke: 1, pressure: -1 },
        nextScene: 'scene-6'
      },
      {
        id: 'scene-5-laugh',
        text: '把异常结果当玩笑',
        description: '她也笑了，但指尖停在删除键上很久。',
        effects: { pressure: 2, xiaoman: -1 },
        nextScene: 'scene-6'
      }
    ]
  },
  {
    id: 'scene-6',
    chapter: '第 6 章',
    title: '停电后的走廊',
    panorama: '/assets/panoramas/scene-6.svg',
    promptId: 'scene-6-corridor',
    entryText:
      '灯光突然熄灭，环形走廊只剩应急灯。五个方向都有人在等你回应，而控制室门缝里透出一点不该存在的蓝光。',
    focus: ['wanqing', 'ke', 'ruoyu', 'nanqiao', 'xiaoman'],
    hotspots: [
      { id: 'scene-6-control', label: '控制室门', description: '门禁灯还亮着，说明停电不是全部真相。', yaw: 118, pitch: -2 },
      { id: 'scene-6-box', label: '设备箱', description: '唐小满正在检查线路，表情不像意外。', yaw: -28, pitch: -18 },
      { id: 'scene-6-shadows', label: '角色身影', description: '不同方向的呼唤让走廊变得比派对更吵。', yaw: 42, pitch: -4 }
    ],
    choices: [
      {
        id: 'scene-6-follow-heart',
        text: '按心里最在意的方向行动',
        description: '你让直觉先于规则。',
        effects: { sincerity: 1, pressure: -1 },
        nextScene: 'scene-7'
      },
      {
        id: 'scene-6-control-room',
        text: '走向控制室，追查企划规则',
        description: '你把所有异常串了起来。',
        effects: { insight: 3, sincerity: 1, pressure: 1 },
        conditions: { insight: 4 },
        nextScene: 'scene-7'
      },
      {
        id: 'scene-6-wait',
        text: '留在原地，等所有人回来',
        description: '你拒绝被紧急感推着走。',
        effects: { pressure: 1, sincerity: 2 },
        nextScene: 'scene-7'
      }
    ]
  },
  {
    id: 'scene-7',
    chapter: '第 7 章',
    title: '最终环形摄影棚',
    panorama: '/assets/panoramas/scene-7.svg',
    promptId: 'scene-7-final-studio',
    entryText:
      '一切回到最初的圆形摄影棚。灯光不再伪装成浪漫，它们诚实地照着每个人，也照着你终于不能回避的选择。',
    focus: ['wanqing', 'ke', 'ruoyu', 'nanqiao', 'xiaoman'],
    hotspots: [
      { id: 'scene-7-card', label: '最终任务卡', description: '卡片上没有标准答案，只有一句“请真实选择”。', yaw: 0, pitch: -16 },
      { id: 'scene-7-objects', label: '代表物', description: '温水、水果、画本、香槟和平板都摆在同一张桌上。', yaw: -64, pitch: -12 },
      { id: 'scene-7-console', label: '控制台', description: '关闭按钮就在眼前，按下去就不会再有人替你设计剧情。', yaw: 132, pitch: -6 }
    ],
    choices: [
      {
        id: 'scene-7-truth',
        text: '公开你发现的企划真相',
        description: '你不把任何人当作通关奖励。',
        effects: { insight: 2, sincerity: 2 },
        endingId: 'ending-hidden',
        conditions: { insight: 7, sincerity: 7 }
      },
      {
        id: 'scene-7-alone',
        text: '承认自己需要先找回节奏',
        description: '你没有逃，只是终于把自己也算进答案里。',
        effects: { pressure: -3, sincerity: 2 },
        endingId: 'ending-alone'
      },
      {
        id: 'scene-7-choose',
        text: '选择那个最让你想继续靠近的人',
        description: '你看向心里最清楚的方向。',
        effects: { sincerity: 1 },
        endingId: 'best-character'
      }
    ]
  }
];

export const sceneMap = Object.fromEntries(scenes.map((scene) => [scene.id, scene])) as Record<string, Scene>;
