import SerendipItLogo from "@/components/public/SerendipItLogo";
import PostListViewIcon from "@/components/public/PostListViewIcon";
import ThemeMoonIcon from "@/components/public/ThemeMoonIcon";
import CategorySidebar from "@/components/public/CategorySidebar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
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
        <CategorySidebar />
        <main className="w-[600px] border border-[#DCD2F0] bg-white">
          {children}
        </main>
      </div>
      <footer className="mt-auto border-t border-[#DCD2F0] pt-[22px] pb-[26px] text-center">
        <p className="font-heading text-[15px] text-[#6A49B8]">
          A fortunate discovery, by chance.
        </p>
        <p className="mt-1.5 text-xs text-[#61577F]">
          © 2026 Serendip.IT · serendip-it.seoyun.dev
        </p>
      </footer>
    </div>
  );
}
