/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "agendamentos.marconemontini.com.br", pathname: "/media/**" },
    ],
  },
};

export default nextConfig;
