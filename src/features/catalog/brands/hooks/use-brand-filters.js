import { useQueryState, parseAsString, parseAsInteger } from "nuqs";

export function useBrandFilters() {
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
  const [page, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1).withOptions({
      shallow: false,
    })
  );

  return {
    query,
    sort,
    page,
    setQuery,
    setSort,
    setPage,
  };
}
