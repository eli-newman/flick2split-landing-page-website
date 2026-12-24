import { APP_STORE_URL } from '@/config/links';

const AppStoreButton = ({ className = '' }: { className?: string }) => (
  <a
    href={APP_STORE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-3 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
  >
    <svg viewBox="0 0 384 512" width="17" height="20" fill="currentColor" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.800-18.800-26.900-47.200-41.700-84.700-44.600-35.500-2.8-74.300 20.7-88.500 20.700-15 0-49.400-19.700-76.400-19.700C63.300 141.2 4 184.8 4 273.500q0 39.3 14.400 81.2c12.8 36.700 59 126.700 107.2 125.2 25.2-.6 43-17.900 75.8-17.900 31.8 0 48.3 17.9 76.4 17.9 48.600-.7 90.400-82.5 102.600-119.3-65.2-30.700-61.700-90-61.700-91.9zm-56.6-164.2c27.3-32.400 24.800-61.9 24-72.500-24.1 1.4-52 16.4-67.900 34.9-17.5 19.800-27.8 44.300-25.6 71.9 26.1 2 49.9-11.4 69.5-34.300z" />
    </svg>
    Download for iPhone
  </a>
);

export default AppStoreButton;
