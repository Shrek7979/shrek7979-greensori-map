import { cafes } from "@/data/cafes";
import { precomputedCoords } from "@/data/coords";
import type { Cafe } from "@/types/cafe";

export type LatLng = [number, number];

// 카페 좌표: 직접 지정(해외) → 미리 계산해 둔 좌표 순. 없으면 null
export function cafeLatLng(cafe: Pick<Cafe, "coords" | "searchQuery">): LatLng | null {
  if (cafe.coords) return [cafe.coords.lat, cafe.coords.lng];
  return precomputedCoords[cafe.searchQuery] ?? null;
}

// 두 지점 사이 거리 (km, 하버사인)
export function distanceKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export type NearbyCafe = { cafe: Cafe; km: number | null };

// 가까운 카페 n곳. 좌표가 있으면 거리순(최대 maxKm), 없으면 같은 동네·지역 카페로 대신한다.
export function nearbyCafes(
  origin: { lat?: number; lng?: number; area: string; region: string; excludeId?: string },
  n = 3,
  maxKm = 8
): NearbyCafe[] {
  const others = cafes.filter((c) => c.id !== origin.excludeId);
  const here: LatLng | null =
    origin.lat != null && origin.lng != null ? [origin.lat, origin.lng] : null;

  if (here) {
    const ranked = others
      .map((c) => {
        const p = cafeLatLng(c);
        return { cafe: c, km: p ? distanceKm(here, p) : Infinity };
      })
      .filter((x) => x.km <= maxKm)
      .sort((a, b) => a.km - b.km)
      .slice(0, n);
    if (ranked.length > 0) return ranked;
  }

  const sameArea = others.filter((c) => c.area === origin.area);
  const sameRegion = others.filter((c) => c.area !== origin.area && c.region === origin.region);
  return [...sameArea, ...sameRegion].slice(0, n).map((cafe) => ({ cafe, km: null }));
}

export function formatKm(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
}
