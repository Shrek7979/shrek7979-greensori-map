import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CafeMiniCard from "@/components/CafeMiniCard";
import { cafes } from "@/data/cafes";
import { TAGS, tagBySlug } from "@/lib/tags";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TAGS.map((t) => ({ slug: t.slug }));
}

export const dynamicParams = false;

// 지역 표시 순서 (나머지는 뒤에 가나다순)
const REGION_ORDER = ["서울", "경기", "인천", "강원", "충북", "충남", "대전", "세종", "경북", "대구", "경남", "부산", "울산", "전북", "전남", "광주", "제주", "해외"];

function cafesForTag(label: string) {
  return cafes.filter((c) => c.tags?.includes(label));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = tagBySlug(slug);
  if (!tag) return {};
  const count = cafesForTag(tag.label).length;
  const title = `${tag.label} 카페 ${count}곳 — GreenSori Map`;
  const description = `${tag.blurb}. 그린소리가 직접 다녀온 ${tag.label} 카페 모음.`;
  return {
    title,
    description,
    alternates: { canonical: `/tag/${tag.slug}` },
    openGraph: { title, description, url: `/tag/${tag.slug}`, siteName: "GreenSori Map", locale: "ko_KR", type: "website" },
  };
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  const tag = tagBySlug(slug);
  if (!tag) notFound();

  const list = cafesForTag(tag.label);
  const byRegion = new Map<string, typeof list>();
  for (const c of list) {
    const arr = byRegion.get(c.region) ?? [];
    arr.push(c);
    byRegion.set(c.region, arr);
  }
  const regions = [...byRegion.keys()].sort((a, b) => {
    const ia = REGION_ORDER.indexOf(a);
    const ib = REGION_ORDER.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b, "ko");
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f2ea] font-sans dark:bg-[#17130f]">
      <header className="border-b border-[#e3d8c6] bg-[#f2e9d8] px-6 py-4 dark:border-[#2e251c] dark:bg-[#1d1712]">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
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

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
        <section className="mb-6">
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a2865f] dark:text-[#b39a76]"
            style={{ fontFamily: "var(--font-fredoka)" }}
          >
            Theme
          </p>
          <h1 className="mt-1.5 flex items-center gap-2 text-2xl font-semibold text-[#3d2c1e] dark:text-[#f0e6d5]">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: tag.accent }} />
            {tag.label} 카페 {list.length}곳
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-[#6e5a41] dark:text-[#b09b7e]">{tag.blurb}</p>

          <nav className="mt-4 flex flex-wrap gap-2" aria-label="다른 테마">
            {TAGS.map((t) => (
              <Link
                key={t.slug}
                href={`/tag/${t.slug}`}
                aria-current={t.slug === tag.slug ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition ${
                  t.slug === tag.slug
                    ? "border-[#6f4e37] bg-[#6f4e37] text-white"
                    : "border-[#e6dcca] bg-[#fbf7f0] text-[#5c4632] hover:bg-[#f2e9d8] dark:border-[#3a2e23] dark:bg-[#231b14] dark:text-[#c8b79c]"
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.accent }} />
                {t.label}
              </Link>
            ))}
          </nav>
        </section>

        {regions.map((r) => (
          <section key={r} className="mb-8">
            <h2 className="mb-3 text-base font-semibold text-[#3d2c1e] dark:text-[#f0e6d5]">
              {r} <span className="text-sm font-normal text-[#7a6548] dark:text-[#a8957a]">{byRegion.get(r)!.length}곳</span>
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {byRegion.get(r)!.map((c) => (
                <CafeMiniCard key={c.id} cafe={c} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
