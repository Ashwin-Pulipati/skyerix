import type { Coordinates } from "@/types/weather";

const COORDINATE_DECIMALS = 2;

const roundCoordinate = (degrees: number): number =>
  Number(degrees.toFixed(COORDINATE_DECIMALS));

const OPTIONS: PositionOptions = {
  enableHighAccuracy: false,
  timeout: 10_000,
  maximumAge: 300_000,
};

class GeolocationService {
  getCurrentPosition(): Promise<Coordinates> {
    return new Promise((resolve, reject) => {
      if (!("geolocation" in navigator)) {
        reject(new Error("Geolocation is not supported by your browser."));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        ({ coords }) =>
          resolve({
            lat: roundCoordinate(coords.latitude),
            lon: roundCoordinate(coords.longitude),
          }),
        (error) => reject(new Error(this.getErrorMessage(error))),
        OPTIONS
      );
    });
  }

  private getErrorMessage(error: GeolocationPositionError): string {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        return "Location access is blocked. Allow it in your browser, or search for a city instead.";
      case error.POSITION_UNAVAILABLE:
        return "Your location is unavailable. Try again, or search for a city instead.";
      case error.TIMEOUT:
        return "Finding your location took too long. Try again, or search for a city instead.";
      default:
        return "Your location could not be determined. Try again, or search for a city instead.";
    }
  }
}

export const geolocationService = new GeolocationService();
