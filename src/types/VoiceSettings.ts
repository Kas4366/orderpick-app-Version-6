export interface VoiceSettings {
  enabled: boolean;
  speed: number; // 0.1 to 2.0
  beepEnabled: boolean;
  chocolateAlertEnabled: boolean;
  mergedOrderAlertEnabled: boolean;
  multiItemAlertEnabled: boolean;
  fields: {
    customerName: boolean;
    orderNumber: boolean;
    sku: boolean;
    quantity: boolean;
    location: boolean;
  };
}

export const defaultVoiceSettings: VoiceSettings = {
  enabled: true,
  speed: 0.9,
  beepEnabled: true,
  chocolateAlertEnabled: true,
  mergedOrderAlertEnabled: true,
  multiItemAlertEnabled: true,
  fields: {
    customerName: false,
    orderNumber: false,
    sku: true,
    quantity: true,
    location: true,
  },
};