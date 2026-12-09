import type { TranslationKey } from "@/shared/i18n/messages/en";

/**
 * Field-of-study taxonomy for discovery UI (aligned with common Scopus-style groupings).
 * Selected labels are sent as optional query boost terms to academic search.
 */
interface AcademicFieldItem {
  id: string;
  /** Short phrase appended to the search query when selected */
  searchTerm: string;
  label: string;
  labelKey: TranslationKey;
}

export interface AcademicFieldGroup {
  id: string;
  label: string;
  labelKey: TranslationKey;
  items: AcademicFieldItem[];
  /** Extra items revealed behind “Show N more” */
  moreItems?: AcademicFieldItem[];
}

export const ACADEMIC_FIELD_GROUPS: AcademicFieldGroup[] = [
  {
    id: "life",
    label: "Life Sciences",
    labelKey: "discover.field.group.life",
    items: [
      {
        id: "agbio",
        searchTerm: "agricultural biological sciences",
        label: "Agricultural and Biological Sciences",
        labelKey: "discover.field.item.agbio",
      },
      {
        id: "biochem",
        searchTerm: "biochemistry genetics molecular biology",
        label: "Biochemistry, Genetics and Molecular Biology",
        labelKey: "discover.field.item.biochem",
      },
      {
        id: "immuno",
        searchTerm: "immunology microbiology",
        label: "Immunology and Microbiology",
        labelKey: "discover.field.item.immuno",
      },
      {
        id: "neuro",
        searchTerm: "neuroscience",
        label: "Neuroscience",
        labelKey: "discover.field.item.neuro",
      },
    ],
  },
  {
    id: "health",
    label: "Health Sciences",
    labelKey: "discover.field.group.health",
    items: [
      {
        id: "medicine",
        searchTerm: "medicine",
        label: "Medicine",
        labelKey: "discover.field.item.medicine",
      },
      {
        id: "nursing",
        searchTerm: "nursing",
        label: "Nursing",
        labelKey: "discover.field.item.nursing",
      },
      {
        id: "pharma",
        searchTerm: "pharmacology toxicology pharmaceutics",
        label: "Pharmacology, Toxicology and Pharmaceutics",
        labelKey: "discover.field.item.pharma",
      },
      {
        id: "dentistry",
        searchTerm: "dentistry",
        label: "Dentistry",
        labelKey: "discover.field.item.dentistry",
      },
      {
        id: "healthprof",
        searchTerm: "health professions",
        label: "Health Professions",
        labelKey: "discover.field.item.healthprof",
      },
    ],
  },
  {
    id: "physical",
    label: "Physical Sciences",
    labelKey: "discover.field.group.physical",
    items: [
      {
        id: "physics",
        searchTerm: "physics astronomy",
        label: "Physics and Astronomy",
        labelKey: "discover.field.item.physics",
      },
      {
        id: "chemistry",
        searchTerm: "chemistry",
        label: "Chemistry",
        labelKey: "discover.field.item.chemistry",
      },
      {
        id: "earth",
        searchTerm: "earth planetary sciences",
        label: "Earth and Planetary Sciences",
        labelKey: "discover.field.item.earth",
      },
      {
        id: "env",
        searchTerm: "environmental science",
        label: "Environmental Science",
        labelKey: "discover.field.item.env",
      },
      {
        id: "energy",
        searchTerm: "energy",
        label: "Energy",
        labelKey: "discover.field.item.energy",
      },
      {
        id: "materials",
        searchTerm: "materials science",
        label: "Materials Science",
        labelKey: "discover.field.item.materials",
      },
    ],
    moreItems: [
      {
        id: "geology",
        searchTerm: "geology geophysics",
        label: "Geology and Geophysics",
        labelKey: "discover.field.item.geology",
      },
    ],
  },
  {
    id: "social",
    label: "Social Sciences",
    labelKey: "discover.field.group.social",
    items: [
      {
        id: "social",
        searchTerm: "social sciences",
        label: "Social Sciences",
        labelKey: "discover.field.item.social",
      },
      {
        id: "psych",
        searchTerm: "psychology",
        label: "Psychology",
        labelKey: "discover.field.item.psych",
      },
      {
        id: "econ",
        searchTerm: "economics econometrics finance",
        label: "Economics, Econometrics and Finance",
        labelKey: "discover.field.item.econ",
      },
      {
        id: "business",
        searchTerm: "business management accounting",
        label: "Business, Management and Accounting",
        labelKey: "discover.field.item.business",
      },
      {
        id: "decision",
        searchTerm: "decision sciences",
        label: "Decision Sciences",
        labelKey: "discover.field.item.decision",
      },
    ],
  },
  {
    id: "formal",
    label: "Formal Sciences",
    labelKey: "discover.field.group.formal",
    items: [
      {
        id: "math",
        searchTerm: "mathematics",
        label: "Mathematics",
        labelKey: "discover.field.item.math",
      },
      {
        id: "cs",
        searchTerm: "computer science",
        label: "Computer Science",
        labelKey: "discover.field.item.cs",
      },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    labelKey: "discover.field.group.engineering",
    items: [
      {
        id: "eng",
        searchTerm: "engineering",
        label: "Engineering",
        labelKey: "discover.field.item.eng",
      },
      {
        id: "chemeng",
        searchTerm: "chemical engineering",
        label: "Chemical Engineering",
        labelKey: "discover.field.item.chemeng",
      },
    ],
  },
  {
    id: "humanities",
    label: "Arts & Humanities",
    labelKey: "discover.field.group.humanities",
    items: [
      {
        id: "arts",
        searchTerm: "arts humanities",
        label: "Arts and Humanities",
        labelKey: "discover.field.item.arts",
      },
    ],
  },
];

export type AcademicSjrWorstAllowed = 1 | 2 | 3 | 4;

export function collectFieldSearchTerms(selectedIds: Set<string>): string[] {
  const terms: string[] = [];
  for (const g of ACADEMIC_FIELD_GROUPS) {
    for (const it of g.items) {
      if (selectedIds.has(it.id)) terms.push(it.searchTerm);
    }
    for (const it of g.moreItems ?? []) {
      if (selectedIds.has(it.id)) terms.push(it.searchTerm);
    }
  }
  return terms;
}
