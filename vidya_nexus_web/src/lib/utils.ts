export const formatPhone = (phone: string): string => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91-${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
  }
  return phone;
};

export const unformatPhone = (phone: string): string => {
  return phone.replace(/\D/g, '');
};

export const maskAadhaar = (aadhaar: string): string => {
  if (!aadhaar || aadhaar.length !== 12) return '';
  return `XXXX-XXXX-${aadhaar.slice(-4)}`;
};

export const formatAadhaar = (aadhaar: string): string => {
  if (!aadhaar) return '';
  const cleaned = aadhaar.replace(/\D/g, '');
  if (cleaned.length === 12) {
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}-${cleaned.slice(8)}`;
  }
  return aadhaar;
};

export const generateStudentId = (classValue: string, year: number): string => {
  const random = Math.floor(Math.random() * 9999) + 1;
  return `VXN-${year}-${classValue.toUpperCase()}-${String(random).padStart(4, '0')}`;
};

export const generateStaffId = (year: number): string => {
  const random = Math.floor(Math.random() * 9999) + 1;
  return `VID-S-${year}-${String(random).padStart(4, '0')}`;
};

export const generateInvoiceNo = (year: number, month: number): string => {
  const random = Math.floor(Math.random() * 9999) + 1;
  return `INV-${year}-${String(month).padStart(2, '0')}-${String(random).padStart(4, '0')}`;
};

export const calculateInvoiceTotal = (
  items: Array<{ quantity: number; unit_price: number; discount_percentage?: number }>,
  discountPercentage: number = 0
): { subtotal: number; discount: number; total: number } => {
  const subtotal = items.reduce((sum, item) => {
    const itemTotal = item.quantity * item.unit_price;
    const itemDiscount = itemTotal * ((item.discount_percentage || 0) / 100);
    return sum + (itemTotal - itemDiscount);
  }, 0);

  const discount = subtotal * (discountPercentage / 100);
  const total = subtotal - discount;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(discount * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
};

export const getInvoiceStatusColor = (status: string): string => {
  switch (status) {
    case 'paid':
      return 'bg-teal-100 text-teal-800 border-teal-200';
    case 'partial':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'pending':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'overdue':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'cancelled':
      return 'bg-gray-100 text-gray-800 border-gray-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const getPromotionActionColor = (action: string): string => {
  switch (action) {
    case 'promoted':
      return 'bg-teal-100 text-teal-800 border-teal-200';
    case 'held_back':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'probation':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'under_review':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (date: string | Date): string => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const saveDraft = (userId: string, formType: string, data: unknown): void => {
  const timestamp = Date.now();
  const key = `vidya:draft:${userId}:${formType}:${timestamp}`;
  localStorage.setItem(key, JSON.stringify({ data, timestamp }));
  localStorage.setItem(`vidya:draft:${userId}:${formType}:latest`, key);
};

export const loadDraft = (userId: string, formType: string): { data: unknown; timestamp: number } | null => {
  const latestKey = localStorage.getItem(`vidya:draft:${userId}:${formType}:latest`);
  if (!latestKey) return null;

  const draft = localStorage.getItem(latestKey);
  if (!draft) return null;

  try {
    return JSON.parse(draft);
  } catch {
    return null;
  }
};

export const clearDraft = (userId: string, formType: string): void => {
  const latestKey = localStorage.getItem(`vidya:draft:${userId}:${formType}:latest`);
  if (latestKey) {
    localStorage.removeItem(latestKey);
    localStorage.removeItem(`vidya:draft:${userId}:${formType}:latest`);
  }
};

export const compressImage = async (file: File, maxSizeMB: number = 5): Promise<File> => {
  return new Promise((resolve, reject) => {
    if (file.size <= maxSizeMB * 1024 * 1024) {
      resolve(file);
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        const maxDimension = 1920;
        if (width > height && width > maxDimension) {
          height = (height * maxDimension) / width;
          width = maxDimension;
        } else if (height > maxDimension) {
          width = (width * maxDimension) / height;
          height = maxDimension;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now(),
              });
              resolve(compressedFile);
            } else {
              reject(new Error('Image compression failed'));
            }
          },
          'image/jpeg',
          0.85
        );
      };
      img.onerror = () => reject(new Error('Image load failed'));
    };
    reader.onerror = () => reject(new Error('File read failed'));
  });
};

export const validateFileSize = (file: File, maxSizeMB: number = 5): boolean => {
  return file.size <= maxSizeMB * 1024 * 1024;
};

export const validateFileType = (file: File, allowedTypes: string[]): boolean => {
  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  return fileExtension ? allowedTypes.includes(`.${fileExtension}`) : false;
};

export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const downloadCSV = (data: unknown[], filename: string): void => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0] as object);
  const csvContent = [
    headers.join(','),
    ...data.map((row) =>
      headers.map((header) => {
        const value = (row as Record<string, unknown>)[header];
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
      }).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateQRCodeURL = (data: string): string => {
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(data)}`;
};

export const classNames = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};
