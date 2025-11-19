import { useState, type FormEvent } from "react";
import { DatasetSelector } from "./components/DatasetSelector";
import { WhereSelector } from "./components/WhereSelector";
import datasetsJson from "./data/datasets.json";
import type {
  Dataset,
  DatasetSelectorItem,
  OperatorSelectorItem,
  WhereSelectorItem,
} from "./types/QueryBuilder";
import { OperatorSelector } from "./components/OperatorSelector";
import { getOperatorsByType, shouldShouldValueInput } from "./utils/operators";
import { PlayIcon, XMarkIcon } from "@heroicons/react/24/outline";

const datasets = datasetsJson as unknown as Dataset[];

function App() {
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);
  const [selectedWhereField, setSelectedWhereField] =
    useState<WhereSelectorItem | null>(null);
  const [selectedOperator, setSelectedOperator] =
    useState<OperatorSelectorItem | null>(null);

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log({ selectedDataset, selectedWhereField, selectedOperator });
  }

  function handleSelectedDatasetChange(newValue: DatasetSelectorItem | null) {
    if (newValue) {
      setSelectedDataset(
        datasets.find(({ id }) => id === newValue.value) ?? null
      );
    } else {
      setSelectedDataset(null);
    }

    setSelectedWhereField(null);
    setSelectedOperator(null);
  }

  function handleSelectedWhereFieldChange(newValue: WhereSelectorItem | null) {
    setSelectedWhereField(newValue);
    setSelectedOperator(
      newValue
        ? {
            label: getOperatorsByType(newValue.type)[0],
            value: getOperatorsByType(newValue.type)[0],
          }
        : null
    );
  }

  function handleSelectedOperatorChange(newValue: OperatorSelectorItem | null) {
    setSelectedOperator(newValue);
  }

  function handleRemoveClick() {
    setSelectedWhereField(null);
    setSelectedOperator(null);
  }

  const showOperatorSelector = !!selectedWhereField;
  const showValueInput =
    showOperatorSelector &&
    selectedOperator &&
    shouldShouldValueInput(selectedOperator.value);
  const showRemoveButton = !!selectedWhereField;

  return (
    <div className="min-h-screen md:p-8 p-4">
      <form
        className="flex flex-col gap-4 items-start w-full md:min-w-lg max-w-fit mx-auto border-2 border-zinc-700 py-3 px-4"
        onSubmit={handleFormSubmit}
      >
        <div className="grid grid-cols-[auto_auto_1fr] gap-2 items-center">
          <div className="contents">
            <span>•</span>
            <p className="min-w-20">Dataset</p>
            <div className="border border-zinc-700 bg-zinc-900 rounded-md md:w-max">
              <DatasetSelector
                datasets={datasets}
                value={
                  selectedDataset
                    ? { label: selectedDataset.name, value: selectedDataset.id }
                    : null
                }
                onValueChange={handleSelectedDatasetChange}
              />
            </div>
          </div>

          <div className="contents">
            <span>•</span>
            <p className="min-w-20">Where</p>
            <div className="flex md:flex-row flex-col border border-zinc-700 bg-zinc-900 rounded-md w-full md:w-max">
              <WhereSelector
                dataset={selectedDataset}
                value={selectedWhereField}
                onValueChange={handleSelectedWhereFieldChange}
              />

              {showOperatorSelector && (
                <div className="md:border-l md:border-t-0 border-t border-zinc-700">
                  <OperatorSelector
                    type={selectedWhereField.type}
                    value={selectedOperator}
                    onValueChange={handleSelectedOperatorChange}
                  />
                </div>
              )}

              {showValueInput && (
                <div className="md:border-l md:border-t-0 border-t border-zinc-700">
                  <input
                    name="value"
                    className="text-sm text-white placeholder-zinc-600 w-full px-2 py-1.5 field-sizing-content focus-visible-ring rounded-md"
                    placeholder="value"
                  />
                </div>
              )}

              {showRemoveButton && (
                <div className="md:border-l md:border-t-0 border-t border-zinc-700">
                  <button
                    type="button"
                    className="flex items-center w-full text-left p-1.5 text-zinc-500 hover:text-white focus:text-white focus-visible-ring rounded-md"
                    onClick={handleRemoveClick}
                  >
                    <XMarkIcon className="w-4 h-4 text-current" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-1.5 p-2 text-sm text-black bg-zinc-200 rounded-md focus-visible-ring"
        >
          <PlayIcon className="w-4 h-4" /> Run
        </button>
      </form>
    </div>
  );
}

export default App;
