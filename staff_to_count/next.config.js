const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    sassOptions: {
        includePaths: [path.join(__dirname, "styles")],
        prependData: `@import "main.scss";`,
    },
    images: {
        domains: ["localhost/letkiwp", "localhost", "gratajczak.stronazen.pl"],
    },
};

module.exports = nextConfig;
