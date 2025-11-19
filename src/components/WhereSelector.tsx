import { Combobox } from "@base-ui-components/react";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import type { Dataset, WhereSelectorItem } from "../types/QueryBuilder";
import type { FieldType } from "../types/QueryBuilder";

const FIELD_TYPE_INITIAL: Record<FieldType, string> = {
  string: "S",
  integer: "N",
  datetime: "D",
};

interface FieldTypeIconProps {
  type: FieldType;
}

function FieldTypeIcon({ type }: FieldTypeIconProps) {
  return (
    <div className="flex items-center justify-center w-4 h-4 bg-zinc-700 font-mono text-xs text-current">
      {FIELD_TYPE_INITIAL[type]}
    </div>
  );
}

interface WhereSelectorProps {
  dataset: Dataset | null;
  value: WhereSelectorItem | null;
  onValueChange: (value: WhereSelectorItem | null) => void;
}

export function WhereSelector({
  dataset,
  value,
  onValueChange,
}: WhereSelectorProps) {
  const whereSelectorItems: WhereSelectorItem[] = dataset
    ? Object.values(dataset.fields).map(({ name, type }) => ({
        label: name,
        value: name,
        type,
      }))
    : [];

  return (
    <Combobox.Root
      items={whereSelectorItems}
      disabled={whereSelectorItems.length === 0}
      onValueChange={onValueChange}
      value={value}
      autoHighlight
    >
      <Combobox.Trigger className="flex items-center space-between gap-1 p-1.5 rounded-md text-zinc-200 w-full data-popup-open:bg-zinc-850 disabled:opacity-60 focus-visible-ring">
        <Combobox.Value>
          {value && (
            <div className="flex items-center gap-1.5">
              <FieldTypeIcon type={value.type} />
              <span className="text-sm">{value.label}</span>
            </div>
          )}

          {!value && (
            <Combobox.Icon>
              <PlusIcon className="w-4 h-4 text-white" />
            </Combobox.Icon>
          )}
        </Combobox.Value>
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner align="start" sideOffset={4}>
          <Combobox.Popup
            className="bg-zinc-850 text-white border border-zinc-700 rounded-md max-w-full"
            aria-label="Select dataset"
          >
            <div className="border-b border-zinc-700 p-1.5">
              <div className="flex items-center gap-1.5 p-1 focus-within-ring rounded-xs">
                <MagnifyingGlassIcon className="w-5 h-5 text-zinc-650" />
                <Combobox.Input
                  placeholder="Search fields"
                  className="w-full placeholder-zinc-650 text-sm outline-none"
                />
              </div>
            </div>
            <Combobox.Empty className="text-sm text-zinc-500 p-4 text-center empty:p-0">
              No fields found
            </Combobox.Empty>
            <Combobox.List className="flex flex-col gap-1 max-h-60 overflow-y-auto scroll-py-2 p-1 data-empty:p-0 no-scrollbar max-w-full">
              {(field: WhereSelectorItem) => (
                <Combobox.Item
                  key={field.label}
                  value={field}
                  className="flex gap-2 items-center w-full p-1.5 data-highlighted:bg-zinc-800 rounded-sm select-none text-zinc-500 data-highlighted:text-white"
                >
                  <FieldTypeIcon type={field.type} />
                  <span className="text-sm">{field.label}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
