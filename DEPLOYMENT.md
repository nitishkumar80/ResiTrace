# FarmFlowPro Deployment Instructions

## Vercel Deployment Setup

Your project has been configured for Vercel deployment with the following changes:

### Files Added/Modified:

1. **vercel.json** - Vercel configuration file
2. **api/index.ts** - Serverless API handler
3. **package.json** - Updated scripts and dependencies

### Deployment Steps:

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy to Vercel**:
   ```bash
   vercel --prod
   ```

### Important Notes:

- The original Express server (`server/index.ts`) is designed for traditional hosting
- For Vercel, we use serverless functions in the `api/` directory
- The frontend builds to `dist/public/` directory
- All API routes should be prefixed with `/api/`

### Current Issues Fixed:

1. **Port conflicts** - Vercel doesn't use traditional ports
2. **Server bundling** - Uses serverless functions instead
3. **Static file serving** - Handled by Vercel's CDN

### API Endpoints Available:

- `GET /api/health` - Health check endpoint

### To Add More API Routes:

Edit `api/index.ts` and add your route handlers in the main function.

### Environment Variables:

Add any required environment variables in the Vercel dashboard under your project settings.