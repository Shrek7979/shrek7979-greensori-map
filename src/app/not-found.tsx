import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f2ea] px-6 text-center font-sans dark:bg-[#17130f]">
      <p className="text-3xl" aria-hidden="true">☕</p>
      <h1 className="mt-3 text-xl font-semibold text-[#2c2119] dark:text-[#f0e6d5]">
        찾는 페이지가 없어요
      </h1>
      <p className="mt-2 text-sm text-[#6e5a41] dark:text-[#b09b7e]">
        주소가 바뀌었거나 목록에서 빠진 카페일 수 있어요.
      </p>
      <Link
        href="/"
        className="mt-5 inline-flex items-center rounded-full bg-[#6f4e37] px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5c4029]"
      >
        지도에서 카페 둘러보기
      </Link>
    </div>
  );
}
