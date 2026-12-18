export const categoryGroups = [
  { id: "all", name: "전체", color: "#6A49B8", categories: [] },
  {
    id: "development",
    name: "개발",
    color: "#6A49B8",
    categories: [
      { id: "backend", name: "백엔드", children: ["Spring Boot", "JPA", "Java", "MySQL"] },
      { id: "frontend", name: "프론트엔드", children: ["React", "Next.js", "JavaScript"] },
    ],
  },
  { id: "infrastructure", name: "인프라", color: "#1F7FA3", categories: [] },
  { id: "notes", name: "기록", color: "#B8456F", categories: [] },
  { id: "daily", name: "일상", color: "#2E8A62", categories: [] },
];
