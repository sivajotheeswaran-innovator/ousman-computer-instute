import { INSTITUTE_DATA } from '../data/institute';

export interface WhatsAppFormPayload {
  name: string;
  phone: string;
  course: string;
  batchTime: string;
  notes?: string;
}

export function buildWhatsAppLink(payload: WhatsAppFormPayload): string {
  const messageLines = [
    `*NEW ENROLLMENT INQUIRY — ${INSTITUTE_DATA.name.toUpperCase()}*`,
    `----------------------------------------`,
    `👤 *Name:* ${payload.name.trim() || 'Not specified'}`,
    `📞 *Phone:* ${payload.phone.trim() || 'Not specified'}`,
    `📚 *Course:* ${payload.course || 'General Inquiry'}`,
    `⏰ *Preferred Batch:* ${payload.batchTime || 'Any Time'}`,
  ];

  if (payload.notes && payload.notes.trim()) {
    messageLines.push(`📝 *Message:* ${payload.notes.trim()}`);
  }

  messageLines.push(`----------------------------------------`);
  messageLines.push(`_Sent via website digital portal_`);

  const encodedMessage = encodeURIComponent(messageLines.join('\n'));
  return `https://wa.me/${INSTITUTE_DATA.rawPhone}?text=${encodedMessage}`;
}
