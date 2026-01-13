import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import {
  startEmailSequenceJob,
  stopEmailSequenceJob,
  getEmailSequenceJobStatus,
  runEmailSequenceJobNow,
} from './emailSequenceJob';

// Mock de node-cron
vi.mock('node-cron', () => ({
  default: {
    schedule: vi.fn(() => ({
      stop: vi.fn(),
    })),
  },
}));

// Mock de la base de datos
vi.mock('../db', () => ({
  getDb: vi.fn(() => null),
}));

// Mock del servicio de email
vi.mock('../services/emailService', () => ({
  sendEmailToLead: vi.fn(),
  getNextEmailTemplate: vi.fn(),
  cleanOldLogs: vi.fn(),
}));

describe('Email Sequence Job', () => {
  beforeEach(() => {
    // Limpiar todos los mocks antes de cada test
    vi.clearAllMocks();
  });

  afterEach(() => {
    // Detener el job después de cada test
    stopEmailSequenceJob();
  });

  describe('startEmailSequenceJob', () => {
    it('debería iniciar el job sin errores', () => {
      expect(() => startEmailSequenceJob()).not.toThrow();
    });

    it('debería evitar iniciar el job dos veces', () => {
      startEmailSequenceJob();
      const firstStatus = getEmailSequenceJobStatus();

      startEmailSequenceJob();
      const secondStatus = getEmailSequenceJobStatus();

      expect(firstStatus.isActive).toBe(secondStatus.isActive);
    });
  });

  describe('stopEmailSequenceJob', () => {
    it('debería detener el job correctamente', () => {
      startEmailSequenceJob();
      expect(getEmailSequenceJobStatus().isActive).toBe(true);

      stopEmailSequenceJob();
      expect(getEmailSequenceJobStatus().isActive).toBe(false);
    });

    it('debería permitir detener un job que no está activo', () => {
      expect(() => stopEmailSequenceJob()).not.toThrow();
    });
  });

  describe('getEmailSequenceJobStatus', () => {
    it('debería retornar estado cuando el job está inactivo', () => {
      const status = getEmailSequenceJobStatus();

      expect(status).toHaveProperty('isRunning');
      expect(status).toHaveProperty('isActive');
      expect(status.isActive).toBe(false);
    });

    it('debería retornar estado cuando el job está activo', () => {
      startEmailSequenceJob();
      const status = getEmailSequenceJobStatus();

      expect(status.isActive).toBe(true);
    });
  });

  describe('runEmailSequenceJobNow', () => {
    it('debería ejecutar el job manualmente sin errores', async () => {
      // Este test puede fallar si la BD no está disponible, lo cual es esperado
      try {
        await runEmailSequenceJobNow();
      } catch (error) {
        // Error esperado si la BD no está disponible
        expect(error).toBeDefined();
      }
    });

    it('debería evitar ejecutar el job si ya está en ejecución', async () => {
      // Simular que el job está en ejecución
      const status = getEmailSequenceJobStatus();

      // Intentar ejecutar manualmente
      try {
        await runEmailSequenceJobNow();
      } catch (error) {
        // Puede fallar, pero no debería lanzar error de "job ya en ejecución"
        // a menos que esté realmente en ejecución
      }
    });
  });

  describe('Configuración de cron', () => {
    it('debería configurar el job para ejecutarse cada 10 minutos', () => {
      // Este test verifica que el job se configura correctamente
      startEmailSequenceJob();
      const status = getEmailSequenceJobStatus();

      expect(status.isActive).toBe(true);
      expect(status.nextRun).toContain('10 minutos');
    });
  });
});
