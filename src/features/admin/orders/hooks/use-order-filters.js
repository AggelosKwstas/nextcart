import {
  parseAsString,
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
  fromDate: parseAsString.withDefault(""),
  toDate: parseAsString.withDefault(""),
  minPrice: parseAsInteger.withDefault(0),
  maxPrice: parseAsInteger.withDefault(1000),
};

export function useOrderFilters() {
  const [page, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1).withOptions({
      shallow: false,
    }),
  );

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
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      status: null,
      fromDate: null,
      toDate: null,
      minPrice: null,
      maxPrice: null,
    });
  };

  const clearFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: null }));
  };

  const handleColumnInputChange = (newInput) => {
    setColumnInput(newInput);
    setPage(1);
  };

  return {
    columnInput,
    setColumnInput,
    sort,
    setSort,
    filters,
    setFilters,
    handleFilterChange,
    handleColumnInputChange,
    clearFilters,
    clearFilter,
    page,
    setPage,
  };
}
