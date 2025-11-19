import type { FieldType } from "../types/QueryBuilder";

const OPERATORS_BY_TYPE: Record<FieldType, string[]> = {
  string: ["==", "!=", "contains", "exists"],
  integer: ["==", "!=", ">=", ">", "<=", "<", "exists"],
  datetime: ["==", "!=", "before", "after", "exists"],
};

export function getOperatorsByType(type: FieldType) {
  return OPERATORS_BY_TYPE[type];
}

export function shouldShouldValueInput(operator: string) {
  return operator !== "exists";
}
