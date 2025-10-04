import { ReactElement } from "react";

export interface IMetricsItem {
  type: "total_saldo" | "total_nasabah" | "total_sampah" | "total_dampak";
  title: string;
  value: string;
  change: string;
  changeType: "increase" | "decrease";
  icon: string;
  isLoading: boolean;
}

export interface ILatestTransactionItem {
  uuid: string;
  card_no: string;
  name: string;
  description: string;
  time: string;
  type: "in" | "out";
  amount: number;
  isLoading: boolean;
}

export interface IDepositWasteActivity {
  uuid: string;
  card_no: string;
  name: string;
  description: string;
  time: string;
  type: "in" | "out";
  amount: number;
  isLoading: boolean;
}

export interface IDepositWasteActivityCategory {
  name: string;
  satuan: string;
  color: string;
}

export interface IDistributionWaste {
  name: string;
  value: number;
  color: string;
}

export interface INasabahGrowth {
  month: string;
  "Nasabah Baru": string;
  "Nasabah Aktif": string;
  "Total Nasabah": string;
}

export interface IAnalysTabungan {
  month: string;
  "Debit (Masuk)": number;
  "Kredit (Keluar)": number;
  "Saldo Bersih": number;
}
