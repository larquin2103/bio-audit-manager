import { z } from 'zod';
import { publicProcedure, router } from '../_core/trpc';
import { createLead, getLead, getAllLeads } from '../db';
import { addLeadToGoogleSheets, updateLeadStatusInGoogleSheets } from '../services/googleSheets';

export const leadsRouter = router({
  /**
   * Capturar un nuevo lead desde el formulario de email
   */
  captureLead: publicProcedure
    .input(
      z.object({
        email: z.string().email('Email inválido'),
        name: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Verificar si el lead ya existe
        const existingLead = await getLead(input.email);
        if (existingLead) {
          return {
            success: false,
            message: 'Este email ya ha sido capturado',
            leadId: existingLead.id,
          };
        }

        // Crear lead en la base de datos
        await createLead({
          email: input.email,
          name: input.name,
          source: 'website',
        });

        // Agregar a Google Sheets
        try {
          await addLeadToGoogleSheets(input.email, input.name);
        } catch (sheetsError) {
          console.error('Error adding to Google Sheets:', sheetsError);
          // Continuar aunque falle Google Sheets
        }

        return {
          success: true,
          message: 'Email capturado exitosamente',
        };
      } catch (error) {
        console.error('Error capturing lead:', error);
        throw error;
      }
    }),

  /**
   * Obtener todos los leads (solo para admin)
   */
  getAllLeads: publicProcedure.query(async () => {
    try {
      const leads = await getAllLeads();
      const leadsList = leads || [];
      return {
        success: true,
        data: leadsList,
        count: leadsList.length,
      };
    } catch (error) {
      console.error('Error getting leads:', error);
      throw error;
    }
  }),

  /**
   * Obtener un lead específico por email
   */
  getLead: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .query(async ({ input }) => {
      try {
        const lead = await getLead(input.email);
        if (!lead) {
          return {
            success: false,
            message: 'Lead no encontrado',
            data: null,
          };
        }

        return {
          success: true,
          data: lead,
        };
      } catch (error) {
        console.error('Error getting lead:', error);
        throw error;
      }
    }),

  /**
   * Actualizar estado de un lead en Google Sheets
   */
  updateLeadStatus: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        status: z.string(),
        lastEmailSent: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await updateLeadStatusInGoogleSheets(
          input.email,
          input.status,
          input.lastEmailSent
        );

        return {
          success: true,
          message: 'Estado actualizado exitosamente',
        };
      } catch (error) {
        console.error('Error updating lead status:', error);
        throw error;
      }
    }),
});
