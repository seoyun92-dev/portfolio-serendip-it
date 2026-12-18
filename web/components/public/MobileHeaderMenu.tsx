"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { categoryGroups } from "./categoryGroups";

export default function MobileHeaderMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button type="button" aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open} onClick={() => setOpen(!open)} className="flex size-11 items-center justify-center text-[#2B2440]">
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      {open && (
        <div className="absolute right-2 z-40 mt-1 w-56 rounded-xl border border-[#DCD2F0] bg-white p-4 shadow-lg">
          <p className="font-heading text-[#6A49B8]">카테고리</p>
          {categoryGroups.slice(1).map((group) => (
            <div key={group.id} className="mt-2 border-l border-[#DCD2F0] pl-3 text-sm">
              <p className="font-heading">{group.name}</p>
              {group.categories.map((category) => <p key={category.id} className="text-[#61577F]">○ {category.name}</p>)}
            </div>
          ))}
          <div className="mt-3 flex gap-4 border-t border-[#DCD2F0] pt-3 text-sm">
            <a href="/about">소개</a>
            <a href="https://github.com/seoyun92-dev">GitHub</a>
          </div>
        </div>
      )}
    </div>
  );
}
