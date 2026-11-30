/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Formats modernes = images plus légères = meilleur score Lighthouse
    formats: ["image/avif", "image/webp"],
    // Domaines autorisés pour les images de démonstration.
    // Une fois vos propres images placées dans /public, vous pouvez supprimer ce bloc.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
