export type CharacterId = 'wanqing' | 'ke' | 'ruoyu' | 'nanqiao' | 'xiaoman';

export type TraitId = 'sincerity' | 'pressure' | 'insight';

export type StatKey = CharacterId | TraitId;

export type StatEffects = Partial<Record<StatKey, number>>;

export type AffectionState = Record<CharacterId, number>;

export type TraitState = Record<TraitId, number>;

export type Hotspot = {
  id: string;
  label: string;
  description: string;
  yaw: number;
  pitch: number;
};

export type Choice = {
  id: string;
  text: string;
  description: string;
  effects: StatEffects;
  nextScene?: string;
  endingId?: string;
  conditions?: Partial<Record<StatKey, number>>;
};

export type Scene = {
  id: string;
  chapter: string;
  title: string;
  panorama: string;
  promptId: string;
  entryText: string;
  focus: CharacterId[];
  hotspots: Hotspot[];
  choices: Choice[];
};

export type Ending = {
  id: string;
  title: string;
  characterId?: CharacterId;
  image: string;
  summary: string;
};

export type GameState = {
  currentSceneId: string;
  affection: AffectionState;
  traits: TraitState;
  visitedSceneIds: string[];
  unlockedEndingIds: string[];
};
