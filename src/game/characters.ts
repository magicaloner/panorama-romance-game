import type { CharacterId } from './types';

export type Character = {
  id: CharacterId;
  name: string;
  role: string;
  tone: string;
  color: string;
};

export const characters: Character[] = [
  {
    id: 'wanqing',
    name: '林晚晴',
    role: '投资顾问',
    tone: '清醒、克制、慢热',
    color: '#d9b88f'
  },
  {
    id: 'ke',
    name: '许可',
    role: '舞蹈博主',
    tone: '明亮、直觉、热烈',
    color: '#ff7a59'
  },
  {
    id: 'ruoyu',
    name: '沈若予',
    role: '自由插画师',
    tone: '温柔、细腻、治愈',
    color: '#8ec9b2'
  },
  {
    id: 'nanqiao',
    name: '顾南乔',
    role: '酒店运营经理',
    tone: '优雅、试探、强势',
    color: '#b28cff'
  },
  {
    id: 'xiaoman',
    name: '唐小满',
    role: 'AI 产品实习生',
    tone: '聪明、俏皮、直球',
    color: '#7cc7ff'
  }
];

export const characterMap = Object.fromEntries(
  characters.map((character) => [character.id, character])
) as Record<CharacterId, Character>;
