import {
  useQueryState,
  parseAsString,
  useQueryStates,
  parseAsInteger,
} from "nuqs";

const parsers = {
  sort: parseAsString.withDefault("newest"),
  page: parseAsInteger.withDefault(1),
};

export function useBrandFilters() {
  const [query, setQuery] = useQueryState(
    "query",
    parseAsString.withDefault("").withOptions({
      shallow: false,
      throttleMs: 500,
    })
  );
  const [sorting, setSorting] = useQueryStates(parsers, {
    shallow: false,
  });

  const handleSortChange = (sortOrder) => {
    setSorting({ sort: sortOrder });
  };

  return {
    query,
    sorting,
    setQuery,
    setSorting,
    handleSortChange,
  };
}
