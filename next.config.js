/** @type {import('next').NextConfig} */
const nextConfig = {
    turbopack: {}, // Add empty turbopack config to silence webpack warning
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    webpack: (config) => {
        // Handle audio files
        config.module.rules.push({
            test: /\.(mp3|wav|ogg|m4a)$/,
            type: 'asset/resource',
            generator: {
                filename: 'static/audio/[name].[hash][ext]',
            },
        });

        return config;
    },
};

export default nextConfig;
