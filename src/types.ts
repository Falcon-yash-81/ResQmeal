/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// User roles and authentication state
export type UserRole = 'restaurant' | 'ngo' | 'admin' | 'public';

export interface UserSession {
  role: UserRole;
  id: string; // e.g. "rest-1" or "ngo-2"
  name: string;
  locationName?: string;
  email: string;
}

// Restaurant Profile
export interface Restaurant {
  id: string;
  name: string;
  locationName: string;
  email: string;
  category: string; // e.g., "Buffet", "Bakery", "Supermarket"
  contact: string;
  lat: number;
  lng: number;
}

// NGO Profile
export interface NGO {
  id: string;
  name: string;
  locationName: string;
  email: string;
  contact: string;
  capacity: number; // Max meals daily
  demandScale: number; // Current meal deficit
  urgencyState: 'low' | 'medium' | 'critical';
  lat: number;
  lng: number;
  homelessCount: number;
  mealsRequired: number;
}

// Food Donation Object
export interface FoodDonation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  foodName: string;
  quantity: number; // e.g., in portions / meals
  weightKg: number; // in Kilograms
  expiryTime: string; // ISO string or format
  foodCategory: 'cooked' | 'raw' | 'bakery' | 'packaged';
  packagingStatus: 'sealed' | 'contained' | 'loose';
  prepTime: string; // Prep timestamp or elapsed description
  image?: string; // Optional image identifier/placeholder url
  location: string;
  status: 'available' | 'matched' | 'claimed' | 'delivered';
  createdAt: string;
  expiryHoursLeft?: number; // Calculated dynamic hours
}

// NGO Demand Requests
export interface FoodRequest {
  id: string;
  ngoId: string;
  ngoName: string;
  foodCategory: string;
  quantityRequested: number;
  urgency: 'low' | 'medium' | 'critical';
  status: 'pending' | 'matched' | 'fulfilled';
  createdAt: string;
}

// Dijkstra Graph Representation
export interface RouteNode {
  id: string; // Node code (e.g. "A", "B", "R1", "N2")
  name: string;
  lat: number;
  lng: number;
  type: 'restaurant' | 'ngo' | 'waypoint' | 'emergency_hub';
}

export interface MapNode {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: string;
  contact?: string;
  homelessCount?: number;
  mealsRequired?: number;
  capacity?: number;
  urgencyState?: string;
  category?: string;
}

export interface RouteEdge {
  from: string;
  to: string;
  distanceKm: number;
  trafficFactor: number; // Multiplier (1.0 = clear, 2.0 = heavy traffic)
}

// Delivery tracking and route simulation state
export interface Delivery {
  id: string;
  donationId: string;
  donationName: string;
  restaurantName: string;
  ngoId: string;
  ngoName: string;
  status: 'assigned' | 'picked_up' | 'in_transit' | 'delivered';
  driverName: string;
  driverPhone: string;
  etaMinutes: number;
  progressPercentage: number; // 0 to 100
  currentPosition: { lat: number; lng: number };
  routeNodes: string[]; // Node IDs sequence (e.g., ["A", "W1", "W2", "B"])
  pathHistory: [number, number][]; // Array of lat-lng points
  createdAt: string;
}

// Emergency Situation Report
export interface EmergencyReport {
  id: string;
  title: string;
  description: string;
  locationName: string;
  lat: number;
  lng: number;
  affectedPeople: number;
  urgency: 'critical' | 'severe';
  mealsNeeded: number;
  status: 'active' | 'mitigated';
  createdAt: string;
}

// General Platform Statistics
export interface TodayStats {
  mealsSavedToday: number;
  kgFoodRescued: number;
  ngosServed: number;
  livesImpacted: number;
  co2OffsetKg: number;
}
