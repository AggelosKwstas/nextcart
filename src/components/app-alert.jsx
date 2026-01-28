import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon, CheckIcon, XIcon } from "lucide-react";

export default function AppAlert({ title, description, type }) {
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
    <Alert className="text-left">
      {icon}
      <AlertTitle className="text-sm font-semibold leading-tight mb-1">
        {title}
      </AlertTitle>
      <AlertDescription className="text-xs leading-relaxed wrap-break-word">
        {description}
      </AlertDescription>
    </Alert>
  );
}
