import nodemailer from 'nodemailer';
import { getDb } from '../db';
import { emailSequences } from '../config/emailSequences';
import type { EmailTemplate } from '../config/emailSequences';

/**
 * Servicio para enviar emails usando Gmail
 * Utiliza la cuenta de Gmail configurada en las variables de entorno
 */

interface EmailLog {
  leadEmail: string;
  templateId: string;
  sentAt: Date;
  status: 'sent' | 'failed';
  error?: string;
}

const emailLogs: EmailLog[] = [];

/**
 * Crear transportador de Gmail
 * Utiliza credenciales de App Password de Gmail
 */
function createGmailTransporter() {
  const gmailUser = process.env.GMAIL_USER || 'larquin2103new@gmail.com';
  const gmailPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailPassword) {
    console.warn('[Email Service] GMAIL_APP_PASSWORD no configurado. Los emails no se enviarán.');
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: gmailPassword,
    },
  });
}

/**
 * Enviar un email de la secuencia a un lead
 */
export async function sendEmailToLead(
  leadEmail: string,
  leadName: string | null,
  template: EmailTemplate
): Promise<{ success: boolean; error?: string }> {
  try {
    const transporter = createGmailTransporter();

    if (!transporter) {
      return {
        success: false,
        error: 'Gmail transporter no configurado',
      };
    }

    const mailOptions = {
      from: process.env.GMAIL_USER || 'larquin2103new@gmail.com',
      to: leadEmail,
      subject: template.subject,
      html: template.htmlContent,
      replyTo: process.env.GMAIL_USER || 'larquin2103new@gmail.com',
    };

    const info = await transporter.sendMail(mailOptions);

    // Registrar en logs
    emailLogs.push({
      leadEmail,
      templateId: template.id,
      sentAt: new Date(),
      status: 'sent',
    });

    console.log(`[Email Service] Email enviado a ${leadEmail} - Template: ${template.id}`);

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';

    emailLogs.push({
      leadEmail,
      templateId: template.id,
      sentAt: new Date(),
      status: 'failed',
      error: errorMessage,
    });

    console.error(`[Email Service] Error enviando email a ${leadEmail}:`, errorMessage);

    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Obtener el siguiente email a enviar para un lead
 * Basado en la hora de captura y el delay configurado
 */
export function getNextEmailTemplate(
  leadCreatedAt: Date,
  lastEmailSentAt: Date | null
): EmailTemplate | null {
  const now = new Date();
  const timeSinceCreation = now.getTime() - leadCreatedAt.getTime();

  for (const template of emailSequences) {
    const delayMs = template.delayHours * 60 * 60 * 1000;

    // Si el email ya fue enviado, continuar
    if (lastEmailSentAt) {
      const timeSinceLastEmail = now.getTime() - lastEmailSentAt.getTime();
      if (timeSinceLastEmail < delayMs) {
        continue;
      }
    }

    // Si ha pasado el tiempo de delay, este es el siguiente email
    if (timeSinceCreation >= delayMs) {
      return template;
    }
  }

  return null;
}

/**
 * Obtener logs de emails enviados
 */
export function getEmailLogs(): EmailLog[] {
  return [...emailLogs];
}

/**
 * Limpiar logs antiguos (más de 30 días)
 */
export function cleanOldLogs(): void {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const initialLength = emailLogs.length;
  const filtered = emailLogs.filter((log) => log.sentAt > thirtyDaysAgo);

  if (filtered.length < initialLength) {
    emailLogs.splice(0, emailLogs.length, ...filtered);
    console.log(`[Email Service] Limpiados ${initialLength - filtered.length} logs antiguos`);
  }
}

/**
 * Enviar secuencia completa a un lead
 * Útil para testing
 */
export async function sendCompleteSequenceToLead(
  leadEmail: string,
  leadName: string | null
): Promise<{ success: boolean; results: Array<{ templateId: string; sent: boolean }> }> {
  const results = [];

  for (const template of emailSequences) {
    const result = await sendEmailToLead(leadEmail, leadName, template);
    results.push({
      templateId: template.id,
      sent: result.success,
    });

    // Pequeño delay entre emails para evitar rate limiting
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  return {
    success: results.every((r) => r.sent),
    results,
  };
}
