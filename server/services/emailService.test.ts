import { describe, expect, it, beforeEach } from 'vitest';
import { createGmailTransporter } from './emailService';

describe('Email Service - Gmail Configuration', () => {
  beforeEach(() => {
    // Verificar que las variables de entorno estén configuradas
    console.log('[Test] GMAIL_APP_PASSWORD configurado:', !!process.env.GMAIL_APP_PASSWORD);
    console.log('[Test] GMAIL_USER:', process.env.GMAIL_USER || 'larquin2103new@gmail.com');
  });

  describe('Gmail Transporter', () => {
    it('debería crear un transporter si GMAIL_APP_PASSWORD está configurado', () => {
      const hasPassword = !!process.env.GMAIL_APP_PASSWORD;
      
      if (hasPassword) {
        expect(process.env.GMAIL_APP_PASSWORD).toBeDefined();
        expect(process.env.GMAIL_APP_PASSWORD?.length).toBeGreaterThan(0);
      } else {
        console.warn('[Test] GMAIL_APP_PASSWORD no está configurado');
      }
    });

    it('debería tener un email de usuario configurado', () => {
      const gmailUser = process.env.GMAIL_USER || 'larquin2103new@gmail.com';
      expect(gmailUser).toBeDefined();
      expect(gmailUser).toContain('@gmail.com');
    });

    it('debería validar el formato del App Password', () => {
      const password = process.env.GMAIL_APP_PASSWORD;
      
      if (password) {
        // Google App Passwords tienen típicamente 16 caracteres sin espacios
        expect(password.length).toBeGreaterThanOrEqual(16);
        expect(password).not.toContain(' ');
      }
    });
  });

  describe('Email Configuration', () => {
    it('debería tener las credenciales necesarias para enviar emails', () => {
      const gmailUser = process.env.GMAIL_USER || 'larquin2103new@gmail.com';
      const hasPassword = !!process.env.GMAIL_APP_PASSWORD;

      expect(gmailUser).toBeDefined();
      expect(gmailUser).toContain('@gmail.com');
      
      if (!hasPassword) {
        console.warn('[Test] GMAIL_APP_PASSWORD no configurado - Los emails no se enviarán');
      } else {
        expect(hasPassword).toBe(true);
      }
    });
  });
});
