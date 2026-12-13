import type { DeliveryLocation } from '@/types';

export const LOCATIONS: DeliveryLocation[] = [
  { id: 'blr-kor', area: 'Koramangala 5th Block', city: 'Bengaluru', pincode: '560095', eta: 9 },
  { id: 'blr-ind', area: 'Indiranagar', city: 'Bengaluru', pincode: '560038', eta: 10 },
  { id: 'blr-hsr', area: 'HSR Layout Sector 2', city: 'Bengaluru', pincode: '560102', eta: 12 },
  { id: 'blr-wf', area: 'Whitefield', city: 'Bengaluru', pincode: '560066', eta: 15 },
  { id: 'mum-bnd', area: 'Bandra West', city: 'Mumbai', pincode: '400050', eta: 11 },
  { id: 'mum-pow', area: 'Powai', city: 'Mumbai', pincode: '400076', eta: 13 },
  { id: 'mum-and', area: 'Andheri East', city: 'Mumbai', pincode: '400069', eta: 14 },
  { id: 'del-hkv', area: 'Hauz Khas Village', city: 'New Delhi', pincode: '110016', eta: 10 },
  { id: 'del-cp', area: 'Connaught Place', city: 'New Delhi', pincode: '110001', eta: 8 },
  { id: 'ggn-cyb', area: 'DLF Cyber City', city: 'Gurugram', pincode: '122002', eta: 12 },
  { id: 'hyd-hit', area: 'HITEC City', city: 'Hyderabad', pincode: '500081', eta: 11 },
  { id: 'hyd-jub', area: 'Jubilee Hills', city: 'Hyderabad', pincode: '500033', eta: 13 },
  { id: 'pun-kor', area: 'Koregaon Park', city: 'Pune', pincode: '411001', eta: 12 },
  { id: 'che-adr', area: 'Adyar', city: 'Chennai', pincode: '600020', eta: 14 },
  { id: 'kol-slk', area: 'Salt Lake Sector V', city: 'Kolkata', pincode: '700091', eta: 15 },
];

export const DEFAULT_LOCATION = LOCATIONS[0];
