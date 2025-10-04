// Status badge utility functions
import React from 'react';

export const getStatusLabel = (status: string | number | undefined): string => {
  const statusStr = String(status || '').toLowerCase();
  
  // Handle different status formats
  if (statusStr === 'active' || statusStr === '1') return 'Active';
  if (statusStr === 'inactive' || statusStr === '0') return 'Inactive';
  if (statusStr === 'pending' || statusStr === '5') return 'Pending';
  if (statusStr === 'complete' || statusStr === 'completed' || statusStr === '4') return 'Complete';
  if (statusStr === 'reject' || statusStr === 'rejected' || statusStr === '2') return 'Reject';
  if (statusStr === 'waiting payment' || statusStr === '1') return 'Waiting Payment';
  if (statusStr === 'not active' || statusStr === '0') return 'Not Active';
  
  // Default to original status if no match
  return String(status || 'Unknown');
};

export const getStatusBadgeClass = (status: string | number | undefined): string => {
  const statusStr = String(status || '').toLowerCase();
  
  // Handle different status formats
  if (statusStr === 'active' || statusStr === '1') return 'bg-green-100 text-green-800';
  if (statusStr === 'inactive' || statusStr === '0') return 'bg-gray-100 text-gray-800';
  if (statusStr === 'pending' || statusStr === '5') return 'bg-blue-100 text-blue-800';
  if (statusStr === 'complete' || statusStr === 'completed' || statusStr === '4') return 'bg-green-100 text-green-800';
  if (statusStr === 'reject' || statusStr === 'rejected' || statusStr === '2') return 'bg-red-100 text-red-800';
  if (statusStr === 'waiting payment' || statusStr === '1') return 'bg-yellow-100 text-yellow-800';
  if (statusStr === 'not active' || statusStr === '0') return 'bg-gray-100 text-gray-800';
  
  // Default to gray for unknown status
  return 'bg-gray-100 text-gray-800';
};

export const StatusBadge: React.FC<{ status: string | number | undefined }> = ({ status }) => {
  const label = getStatusLabel(status);
  const badgeClass = getStatusBadgeClass(status);
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}>
      {label}
    </span>
  );
};
