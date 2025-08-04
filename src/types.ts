import { z } from 'zod';

// Base API Response Schema
export const SFBaseResponseSchema = z.object({
  success: z.boolean(),
  errorCode: z.string().optional(),
  errorMsg: z.string().optional(),
  data: z.any().optional()
});

export type SFBaseResponse<T = any> = z.infer<typeof SFBaseResponseSchema> & {
  data?: T;
};

// Address Information
export const AddressSchema = z.object({
  province: z.string().describe('Province name'),
  city: z.string().describe('City name'),
  county: z.string().optional().describe('County/District name'),
  address: z.string().describe('Detailed address'),
  postCode: z.string().optional().describe('Postal code'),
  tel: z.string().optional().describe('Phone number')
});

export type Address = z.infer<typeof AddressSchema>;

// Contact Information
export const ContactSchema = z.object({
  contact: z.string().describe('Contact person name'),
  tel: z.string().describe('Phone number'),
  mobile: z.string().optional().describe('Mobile phone number'),
  company: z.string().optional().describe('Company name')
});

export type Contact = z.infer<typeof ContactSchema>;

// Cargo Information
export const CargoSchema = z.object({
  name: z.string().describe('Item name'),
  count: z.number().positive().describe('Quantity'),
  weight: z.number().positive().optional().describe('Weight in kg'),
  amount: z.number().positive().optional().describe('Declared value'),
  currency: z.string().default('CNY').describe('Currency code'),
  unit: z.string().optional().describe('Unit of measurement')
});

export type Cargo = z.infer<typeof CargoSchema>;

// Create Order Request (Category 1, apiClassify 1)
export const CreateOrderRequestSchema = z.object({
  orderId: z.string().describe('Customer order ID'),
  expressType: z.enum(['1', '2', '3', '4', '5']).describe('Express service type'),
  payMethod: z.enum(['1', '2', '3']).describe('Payment method: 1-sender pay, 2-receiver pay, 3-third party pay'),
  custId: z.string().describe('Customer ID'),
  consigneeInfo: z.object({
    contact: ContactSchema,
    address: AddressSchema
  }),
  deliverInfo: z.object({
    contact: ContactSchema,
    address: AddressSchema
  }),
  cargo: z.array(CargoSchema),
  addedService: z.array(z.object({
    name: z.string(),
    value: z.string().optional()
  })).optional().describe('Additional services'),
  remark: z.string().optional().describe('Remarks')
});

export type CreateOrderRequest = z.infer<typeof CreateOrderRequestSchema>;

// Create Order Response
export const CreateOrderResponseSchema = z.object({
  orderId: z.string(),
  waybillNo: z.string().describe('Waybill number'),
  originCode: z.string().describe('Origin code'),
  destCode: z.string().describe('Destination code'),
  filterResult: z.number().describe('Filter result'),
  remark: z.string().optional()
});

export type CreateOrderResponse = z.infer<typeof CreateOrderResponseSchema>;

// Track Shipment Request (Category 1, apiClassify 2)
export const TrackShipmentRequestSchema = z.object({
  trackingType: z.enum(['1', '2']).describe('1-by waybill number, 2-by order ID'),
  trackingNumber: z.array(z.string()).describe('Tracking numbers or order IDs'),
  methodType: z.enum(['1', '2']).optional().describe('Query method')
});

export type TrackShipmentRequest = z.infer<typeof TrackShipmentRequestSchema>;

// Route Information
export const RouteInfoSchema = z.object({
  acceptTime: z.string().describe('Accept time'),
  acceptAddress: z.string().describe('Accept address'),
  opCode: z.string().describe('Operation code'),
  remark: z.string().optional().describe('Route remarks')
});

export type RouteInfo = z.infer<typeof RouteInfoSchema>;

// Track Shipment Response
export const TrackShipmentResponseSchema = z.object({
  waybillNo: z.string(),
  orderId: z.string().optional(),
  routes: z.array(RouteInfoSchema)
});

export type TrackShipmentResponse = z.infer<typeof TrackShipmentResponseSchema>;

// Query Routes Request (Category 1, apiClassify 3)
export const QueryRoutesRequestSchema = z.object({
  originCode: z.string().describe('Origin area code'),
  destCode: z.string().describe('Destination area code'),
  cargoWeight: z.number().positive().optional().describe('Cargo weight in kg')
});

