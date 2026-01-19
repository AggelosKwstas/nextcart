"use client";

import { useEffect, useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { MapPin, Home, Hash } from "lucide-react";
import { getAddress, updateAddress } from "@/actions";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

export default function AddressDetails({ userId }) {
  const [address, setAddress] = useState({
    postalCode: "",
    street: "",
    streetNumber: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (userId) {
      getAddress(userId).then((res) => {
        if (res.success && res.address) {
          setAddress({
            postalCode: res.address.postalCode || "",
            street: res.address.street || "",
            streetNumber: res.address.streetNumber || "",
          });
        }
        setIsLoading(false);
      });
    }
  }, [userId]);

  const handleUpdateAddress = async (e) => {
    e.stopPropagation();
    startTransition(async () => {
      const res = await updateAddress(userId, address);
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Address updated successfully");
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="postalCode" className="text-sm font-medium">
          Postal Code
        </Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="postalCode"
            type="text"
            placeholder="12345"
            className="pl-10"
            value={address.postalCode}
            onChange={(e) =>
              setAddress({ ...address, postalCode: e.target.value })
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="street" className="text-sm font-medium">
            Street
          </Label>
          <div className="relative">
            <Home className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="street"
              type="text"
              placeholder="Street name"
              className="pl-10"
              value={address.street}
              onChange={(e) =>
                setAddress({ ...address, street: e.target.value })
              }
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="streetNumber" className="text-sm font-medium">
            Number
          </Label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="streetNumber"
              type="text"
              placeholder="123"
              className="pl-10"
              value={address.streetNumber}
              onChange={(e) =>
                setAddress({ ...address, streetNumber: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <Button type="button" className="w-full" onClick={handleUpdateAddress}>
        {isPending ? (
          <>
            <Spinner className="mr-2 h-4 w-4" />
            Saving...
          </>
        ) : (
          "Save Address"
        )}
      </Button>
    </div>
  );
}
