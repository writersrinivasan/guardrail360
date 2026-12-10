import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  serverExternalPackages: ["@langchain/langgraph", "@langchain/core", "@langchain/groq"],
};
export default nextConfig;
