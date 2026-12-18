import SerendipItLogo from "@/components/public/SerendipItLogo";
import PostListViewIcon from "@/components/public/PostListViewIcon";
import ThemeMoonIcon from "@/components/public/ThemeMoonIcon";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header className="flex h-16 border-b border-[#DCD2F0]">
        <div className="mx-auto flex w-full max-w-[896px] items-center justify-between">
          <SerendipItLogo />
          <div className="flex">
            <button className="flex h-11 w-11 items-center justify-center text-[#61577F]">
              <PostListViewIcon />
            </button>
            <button className="flex h-11 w-11 items-center justify-center text-[#61577F]">
              <ThemeMoonIcon />
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[896px] gap-14 py-8">
        <aside className="w-60 border border-[#DCD2F0] bg-white">
          카테고리 메뉴
        </aside>
        <main className="w-[600px] border border-[#DCD2F0] bg-white">
          {children}
        </main>
      </div>
      <footer>블로그 정보</footer>
    </div>
  );
}
