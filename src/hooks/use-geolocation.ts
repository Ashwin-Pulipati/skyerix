"use client";

import { useQuery } from "@tanstack/react-query";
import { geolocationService } from "@/services/geolocation-service";

export function useGeolocation(enabled: boolean) {
  return useQuery({
    queryKey: ["geolocation"],
    queryFn: () => geolocationService.getCurrentPosition(),
    enabled,
  });
}
