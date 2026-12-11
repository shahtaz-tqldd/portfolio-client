/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Hosts serving project mockups (Project.mockup). Add new hosts here.
    remotePatterns: [
      new URL("https://cdn.tourtoise.app/assets/**"),
      new URL("https://assets.shahtaz.dev/portfolio/**"),
    ],
  },
  async redirects() {
    return [
      // Argon was removed; send old links to the project list.
      { source: "/projects/argon", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;
