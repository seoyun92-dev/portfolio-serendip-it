"use client";

import { useState } from "react";
import { categoryGroups } from "./categoryGroups";

export function useCategorySelection() {
  const [groupId, setGroupId] = useState("all");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [subgroupId, setSubgroupId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const group =
    categoryGroups.find((item) => item.id === groupId) ?? categoryGroups[0];

  const selected = group.categories.find((cat) => cat.id === subgroupId);
  const children = selected?.children ?? [];

  function selectGroup(id: string) {
    setGroupId(id);
    setSubgroupId(null);
    setCategoryId(null);
    setIsOpen(false);
  }

  function selectSubgroup(id: string) {
    setSubgroupId(id);
    setCategoryId(null);
    setIsOpen(false);
  }

  function selectCategory(id: string | null) {
    setCategoryId(id);
    setIsOpen(false);
  }

  return {
    group,
    categoryId,
    isOpen,
    setIsOpen,
    selectGroup,
    selectSubgroup,
    selectCategory,
    children,
    selected,
  };
}
