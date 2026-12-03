import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getClientEnv() {
  const availableEnvs = ['development', 'uat', 'production'] as const;
  const env = process.env.NEXT_PUBLIC_ENVIRONMENT as (typeof availableEnvs)[number] | undefined;
  if (!env) {
    throw new Error('Environment variable NEXT_PUBLIC_ENVIRONMENT is not set');
  }
  if (!availableEnvs.includes(env)) {
    throw new Error(`Environment variable NEXT_PUBLIC_ENVIRONMENT is not valid`);
  }
  return env;
}

export function getCssvar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
