import {
  parseAsString,
  parseAsIsoDate,
  parseAsInteger,
  parseAsArrayOf,
  useQueryStates,
  useQueryState,
} from "nuqs";

const columnInputParsers = {
  id: parseAsString.withDefault(""),
  email: parseAsString.withDefault(""),
};

const filterParsers = {
  status: parseAsArrayOf(parseAsString).withDefault([]),
  fromDate: parseAsIsoDate.withDefault(null),
  toDate: parseAsIsoDate.withDefault(null),
  totalRange: parseAsArrayOf(parseAsInteger).withDefault([]),
  itemsRange: parseAsArrayOf(parseAsInteger).withDefault([]),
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
      throttleMs: 500,
    }),
  );

  const [filters, setFilters] = useQueryStates(filterParsers, {
    shallow: false,
    throttleMs: 500,
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? null : value,
    }));
  };

  return {
    columnInput,
    setColumnInput,
    sort,
    setSort,
    filters,
    setFilters,
    handleFilterChange,
  };
}
