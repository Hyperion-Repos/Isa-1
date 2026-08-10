/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@isa/safety-router',
    '@isa/territorio',
    '@isa/ai-gateway',
    '@isa/chat-pipeline',
    '@isa/consentimiento',
  ],
};

export default nextConfig;
