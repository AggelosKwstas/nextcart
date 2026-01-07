import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { Search } from "lucide-react";

export default function ProductTableSearch({
  query,
  setQuery,
  isPending,
  totalItems,
}) {
  return (
    <InputGroup className="w-full max-w-xs">
      <InputGroupInput
        placeholder="Search products..."
        onChange={(e) => setQuery(e.target.value)}
        defaultValue={query}
      />
      <InputGroupAddon align="inline-start">
        {isPending ? <Spinner /> : <Search />}
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">{totalItems} results</InputGroupAddon>
    </InputGroup>
  );
}
