# CRAWL4AI MCP - Documentation Site

This repository contains the official documentation website for **[Crawl4AI-MCP](https://github.com/laurentvv/crawl4ai-mcp-llm)**, a Model Context Protocol (MCP) server that empowers AI assistants to autonomously surf the web, bypass anti-bots, and extract pristine Markdown.

## 🏗️ Project Structure

The fact that the code is in a subdirectory (`crawl4ai-docs/`) is perfectly normal and a standard practice. It keeps the root clean and allows the repository to scale if other tools are added later.

- `/crawl4ai-docs`: The Next.js 15 application built with [Fumadocs](https://fumadocs.vercel.app/).

## 🚀 Running Locally

To run the documentation site on your local machine:

```bash
# 1. Navigate to the documentation directory
cd crawl4ai-docs

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🌐 Deployment (Vercel)

Deploying this documentation site to Vercel is extremely simple:

1. Log in to [Vercel](https://vercel.com/new).
2. Import this GitHub repository (`crawl4ai-mcp-llm-doc`).
3. Under **Build and Output Settings**, set the **Root Directory** to `crawl4ai-docs`.
4. Click **Deploy**.

Vercel will automatically detect the Next.js framework and build your documentation site.

## 🤝 Main Project

For the actual Python source code of the MCP server, please visit the main repository:
[https://github.com/laurentvv/crawl4ai-mcp-llm](https://github.com/laurentvv/crawl4ai-mcp-llm)
