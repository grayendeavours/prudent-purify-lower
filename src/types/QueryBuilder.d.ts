export type FieldType = "string" | "integer" | "datetime";

export interface Dataset {
  id: string;
  name: string;
  fields: [{ name: string; type: FieldType }];
}

export interface DatasetSelectorItem {
  label: string;
  value: string;
}

export interface WhereSelectorItem {
  label: string;
  value: string;
  type: FieldType;
}

export interface OperatorSelectorItem {
  label: string;
  value: string;
}
