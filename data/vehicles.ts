export type FuelType = "Diesel" | "Gasoline" | "Hybrid" | "Electric";

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  year: number;
  price: number;
  mileage: number;
  transmission: "Automatic" | "Manual";
  fuelType: FuelType;
  drivetrain: string;
  engine: string;
  horsepower: number;
  torque: number;
  imageUrl: string;
  gallery: string[];
  highlight: string;
  features: string[];
}

export const vehicles: Vehicle[] = [
  {
    id: "mahindra-pickup-2024",
    slug: "2024-mahindra-pickup-maxx-1-7-hd",
    name: "2024 Mahindra Pickup Maxx 1.7 HD",
    year: 2024,
    price: 950000,
    mileage: 0,
    transmission: "Manual",
    fuelType: "Diesel",
    drivetrain: "RWD",
    engine: "1.7L Diesel",
    horsepower: 100,
    torque: 240,
    imageUrl: "/inventory1.png",
    gallery: [
      "/inventory1.png"
    ],
    highlight: "Strong. Simple. Professional. Built for serious work and everyday confidence.",
    features: [
      "Robust chassis design",
      "Clean modern styling",
      "Practical utility focus",
      "Professional workhorse"
    ]
  }
];

