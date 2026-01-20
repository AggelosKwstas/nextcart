import { Separator } from "@/components/ui/separator";
import AccountItems from "./account-items";

export default function Account() {
  return (
    <div className="w-full h-full flex justify-center items-center gap-4">
      <AccountItems />
      <p>Manage your account</p>
    </div>
  );
}
