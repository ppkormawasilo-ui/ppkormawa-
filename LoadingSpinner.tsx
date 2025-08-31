import { Crown } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative">
        <div className={`${sizeClasses[size]} bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center animate-pulse`}>
          <Crown className={`${size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-6 w-6'} text-white`} />
        </div>
        <div className="absolute inset-0 border-2 border-primary/30 rounded-lg animate-spin"></div>
      </div>
      {text && (
        <p className="mt-4 text-sm text-muted-foreground font-body animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}