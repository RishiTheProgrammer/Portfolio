/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  devIndicators: false,
  allowedDevOrigins: [
    "192.168.*.*",   // classic home/office LAN
    "10.*.*.*",      // corporate / VPN ranges
    "172.16.*.*",    // Docker / WSL / some VPNs
    "*.local",       // mDNS hostnames (macOS Bonjour, .local devices)
  ],
};

export default nextConfig;
