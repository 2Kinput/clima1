/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	images: {
		domains: ['my.meteoblue.com'],
		unoptimized: true,
	},
};

export default nextConfig;
