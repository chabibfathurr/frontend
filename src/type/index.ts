export interface IGlobalResponse {
  success: boolean;
  statusCode: "0000" | "0001";
  message: string;
  data: any;
}

export * from './Banksampah';
export * from './Items';
export * from './Announcement';
export * from './Tabungan';
export * from './Address';
export * from './File';
export * from './Provinsi';
export * from './Kota';
export * from './Kecamatan';
export * from './Kelurahan';
export * from './Transaksi';
export * from './ItemsMaster';
export * from './ItemsImpact';
export * from './ItemsFactor';
export * from './UserRole';
export * from './UserPermission';