export type QueryRoutesRequest = z.infer<typeof QueryRoutesRequestSchema>;

// Service Route Information
export const ServiceRouteSchema = z.object({
  expressType: z.string().describe('Express service type'),
  serviceName: z.string().describe('Service name'),
  limitedWeight: z.number().optional().describe('Weight limit'),
  standardCost: z.number().optional().describe('Standard cost'),
  additionalCost: z.number().optional().describe('Additional cost per kg'),
  currency: z.string().default('CNY').describe('Currency')
});

export type ServiceRoute = z.infer<typeof ServiceRouteSchema>;

// Query Routes Response
export const QueryRoutesResponseSchema = z.object({
  originCode: z.string(),
  destCode: z.string(),
  availableServices: z.array(ServiceRouteSchema)
});

export type QueryRoutesResponse = z.infer<typeof QueryRoutesResponseSchema>;

// Service Inquiry Request (Category 1, apiClassify 4)
export const ServiceInquiryRequestSchema = z.object({
  originCode: z.string().describe('Origin area code'),
  destCode: z.string().describe('Destination area code'),
  serviceType: z.string().optional().describe('Specific service type to query')
});

export type ServiceInquiryRequest = z.infer<typeof ServiceInquiryRequestSchema>;

// Service Information
export const ServiceInfoSchema = z.object({
  serviceCode: z.string().describe('Service code'),
  serviceName: z.string().describe('Service name'),
  serviceType: z.string().describe('Service type'),
  available: z.boolean().describe('Service availability'),
  transitTime: z.string().optional().describe('Expected transit time'),
  restrictions: z.array(z.string()).optional().describe('Service restrictions')
});

export type ServiceInfo = z.infer<typeof ServiceInfoSchema>;

// Service Inquiry Response
export const ServiceInquiryResponseSchema = z.object({
  originCode: z.string(),
  destCode: z.string(),
  services: z.array(ServiceInfoSchema)
});

export type ServiceInquiryResponse = z.infer<typeof ServiceInquiryResponseSchema>;

// Logistics Services Request (Category 6, apiClassify 2)
export const LogisticsServicesRequestSchema = z.object({
  serviceType: z.enum(['warehouse', 'distribution', 'fulfillment', 'return']).describe('Logistics service type'),
  locationCode: z.string().describe('Service location code'),
  requirements: z.object({
    storageType: z.string().optional(),
    capacity: z.number().optional(),
    specialServices: z.array(z.string()).optional()
  }).optional()
});

export type LogisticsServicesRequest = z.infer<typeof LogisticsServicesRequestSchema>;

// Logistics Service Detail
export const LogisticsServiceDetailSchema = z.object({
  serviceId: z.string().describe('Service ID'),
  serviceName: z.string().describe('Service name'),
  serviceType: z.string().describe('Service type'),
  location: z.string().describe('Service location'),
  capacity: z.number().optional().describe('Service capacity'),
  available: z.boolean().describe('Service availability'),
  pricing: z.object({
    basePrice: z.number(),
    currency: z.string(),
    priceModel: z.string()
  }).optional(),
  features: z.array(z.string()).optional().describe('Service features')
});

export type LogisticsServiceDetail = z.infer<typeof LogisticsServiceDetailSchema>;

// Logistics Services Response
export const LogisticsServicesResponseSchema = z.object({
  serviceType: z.string(),
  locationCode: z.string(),
  services: z.array(LogisticsServiceDetailSchema)
});

export type LogisticsServicesResponse = z.infer<typeof LogisticsServicesResponseSchema>;

// API Configuration
export interface SFExpressConfig {
  apiUrl: z.string().url().describe('SF Express API base URL');
  partnerID: z.string().describe('Partner ID');
  requestID: z.string().describe('Request ID');
  checkWord: z.string().describe('Check word for authentication');
  timeout: z.number().positive().default(30000).describe('Request timeout in milliseconds');
}

// Error Types
export class SFExpressError extends Error {
  constructor(
    message: string,
    public errorCode?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'SFExpressError';
  }
}

export type SFExpressErrorType = 
  | 'AUTHENTICATION_ERROR'
  | 'VALIDATION_ERROR'
  | 'NETWORK_ERROR'
  | 'SERVICE_ERROR'
  | 'TIMEOUT_ERROR';