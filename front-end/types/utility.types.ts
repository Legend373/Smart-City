export type UtilityType =
  | "electricity"
  | "water"
  | "gas"
  | "internet"
  | "waste";

export type BillStatus = "pending" | "paid" | "overdue";

export type AlertSeverity = "info" | "warning" | "critical";

export interface Bill {
  id: string;
  userId: string;
  userEmail: string;
  utilityType: UtilityType;
  amount: number;
  dueDate: Date;
  status: BillStatus;
  billingPeriod: {
    start: Date;
    end: Date;
  };
  usage?: number;
  unit?: string;
  reminderSent: boolean;
  paidAt?: Date;
  paymentMethod?: string;
  stripePaymentIntentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Utility {
  id: string;
  type: UtilityType;
  name: string;
  description: string;
  baseRate: number;
  unit: string;
  status: "active" | "inactive";
  alerts: UtilityAlert[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UtilityAlert {
  id: string;
  message: string;
  severity: AlertSeverity;
  createdAt: Date;
}

export interface BillStats {
  totalBills: number;
  pendingBills: number;
  paidBills: number;
  overdueBills: number;
  totalAmount: number;
  paidAmount: number;
}
