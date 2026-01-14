import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function AppEmpty({
  icon: Icon,
  title,
  description,
  buttonText,
  buttonLink,
}) {
  return (
    <Empty>
      <EmptyHeader>
        {Icon && (
          <EmptyMedia variant="icon">
            <Icon />
          </EmptyMedia>
        )}
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {buttonText && buttonLink && (
        <EmptyContent>
          <div className="flex gap-2">
            <Button asChild>
              <Link href={buttonLink}>{buttonText}</Link>
            </Button>
          </div>
        </EmptyContent>
      )}
    </Empty>
  );
}
