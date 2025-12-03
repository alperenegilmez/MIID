/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
        unoptimized: true
    },

    // --- FIX #1: Make page paths server-friendly ---
    trailingSlash: true,

    // --- FIX #2: Make CSS/JS paths work everywhere ---
    // This forces all asset paths to start with a "/"
    // (e.g., /_next/static/...)
    assetPrefix: '/'
};

export default nextConfig;