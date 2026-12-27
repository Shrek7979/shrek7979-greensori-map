import KakaoMap from "@/components/KakaoMap";
import { cafes } from "@/data/cafes";
import { TAGS } from "@/lib/tags";
import Image from "next/image";
import Link from "next/link";
import InstallButton from "./install-button";
import VisitorCounter from "./visitor-counter";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f2ea] font-sans dark:bg-[#17130f]">
      <header className="gs-header border-b border-[#e3d8c6] px-6 py-9 dark:border-[#2e251c]">
        <div className="mx-auto -mt-6 mb-2 max-w-6xl">
          <a href="https://shrekmath-hub.vercel.app/" className="inline-flex min-h-8 items-center text-sm text-[#6e5a41] hover:underline dark:text-[#b09b7e]">
            ‹ Shrek Math Hub
          </a>
        </div>
        <div className="mx-auto flex max-w-6xl items-center gap-4">
          <a
            href="https://www.instagram.com/green_sori/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="green_sori 인스타그램 열기"
            className="shrink-0"
          >
            <Image
              src="/green-sori-profile.jpg"
              alt="green_sori 프로필"
              width={48}
              height={48}
              priority
              className="h-12 w-12 rounded-full border border-[#d8c8b0] object-cover transition-opacity hover:opacity-80 dark:border-[#3a2e23]"
            />
          </a>
          <div className="min-w-0">
            <h1
              className="text-2xl font-medium tracking-tight text-[#3d2c1e] dark:text-[#f0e6d5]"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              <a
                href="https://greensori-map.vercel.app/"
                className="transition-opacity hover:opacity-80"
              >
                GreenSori Map
              </a>
            </h1>
            <p className="mt-0.5 text-sm text-[#6e5a41] dark:text-[#b09b7e]">
              그린소리가 담은 카페 · 공간 · 여행의 기록
            </p>
            <VisitorCounter />
          </div>
          <div className="ml-auto shrink-0">
            <InstallButton />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
        <section className="mb-5 sm:mb-6">
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a2865f] dark:text-[#b39a76]"
            style={{ fontFamily: "var(--font-fredoka)" }}
          >
            Coffee · Spaces · Travel
          </p>
          <h2 className="mt-1.5 text-xl font-semibold leading-snug text-[#3d2c1e] sm:text-2xl dark:text-[#f0e6d5]">
            &ldquo;I loafe and invite my soul&rdquo;
          </h2>
          <p className="mt-0.5 font-serif text-xs italic text-[#a2865f] dark:text-[#b39a76]">
            &mdash; Walt Whitman, <cite>Song of Myself</cite>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#6e5a41] dark:text-[#b09b7e]">
            그린소리가 직접 다녀온 {cafes.length}곳의 카페를 지도와 목록으로 천천히 둘러보세요.
          </p>
          <nav className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="테마별 카페 모음">
            <span className="mr-1 text-xs text-[#7a6548] dark:text-[#a8957a]">테마별 모음</span>
            {TAGS.map((t) => (
              <Link
                key={t.slug}
                href={`/tag/${t.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e6dcca] bg-[#fbf7f0] px-2.5 py-0.5 text-xs font-medium text-[#5c4632] transition hover:bg-[#f2e9d8] dark:border-[#3a2e23] dark:bg-[#231b14] dark:text-[#c8b79c] dark:hover:bg-[#2a2018]"
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.accent }} />
                {t.label}
              </Link>
            ))}
          </nav>
        </section>
        <KakaoMap cafes={cafes} />
      </main>

      <footer className="gs-footer border-t border-[#e3d8c6] px-6 py-8 dark:border-[#2e251c]">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
          <p className="font-serif text-base italic text-[#6f4e37] dark:text-[#c8a77e]">
            &ldquo;Coffee, Spaces &amp; Travel&rdquo;
          </p>
          <a
            href="https://www.instagram.com/green_sori/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#d8c8b0] bg-[#f7f2ea] px-4 py-1.5 text-sm text-[#5c4632] transition-colors hover:bg-[#eaddc8] dark:border-[#3a2e23] dark:bg-[#231b14] dark:text-[#d3bd9c] dark:hover:bg-[#2c2219]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </svg>
            @green_sori
          </a>
          <p className="text-xs text-[#7a6548] dark:text-[#a8957a]">
            사진과 장소 정보의 출처는 @green_sori 인스타그램입니다.
          </p>
          <Link
            href="/privacy"
            className="text-xs text-[#6e5a41] underline underline-offset-4 transition-colors hover:text-[#6f4e37] dark:text-[#b3a086] dark:hover:text-[#d3bd9c]"
          >
            개인정보처리방침
          </Link>
        </div>
      </footer>
    </div>
  );
}
