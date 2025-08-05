import { ErrorBoundary } from 'react-error-boundary';
import { AuthProvider } from '@/context/AuthContext';

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <AuthProvider>
        {/* Rotas existentes */}
      </AuthProvider>
    </ErrorBoundary>
  );
}