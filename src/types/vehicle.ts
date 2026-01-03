export interface SearchVehicle {
  url: string;
  title: string;
  price: string;
}

export interface VehicleDetail {
  title: string;
  price: string;
  odometer?: string;
  stockNumber?: string;
  description?: string;
  images: string[];
}
