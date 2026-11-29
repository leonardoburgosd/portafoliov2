const EMAIL_ENDPOINT = 'https://sendmail-api-lcbc.onrender.com/send';

export interface EmailPayload {
  subject: string;
  description: string;
}

export async function sendEmail(payload: EmailPayload): Promise<void> {
  const response = await fetch(EMAIL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`No se pudo enviar el correo (HTTP ${response.status})`);
  }
}
