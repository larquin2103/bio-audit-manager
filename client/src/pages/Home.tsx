import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import EmailCaptureModal from '@/components/EmailCaptureModal';
import { CheckCircle, TrendingUp, Users, Zap } from 'lucide-react';

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPrice] = useState('27');



  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">BA</span>
            </div>
            <h1 className="text-xl font-bold text-primary">Bio-Audit Manager</h1>
          </div>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
          >
            Comprar Ahora - ${selectedPrice}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-secondary/20">
        <div className="container mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl lg:text-6xl font-bold text-primary leading-tight">
                Recupera el Control de Tu Cuerpo en 7 Dias
              </h2>
              <div className="h-1 w-20 bg-accent"></div>
            </div>

            <p className="text-lg text-secondary-foreground leading-relaxed">
              Usa el <strong>Protocolo de Auditoria Operativa</strong>: Elimina la negociacion mental y activa tu disciplina de gerente para perder peso sin depender de la motivacion.
            </p>

            <div className="flex gap-4 flex-wrap">
              <Button
                onClick={() => setIsModalOpen(true)}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8"
              >
                Acceso Completo - Solo ${selectedPrice}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary/5"
              >
                Ver Demostracion
              </Button>
            </div>

            <Card className="bg-secondary/50 border-l-4 border-accent p-6 mt-8">
              <p className="italic text-secondary-foreground mb-3">
                Nunca dejaba que mi equipo ignorara una luz de advertencia en la obra, pero ignoraba cada advertencia que mi propio cuerpo me gritaba.
              </p>
              <p className="font-bold text-primary">Un gerente que perdio 35 kg</p>
            </Card>
          </div>

          <div className="relative hidden lg:block">
            <img
              src="/images/hero-professional-woman.jpg"
              alt="Ejecutiva profesional"
              className="rounded-lg shadow-lg object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-primary mb-4">
              El Problema: La Hipocresia Personal
            </h3>
            <p className="text-secondary-foreground text-lg max-w-2xl mx-auto">
              Como ejecutiva de alto rendimiento, aplicas excelencia en tu trabajo pero descuidas tu salud.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-8 w-8" />,
                title: 'Agotamiento Constante',
                description: 'Gestionar proyectos complejos pero no puedes gestionar tu propia salud. Tu energia se agota antes de terminar el dia.',
              },
              {
                icon: <TrendingUp className="h-8 w-8" />,
                title: 'Negociacion Mental',
                description: 'Manana empiezo, Solo esta vez, Me lo merezco. Tu mente negocia constantemente con tus objetivos.',
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: 'Ciclo de Enero',
                description: 'Cada enero prometes cambiar. Febrero abandonas. Diciembre arrepentido. El ciclo se repite.',
              },
            ].map((item, index) => (
              <Card key={index} className="p-8 border border-border hover:shadow-lg transition-shadow">
                <div className="text-accent mb-4">{item.icon}</div>
                <h4 className="text-xl font-bold text-primary mb-3">{item.title}</h4>
                <p className="text-secondary-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>

      {/* Solution Section */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-4xl font-bold text-primary mb-4 text-center">
              La Solucion: Auditoria Operativa
            </h3>
            <p className="text-lg text-secondary-foreground text-center mb-12">
              No es motivacion. Es disciplina operativa. Aplica los mismos sistemas que usas en tu trabajo a tu cuerpo.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: 'Auditoria de Datos',
                  description: 'Registra tus KPIs biologicos: calorias, sueno, energia, negociacion mental.',
                },
                {
                  title: 'Protocolo de Cero Excusas',
                  description: 'Elimina la negociacion. Tu cuerpo es un proyecto. Tratalo como tal.',
                },
                {
                  title: 'Analisis de Tendencias',
                  description: 'Visualiza tu progreso. Los datos no mienten. Tu disciplina se ve.',
                },
              ].map((pillar, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-accent-foreground font-bold text-lg">{index + 1}</span>
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-3">{pillar.title}</h4>
                  <p className="text-secondary-foreground">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>

      {/* What's Included Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-primary mb-4">
              Que Incluye Bio-Audit Manager
            </h3>
            <p className="text-secondary-foreground text-lg">9 Entregables Profesionales</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              'Tablero de Control Operativo',
              'Script de Cero Negociacion',
              'Protocolo de Auditoria de 7 Dias',
              'Plantilla de Seguimiento Semanal',
              'Guia de Integracion con Calendario',
              'Checklist de Cumplimiento',
              'Analisis de Resultados Biologicos',
              'Plan de Escalamiento a 90 Dias',
              'Acceso a Comunidad Privada',
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-secondary-foreground font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>

      {/* Results Section */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-primary mb-4">Resultados en 7 Dias</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { metric: 'Energia', description: 'Recupera 3-4 horas de energia diaria' },
              { metric: 'Control', description: 'Elimina la negociacion mental' },
              { metric: 'Disciplina', description: 'Activa tu modo gerente operativo' },
              { metric: 'Comunidad', description: 'Unete a profesionales como tu' },
            ].map((item, index) => (
              <Card key={index} className="p-6 text-center border border-border hover:border-accent transition-colors">
                <div className="text-3xl font-bold text-accent mb-2">{item.metric}</div>
                <p className="text-secondary-foreground text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>

      {/* Data Dashboard Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hidden lg:block">
            <img
              src="/images/data-dashboard-abstract.jpg"
              alt="Dashboard de auditoria"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          <div className="space-y-8">
            <h3 className="text-4xl font-bold text-primary">
              Tu Auditoria Operativa Comienza Hoy
            </h3>
            <p className="text-lg text-secondary-foreground leading-relaxed">
              Acceso inmediato a Bio-Audit Manager. Comienza tu auditoria hoy. Resultados visibles en 7 dias.
            </p>
            <Button
              onClick={() => setIsModalOpen(true)}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8"
            >
              Comprar Ahora - Solo ${selectedPrice}
            </Button>
            <p className="text-sm text-muted-foreground italic">
              Garantia de 7 dias. Si no te gusta, devolvemos tu dinero.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-90">
            © 2026 Bio-Audit Manager. Todos los derechos reservados.
          </p>
          <p className="text-xs opacity-75 mt-2">
            Garantia de satisfaccion de 7 dias. Devolucion completa sin preguntas.
          </p>
        </div>
      </footer>

      {/* Email Capture Modal */}
      <EmailCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        price={selectedPrice}
      />
    </div>
  );
}
