// Mock data for frontend-only admin dashboard
export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  status: "active" | "inactive";
  createdAt: string;
  lastLogin: string;
}

export interface CivicReport {
  id: string;
  userId: string;
  userName: string;
  category: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high";
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  location: {
    venue: string;
    address: string;
  };
  startDate: string;
  endDate: string;
  attendees: number;
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  isFree: boolean;
}

export interface TransportRoute {
  id: string;
  routeId: string;
  routeName: string;
  type: "subway" | "bus" | "commuter_rail";
  status: "active" | "delayed" | "suspended";
  alerts: number;
  favorites: number;
}

export interface Utility {
  id: string;
  userId: string;
  userName: string;
  utilityType: "electricity" | "water" | "gas";
  provider: string;
  accountNumber: string;
  status: "active" | "inactive";
  lastReading: string;
  alerts: boolean;
}

// Mock users data
export const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "user",
    status: "active",
    createdAt: "2024-01-15",
    lastLogin: "2025-02-10",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "admin",
    status: "active",
    createdAt: "2024-02-20",
    lastLogin: "2025-02-10",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "user",
    status: "inactive",
    createdAt: "2024-03-10",
    lastLogin: "2025-01-15",
  },
  {
    id: "4",
    name: "Alice Williams",
    email: "alice@example.com",
    role: "user",
    status: "active",
    createdAt: "2024-04-05",
    lastLogin: "2025-02-09",
  },
  {
    id: "5",
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "user",
    status: "active",
    createdAt: "2024-05-12",
    lastLogin: "2025-02-08",
  },
];

// Mock civic reports data
export const mockCivicReports: CivicReport[] = [
  {
    id: "1",
    userId: "1",
    userName: "John Doe",
    category: "Pothole",
    title: "Large pothole on Main Street",
    description: "There is a large pothole causing traffic issues",
    status: "in-progress",
    priority: "high",
    location: {
      address: "123 Main St, Boston, MA",
      latitude: 42.3601,
      longitude: -71.0589,
    },
    createdAt: "2025-02-08",
    updatedAt: "2025-02-09",
  },
  {
    id: "2",
    userId: "3",
    userName: "Bob Johnson",
    category: "Street Light",
    title: "Broken street light",
    description: "Street light not working on Oak Avenue",
    status: "pending",
    priority: "medium",
    location: {
      address: "456 Oak Ave, Boston, MA",
      latitude: 42.3605,
      longitude: -71.0595,
    },
    createdAt: "2025-02-09",
    updatedAt: "2025-02-09",
  },
  {
    id: "3",
    userId: "4",
    userName: "Alice Williams",
    category: "Graffiti",
    title: "Graffiti on public building",
    description: "Graffiti needs to be removed from city hall",
    status: "resolved",
    priority: "low",
    location: {
      address: "789 City Hall Plaza, Boston, MA",
      latitude: 42.361,
      longitude: -71.06,
    },
    createdAt: "2025-02-05",
    updatedAt: "2025-02-08",
  },
];

// Mock events data
export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Boston Marathon",
    description: "Annual marathon event",
    category: "Sports",
    location: {
      venue: "Boston Common",
      address: "139 Tremont St, Boston, MA",
    },
    startDate: "2025-04-21",
    endDate: "2025-04-21",
    attendees: 30000,
    status: "upcoming",
    isFree: false,
  },
  {
    id: "2",
    title: "Summer Concert Series",
    description: "Free outdoor concerts every Friday",
    category: "Music",
    location: {
      venue: "City Plaza",
      address: "100 City Plaza, Boston, MA",
    },
    startDate: "2025-06-01",
    endDate: "2025-08-31",
    attendees: 5000,
    status: "upcoming",
    isFree: true,
  },
  {
    id: "3",
    title: "Tech Conference 2025",
    description: "Annual technology conference",
    category: "Technology",
    location: {
      venue: "Convention Center",
      address: "415 Summer St, Boston, MA",
    },
    startDate: "2025-03-15",
    endDate: "2025-03-17",
    attendees: 2000,
    status: "ongoing",
    isFree: false,
  },
];

// Mock transport routes data
export const mockTransportRoutes: TransportRoute[] = [
  {
    id: "1",
    routeId: "Red",
    routeName: "Red Line",
    type: "subway",
    status: "active",
    alerts: 0,
    favorites: 1250,
  },
  {
    id: "2",
    routeId: "Green",
    routeName: "Green Line",
    type: "subway",
    status: "delayed",
    alerts: 2,
    favorites: 980,
  },
  {
    id: "3",
    routeId: "57",
    routeName: "Route 57",
    type: "bus",
    status: "active",
    alerts: 0,
    favorites: 450,
  },
  {
    id: "4",
    routeId: "CR-Worcester",
    routeName: "Worcester Line",
    type: "commuter_rail",
    status: "active",
    alerts: 1,
    favorites: 320,
  },
];

// Mock utilities data
export const mockUtilities: Utility[] = [
  {
    id: "1",
    userId: "1",
    userName: "John Doe",
    utilityType: "electricity",
    provider: "Eversource",
    accountNumber: "ACC-12345",
    status: "active",
    lastReading: "2025-02-01",
    alerts: true,
  },
  {
    id: "2",
    userId: "1",
    userName: "John Doe",
    utilityType: "water",
    provider: "Boston Water",
    accountNumber: "ACC-67890",
    status: "active",
    lastReading: "2025-02-01",
    alerts: false,
  },
  {
    id: "3",
    userId: "4",
    userName: "Alice Williams",
    utilityType: "gas",
    provider: "National Grid",
    accountNumber: "ACC-11111",
    status: "active",
    lastReading: "2025-01-28",
    alerts: false,
  },
];
