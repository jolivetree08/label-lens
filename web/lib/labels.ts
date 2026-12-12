import "server-only";
import fs from "node:fs/promises";
import path from "node:path";

export type Label = {
  id: string;
  setId: string;
  version: string;
  effectiveTime: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  route: string;
  sections: LabelSections;
};

type LabelSections = {
  boxed_warning?: string;
  indications_and_usage?: string;
  dosage_and_administration?: string;
  contraindications?: string;
  warnings?: string;
  adverse_reactions?: string;
  drug_interactions?: string;
  use_in_specific_populations?: string;
  warnings_and_cautions?: string;
};

export async function getLabels(): Promise<Label[]> {
  const dataPath = path.join(process.cwd(), "data", "labels.json");
  const data = await fs.readFile(dataPath, "utf8");
  return JSON.parse(data);
}
