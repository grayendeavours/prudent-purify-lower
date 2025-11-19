import { Menu } from "@base-ui-components/react";
import type { FieldType, OperatorSelectorItem } from "../types/QueryBuilder";
import { getOperatorsByType } from "../utils/operators";

interface OperatorSelectorProps {
  type: FieldType;
  value: OperatorSelectorItem | null;
  onValueChange: (value: OperatorSelectorItem | null) => void;
}

export function OperatorSelector({
  type,
  value,
  onValueChange,
}: OperatorSelectorProps) {
  const operatorSelectorItems: OperatorSelectorItem[] = getOperatorsByType(
    type
  ).map((v) => ({ label: v, value: v }));

  return (
    <Menu.Root>
      <Menu.Trigger className="flex items-center space-between gap-1 px-2 py-1.5 rounded-md text-zinc-200 w-full data-popup-open:bg-zinc-850 disabled:opacity-60 focus-visible-ring">
        {value?.label}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="start" sideOffset={4}>
          <Menu.Popup
            className="flex flex-col gap-1 p-1 bg-zinc-850 text-white border border-zinc-700 rounded-md"
            aria-label="Select operator"
          >
            {operatorSelectorItems.map((operator) => (
              <Menu.Item
                key={operator.value}
                onClick={() => onValueChange(operator)}
                className="flex gap-2 items-center w-full p-1.5 data-highlighted:bg-zinc-800 rounded-sm select-none text-zinc-500 data-highlighted:text-white focus-visible-ring"
              >
                {operator.label}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
