export interface TransportRoute {
  id: string;
  routeId: string;
  routeName: string;
  type: "bus" | "subway" | "train" | "ferry" | "commuter_rail";
  direction?: string;
  stopId?: string;
  stopName?: string;
  status: "active" | "delayed" | "suspended";
  alerts: number;
  favorites?: number;
  isFavorite?: boolean;
  schedules?: Schedule[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Schedule {
  id?: string;
  day: string;
  times: string[];
  isActive: boolean;
}

export interface Alert {
  alertId: string;
  message: string;
  severity: "info" | "warning" | "alert";
  createdAt: Date;
}
