import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CafeMiniCard from "@/components/CafeMiniCard";
import { cafes } from "@/data/cafes";
import { removedCafes, type RemovedCafe } from "@/data/removed-cafes";
import { cafeLatLng, formatKm, nearbyCafes } from "@/lib/nearby";
import { TAG_ACCENT, tagByLabel } from "@/lib/tags";
import ShareButton from "./share-button";

type Props = { params: Promise<{ id: string }> };

const BASE = "https://greensori-map.vercel.app";
// 정보 변경 제보 — @green_sori 인스타 DM
const REPORT_URL = "https://ig.me/m/green_sori";

// 전부 빌드 타임에 정적 생성 — 공유·검색 노출용.
// 목록에서 뺀 카페도 예전 공유 링크용 안내 페이지로 만든다.
export function generateStaticParams() {
  return [...cafes, ...removedCafes].map((cafe) => ({ id: cafe.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const cafe = cafes.find((c) => c.id === id);
  if (!cafe) {
    const removed = removedCafes.find((c) => c.id === id);
    if (!removed) return {};
    return {
      title: `${removed.name} — GreenSori Map`,
      description: `${removed.name}은(는) 지금 GreenSori Map 목록에 없어요. ${removed.area} 근처의 다른 카페를 둘러보세요.`,
      robots: { index: false, follow: true },
    };
  }
  const title = `${cafe.name} — GreenSori Map`;
  const description = `${cafe.area} · ${cafe.region} | ${cafe.description}`;
  return {
    title,
    description,
    alternates: { canonical: `/cafe/${cafe.id}` },
    openGraph: {
      title,
      description,
      url: `/cafe/${cafe.id}`,
      siteName: "GreenSori Map",
      locale: "ko_KR",
      type: "article",
      // 카페 실제 사진을 공유 카드 이미지로 사용 (metadataBase 기준 절대화됨)
      ...(cafe.imageUrl ? { images: [{ url: cafe.imageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(cafe.imageUrl ? { images: [cafe.imageUrl] } : {}),
    },
  };
}

export default async function CafePage({ params }: Props) {
  const { id } = await params;
  const cafe = cafes.find((c) => c.id === id);
  if (!cafe) {
    const removed = removedCafes.find((c) => c.id === id);
    if (!removed) notFound();
    return <RemovedCafePage removed={removed} />;
  }

  const pos = cafeLatLng(cafe);
  const nearby = nearbyCafes({
    lat: pos?.[0],
    lng: pos?.[1],
    area: cafe.area,
    region: cafe.region,
    excludeId: cafe.id,
  });

  // 검색엔진용 구조화 데이터 (카페 정보)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: cafe.name,
    description: cafe.description,
    url: `${BASE}/cafe/${cafe.id}`,
    ...(cafe.imageUrl ? { image: `${BASE}${cafe.imageUrl}` } : {}),
    address: {
      "@type": "PostalAddress",
      ...(cafe.region === "해외"
        ? { streetAddress: cafe.searchQuery }
        : /\d/.test(cafe.searchQuery) && /(로|길|동)\s?\d/.test(cafe.searchQuery)
          ? { streetAddress: cafe.searchQuery, addressCountry: "KR" }
          : { addressLocality: cafe.area, addressRegion: cafe.region, addressCountry: "KR" }),
    },
    ...(pos ? { geo: { "@type": "GeoCoordinates", latitude: pos[0], longitude: pos[1] } } : {}),
    ...(cafe.hours?.schedule?.length
      ? {
          openingHours: cafe.hours.schedule.map(
            (s) =>
              `${s.days.map((d) => ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][d]).join(",")} ${s.open}-${s.close}`
          ),
        }
      : {}),
    ...(cafe.sourceUrl ? { sameAs: [cafe.sourceUrl] } : {}),
  };

  const isOverseas = cafe.region === "해외";
  // 국내: 카카오맵 키워드 검색 링크 / 해외: 좌표 기반 구글맵 링크
  const mapUrl = isOverseas
    ? cafe.coords
      ? `https://www.google.com/maps/search/?api=1&query=${cafe.coords.lat},${cafe.coords.lng}`
      : null
    : `https://map.kakao.com/link/search/${encodeURIComponent(cafe.searchQuery)}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f2ea] font-sans dark:bg-[#17130f]">
      <header className="border-b border-[#e3d8c6] bg-[#f2e9d8] px-6 py-4 dark:border-[#2e251c] dark:bg-[#1d1712]">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Link
            href={isOverseas ? "/" : `/?cafe=${cafe.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6f4e37] transition hover:text-[#5c4029] dark:text-[#d3bd9c]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            GreenSori Map
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
        <article className="overflow-hidden rounded-2xl border border-[#e9dfce] bg-white/80 shadow-sm dark:border-[#2e251c] dark:bg-[#201a14]">
          {cafe.imageUrl && (
            <div className="relative aspect-[16/10] bg-[#f0e6d5] dark:bg-[#2a2018]">
              <Image
                src={cafe.imageUrl}
                alt={cafe.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-8">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {(cafe.tags ?? []).map((t) => {
                const info = tagByLabel(t);
                const cls =
                  "inline-flex items-center gap-1.5 rounded-full border border-[#e6dcca] bg-[#fbf7f0] px-2.5 py-0.5 text-xs font-medium text-[#5c4632] dark:border-[#3a2e23] dark:bg-[#231b14] dark:text-[#c8b79c]";
                const dot = (
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: TAG_ACCENT[t] ?? "#8a7458" }}
                  />
                );
                return info ? (
                  <Link
                    key={t}
                    href={`/tag/${info.slug}`}
                    className={`${cls} transition hover:bg-[#f2e9d8] dark:hover:bg-[#2a2018]`}
                  >
                    {dot}
                    {t}
                  </Link>
                ) : (
                  <span key={t} className={cls}>
                    {dot}
                    {t}
                  </span>
                );
              })}
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-[#2c2119] dark:text-[#f0e6d5]">
              {cafe.name}
            </h1>
            <p className="mt-1 text-sm text-[#7a6548] dark:text-[#a8957a]">
              {cafe.area} · {cafe.region}
            </p>

            <p className="mt-4 leading-relaxed text-[#5c4632] dark:text-[#c8b79c]">
              {cafe.description}
            </p>

            {(cafe.hours || cafe.menu) && (
              <div className="mt-3 flex flex-wrap gap-2">
                {cafe.hours && (
                  <p className="inline-flex items-center gap-1.5 rounded-lg bg-[#f2e9d8] px-3 py-1.5 text-sm text-[#6f4e37] dark:bg-[#2a2018] dark:text-[#d3bd9c]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <polyline points="12 7 12 12 15.5 14" />
                    </svg>
                    {cafe.hours.text}
                  </p>
                )}
                {cafe.menu && (
                  <p className="inline-flex items-center gap-1.5 rounded-lg bg-[#f2e9d8] px-3 py-1.5 text-sm text-[#6f4e37] dark:bg-[#2a2018] dark:text-[#d3bd9c]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M17 8h1a3 3 0 0 1 0 6h-1" />
                      <path d="M3 8h14v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" />
                    </svg>
                    추천 메뉴 · {cafe.menu}
                  </p>
                )}
              </div>
            )}

            {cafe.commentSummary && (
              <blockquote className="mt-4 rounded-xl border border-[#e9dfce] bg-[#fbf7f0] px-4 py-3 dark:border-[#2e251c] dark:bg-[#1d1712]">
                <p className="text-sm leading-relaxed text-[#5c4632] dark:text-[#c8b79c]">
                  💬 {cafe.commentSummary}
                </p>
                <cite className="mt-1 block text-xs not-italic text-[#7a6548] dark:text-[#a8957a]">
                  @green_sori 게시물 댓글 반응
                </cite>
              </blockquote>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              <ShareButton
                title={`${cafe.name} — GreenSori Map`}
                text={`${cafe.area}의 ${cafe.name} · ${cafe.description}`}
                path={`/cafe/${cafe.id}`}
              />
              {cafe.sourceUrl && (
                <a
                  href={cafe.sourceUrl}
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dcc9ad] bg-white/80 px-4 py-1.5 text-sm font-semibold text-[#6f4e37] shadow-sm transition hover:bg-white dark:border-[#3a2e23] dark:bg-[#231b14]/70 dark:text-[#d3bd9c] dark:hover:bg-[#2a2018]"
                >
                  인스타 원본 ↗
                </a>
              )}
              {cafe.updatedSourceUrl && cafe.updatedSourceUrl !== cafe.sourceUrl && (
                <a
                  href={cafe.updatedSourceUrl}
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dcc9ad] bg-white/80 px-4 py-1.5 text-sm font-semibold text-[#6f4e37] shadow-sm transition hover:bg-white dark:border-[#3a2e23] dark:bg-[#231b14]/70 dark:text-[#d3bd9c] dark:hover:bg-[#2a2018]"
                >
                  새 영상 ↗
                </a>
              )}
              {mapUrl && (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dcc9ad] bg-white/80 px-4 py-1.5 text-sm font-semibold text-[#6f4e37] shadow-sm transition hover:bg-white dark:border-[#3a2e23] dark:bg-[#231b14]/70 dark:text-[#d3bd9c] dark:hover:bg-[#2a2018]"
                >
                  {isOverseas ? "구글맵 →" : "길찾기 →"}
                </a>
              )}
              {!isOverseas && (
                <Link
                  href={`/?cafe=${cafe.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#6f4e37] px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5c4029]"
                >
                  View on Map
                </Link>
              )}
            </div>

            <p className="mt-5 border-t border-dashed border-[#e3d8c6] pt-4 text-xs text-[#7a6548] dark:border-[#3a2e23] dark:text-[#a8957a]">
              정보가 달라졌나요? 폐업·이전·영업시간 변경을{" "}
              <a
                href={REPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#6f4e37] underline underline-offset-2 dark:text-[#d3bd9c]"
              >
                인스타 DM으로 알려주세요
              </a>
            </p>
          </div>
        </article>

        {nearby.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 text-base font-semibold text-[#3d2c1e] dark:text-[#f0e6d5]">
              근처에 함께 들르기 좋은 카페
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {nearby.map(({ cafe: c, km }) => (
                <CafeMiniCard key={c.id} cafe={c} note={km != null ? formatKm(km) : undefined} />
              ))}
            </div>
          </section>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        <p className="mt-6 text-center text-xs text-[#7a6548] dark:text-[#a8957a]">
          사진과 장소 정보의 출처는{" "}
          <a
            href="https://www.instagram.com/green_sori/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            @green_sori
          </a>{" "}
          인스타그램입니다.
        </p>
      </main>
    </div>
  );
}

// 목록에서 뺀 카페로 들어온 경우: 안내 + 근처 카페
function RemovedCafePage({ removed }: { removed: RemovedCafe }) {
  const nearby = nearbyCafes(
    { lat: removed.lat, lng: removed.lng, area: removed.area, region: removed.region },
    6
  );
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f2ea] font-sans dark:bg-[#17130f]">
      <header className="border-b border-[#e3d8c6] bg-[#f2e9d8] px-6 py-4 dark:border-[#2e251c] dark:bg-[#1d1712]">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6f4e37] transition hover:text-[#5c4029] dark:text-[#d3bd9c]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            GreenSori Map
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
        <article className="rounded-2xl border border-[#e9dfce] bg-white/80 p-6 text-center shadow-sm sm:p-8 dark:border-[#2e251c] dark:bg-[#201a14]">
          <p className="text-3xl" aria-hidden="true">☕</p>
          <h1 className="mt-3 text-xl font-semibold text-[#2c2119] dark:text-[#f0e6d5]">
            {removed.name}은(는) 지금 목록에 없어요
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6e5a41] dark:text-[#b09b7e]">
            문을 닫았거나 다른 가게로 바뀐 것으로 보여 목록에서 뺐어요.
            <br />
            대신 {removed.area} 근처의 다른 카페를 둘러보세요.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#6f4e37] px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5c4029]"
          >
            지도에서 전체 카페 보기
          </Link>
        </article>

        {nearby.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 text-base font-semibold text-[#3d2c1e] dark:text-[#f0e6d5]">
              근처 카페
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {nearby.map(({ cafe: c, km }) => (
                <CafeMiniCard key={c.id} cafe={c} note={km != null ? formatKm(km) : undefined} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
