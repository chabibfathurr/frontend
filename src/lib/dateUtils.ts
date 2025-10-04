export function formatIndonesianDate(date: string | number | Date | undefined): string {
  if (!date) return "-";
  
  const d = new Date(date);
  if (isNaN(d.getTime())) return String(date);
  
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Jakarta'
  };
  
  return d.toLocaleDateString('id-ID', options);
}

export function formatIndonesianPrice(price: number | string | undefined): string {
  if (!price) return "-";
  
  // Convert to number if it's a string
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  
  if (isNaN(numPrice)) return String(price);
  
  return `Rp ${numPrice.toLocaleString('id-ID')}`;
}

export function formatIndonesianTime(time: string | number | Date | undefined): string {
  if (!time) return "-";
  
  const d = new Date(time);
  if (isNaN(d.getTime())) return String(time);
  
  const hours = d.getHours();
  const minutes = d.getMinutes();
  
  return `Jam ${hours}:${minutes.toString().padStart(2, '0')}`;
}

export function formatFileSize(bytes: number | undefined): string {
  if (!bytes || bytes === 0) return "0 B";
  
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getFileExtension(mimeType: string | undefined): string {
  if (!mimeType) return "";
  
  const mimeToExt: { [key: string]: string } = {
    'image/jpeg': 'JPEG',
    'image/jpg': 'JPG',
    'image/png': 'PNG',
    'image/gif': 'GIF',
    'image/webp': 'WEBP',
    'image/svg+xml': 'SVG',
    'application/pdf': 'PDF',
    'application/msword': 'DOC',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
    'application/vnd.ms-excel': 'XLS',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
    'text/plain': 'TXT',
    'text/csv': 'CSV',
    'application/zip': 'ZIP',
    'application/x-rar-compressed': 'RAR',
  };
  
  return mimeToExt[mimeType] || mimeType.split('/')[1]?.toUpperCase() || 'FILE';
}
