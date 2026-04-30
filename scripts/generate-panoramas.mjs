import fs from 'node:fs/promises';
import path from 'node:path';

const apiKey = process.env.OPENAI_API_KEY;
const outputDir = path.resolve('public/assets/panoramas');

const prompts = [
  {
    id: 'scene-0',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，都市沉浸式摄影棚改造的高级会客厅，第一人称站在房间中央，四周环绕五位 22 岁以上成年女性角色，知性成熟、元气活泼、温柔艺术感、优雅强势、聪明俏皮，递温水、递水果、拿画本、举香槟、拿平板，环形沙发、隐藏摄像灯、城市夜景窗、柔和暖光，写实电影感，浪漫暧昧但不露骨，无水印，无文字'
  },
  {
    id: 'scene-1',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，高层都市夜景天台，玩家站在玻璃护栏旁，左侧成年知性女性递温水，右侧成年优雅女性举香槟邀请，城市天际线、露台灯串、小型派对布置，夜风和玻璃反光，写实电影感，浪漫克制，无水印，无文字'
  },
  {
    id: 'scene-2',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，现代练舞室，四面落地镜、木地板、霓虹灯带、音响设备，成年元气舞蹈博主向第一人称玩家伸手邀请跳舞，其他成年女性在镜边、沙发边和门口观看，轻快明亮，有节奏感，写实电影感，无水印，无文字'
  },
  {
    id: 'scene-3',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，雨夜私人画室，窗外城市雨光和霓虹倒影，画架、未完成油画、木桌、水果盘、暖黄台灯、散落画稿，成年温柔插画师递来切好的橙子，角落有白布盖住的画，治愈细腻，写实电影感，无水印，无文字'
  },
  {
    id: 'scene-4',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，精品酒店顶层酒廊，圆形吧台、落地窗、城市夜景、爵士乐角落、金色灯光，五位 22 岁以上成年女性分布在玩家四周，轻微修罗场紧张感，高级浪漫克制，写实电影感，无水印，无文字'
  },
  {
    id: 'scene-5',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，未来感科技展厅，透明交互屏、情绪识别装置、环形 LED 屏、玻璃展台、蓝白科技灯光，成年俏皮 AI 产品实习生拿平板邀请测试，其他成年女性围观，现代轻松，秘密即将揭开，无水印，无文字'
  },
  {
    id: 'scene-6',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，沉浸式拍摄基地停电后的环形走廊，应急灯、半开房门、玻璃墙、设备箱、远处城市微光，五位成年女性在不同方向隐约等待，紧张但不恐怖，恋爱轻喜剧转入秘密揭示段落，写实电影感，无水印，无文字'
  },
  {
    id: 'scene-7',
    prompt:
      '身临其境的 360 度全景图，2:1 等距柱状投影，大型环形全景摄影棚，中央圆形平台、柔和环形灯、摄影机、半透明幕布、城市夜景投影、任务卡，五位 22 岁以上成年女性围绕玩家自然站立，最终选择、真相揭晓、浪漫克制仪式感，写实电影感，无水印，无文字'
  }
];

if (!apiKey) {
  console.error('缺少 OPENAI_API_KEY。请先设置环境变量后再运行 npm run generate:panoramas。');
  process.exit(1);
}

await fs.mkdir(outputDir, { recursive: true });

for (const item of prompts) {
  const image = await generateImage(item.prompt, '1536x768').catch(async () => generateImage(item.prompt, '1024x512'));
  const target = path.join(outputDir, `${item.id}.png`);
  await fs.writeFile(target, Buffer.from(image, 'base64'));
  console.log(`已生成 ${target}`);
}

async function generateImage(prompt, size) {
  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-image-2',
      prompt,
      size,
      quality: 'medium',
      output_format: 'png'
    })
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const json = await response.json();
  return json.data[0].b64_json;
}
