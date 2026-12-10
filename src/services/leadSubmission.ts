import { GOOGLE_APPS_SCRIPT_URL } from '../config/leadConfig';
import { trackLeadConversion } from '../utils/analytics';
import { EnquiryType } from '../utils/validation';

export interface LeadSubmissionPayload {
  name: string;
  mobile: string;
  email?: string;
  enquiryType: EnquiryType;
  source: string;
}

export type LeadSubmissionResultStatus =
  | 'confirmed'
  | 'duplicate'
  | 'unconfigured'
  | 'error';

export interface LeadSubmissionResult {
  status: LeadSubmissionResultStatus;
  message: string;
}

const RECENT_SUBMIT_KEY = 'presidence_one_recent_submissions';
export const ENQUIRY_SUBMITTED_SESSION_KEY = 'presidence_one_enquiry_submitted';
const CLIENT_DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
let isRequestInFlight = false;
let inFlightFingerprint: string | null = null;

export function hasConfirmedEnquiryInSession(): boolean {
  try {
    return sessionStorage.getItem(ENQUIRY_SUBMITTED_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function isClientDuplicate(fingerprint: string): boolean {
  try {
    const raw = sessionStorage.getItem(RECENT_SUBMIT_KEY);
    if (!raw) return false;
    const records: Record<string, number> = JSON.parse(raw);
    const ts = records[fingerprint];
    if (!ts) return false;
    return Date.now() - ts < CLIENT_DUPLICATE_WINDOW_MS;
  } catch {
    return false;
  }
}

function recordClientSubmission(fingerprint: string): void {
  try {
    const raw = sessionStorage.getItem(RECENT_SUBMIT_KEY);
    const records: Record<string, number> = raw ? JSON.parse(raw) : {};
    records[fingerprint] = Date.now();
    sessionStorage.setItem(RECENT_SUBMIT_KEY, JSON.stringify(records));
    sessionStorage.setItem(ENQUIRY_SUBMITTED_SESSION_KEY, 'true');
  } catch {
    // Ignore storage errors
  }
}

export async function submitLead(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  const cleanName = payload.name.trim();
  const cleanMobile = payload.mobile.trim();
  const cleanEmail = (payload.email || '').trim();
  const fingerprint = `${cleanMobile}::${payload.enquiryType}`;

  if (isRequestInFlight) {
    return {
      status: 'error',
      message: 'Your enquiry is currently being submitted. Please wait a moment.',
    };
  }

  if (inFlightFingerprint === fingerprint || isClientDuplicate(fingerprint)) {
    return {
      status: 'duplicate',
      message: 'Your enquiry has already been received.',
    };
  }

  if (!GOOGLE_APPS_SCRIPT_URL) {
    return {
      status: 'unconfigured',
      message:
        'Lead capture endpoint is not configured yet. Please try again later or call the consultant number in the footer.',
    };
  }

  isRequestInFlight = true;
  inFlightFingerprint = fingerprint;

  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        name: cleanName,
        mobile: cleanMobile,
        email: cleanEmail,
        enquiryType: payload.enquiryType,
        source: payload.source,
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
      }),
      redirect: 'follow',
    });

    if (!response.ok) {
      return {
        status: 'error',
        message:
          'We could not confirm saving your enquiry right now. Please try again.',
      };
    }

    let data: { success?: boolean; status?: string; message?: string } = {};
    try {
      data = await response.json();
    } catch {
      return {
        status: 'error',
        message:
          'Unexpected response from the server. Saving could not be verified—please try again.',
      };
    }

    const isSuccess = data.success === true || data.status === 'success';
    const isDuplicate = data.status === 'duplicate';

    if (isSuccess || isDuplicate) {
      recordClientSubmission(fingerprint);
      trackLeadConversion({
        enquiryType: payload.enquiryType,
        source: payload.source,
      });

      return {
        status: isDuplicate ? 'duplicate' : 'confirmed',
        message: 'Your enquiry has been received successfully.',
      };
    }

    return {
      status: 'error',
      message:
        data.message ||
        'We could not save your enquiry right now. Please check your details and try again.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Network error while saving your enquiry. Please check your connection and try again.',
    };
  } finally {
    isRequestInFlight = false;
    inFlightFingerprint = null;
  }
}
