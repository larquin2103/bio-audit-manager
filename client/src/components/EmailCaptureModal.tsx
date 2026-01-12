import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle } from 'lucide-react';

interface EmailCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEmailSubmitted: (email: string) => void;
  price: string;
}

export default function EmailCaptureModal({
  isOpen,
  onClose,
  onEmailSubmitted,
  price,
}: EmailCaptureModalProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor ingresa un email válido');
      return;
    }

    setIsLoading(true);

    // Simular envío de email (en producción, esto iría a un backend)
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);

      // Guardar email en localStorage para referencia
      localStorage.setItem('bioAuditEmail', email);

      // Llamar callback después de 2 segundos
      setTimeout(() => {
        onEmailSubmitted(email);
        setIsSubmitted(false);
        setEmail('');
        onClose();
      }, 2000);
    }, 800);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl text-primary">
                Acceso Inmediato
              </DialogTitle>
              <DialogDescription className="text-base mt-2">
                Ingresa tu email para completar tu compra y recibir acceso al programa Bio-Audit Manager
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 py-4">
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
                    disabled={isLoading}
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
                disabled={isLoading}
              >
                {isLoading ? 'Procesando...' : 'Continuar a Pago'}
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
              Redirigiendo a la página de pago...
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
