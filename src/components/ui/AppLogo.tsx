import Image from 'next/image';

const logos = {
  full: '/branding/logo.svg',
  symbol: '/branding/isotipo.svg',
  'symbol-dark': '/branding/isotipo-oscuro.svg',
  business: '/branding/divisions/business.svg',
  store: '/branding/divisions/store.svg',
  solutions: '/branding/divisions/solutions.svg',
  ai: '/branding/divisions/ai.svg',
  services: '/branding/divisions/services.svg',
  digital: '/branding/divisions/digital.svg',
};

interface AppLogoProps {
  variant?: keyof typeof logos;
  width: number;
  alt?: string;
  className?: string;
}

export default function AppLogo({
  variant = 'full',
  width,
  alt = 'SURNOVA',
  className = '',
}: AppLogoProps) {
  const height = variant.startsWith('symbol') ? width : Math.round((width * 472) / 1608);

  return (
    <Image
      src={logos[variant]}
      alt={alt}
      width={width}
      height={height}
      className={`h-auto max-w-full ${className}`}
      unoptimized
    />
  );
}
