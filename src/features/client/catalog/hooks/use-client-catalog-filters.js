import {
  useQueryStates,
  parseAsString,
  parseAsArrayOf,
  parseAsInteger,
} from "nuqs";

const parsers = {
  brands: parseAsArrayOf(parseAsString).withDefault([]),
  categories: parseAsArrayOf(parseAsString).withDefault([]),
  sizes: parseAsArrayOf(parseAsString).withDefault([]),
  minPrice: parseAsInteger.withDefault(0),
  maxPrice: parseAsInteger.withDefault(1000),
};

export function useClientCatalogFilters() {
  const [filters, setFilters] = useQueryStates(parsers, {
    shallow: false,
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => {
      const currentValues = prev[key] || [];
      const isSelected = currentValues.includes(value);

      let newValues;
      if (isSelected) {
        newValues = currentValues.filter((v) => v !== value);
      } else {
        newValues = [...currentValues, value];
      }

      return {
        ...prev,
        [key]: newValues.length > 0 ? newValues : null,
        page: 1,
      };
    });
  };

  return {
    filters,
    setFilters,
    handleFilterChange,
  };
}
