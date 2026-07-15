import type { ComponentType } from 'react';
import '../src/styles.css';

type EcoTripAppProps = {
  Component: ComponentType<Record<string, unknown>>;
  pageProps: Record<string, unknown>;
};

export default function EcoTripApp({ Component, pageProps }: EcoTripAppProps) {
  return <Component {...pageProps} />;
}
