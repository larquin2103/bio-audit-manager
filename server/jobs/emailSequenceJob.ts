import cron from 'node-cron';
import { getDb } from '../db';
import { sendEmailToLead, getNextEmailTemplate, cleanOldLogs } from '../services/emailService';
import { leads } from '../../drizzle/schema';
import { eq, isNull } from 'drizzle-orm';

/**
 * Job programado para enviar secuencias de email automáticas
 * Se ejecuta cada 10 minutos para verificar si hay leads que necesitan recibir emails
 */

let jobInstance: ReturnType<typeof cron.schedule> | null = null;
let isRunning = false;

/**
 * Iniciar el job de secuencias de email
 */
export function startEmailSequenceJob(): void {
  if (jobInstance) {
    console.log('[Email Sequence Job] Job ya está en ejecución');
    return;
  }

  // Ejecutar cada 10 minutos
  jobInstance = cron.schedule('*/10 * * * *', async () => {
    if (isRunning) {
      console.log('[Email Sequence Job] Job ya está en ejecución, saltando ciclo');
      return;
    }

    isRunning = true;

    try {
      await processEmailSequences();
    } catch (error) {
      console.error('[Email Sequence Job] Error en el job:', error);
    } finally {
      isRunning = false;
    }
  });

  console.log('[Email Sequence Job] Job iniciado - Se ejecutará cada 10 minutos');
}

/**
 * Detener el job de secuencias de email
 */
export function stopEmailSequenceJob(): void {
  if (jobInstance) {
    jobInstance.stop();
    jobInstance = null;
    console.log('[Email Sequence Job] Job detenido');
  }
}

/**
 * Procesar secuencias de email para todos los leads
 */
async function processEmailSequences(): Promise<void> {
  try {
    const db = await getDb();
    if (!db) {
      console.warn('[Email Sequence Job] Base de datos no disponible');
      return;
    }

    // Obtener todos los leads que aún no han completado la secuencia
    const allLeads = await db.select().from(leads);

    if (allLeads.length === 0) {
      console.log('[Email Sequence Job] No hay leads para procesar');
      return;
    }

    console.log(`[Email Sequence Job] Procesando ${allLeads.length} leads`);

    let emailsSent = 0;
    let emailsFailed = 0;

    for (const lead of allLeads) {
      try {
        // Obtener el siguiente email a enviar
        const nextTemplate = getNextEmailTemplate(lead.createdAt, lead.lastEmailSentAt);

        if (!nextTemplate) {
          // El lead ya completó la secuencia
          continue;
        }

        // Enviar el email
        const result = await sendEmailToLead(lead.email, lead.name, nextTemplate);

        if (result.success) {
          // Actualizar el lead con la fecha del último email enviado
          await db
            .update(leads)
            .set({
              lastEmailSentAt: new Date(),
              lastEmailTemplate: nextTemplate.id,
            })
            .where(eq(leads.id, lead.id));

          emailsSent++;
          console.log(
            `[Email Sequence Job] Email enviado a ${lead.email} - Template: ${nextTemplate.id}`
          );
        } else {
          emailsFailed++;
          console.error(
            `[Email Sequence Job] Error enviando email a ${lead.email}: ${result.error}`
          );
        }

        // Pequeño delay para evitar rate limiting
        await new Promise((resolve) => setTimeout(resolve, 500));
      } catch (error) {
        emailsFailed++;
        console.error(`[Email Sequence Job] Error procesando lead ${lead.email}:`, error);
      }
    }

    console.log(
      `[Email Sequence Job] Ciclo completado - Enviados: ${emailsSent}, Fallidos: ${emailsFailed}`
    );

    // Limpiar logs antiguos
    cleanOldLogs();
  } catch (error) {
    console.error('[Email Sequence Job] Error procesando secuencias:', error);
  }
}

/**
 * Ejecutar el job manualmente (útil para testing)
 */
export async function runEmailSequenceJobNow(): Promise<void> {
  if (isRunning) {
    throw new Error('El job ya está en ejecución');
  }

  isRunning = true;

  try {
    await processEmailSequences();
  } finally {
    isRunning = false;
  }
}

/**
 * Obtener el estado del job
 */
export function getEmailSequenceJobStatus(): {
  isRunning: boolean;
  isActive: boolean;
  nextRun?: string;
} {
  return {
    isRunning,
    isActive: jobInstance !== null,
    nextRun: jobInstance ? 'Próxima ejecución en 10 minutos' : 'Job no iniciado',
  };
}
