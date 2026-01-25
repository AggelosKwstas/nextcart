import { parseAsString, useQueryStates, useQueryState } from "nuqs";

const columnInputParsers = {
  id: parseAsString.withDefault(""),
  email: parseAsString.withDefault(""),
};

export function useOrderFilters() {
  const [columnInput, setColumnInput] = useQueryStates(columnInputParsers, {
    shallow: false,
    throttleMs: 500,
  });

  const [sort, setSort] = useQueryState(
    "sort",
    parseAsString.withDefault("newest").withOptions({
      shallow: false,
    }),
  );
  return {
    columnInput,
    setColumnInput,
    sort,
    setSort,
  };
}
