# Environment Configuration Guide

This guide explains how to set up and manage environment variables for the MarketPulse AI application across different environments.

## Environment Files Overview

The project uses multiple environment files to manage configuration across different deployment environments:

| File                 | Purpose                              | Committed to Git | Usage                      |
| -------------------- | ------------------------------------ | ---------------- | -------------------------- |
| `.env.example`       | Template with all possible variables | ✅ Yes           | Reference for setup        |
| `.env`               | Basic fallback configuration         | ❌ No            | Local development fallback |
| `.env.development`   | Development environment settings     | ✅ Yes           | Development builds         |
| `.env.production`    | Production environment settings      | ✅ Yes           | Production builds          |
| `.env.local`         | Local overrides (highest priority)   | ❌ No            | Personal local settings    |
| `.env.local.example` | Template for local overrides         | ✅ Yes           | Reference for local setup  |

## Environment File Priority

Vite loads environment files in the following order (later files override earlier ones):

1. `.env.local` (highest priority - not committed)
2. `.env.development` / `.env.production` (environment-specific)
3. `.env` (fallback)
4. `.env.example` (template only)

## Quick Setup Guide

### 1. Development Setup

```bash
# Copy the development environment file
cp .env.development .env

# Copy local overrides template (optional)
cp .env.local.example .env.local

# Edit .env.local with your personal settings
nano .env.local
```

### 2. Production Setup

```bash
# Copy the production environment file
cp .env.production .env

# Set actual production values (replace ${VARIABLE} placeholders)
# Use your deployment platform's environment variable system
```

### 3. Local Development Overrides

Create `.env.local` for personal development settings:

```bash
# Example .env.local
VITE_API_BASE_URL=http://localhost:3001/api
VITE_DEBUG=true
VITE_MOCK_API=true
VITE_AMAZON_ACCESS_KEY_ID=your_test_key
```

## Environment-Specific Configurations

### Development Environment (`.env.development`)

- **Debugging**: Full debug logging enabled
- **API**: Local development server
- **Database**: Local PostgreSQL instance
- **Caching**: Disabled or minimal
- **Security**: Relaxed CORS and HTTPS requirements
- **Mocking**: API mocking enabled for testing
- **Rate Limiting**: Relaxed limits
- **Feature Flags**: All features enabled for testing

### Production Environment (`.env.production`)

- **Debugging**: Minimal logging (errors only)
- **API**: Production API endpoints
- **Database**: Production database with connection pooling
- **Caching**: Full caching enabled
- **Security**: Strict CORS, HTTPS required
- **Mocking**: Disabled
- **Rate Limiting**: Strict limits
- **Feature Flags**: Production-appropriate features only
- **Monitoring**: Full analytics and error tracking

### Local Overrides (`.env.local`)

Use this file for:

- Personal API keys (test/sandbox only)
- Local database connections
- Development tool preferences
- Personal feature flag overrides

## Required Environment Variables

### Core Application

- `VITE_APP_NAME`: Application name
- `VITE_API_BASE_URL`: Backend API URL
- `VITE_JWT_SECRET`: JWT signing secret

### Database (Backend)

- `DATABASE_URL`: Full database connection string
- `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USER`, `DATABASE_PASSWORD`: Individual DB settings

### Redis (Backend)

- `REDIS_URL`: Redis connection string
- `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`: Individual Redis settings

### Marketplace APIs

- Amazon: `VITE_AMAZON_ACCESS_KEY_ID`, `VITE_AMAZON_SECRET_ACCESS_KEY`, `VITE_AMAZON_SELLER_ID`
- eBay: `VITE_EBAY_APP_ID`, `VITE_EBAY_CERT_ID`, `VITE_EBAY_DEV_ID`
- Shopify: `VITE_SHOPIFY_SHOP_DOMAIN`, `VITE_SHOPIFY_ACCESS_TOKEN`
- Etsy: `VITE_ETSY_API_KEY`, `VITE_ETSY_SHARED_SECRET`
- Walmart: `VITE_WALMART_CLIENT_ID`, `VITE_WALMART_CLIENT_SECRET`

