import { MapPin } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface LocationRequiredProps {
  readonly message: string;
  readonly onEnableLocation: () => void;
}

export function LocationRequired({
  message,
  onEnableLocation,
}: LocationRequiredProps) {
  return (
    <Alert>
      <MapPin aria-hidden="true" />
      <AlertTitle>Choose a location</AlertTitle>
      <AlertDescription className="gap-4">
        <p>{message}</p>
        <Button variant="outline" onClick={onEnableLocation}>
          <MapPin aria-hidden="true" />
          Use my location
        </Button>
      </AlertDescription>
    </Alert>
  );
}
