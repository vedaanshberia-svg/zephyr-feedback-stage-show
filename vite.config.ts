import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repositorySlug = "zephyr-feedback-stage-show";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === "true" ? "/" + repositorySlug + "/" : "/",
  plugins: [react()]
});