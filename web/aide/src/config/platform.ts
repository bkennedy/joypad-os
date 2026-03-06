export type RoleTerms = {
  member: string;
  helper: string;
};

export type PlatformConfig = {
  brandName: string;
  roles: RoleTerms;
  launchCity: string;
  supportsAnyCity: boolean;
  categorySeed: string[];
  channels: {
    supportChat: boolean;
    supportEmail: boolean;
    supportPhone: boolean;
  };
  featureFlags: {
    recurringBookings: boolean;
    biddingFlow: boolean;
    liveTracking: boolean;
    instantPayoutOption: boolean;
    insuranceHooks: boolean;
    multilingualReady: boolean;
  };
};

export const platformConfig: PlatformConfig = {
  brandName: "Aide",
  roles: {
    member: "Member",
    helper: "Helper"
  },
  launchCity: "San Francisco",
  supportsAnyCity: true,
  categorySeed: [
    "Home Services",
    "Cleaning",
    "Moving & Hauling",
    "Handyman",
    "Furniture Assembly",
    "Errands & Delivery",
    "Yard Work",
    "Personal Assistance",
    "Senior Help",
    "Tech Setup",
    "Pet Help",
    "Event Help"
  ],
  channels: {
    supportChat: true,
    supportEmail: true,
    supportPhone: false
  },
  featureFlags: {
    recurringBookings: true,
    biddingFlow: true,
    liveTracking: true,
    instantPayoutOption: true,
    insuranceHooks: true,
    multilingualReady: true
  }
};
