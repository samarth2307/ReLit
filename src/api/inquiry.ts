// src/api/inquiry.ts
export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export async function submitInquiry(payload: InquiryPayload): Promise<void> {
  // TODO: replace body with: await apiClient.post('/inquiry', payload);
  console.log('[inquiry.submitInquiry] placeholder called', payload);
}
