import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneNumber(input: string): string {
  const cleaned = input.replace(/[\s\-()]/g, "");

  let formatted: string;

  if (cleaned.startsWith("+62")) {
    formatted = cleaned;
  } else if (cleaned.startsWith("62")) {
    formatted = `+${cleaned}`;
  } else if (cleaned.startsWith("0")) {
    formatted = `+62${cleaned.slice(1)}`;
  } else if (cleaned.match(/^8[1-9][0-9]{7,10}$/)) {
    // Valid mobile format but missing code
    formatted = `+62${cleaned}`;
  } else {
    throw new Error("Invalid phone number format");
  }

  return formatted;
}

export function formatPhoneNumberOrUsername(input: string): string {
  if (!input) {
    throw new Error("Input cannot be empty");
  }

  const cleaned = input.replace(/[\s\-()]/g, "");

  // If it's numeric → treat as phone number
  if (/^\+?\d+$/.test(cleaned)) {
    if (cleaned.startsWith("+62")) {
      return cleaned;
    } else if (cleaned.startsWith("62")) {
      return `+${cleaned}`;
    } else if (cleaned.startsWith("0")) {
      return `+62${cleaned.slice(1)}`;
    } else if (cleaned.match(/^8[1-9][0-9]{7,10}$/)) {
      return `+62${cleaned}`;
    } else {
      throw new Error("Invalid phone number format");
    }
  }

  // Otherwise, just return as username (non-phone string)
  return input.trim();
}

export function getInitials(label: string | undefined): string {
  if (label) {
    return label
      .split(/\s+/) // split by spaces
      .filter((word) => /^[A-Za-z]/.test(word)) // keep only words starting with letters
      .slice(0, 2) // get first two valid words
      .map((word) => word[0].toUpperCase()) // take first letter, uppercase
      .join("");
  }

  return "-";
}

export function formatRupiah(value: number, withSymbol = true): string {
  const formatted = value.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });

  return withSymbol ? formatted : formatted.replace("Rp", "").trim();
}

export function formatDateTime(dateString: string) {
  const date = new Date(dateString);

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  };

  const formatter = new Intl.DateTimeFormat("id-ID", options);
  const formatted = formatter.format(date).replace(",", " •").replace(".", ":");

  return formatted;
}
