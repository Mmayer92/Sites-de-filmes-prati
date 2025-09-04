import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ErrorMessage = ({ message }) => {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription>
        {message || 'Ocorreu um erro inesperado. Tente novamente.'}
      </AlertDescription>
    </Alert>
  );
};

export default ErrorMessage;

