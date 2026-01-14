/**
 * Configuración de secuencias de email automáticas
 * Define las plantillas y tiempos de envío para cada lead
 */

export interface EmailTemplate {
  id: string;
  subject: string;
  htmlContent: string;
  delayHours: number;
  order: number;
}

export const emailSequences: EmailTemplate[] = [
  {
    id: 'welcome',
    subject: '¡Bienvenida a Bio-Audit Manager! Tu Acceso Inmediato Está Listo',
    delayHours: 0,
    order: 1,
    htmlContent: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #001f3f 0%, #003d7a 100%); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: #f4d03f; margin: 0; font-size: 28px;">¡Bienvenida!</h1>
          <p style="color: #e8e8e8; margin: 10px 0 0 0;">Tu Acceso a Bio-Audit Manager Está Listo</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 40px 20px; border-radius: 0 0 8px 8px;">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">
            Hola,
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Acabas de tomar una decisión que cambiará tu relación con tu cuerpo. 
            <strong>Bio-Audit Manager</strong> no es un programa más de dieta. Es un sistema operativo 
            para tu cuerpo basado en disciplina, datos y resultados reales.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            En los próximos 7 días recibirás:
          </p>
          
          <ul style="color: #555; font-size: 15px; line-height: 1.8; margin: 15px 0;">
            <li>✓ Tu Tablero de Control Operativo</li>
            <li>✓ El Script de Cero Negociación</li>
            <li>✓ El Protocolo de Auditoría de 7 Días</li>
            <li>✓ Plantillas de Seguimiento Semanal</li>
            <li>✓ Acceso a la Comunidad Privada</li>
          </ul>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            <strong>Lo que debes hacer ahora:</strong> Revisa tu email de confirmación. 
            Dentro encontrarás tu enlace de descarga y acceso a tu dashboard personal.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://3000-iok3lcz8vytbd8biqxjhv-f88904ae.us1.manus.computer/" 
               style="background: #001f3f; color: #f4d03f; padding: 12px 30px; text-decoration: none; 
                      border-radius: 4px; font-weight: bold; display: inline-block;">
              Acceder a Mi Dashboard
            </a>
          </div>
          
          <p style="color: #888; font-size: 14px; line-height: 1.6; margin-top: 30px;">
            Si tienes alguna pregunta, responde a este email. Estoy aquí para apoyarte.
          </p>
          
          <p style="color: #888; font-size: 14px; line-height: 1.6;">
            Con disciplina operativa,<br>
            <strong>Tu Coach de Bio-Auditoría</strong>
          </p>
        </div>
      </div>
    `,
  },
  {
    id: 'day2-motivation',
    subject: 'Día 2: El Primer Paso Ya Está Hecho. Aquí Viene Lo Importante.',
    delayHours: 24,
    order: 2,
    htmlContent: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #001f3f 0%, #003d7a 100%); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: #f4d03f; margin: 0; font-size: 28px;">Día 2</h1>
          <p style="color: #e8e8e8; margin: 10px 0 0 0;">El Primer Paso Ya Está Hecho</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 40px 20px; border-radius: 0 0 8px 8px;">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">
            Hola,
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Ayer tomaste una decisión. Hoy es diferente. Hoy es donde la mayoría se rinde.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            No eres la mayoría. Eres una ejecutiva que gestiona presupuestos de millones, 
            que lidera equipos, que resuelve problemas complejos. Tu cuerpo merece la misma 
            disciplina que aplicas en tu trabajo.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            <strong>Hoy tu tarea es simple:</strong> Abre tu Tablero de Control y registra 
            tus primeros datos. No es motivación. Es disciplina operativa.
          </p>
          
          <div style="background: #fff3cd; border-left: 4px solid #f4d03f; padding: 15px; margin: 20px 0;">
            <p style="color: #333; margin: 0; font-size: 14px;">
              <strong>💡 Consejo del Día:</strong> Los datos no mienten. Cada entrada en tu 
              tablero es evidencia de tu compromiso contigo misma.
            </p>
          </div>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Mañana recibirás tu Script de Cero Negociación. Es el arma que necesitas para 
            eliminar esa voz en tu cabeza que dice "mañana empiezo".
          </p>
          
          <p style="color: #888; font-size: 14px; line-height: 1.6; margin-top: 30px;">
            Estoy contigo en esto.<br>
            <strong>Tu Coach</strong>
          </p>
        </div>
      </div>
    `,
  },
  {
    id: 'day3-script',
    subject: 'Día 3: El Script de Cero Negociación (Úsalo Cuando Dudes)',
    delayHours: 48,
    order: 3,
    htmlContent: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #001f3f 0%, #003d7a 100%); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: #f4d03f; margin: 0; font-size: 28px;">Día 3</h1>
          <p style="color: #e8e8e8; margin: 10px 0 0 0;">El Script de Cero Negociación</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 40px 20px; border-radius: 0 0 8px 8px;">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">
            Hola,
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Aquí viene lo que cambia todo. La negociación mental es tu enemigo número uno.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Cuando sientas que quieres saltarte tu protocolo, usa este script:
          </p>
          
          <div style="background: #e8f4f8; border-left: 4px solid #001f3f; padding: 20px; margin: 20px 0; border-radius: 4px;">
            <p style="color: #001f3f; margin: 0 0 10px 0; font-weight: bold;">
              "Yo no negoció conmigo misma. Soy una gerente operativa."
            </p>
            <p style="color: #333; margin: 0; font-size: 14px; line-height: 1.6;">
              Repítelo. No es motivación. Es tu identidad. Eres una ejecutiva que cumple 
              sus compromisos. Con otros y contigo misma.
            </p>
          </div>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Descarga tu Script completo en tu dashboard. Imprímelo. Ponlo donde lo veas cada mañana.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            <strong>Tu tarea hoy:</strong> Registra 3 momentos donde casi negocias contigo misma. 
            Luego usa el script. Documenta el resultado.
          </p>
          
          <p style="color: #888; font-size: 14px; line-height: 1.6; margin-top: 30px;">
            Esto es lo que separa a las que logran resultados de las que no.<br>
            <strong>Tu Coach</strong>
          </p>
        </div>
      </div>
    `,
  },
  {
    id: 'day5-progress',
    subject: 'Día 5: Mitad del Camino. Mira Cómo Ha Cambiado Tu Energía',
    delayHours: 96,
    order: 4,
    htmlContent: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #001f3f 0%, #003d7a 100%); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: #f4d03f; margin: 0; font-size: 28px;">Día 5</h1>
          <p style="color: #e8e8e8; margin: 10px 0 0 0;">Mitad del Camino</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 40px 20px; border-radius: 0 0 8px 8px;">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">
            Hola,
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Estás a mitad del camino. Algunos de ustedes ya sienten la diferencia. 
            Más energía. Menos negociación mental. Una sensación de control que no tenían.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Otros están en la lucha. Eso también es normal. La disciplina operativa 
            no es fácil. Pero es simple. Y funciona.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            <strong>Revisa tu tablero ahora.</strong> Mira los datos. No mienten. 
            ¿Cuántos días completaste? ¿Cómo cambió tu energía? ¿Cuántas veces 
            usaste el script de cero negociación?
          </p>
          
          <div style="background: #d4edda; border-left: 4px solid #28a745; padding: 15px; margin: 20px 0;">
            <p style="color: #155724; margin: 0; font-size: 14px;">
              <strong>✓ Punto de Quiebre:</strong> Los próximos 2 días son críticos. 
              Aquí es donde la mayoría se rinde. Tú no eres la mayoría.
            </p>
          </div>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Mañana recibirás tu Plan de Escalamiento a 90 Días. Esto es lo que 
            transforma 7 días de disciplina en un hábito de por vida.
          </p>
          
          <p style="color: #888; font-size: 14px; line-height: 1.6; margin-top: 30px;">
            Estamos casi ahí.<br>
            <strong>Tu Coach</strong>
          </p>
        </div>
      </div>
    `,
  },
  {
    id: 'day7-celebration',
    subject: '¡Lo Hiciste! Día 7: Ahora Comienza Lo Real',
    delayHours: 144,
    order: 5,
    htmlContent: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #001f3f 0%, #003d7a 100%); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: #f4d03f; margin: 0; font-size: 28px;">¡Lo Hiciste!</h1>
          <p style="color: #e8e8e8; margin: 10px 0 0 0;">Día 7: Ahora Comienza Lo Real</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 40px 20px; border-radius: 0 0 8px 8px;">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">
            Hola,
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Completaste 7 días. Eso no es suerte. Es disciplina operativa. 
            Es la misma disciplina que usas para cerrar deals, para liderar equipos, 
            para resolver crisis en tu trabajo.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Ahora mira tus datos. ¿Cuánta energía recuperaste? ¿Cuántas veces 
            NO negociaste contigo misma? ¿Cómo se ve tu cuerpo? ¿Cómo te sientes?
          </p>
          
          <div style="background: #fff3cd; border-left: 4px solid #f4d03f; padding: 15px; margin: 20px 0;">
            <p style="color: #333; margin: 0; font-size: 14px;">
              <strong>📊 Tu Próximo Paso:</strong> Descarga tu Plan de Escalamiento a 90 Días. 
              Los próximos 3 meses son donde se construyen los hábitos que duran toda la vida.
            </p>
          </div>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            Tienes acceso a la Comunidad Privada. Aquí encontrarás ejecutivas como tú 
            que están en el mismo viaje. Comparte tu progreso. Aprende de otros. 
            Juntas somos más fuertes.
          </p>
          
          <p style="color: #555; font-size: 15px; line-height: 1.8;">
            <strong>Una última cosa:</strong> Responde a este email y cuéntame tu historia. 
            ¿Qué fue lo más difícil? ¿Qué cambió? Tus historias inspiran a otras.
          </p>
          
          <p style="color: #888; font-size: 14px; line-height: 1.6; margin-top: 30px;">
            Estoy orgullosa de ti. Ahora, sigamos escalando.<br>
            <strong>Tu Coach</strong>
          </p>
        </div>
      </div>
    `,
  },
];

export function getEmailTemplate(templateId: string): EmailTemplate | undefined {
  return emailSequences.find((template) => template.id === templateId);
}

export function getEmailsByOrder(): EmailTemplate[] {
  return [...emailSequences].sort((a, b) => a.order - b.order);
}

export const sequencesBySource: Record<string, EmailTemplate[]> = {
  website: emailSequences,
  instagram: emailSequences,
  facebook: emailSequences,
  email: emailSequences,
  referral: emailSequences,
};

export function getSequenceBySource(source: string): EmailTemplate[] {
  return sequencesBySource[source] || emailSequences;
}
