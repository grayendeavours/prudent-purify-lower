import { Combobox } from "@base-ui-components/react";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  Square3Stack3DIcon,
} from "@heroicons/react/24/outline";
import type { Dataset, DatasetSelectorItem } from "../types/QueryBuilder";

interface DatasetSelectorProps {
  datasets: Dataset[];
  value: DatasetSelectorItem | null;
  onValueChange: (value: DatasetSelectorItem | null) => void;
}

export function DatasetSelector({
  datasets,
  value,
  onValueChange,
}: DatasetSelectorProps) {
  const datasetSelectorItems: DatasetSelectorItem[] = Object.values(
    datasets
  ).map(({ name, id }) => ({
    label: name,
    value: id,
  }));

  return (
    <Combobox.Root
      items={datasetSelectorItems}
      onValueChange={onValueChange}
      value={value}
      autoHighlight
    >
      <Combobox.Trigger className="flex items-center space-between gap-1 px-2 py-1.5  text-zinc-200 w-full data-popup-open:bg-zinc-850 focus-visible-ring rounded-md">
        <Combobox.Value>
          <span className="text-left grow">
            {value ? value.label : "Select dataset"}
          </span>
        </Combobox.Value>
        <Combobox.Icon>
          <ChevronDownIcon className="w-4 h-4 text-white" />
        </Combobox.Icon>
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner align="start" sideOffset={2}>
          <Combobox.Popup
            className="bg-zinc-850 text-white border border-zinc-700 rounded-md"
            aria-label="Select dataset"
          >
            <div className="border-b border-zinc-700 p-1.5">
              <div className="flex items-center gap-1.5 p-1 focus-within-ring rounded-xs">
                <MagnifyingGlassIcon className="w-5 h-5 text-zinc-650" />
                <Combobox.Input
                  placeholder="Search"
                  className="w-full placeholder-zinc-650 text-sm outline-none"
                />
              </div>
            </div>
            <Combobox.Empty className="text-sm text-zinc-500 p-4 text-center empty:p-0">
              No datasets found
            </Combobox.Empty>
            <Combobox.List className="flex flex-col gap-1 p-1 data-empty:p-0">
              {(datasetItem: DatasetSelectorItem) => (
                <Combobox.Item
                  key={datasetItem.label}
                  value={datasetItem}
                  className="flex gap-2 items-center p-1.5 data-highlighted:bg-zinc-800 rounded-sm group select-none "
                >
                  <Square3Stack3DIcon className="w-4 h-4 text-zinc-650 group-data-highlighted:text-white" />
                  <span className="text-sm">{datasetItem.label}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
