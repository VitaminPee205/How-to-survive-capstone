export interface School {
  id: string;
  name: string;
  shortName?: string;
  place: string;
  edition: "scc" | "general";
}

export const sccSchool: School = {
  id: "scc",
  name: "Saint Columban College",
  shortName: "SCC",
  place: "Pagadian City",
  edition: "scc",
};

export const customSchoolId = "custom";
