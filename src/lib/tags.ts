// 카페 태그 — 주소용 slug, 시그니처 색(KakaoMap.tsx와 동일 팔레트), 모음 페이지 소개 문구
export const TAGS = [
  { label: "로스터리·드립", slug: "roastery", accent: "#8b5e3c", blurb: "직접 볶은 원두와 정성스러운 핸드드립을 만날 수 있는 곳" },
  { label: "디저트·빵", slug: "dessert", accent: "#c07a88", blurb: "커피와 함께 곁들이기 좋은 디저트와 빵이 맛있는 곳" },
  { label: "감성·인테리어", slug: "interior", accent: "#9b7aa3", blurb: "머무는 것만으로 기분이 좋아지는 공간" },
  { label: "뷰·자연", slug: "view", accent: "#7d9155", blurb: "창밖 풍경과 자연이 함께하는 곳" },
  { label: "한옥·레트로", slug: "hanok", accent: "#c06b45", blurb: "오래된 집과 골목의 시간이 깃든 곳" },
  { label: "동네·아지트", slug: "local", accent: "#c99a4e", blurb: "동네 사람처럼 편하게 들르고 싶은 작은 아지트" },
  { label: "LP·음악", slug: "music", accent: "#63719a", blurb: "좋은 음악이 흐르는, 귀가 즐거운 곳" },
  { label: "책·소품", slug: "books", accent: "#5a9089", blurb: "책과 소품 사이에서 천천히 머물 수 있는 곳" },
] as const;

export type TagInfo = (typeof TAGS)[number];

export const TAG_ACCENT: Record<string, string> = Object.fromEntries(
  TAGS.map((t) => [t.label, t.accent])
);

export const tagByLabel = (label: string): TagInfo | undefined =>
  TAGS.find((t) => t.label === label);

export const tagBySlug = (slug: string): TagInfo | undefined =>
  TAGS.find((t) => t.slug === slug);
