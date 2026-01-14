import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface EmailCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  price: string;
}

export default function EmailCaptureModal({
  isOpen,
  onClose,
  price,
}: EmailCaptureModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const captureLead = trpc.leads.captureLead.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor ingresa un email válido');
      return;
    }

    try {
      const result = await captureLead.mutateAsync({
        email,
        name: name || undefined,
      });

      if (result.success) {
        setIsSubmitted(true);
        toast.success('Email capturado exitosamente');

        // Guardar email en localStorage para referencia
        localStorage.setItem('bioAuditEmail', email);

        // Redirección a Stripe deshabilitada temporalmente
        // Mostrar mensaje de confirmación por 3 segundos
        setTimeout(() => {
          handleClose();
        }, 3000);
      } else {
        setError(result.message || 'Error al capturar email');
        toast.error(result.message || 'Error al capturar email');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Error al procesar tu solicitud');
      toast.error('Error al procesar tu solicitud');
    }
  };

  const handleClose = () => {
    if (!captureLead.isPending && !isSubmitted) {
      setEmail('');
      setName('');
      setError('');
      setIsSubmitted(false);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl text-primary">
                Acceso Inmediato
              </DialogTitle>
              <DialogDescription className="text-base mt-2">
                Ingresa tu información para completar tu compra y recibir acceso al programa Bio-Audit Manager
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-primary">
                  Nombre (Opcional)
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-border focus:border-accent focus:ring-accent"
                  disabled={captureLead.isPending}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-primary">
                  Email Profesional
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-accent" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu.email@empresa.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 border-border focus:border-accent focus:ring-accent"
                    disabled={captureLead.isPending}
                    required
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
              </div>

              <div className="bg-secondary/50 border border-border rounded-lg p-4">
                <p className="text-sm text-secondary-foreground">
                  <strong>Precio:</strong> <span className="text-accent font-bold text-lg">${price}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Garantía de 7 días. Si no te gusta, devolvemos tu dinero.
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2"
                disabled={captureLead.isPending}
              >
                {captureLead.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  'Continuar a Pago'
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Tu email está protegido. No compartimos información con terceros.
              </p>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-accent mb-4" />
            <h3 className="text-xl font-bold text-primary mb-2">¡Email Confirmado!</h3>
            <p className="text-center text-secondary-foreground mb-4">
              Tu email ha sido capturado exitosamente.
            </p>
            <p className="text-center text-sm text-muted-foreground">
              Recibirás una secuencia de emails de bienvenida en los próximos 7 días.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
