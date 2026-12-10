export type EnquiryType =
  | 'Price Details'
  | 'Floor Plan'
  | 'Site Visit'
  | 'Request Call Back'
  | 'Project Details'
  | 'General Enquiry';

export const ENQUIRY_TYPE_OPTIONS: EnquiryType[] = [
  'Price Details',
  'Floor Plan',
  'Site Visit',
  'Request Call Back',
  'Project Details',
  'General Enquiry',
];

export function validateFullName(name: string): string | undefined {
  const trimmed = name.trim();
  if (!trimmed) {
    return 'Full name is required.';
  }
  if (trimmed.length < 2) {
    return 'Please enter at least 2 characters for your full name.';
  }
  return undefined;
}

export function validateIndianMobile(input: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const cleaned = input.replace(/[\s\-()]/g, '');
  if (!cleaned) {
    return {
      valid: false,
      normalized: '',
      error: 'Mobile number is required.',
    };
  }

  let digits = cleaned;
  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      normalized: digits,
      error: 'Enter a valid 10-digit Indian mobile number (starting with 6–9).',
    };
  }

  return { valid: true, normalized: digits };
}

export function validateOptionalEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) return undefined;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Please enter a valid email address or leave it blank.';
  }
  return undefined;
}
