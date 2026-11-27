// 목록에서 뺀 카페 (폐업·다른 가게로 바뀐 것으로 보이는 곳).
// 예전에 공유된 /cafe/<id> 링크로 들어온 사람에게 안내와 근처 카페를 보여 주기 위해 남겨 둔다.
export type RemovedCafe = {
  id: string;
  name: string;
  area: string;
  region: string;
  lat: number;
  lng: number;
  removedAt: string; // YYYY-MM-DD
};

export const removedCafes: RemovedCafe[] = [
  { id: "leesar-euljiro", name: "리사르커피 을지로점", area: "을지로", region: "서울", lat: 37.565057, lng: 126.998723, removedAt: "2026-11-27" },
  { id: "susu-coffee-jongno", name: "수수커피브루잉", area: "서순라길", region: "서울", lat: 37.57457, lng: 126.991866, removedAt: "2026-11-27" },
  { id: "horangi-coffee-jongno", name: "호랑이커피 서촌", area: "서촌", region: "서울", lat: 37.57694, lng: 126.969678, removedAt: "2026-11-27" },
  { id: "hangang-espresso-mapo", name: "한강에스프레소 상수점", area: "상수동", region: "서울", lat: 37.547347, lng: 126.921036, removedAt: "2026-11-27" },
  { id: "shinbo-seoul-dongdaemun", name: "신보서울", area: "회기동", region: "서울", lat: 37.59459, lng: 127.057635, removedAt: "2026-11-27" },
  { id: "cafe-kitsune-mokdong", name: "카페키츠네 목동", area: "목동", region: "서울", lat: 37.526654, lng: 126.875259, removedAt: "2026-11-27" },
];
