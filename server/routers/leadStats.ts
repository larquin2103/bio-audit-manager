import { router, publicProcedure } from '../_core/trpc';
import { getDb } from '../db';
import { leads } from '../../drizzle/schema';
import { eq, count, sql } from 'drizzle-orm';

/**
 * Router para obtener estadísticas y métricas de leads
 */

export const leadStatsRouter = router({
  /**
   * Obtener estadísticas generales de leads
   */
  getOverview: publicProcedure.query(async () => {
    try {
      const db = await getDb();
      if (!db) {
        return {
          success: false,
          error: 'Base de datos no disponible',
        };
      }

      // Obtener total de leads
      const allLeads = await db.select().from(leads);
      const totalLeads = allLeads.length;

      // Contar leads por origen
      const leadsBySource = allLeads.reduce(
        (acc, lead) => {
          const source = lead.source || 'website';
          acc[source] = (acc[source] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );

      // Contar leads que han recibido emails
      const leadsWithEmails = allLeads.filter((lead) => lead.lastEmailSentAt).length;

      // Calcular tasa de conversión (leads que completaron la secuencia)
      const completedSequence = allLeads.filter(
        (lead) => lead.lastEmailTemplate === 'email-5'
      ).length;

      // Leads capturados en los últimos 7 días
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const recentLeads = allLeads.filter((lead) => lead.createdAt >= sevenDaysAgo).length;

      return {
        success: true,
        data: {
          totalLeads,
          leadsBySource,
          leadsWithEmails,
          emailOpenRate: totalLeads > 0 ? Math.round((leadsWithEmails / totalLeads) * 100) : 0,
          completedSequence,
          conversionRate:
            totalLeads > 0 ? Math.round((completedSequence / totalLeads) * 100) : 0,
          recentLeads,
        },
      };
    } catch (error) {
      console.error('[Lead Stats] Error obteniendo overview:', error);
      return {
        success: false,
        error: 'Error obteniendo estadísticas',
      };
    }
  }),

  /**
   * Obtener lista de todos los leads con filtros
   */
  getList: publicProcedure
    .input((val: unknown) => {
      const input = val as { source?: string; limit?: number; offset?: number };
      return {
        source: input.source,
        limit: input.limit || 50,
        offset: input.offset || 0,
      };
    })
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          return {
            success: false,
            error: 'Base de datos no disponible',
          };
        }

        let allLeads = await db.select().from(leads);

        // Filtrar por origen si se especifica
        if (input.source && input.source !== 'all') {
          allLeads = allLeads.filter((lead) => lead.source === input.source);
        }

        // Ordenar por fecha de creación (más recientes primero)
        allLeads.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

        // Aplicar paginación
        const total = allLeads.length;
        const paginatedLeads = allLeads.slice(input.offset, input.offset + input.limit);

        return {
          success: true,
          data: {
            leads: paginatedLeads,
            total,
            page: Math.floor(input.offset / input.limit) + 1,
            pageSize: input.limit,
            totalPages: Math.ceil(total / input.limit),
          },
        };
      } catch (error) {
        console.error('[Lead Stats] Error obteniendo lista:', error);
        return {
          success: false,
          error: 'Error obteniendo lista de leads',
        };
      }
    }),

  /**
   * Obtener detalles de un lead específico
   */
  getDetail: publicProcedure
    .input((val: unknown) => {
      const input = val as { leadId: number };
      return input;
    })
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          return {
            success: false,
            error: 'Base de datos no disponible',
          };
        }

        const lead = await db.select().from(leads).where(eq(leads.id, input.leadId)).limit(1);

        if (lead.length === 0) {
          return {
            success: false,
            error: 'Lead no encontrado',
          };
        }

        const leadData = lead[0];

        // Calcular días desde captura
        const now = new Date();
        const daysSinceCapture = Math.floor(
          (now.getTime() - leadData.createdAt.getTime()) / (1000 * 60 * 60 * 24)
        );

        // Determinar estado en la secuencia
        let sequenceStatus = 'Pendiente';
        if (leadData.lastEmailTemplate === 'email-1') sequenceStatus = 'Email 1 enviado';
        else if (leadData.lastEmailTemplate === 'email-2') sequenceStatus = 'Email 2 enviado';
        else if (leadData.lastEmailTemplate === 'email-3') sequenceStatus = 'Email 3 enviado';
        else if (leadData.lastEmailTemplate === 'email-4') sequenceStatus = 'Email 4 enviado';
        else if (leadData.lastEmailTemplate === 'email-5') sequenceStatus = 'Secuencia completada';

        return {
          success: true,
          data: {
            ...leadData,
            daysSinceCapture,
            sequenceStatus,
          },
        };
      } catch (error) {
        console.error('[Lead Stats] Error obteniendo detalle:', error);
        return {
          success: false,
          error: 'Error obteniendo detalle del lead',
        };
      }
    }),

  /**
   * Obtener estadísticas por origen
   */
  getBySource: publicProcedure.query(async () => {
    try {
      const db = await getDb();
      if (!db) {
        return {
          success: false,
          error: 'Base de datos no disponible',
        };
      }

      const allLeads = await db.select().from(leads);

      const statsBySource = allLeads.reduce(
        (acc, lead) => {
          const source = lead.source || 'website';
          if (!acc[source]) {
            acc[source] = {
              total: 0,
              withEmails: 0,
              completed: 0,
            };
          }
          acc[source].total++;
          if (lead.lastEmailSentAt) acc[source].withEmails++;
          if (lead.lastEmailTemplate === 'email-5') acc[source].completed++;
          return acc;
        },
        {} as Record<
          string,
          {
            total: number;
            withEmails: number;
            completed: number;
          }
        >
      );

      // Convertir a array para facilitar visualización
      const sourceStats = Object.entries(statsBySource).map(([source, stats]) => ({
        source,
        ...stats,
        emailRate: stats.total > 0 ? Math.round((stats.withEmails / stats.total) * 100) : 0,
        completionRate: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0,
      }));

      return {
        success: true,
        data: sourceStats,
      };
    } catch (error) {
      console.error('[Lead Stats] Error obteniendo stats por origen:', error);
      return {
        success: false,
        error: 'Error obteniendo estadísticas por origen',
      };
    }
  }),
});
