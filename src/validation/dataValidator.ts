import { VehicleDetail } from '../types/vehicle';

export interface QualityReport {
  errors: string[];
  warnings: string[];
  isValid: boolean;
}

const isHumanReadable = (str: string) => str.length > 5 && !/^\d+$/.test(str);
const hasCurrencySymbol = (str: string) => /[$€£¥]/.test(str);
const isNumericOrKm = (str: string) => !str || /^\d+$/.test(str.replace(/,/g, '')) || /km/i.test(str);
const isValidUrl = (str: string) => /^https?:\/\/[^\s$.?#].[^\s]*$/.test(str);

export const validateVehicleData = (vehicle: VehicleDetail): QualityReport => {
  const report: QualityReport = {
    errors: [],
    warnings: [],
    isValid: true,
  };

  // Title
  if (!vehicle.title || !isHumanReadable(vehicle.title)) {
    report.errors.push(`Title is not human-readable: "${vehicle.title}"`);
  }

  // Price
  if (!vehicle.price || !hasCurrencySymbol(vehicle.price)) {
    report.errors.push(`Price is missing a currency symbol: "${vehicle.price}"`);
  }

  // Odometer
  if (vehicle.odometer && !isNumericOrKm(vehicle.odometer)) {
    report.warnings.push(`Odometer is not numeric or km-based: "${vehicle.odometer}"`);
  }

  // Stock Number
  if (vehicle.stockNumber === '') {
    report.warnings.push('Stock number is present but empty.');
  }

  // Description
  if (!vehicle.description || vehicle.description.length < 20) {
    report.warnings.push(`Description may be too short or missing: "${vehicle.description}"`);
  }

  // Images
  if (!vehicle.images || vehicle.images.length === 0) {
    report.errors.push('No images found.');
  } else {
    for (const imageUrl of vehicle.images) {
      if (!isValidUrl(imageUrl)) {
        report.errors.push(`Invalid image URL: "${imageUrl}"`);
      }
    }
  }
  
  report.isValid = report.errors.length === 0;

  return report;
};