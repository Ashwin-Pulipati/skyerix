import { AlertTriangle, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface WeatherErrorProps {
  readonly message: string;
  readonly onRetry: () => void;
}

export function WeatherError({ message, onRetry }: WeatherErrorProps) {
  return (
    <Alert variant="destructive">
      <AlertTriangle aria-hidden="true" />
      <AlertTitle>Weather unavailable</AlertTitle>
      <AlertDescription className="gap-4">
        <p>{message}</p>
        <Button variant="outline" onClick={onRetry} className="text-foreground">
          <RefreshCw aria-hidden="true" />
          Retry
        </Button>
      </AlertDescription>
    </Alert>
  );
}
