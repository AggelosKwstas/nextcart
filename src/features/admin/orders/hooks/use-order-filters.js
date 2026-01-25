import { parseAsString, useQueryStates } from "nuqs";

const columnInputParsers = {
  id: parseAsString.withDefault(""),
  email: parseAsString.withDefault(""),
};

export function useOrderFilters() {
  const [columnInput, setColumnInput] = useQueryStates(columnInputParsers, {
    shallow: false,
    throttleMs: 500,
  });

  return {
    columnInput,
    setColumnInput,
  };
}
