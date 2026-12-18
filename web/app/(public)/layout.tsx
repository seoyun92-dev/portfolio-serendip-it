import SerendipItLogo from "@/components/public/SerendipItLogo";
import PostListViewIcon from "@/components/public/PostListViewIcon";
import ThemeMoonIcon from "@/components/public/ThemeMoonIcon";
import CategorySidebar from "@/components/public/CategorySidebar";
import MobileCategoryMenu from "@/components/public/MobileCategoryMenu";
import MobileHeaderMenu from "@/components/public/MobileHeaderMenu";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-[60px] border-b border-[#DCD2F0] md:h-16">
        <div className="mx-auto flex w-full max-w-[896px] items-center justify-between pl-4 pr-[5px] md:px-0">
          <SerendipItLogo />
          <div className="flex">
            <button className="flex h-11 w-11 items-center justify-center text-[#61577F]">
              <PostListViewIcon />
            </button>
            <button className="flex h-11 w-11 items-center justify-center text-[#61577F]">
              <ThemeMoonIcon />
            </button>
            <MobileHeaderMenu />
          </div>
        </div>
      </header>
      <MobileCategoryMenu />
      <div className="mx-auto flex w-full max-w-[896px] flex-1 flex-col gap-14 md:flex-row md:py-8">
        <CategorySidebar />
        <main className="min-w-0 flex-1 bg-white md:max-w-[600px]">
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