### AI Services

- OpenAI: `VITE_OPENAI_API_KEY`
- Anthropic: `VITE_ANTHROPIC_API_KEY`

### File Storage

- AWS S3: `VITE_AWS_ACCESS_KEY_ID`, `VITE_AWS_SECRET_ACCESS_KEY`, `VITE_AWS_S3_BUCKET`
- Cloudflare: `VITE_CLOUDFLARE_ACCOUNT_ID`, `VITE_CLOUDFLARE_API_TOKEN`

### Payment Processing

- Stripe: `VITE_STRIPE_PUBLISHABLE_KEY`, `VITE_STRIPE_SECRET_KEY`
- PayPal: `VITE_PAYPAL_CLIENT_ID`, `VITE_PAYPAL_CLIENT_SECRET`

## Security Best Practices

### 1. Never Commit Sensitive Data

- Add `.env` and `.env.local` to `.gitignore`
- Use environment variable placeholders in committed files
- Use your deployment platform's secure environment variable system

### 2. Use Different Keys for Different Environments

- Development: Use sandbox/test API keys
- Production: Use live API keys with proper permissions
- Staging: Use separate staging API keys

### 3. Rotate Secrets Regularly

- Set up automatic secret rotation where possible
- Monitor for exposed secrets in logs or error messages
- Use secret management services (AWS Secrets Manager, Azure Key Vault, etc.)

### 4. Validate Environment Variables

- Add validation in your application startup
- Fail fast if required variables are missing
- Use TypeScript types for environment variable validation

## Deployment Platform Examples

### Vercel

```bash
# Set environment variables in Vercel dashboard or CLI
vercel env add VITE_API_BASE_URL
vercel env add VITE_AMAZON_ACCESS_KEY_ID
```

### Netlify

```bash
# Set in Netlify dashboard under Site Settings > Environment Variables
# Or use netlify.toml
[build.environment]
  VITE_API_BASE_URL = "https://api.marketpulse.ai"
```

### Docker

```dockerfile
# Use environment variables in Dockerfile
ENV VITE_API_BASE_URL=https://api.marketpulse.ai
```

### Kubernetes

```yaml
# Use ConfigMaps and Secrets
apiVersion: v1
kind: ConfigMap
metadata:
  name: mpulse-config
data:
  VITE_API_BASE_URL: "https://api.marketpulse.ai"
```

## Troubleshooting

### Common Issues

1. **Environment variables not loading**

   - Check file naming (must start with `.env`)
   - Verify Vite is reading the correct environment file
   - Restart development server after changes

2. **API calls failing**

   - Verify `VITE_API_BASE_URL` is correct
   - Check CORS settings match your frontend URL
   - Ensure API keys are valid for the environment

3. **Database connection issues**

   - Verify database credentials
   - Check network connectivity
   - Ensure database server is running

4. **Build failures**
   - Check for missing required environment variables
   - Verify all API keys are set
   - Review build logs for specific errors

### Debug Commands

```bash
# Check which environment file is being used
npm run dev -- --debug

# List all environment variables (be careful with secrets)
printenv | grep VITE_

# Validate environment setup
npm run validate-env
```

## Environment Validation

Create a validation script to check required environment variables:

```typescript
// scripts/validate-env.ts
const requiredVars = [
  "VITE_API_BASE_URL",
  "VITE_JWT_SECRET",
  // Add other required variables
];

const missing = requiredVars.filter((varName) => !process.env[varName]);

if (missing.length > 0) {
  console.error("Missing required environment variables:", missing);
  process.exit(1);
}

console.log("✅ All required environment variables are set");
```

## Migration Guide

When updating environment variables:

1. **Add new variables** to `.env.example` first
2. **Update environment-specific files** (`.env.development`, `.env.production`)
3. **Document changes** in this file
4. **Test in development** before deploying to production
5. **Update deployment configurations** with new variables

## Support

For environment configuration issues:

1. Check this documentation
2. Review the `.env.example` file for all available options
3. Check your deployment platform's environment variable documentation
4. Contact the development team for assistance
