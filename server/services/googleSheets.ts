import { google } from 'googleapis';
import { ENV } from '../_core/env';

const sheets = google.sheets('v4');
const gmail = google.gmail('v1');

// Crear cliente de Google con credenciales
function getGoogleAuth() {
  const auth = new google.auth.OAuth2(
    ENV.googleClientId,
    ENV.googleClientSecret,
    'http://localhost:3000/api/oauth/callback'
  );

  return auth;
}

/**
 * Agregar un nuevo lead a Google Sheets
 */
export async function addLeadToGoogleSheets(
  email: string,
  name?: string
): Promise<string> {
  try {
    const auth = getGoogleAuth();
    
    const response = await sheets.spreadsheets.values.append({
      auth,
      spreadsheetId: ENV.googleSheetsId,
      range: 'Sheet1!A:E',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [
            email,
            name || '',
            new Date().toISOString(),
            'Capturado',
            ''
          ]
        ]
      }
    });

    return response.data.updates?.updatedRows?.toString() || '0';
  } catch (error) {
    console.error('[Google Sheets] Error adding lead:', error);
    throw error;
  }
}

/**
 * Obtener todos los leads de Google Sheets
 */
export async function getLeadsFromGoogleSheets() {
  try {
    const auth = getGoogleAuth();
    
    const response = await sheets.spreadsheets.values.get({
      auth,
      spreadsheetId: ENV.googleSheetsId,
      range: 'Sheet1!A:E'
    });

    const rows = response.data.values || [];
    
    // Saltar encabezado y mapear datos
    return rows.slice(1).map((row: any) => ({
      email: row[0],
      name: row[1],
      captureDate: row[2],
      status: row[3],
      lastEmailSent: row[4]
    }));
  } catch (error) {
    console.error('[Google Sheets] Error getting leads:', error);
    throw error;
  }
}

/**
 * Actualizar estado de un lead en Google Sheets
 */
export async function updateLeadStatusInGoogleSheets(
  email: string,
  status: string,
  lastEmailSent?: string
): Promise<void> {
  try {
    const auth = getGoogleAuth();
    
    // Primero obtener todas las filas para encontrar la del email
    const response = await sheets.spreadsheets.values.get({
      auth,
      spreadsheetId: ENV.googleSheetsId,
      range: 'Sheet1!A:E'
    });

    const rows = response.data.values || [];
    const rowIndex = rows.findIndex((row: any) => row[0] === email);

    if (rowIndex === -1) {
      throw new Error(`Lead with email ${email} not found`);
    }

    // Actualizar la fila
    await sheets.spreadsheets.values.update({
      auth,
      spreadsheetId: ENV.googleSheetsId,
      range: `Sheet1!D${rowIndex + 1}:E${rowIndex + 1}`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[status, lastEmailSent || '']]
      }
    });
  } catch (error) {
    console.error('[Google Sheets] Error updating lead status:', error);
    throw error;
  }
}

/**
 * Enviar correo desde Gmail
 */
export async function sendEmailViaGmail(
  to: string,
  subject: string,
  body: string,
  fromEmail: string
): Promise<string> {
  try {
    const auth = getGoogleAuth();
    
    // Crear mensaje en formato RFC 2822
    const message = [
      `From: ${fromEmail}`,
      `To: ${to}`,
      `Subject: ${subject}`,
      'Content-Type: text/html; charset=utf-8',
      '',
      body
    ].join('\n');

    const encodedMessage = Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const response = await gmail.users.messages.send({
      auth,
      userId: 'me',
      requestBody: {
        raw: encodedMessage
      }
    });

    return response.data.id || '';
  } catch (error) {
    console.error('[Gmail] Error sending email:', error);
    throw error;
  }
}

/**
 * Obtener información del usuario de Gmail
 */
export async function getGmailUserProfile() {
  try {
    const auth = getGoogleAuth();
    
    const response = await gmail.users.getProfile({
      auth,
      userId: 'me'
    });

    return response.data;
  } catch (error) {
    console.error('[Gmail] Error getting profile:', error);
    throw error;
  }
}
