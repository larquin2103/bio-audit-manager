import { router, publicProcedure } from '../_core/trpc';
import {
  startEmailSequenceJob,
  stopEmailSequenceJob,
  getEmailSequenceJobStatus,
  runEmailSequenceJobNow,
} from '../jobs/emailSequenceJob';

/**
 * Router para gestionar el job de secuencias de email
 * Proporciona endpoints para iniciar, detener y monitorear el job
 */

export const emailJobRouter = router({
  /**
   * Obtener el estado actual del job
   */
  getStatus: publicProcedure.query(() => {
    try {
      const status = getEmailSequenceJobStatus();
      return {
        success: true,
        data: status,
      };
    } catch (error) {
      console.error('[Email Job Router] Error obteniendo estado:', error);
      return {
        success: false,
        error: 'Error obteniendo estado del job',
      };
    }
  }),

  /**
   * Iniciar el job de secuencias de email
   */
  start: publicProcedure.mutation(() => {
    try {
      startEmailSequenceJob();
      return {
        success: true,
        message: 'Job iniciado correctamente',
      };
    } catch (error) {
      console.error('[Email Job Router] Error iniciando job:', error);
      return {
        success: false,
        error: 'Error iniciando el job',
      };
    }
  }),

  /**
   * Detener el job de secuencias de email
   */
  stop: publicProcedure.mutation(() => {
    try {
      stopEmailSequenceJob();
      return {
        success: true,
        message: 'Job detenido correctamente',
      };
    } catch (error) {
      console.error('[Email Job Router] Error deteniendo job:', error);
      return {
        success: false,
        error: 'Error deteniendo el job',
      };
    }
  }),

  /**
   * Ejecutar el job manualmente ahora
   * Útil para testing y debugging
   */
  runNow: publicProcedure.mutation(async () => {
    try {
      await runEmailSequenceJobNow();
      return {
        success: true,
        message: 'Job ejecutado correctamente',
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      console.error('[Email Job Router] Error ejecutando job:', errorMessage);
      return {
        success: false,
        error: errorMessage,
      };
    }
  }),
});
