import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon, CheckIcon, XIcon, MailOpen } from "lucide-react";

export default function AppAlert({
  title,
  description,
  type,
  isUnread,
  onClick = () => {},
  isLoading = false,
}) {
  let icon;
  switch (type) {
    case "SUCCESS":
      icon = <CheckIcon />;
      break;
    case "ERROR":
      icon = <XIcon />;
      break;
    default:
      icon = <InfoIcon />;
  }
  return (
    <Alert className="text-left relative pr-12">
      {icon}
      <div className="absolute top-2 right-2">
        {isUnread && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={onClick}
            disabled={isLoading}
          >
            <MailOpen className="h-4 w-4" />
          </Button>
        )}
      </div>
      <AlertTitle className="text-sm font-semibold leading-tight mb-1">
        {title}
      </AlertTitle>
      <AlertDescription className="text-xs leading-relaxed wrap-break-word">
        {description}
      </AlertDescription>
    </Alert>
  );
}
