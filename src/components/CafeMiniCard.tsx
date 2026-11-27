import Image from "next/image";
import Link from "next/link";
import type { Cafe } from "@/types/cafe";

// 상세·모음 페이지에서 쓰는 작은 카페 카드 (목록의 폴라로이드 카드와 같은 톤)
export default function CafeMiniCard({ cafe, note }: { cafe: Cafe; note?: string }) {
  return (
    <Link
      href={`/cafe/${cafe.id}`}
      className="group block rounded-2xl border border-[#eadfcd] bg-[#fffdf9] p-2 shadow-[0_2px_10px_rgba(80,60,40,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(80,60,40,0.12)] dark:border-[#2e251c] dark:bg-[#201a14]"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-[#f0e6d5] dark:bg-[#2a2018]">
        {cafe.imageUrl && (
          <Image
            src={cafe.imageUrl}
            alt={cafe.name}
            fill
            sizes="(max-width: 640px) 50vw, 240px"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="px-1.5 pb-1 pt-2.5">
        <h3 className="truncate text-sm font-semibold text-[#2c2119] dark:text-[#f0e6d5]">
          {cafe.name}
        </h3>
        <p className="mt-0.5 truncate text-xs text-[#7a6548] dark:text-[#a8957a]">
          {cafe.area}
          {note ? ` · ${note}` : ""}
        </p>
      </div>
    </Link>
  );
}
