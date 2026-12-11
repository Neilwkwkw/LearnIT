import type { AccessNotification, AccessRecord } from "@/types";

export const mockTrialAccess: AccessRecord = {
  accessType: "trial",
  accessStatus: "expiring",
  trialStartDate: "2026-12-05",
  trialExpirationDate: "2026-12-12",
  trialRemainingDays: 1,
  paidAccessStatus: "inactive",
  paidAccessExpirationDate: null,
};

export const mockPaidAccess: AccessRecord = {
  accessType: "paid",
  accessStatus: "active",
  trialStartDate: "2026-12-01",
  trialExpirationDate: "2026-12-08",
  trialRemainingDays: 0,
  paidAccessStatus: "active",
  paidAccessExpirationDate: "2027-01-31",
};

export const mockAccessNotifications: AccessNotification[] = [
  {
    title: "Trial nearing expiration",
    message: "This mock student has 1 trial day remaining.",
    tone: "warning",
  },
  {
    title: "Prototype access record",
    message: "The access details shown here are sample data, not a real account record.",
    tone: "info",
  },
];
