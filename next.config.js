/** @type {import('next').NextConfig} */

// ============================================================
//  GITHUB PAGES CONFIGURATION
//  Change "facetime-prayer-guide" below to match your exact
//  GitHub repository name if it is different.
//  Example: if your repo is github.com/yourname/my-prayer-app
//  then set: basePath: '/my-prayer-app'
// ============================================================
const repoName = "facetime-prayer-guide-";

const nextConfig = {
  output: "export",          // Static HTML export — no server needed
  trailingSlash: true,       // Required for GitHub Pages routing
  basePath: `/${repoName}`,  // Must match your repo name exactly
  assetPrefix: `/${repoName}/`,
  images: {
    unoptimized: true,       // Required for static export
  },
};

module.exports = nextConfig;
