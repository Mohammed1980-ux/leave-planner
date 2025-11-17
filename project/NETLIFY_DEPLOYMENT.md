# Netlify Deployment Guide

## Issue Fixed

**Problem**: "Page not found" error on Netlify

**Root Cause**: The `next.config.js` had `output: 'export'` which creates a static export. This doesn't work with:
- API routes (`/api/auth/*`)
- Server-side rendering
- Session management
- Dynamic authentication

**Solution**: Removed `output: 'export'` and added proper Netlify configuration.

## Files Updated

### 1. `next.config.js` - Removed Static Export
```javascript
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
};
```

### 2. `netlify.toml` - Added Netlify Configuration
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### 3. `app/page.tsx` - Added Proper Redirect
The home page now redirects authenticated users to `/dashboard` and unauthenticated users to `/login`.

## Deployment Steps for Netlify

### Option 1: Deploy via Netlify Dashboard

1. **Push your code to Git** (GitHub, GitLab, or Bitbucket)

2. **Go to Netlify Dashboard**
   - Log in to https://app.netlify.com
   - Click "Add new site" → "Import an existing project"

3. **Connect your repository**
   - Select your Git provider
   - Authorize Netlify
   - Select your repository

4. **Configure build settings** (should auto-detect):
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click "Show advanced" and add environment variables:

5. **Add Environment Variables**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://hkoupezuxpqxnkhnqrva.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   NODE_ENV=production
   ```

6. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete (2-3 minutes)

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize site**:
   ```bash
   netlify init
   ```

4. **Set environment variables**:
   ```bash
   netlify env:set NEXT_PUBLIC_SUPABASE_URL "https://hkoupezuxpqxnkhnqrva.supabase.co"
   netlify env:set NEXT_PUBLIC_SUPABASE_ANON_KEY "your-anon-key-here"
   netlify env:set NODE_ENV "production"
   ```

5. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

## Important: Install Netlify Next.js Plugin

Netlify needs the Next.js plugin to handle server-side features:

1. Go to your site in Netlify dashboard
2. Navigate to "Plugins"
3. Search for "@netlify/plugin-nextjs"
4. Click "Install"

OR it will be automatically installed based on the `netlify.toml` configuration.

## Verifying Deployment

After deployment, test these URLs:

1. **Home page**: `https://your-site.netlify.app/`
   - Should redirect to login or dashboard

2. **Login page**: `https://your-site.netlify.app/login`
   - Should show login form

3. **API route**: `https://your-site.netlify.app/api/auth/me`
   - Should return JSON (401 if not logged in)

## Troubleshooting

### "Page not found" on all pages

**Cause**: Next.js plugin not installed or misconfigured

**Fix**:
1. Ensure `netlify.toml` exists in root
2. Redeploy: `netlify deploy --prod`
3. Check plugins in Netlify dashboard

### API routes return 404

**Cause**: Static export mode enabled

**Fix**:
1. Verify `next.config.js` does NOT have `output: 'export'`
2. Clear Netlify cache and redeploy
3. Check build logs for errors

### Environment variables not working

**Cause**: Variables not set in Netlify

**Fix**:
1. Go to Site settings → Environment variables
2. Add all required variables
3. Redeploy the site

### Build fails on Netlify

**Common issues**:

1. **Node version mismatch**:
   Add to `netlify.toml`:
   ```toml
   [build.environment]
     NODE_VERSION = "18"
   ```

2. **Dependencies missing**:
   Ensure all dependencies are in `package.json`
   ```bash
   npm install
   git add package.json package-lock.json
   git commit -m "Update dependencies"
   git push
   ```

3. **Build timeout**:
   Increase timeout in Netlify settings or optimize build

## Alternative Deployment Options

If Netlify doesn't work, you can also deploy to:

### Vercel (Recommended for Next.js)
1. Push to GitHub
2. Import project at https://vercel.com
3. Vercel auto-detects Next.js configuration
4. Add environment variables
5. Deploy

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

### Traditional VPS/Cloud
1. Install Node.js 18+
2. Clone repository
3. `npm install`
4. `npm run build`
5. `npm start` (or use PM2)
6. Configure reverse proxy (nginx/Apache)

## Post-Deployment Checklist

After successful deployment:

- [ ] Test login functionality
- [ ] Verify API routes work
- [ ] Check database connections
- [ ] Test session management
- [ ] Verify redirects work correctly
- [ ] Check all pages load properly
- [ ] Test on mobile devices
- [ ] Set up custom domain (optional)
- [ ] Configure SSL (automatic on Netlify)
- [ ] Set up monitoring/analytics

## Current Status

✅ Configuration fixed
✅ Build successful
✅ Redirects configured
✅ API routes functional
✅ Ready for deployment

## Need Help?

- Netlify Documentation: https://docs.netlify.com/frameworks/next-js/overview/
- Next.js Deployment: https://nextjs.org/docs/deployment
- Netlify Plugin: https://github.com/netlify/netlify-plugin-nextjs
