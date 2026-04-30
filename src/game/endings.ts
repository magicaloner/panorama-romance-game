import type { Ending } from './types';

export const endings: Ending[] = [
  {
    id: 'ending-wanqing',
    title: '清醒相爱',
    characterId: 'wanqing',
    image: '/assets/panoramas/ending-wanqing.svg',
    summary: '你们没有把心动说得太满，只是在清晨的露台上，把下一段人生摊开来慢慢商量。'
  },
  {
    id: 'ending-ke',
    title: '一起出发',
    characterId: 'ke',
    image: '/assets/panoramas/ending-ke.svg',
    summary: '许可把手伸向你，城市的节拍忽然变得清楚。你们决定先跳完这一首，再去下一条街。'
  },
  {
    id: 'ending-ruoyu',
    title: '雨后画展',
    characterId: 'ruoyu',
    image: '/assets/panoramas/ending-ruoyu.svg',
    summary: '沈若予把那幅一直盖着的画挂上墙，画里的雨停了，而你刚好站在她身边。'
  },
  {
    id: 'ending-nanqiao',
    title: '卸下体面',
    characterId: 'nanqiao',
    image: '/assets/panoramas/ending-nanqiao.svg',
    summary: '顾南乔终于不再把每句话都说成玩笑。深夜花园里，你们都放下了最擅长的防备。'
  },
  {
    id: 'ending-xiaoman',
    title: '未来样本',
    characterId: 'xiaoman',
    image: '/assets/panoramas/ending-xiaoman.svg',
    summary: '唐小满说这不是异常样本，是她终于敢承认的偏好。屏幕亮起，你们把未来当作原型一起测试。'
  },
  {
    id: 'ending-alone',
    title: '重新校准',
    image: '/assets/panoramas/ending-alone.svg',
    summary: '你没有选择任何人的期待。清晨的天桥上，你把自己的节奏重新调回心里。'
  },
  {
    id: 'ending-hidden',
    title: '真实选择',
    image: '/assets/panoramas/ending-hidden.svg',
    summary: '你识破了企划的最后一层规则，也没有把任何人当作奖品。灯光熄灭后，真实关系才开始。'
  }
];

export const endingMap = Object.fromEntries(endings.map((ending) => [ending.id, ending])) as Record<
  string,
  Ending
>;
