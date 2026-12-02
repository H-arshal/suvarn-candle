import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const PLACEHOLDER_WHATSAPP_NUMBER = '919999999999';
const WHATSAPP_NUMBER_PATTERN = /^[1-9]\d{7,14}$/;

export default defineConfig(({ mode, command }) => {
  const { VITE_WHATSAPP_NUMBER: whatsappNumber } = loadEnv(mode, process.cwd(), 'VITE_');
  if (
    command === 'build' &&
    (!WHATSAPP_NUMBER_PATTERN.test(whatsappNumber || '') || whatsappNumber === PLACEHOLDER_WHATSAPP_NUMBER)
  ) {
    throw new Error(
      'Set VITE_WHATSAPP_NUMBER to your verified international WhatsApp number (8-15 digits, no symbols) before building.'
    );
  }

  return { plugins: [react()] };
});
