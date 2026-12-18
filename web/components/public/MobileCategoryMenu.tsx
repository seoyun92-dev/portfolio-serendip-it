"use client";

import {
  CodeXml,
  Coffee,
  Grid2X2,
  NotebookPen,
  Server,
  ChevronDown,
} from "lucide-react";
import { categoryGroups } from "./categoryGroups";
import { useCategorySelection } from "./useCategorySelection";

const groupIcons = {
  all: Grid2X2,
  development: CodeXml,
  infrastructure: Server,
  notes: NotebookPen,
  daily: Coffee,
};

export default function MobileCategoryMenu() {
  const {
    group,
    categoryId,
    isOpen,
    setIsOpen,
    selectGroup,
    selectSubgroup,
    selectCategory,
    children,
    selected,
  } = useCategorySelection();

  return (
    <section className="border-b border-[#DCD2F0] md:hidden">
      <nav
        aria-label="카테고리 그룹"
        className="flex gap-[18px] overflow-x-auto px-4 py-3"
      >
        {categoryGroups.map((item) => {
          const Icon = groupIcons[item.id as keyof typeof groupIcons];
          const selected = group.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => selectGroup(item.id)}
              className="flex w-11 shrink-0 flex-col items-center gap-1.5 text-[13px] text-[#61577F]"
            >
              <span
                className="flex size-11 rounded-full border-2 p-0.5"
                style={{ borderColor: selected ? item.color : "#DCD2F0" }}
              >
                <span
                  className="flex flex-1 items-center justify-center rounded-full bg-[#F5F1FC]"
                  style={{ color: item.color }}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
              </span>
              {item.name}
            </button>
          );
        })}
      </nav>
      {group.categories.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto px-4 pb-3">
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(true)}
            className="flex shrink-0 items-center gap-1 rounded-full bg-[#F5F1FC] px-3 py-1.5 text-sm text-[#6A49B8]"
          >
            {selected?.name ?? group.name}
            <ChevronDown size={16} aria-hidden="true" />
          </button>
          {children.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={categoryId === name}
              onClick={() => selectCategory(name)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${categoryId === name ? "bg-[#6A49B8] text-white" : "text-[#61577F]"}`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/30"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="카테고리 선택"
            className="max-h-[75vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="font-heading mb-3 text-lg text-[#6A49B8]"
              onClick={() => {
                selectGroup(group.id);
                selectCategory(null);
              }}
            >
              {group.name} 전체
            </button>
            {group.categories.map((category) => (
              <div key={category.id} className="border-t border-[#DCD2F0] py-3">
                <button
                  className="font-heading"
                  onClick={() => selectSubgroup(category.id)}
                >
                  {category.name}
                </button>
                <div className="mt-2 flex flex-wrap gap-2">
                  {category.children.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        selectSubgroup(category.id);
                        selectCategory(name);
                      }}
                      className="rounded-full bg-[#F5F1FC] px-3 py-1.5 text-sm"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-2 text-sm text-[#61577F]"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
