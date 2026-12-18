import {
  ChevronDown,
  CodeXml,
  Cpu,
  Grid2X2,
  NotebookPen,
  Sun,
} from "lucide-react";

const backendCategories = [
  { id: "spring-boot", name: "Spring Boot", color: "#86D9B5", count: 8 },
  { id: "jpa", name: "JPA", color: "#7DB8F5", count: 6 },
  { id: "java", name: "Java", color: "#FFB38A", count: 9 },
  { id: "mysql", name: "MySQL", color: "#5CC6E8", count: 4 },
];

export default function CategorySidebar() {
  return (
    <aside className="hidden w-60 shrink-0 pt-5 md:block">
      <nav aria-label="카테고리">
        <ul className="space-y-1">
          <li className="flex h-10 items-center gap-2 pr-2.5 text-[#6A49B8]">
            <Grid2X2 size={20} aria-hidden="true" />
            <span className="font-heading">전체 글</span>
            <span className="ml-auto text-xs text-[#61577F]">71</span>
          </li>
          <li>
            <div className="flex h-10 items-center gap-2 pr-2.5">
              <CodeXml
                size={20}
                className="text-[#6A49B8]"
                aria-hidden="true"
              />
              <span className="font-heading translate-y-0.5 text-[17px] leading-none">개발</span>
              <ChevronDown
                size={16}
                className="text-[#61577F]"
                aria-hidden="true"
              />
              <span className="ml-auto text-xs text-[#61577F]">42</span>
            </div>
            <ul className="relative ml-2.5 border-l border-[#DCD2F0] pl-[18px]">
              <li>
                <div className="relative flex h-8 items-center pr-2.5">
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -left-[24px] size-2.5 -translate-y-1/2 rounded-full border-2 border-[#6A49B8] bg-white"
                  />
                  <span className="font-heading text-[15px]">백엔드</span>
                  <span className="ml-auto text-xs text-[#61577F]">27</span>
                </div>
                <ul className="ml-[-19px] border-l border-[#DCD2F0] pl-[18px]">
                  {backendCategories.map((cat) => (
                    <li
                      key={cat.id}
                      className="relative flex h-8 items-center pr-2.5 text-sm"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: cat.color }}
                        className="absolute top-1/2 -left-[21px] size-1.5 -translate-y-1/2 rounded-full"
                      />
                      {cat.name}
                      <span className="ml-auto text-xs text-[#61577F]">
                        {cat.count}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </li>
          <li className="flex h-10 items-center gap-2">
            <Cpu size={20} className="text-[#5CC6E8]" aria-hidden="true" />
            <span className="font-heading text-[17px]">인프라</span>
          </li>
          <li className="flex h-10 items-center gap-2">
            <NotebookPen
              size={20}
              className="text-[#86D9B5]"
              aria-hidden="true"
            />
            <span className="font-heading text-[17px]">기록</span>
          </li>
          <li className="flex h-10 items-center gap-2">
            <Sun size={20} className="text-[#F59CBC]" aria-hidden="true" />
            <span className="font-heading text-[17px]">일상</span>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
