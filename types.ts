export interface Brand {
  brandName: string;
  companyName: string;
}

export interface TherapeuticUses {
    fdaApproved: string[];
    global: string[];
    offLabel: string[];
}

export interface AdverseDrugReactions {
    common: string[];
    severe: string[];
    rare: string[];
}

export interface Pharmacokinetics {
    absorption: string;
    distribution: string;
    metabolism: string;
    excretion: string;
}

export interface ClinicalCase {
    case: string;
    solution: string;
}

export interface DrugProfileData {
  introduction: string;
  mechanismOfAction: string;
  therapeuticUses: TherapeuticUses;
  adverseDrugReactions: AdverseDrugReactions;
  blackBoxWarning?: string;
  drugDrugInteractions: string[];
  drugFoodInteractions: string[];
  drugHerbalInteractions: string[];
  routesOfAdministration: string[];
  pharmacokinetics: Pharmacokinetics;
  pharmacodynamics: string;
  contraindications: string[];
  commonPakistaniBrands: Brand[];
  adultDose: string;
  pediatricDose: string;
  clinicalCases: ClinicalCase[];
  referenceList: string[];
}