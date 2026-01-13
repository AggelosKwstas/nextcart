import {
  useQueryState,
  parseAsString,
  useQueryStates,
  parseAsInteger,
  parseAsArrayOf,
} from "nuqs";

const parsers = {
  inventory: parseAsString,
  status: parseAsString,
  brand: parseAsArrayOf(parseAsString),
  size: parseAsArrayOf(parseAsString),
  sort: parseAsString.withDefault("newest"),
  page: parseAsInteger.withDefault(1),
};

export function useProductFilters({ startTransition }) {
  const [query, setQuery] = useQueryState(
    "query",
    parseAsString.withDefault("").withOptions({
      shallow: false,
      throttleMs: 500,
      startTransition,
    })
  );

  const [filters, setFilters] = useQueryStates(parsers, {
    shallow: false,
    startTransition,
  });

  const handleFilterChange = (key, value) => {
    if (key === "brand" || key === "size") {
      setFilters((prev) => ({
        ...prev,
        [key]: prev[key]
          ? prev[key].includes(value)
            ? prev[key].length === 1
              ? null
              : prev[key].filter((v) => v !== value)
            : [...prev[key], value]
          : [value],
        page: 1,
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [key]: prev[key] === value ? null : value,
        page: 1,
      }));
    }
  };

  const handleSortChange = (sortOrder) => {
    setFilters({ sort: sortOrder });
  };

  return {
    query,
    setQuery,
    filters,
    setFilters,
    handleFilterChange,
    handleSortChange,
  };
}
