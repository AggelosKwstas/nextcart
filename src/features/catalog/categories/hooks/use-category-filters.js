import { useQueryState, parseAsString, parseAsInteger } from "nuqs";

export function useCategoryFilters() {
  const [query, setQuery] = useQueryState(
    "query",
    parseAsString.withDefault("").withOptions({
      shallow: false,
      throttleMs: 500,
    })
  );

  const [sort, setSort] = useQueryState(
    "sort",
    parseAsString.withDefault("newest").withOptions({
      shallow: false,
    })
  );

  return {
    query,
    setQuery,
    sort,
    setSort,
  };
}
