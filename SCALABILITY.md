# Scalability & High Traffic Guide

## Current Capacity

### ✅ What's Already Optimized
- **Express.js**: Efficient, non-blocking I/O
- **Static Asset Serving**: Optimized for production
- **Security Headers**: Minimal overhead
- **Input Validation**: Fast Zod validation

### ⚠️ Current Limitations
1. **Rate Limiting**: Currently 20 submissions/hour per IP (configurable)
2. **FormSubmit Service**: Free tier has limits (check FormSubmit docs)
3. **In-Memory Storage**: Won't scale across multiple servers
4. **No Caching**: Static assets served directly
5. **Single Server**: No load balancing configured

## Scaling for High Traffic

### 1. **Adjust Rate Limits** (Already Done ✅)

The rate limits are now configurable via environment variables:

```env
# General API rate limit (requests per 15 minutes)
RATE_LIMIT_MAX_REQUESTS=500

# Contact form submissions per hour
CONTACT_FORM_LIMIT=20
```

**For very high traffic**, you can increase these:
- `RATE_LIMIT_MAX_REQUESTS=1000` (for API)
- `CONTACT_FORM_LIMIT=50` (for contact form)

### 2. **Use Redis for Distributed Rate Limiting** (Recommended for Multiple Servers)

Install Redis store for rate limiting:

```bash
npm install ioredis @types/ioredis
```

Update `server/security.ts` to use Redis:

```typescript
import RedisStore from "rate-limit-redis";
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

export const apiLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: "rl:api:",
  }),
  // ... rest of config
});
```

### 3. **Add Caching Layer**

#### Static Asset Caching
Add to your server or use a CDN:

```typescript
// In server/static.ts or via nginx/CDN
app.use(express.static("dist/public", {
  maxAge: "1y", // Cache static assets for 1 year
  immutable: true,
}));
```

#### CDN Recommendation
- **Cloudflare**: Free tier, excellent caching
- **AWS CloudFront**: Pay-as-you-go
- **Vercel/Netlify**: Built-in CDN

### 4. **Database Persistence** (For Form Submissions)

Currently using FormSubmit (external service). For high volume, consider:

**Option A: Store in Database + Email**
```typescript
// Store submission in database
await storage.createContactSubmission(data);

// Send email via service (SendGrid, AWS SES, etc.)
await sendEmail(data);
```

**Option B: Queue System** (For very high volume)
- Use **Bull** or **BullMQ** with Redis
- Process submissions asynchronously
- Prevents blocking on email sending

### 5. **Load Balancing**

For multiple servers, use:
- **Nginx**: Reverse proxy + load balancer
- **PM2 Cluster Mode**: Multiple Node.js processes
- **Kubernetes**: Auto-scaling containers
- **AWS ELB / Google Cloud Load Balancer**: Managed solution

**PM2 Cluster Example:**
```bash
npm install -g pm2
pm2 start dist/index.cjs -i max  # Use all CPU cores
```

### 6. **Database Connection Pooling**

If using PostgreSQL:

```typescript
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // Maximum pool size
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const db = drizzle(pool);
```

### 7. **Monitoring & Performance**

**Essential Metrics:**
- Response times
- Error rates
- Rate limit hits
- Form submission success rate
- Server CPU/Memory usage

**Tools:**
- **PM2 Monitoring**: Built-in
- **New Relic**: APM monitoring
- **Datadog**: Full observability
- **Sentry**: Error tracking

### 8. **FormSubmit Alternatives for High Volume**

If FormSubmit limits are reached:

**Free/Cheap Options:**
- **EmailJS**: 200 emails/month free
- **SendGrid**: 100 emails/day free
- **AWS SES**: $0.10 per 1000 emails
- **Resend**: 3000 emails/month free

**Implementation:**
```typescript
// Replace FormSubmit with direct email service
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "contact@yourdomain.com",
  to: "sufiyantariq06@gmail.com",
  subject: "New Contact Form Submission",
  html: formatEmail(data),
});
```

## Infrastructure Recommendations

### Small-Medium Traffic (< 10K visitors/day)
- ✅ Current setup is sufficient
- ✅ Single server with PM2
- ✅ FormSubmit free tier
- ✅ Basic monitoring

### Medium-High Traffic (10K-100K visitors/day)
- ✅ Add Redis for rate limiting
- ✅ Use CDN (Cloudflare)
- ✅ Database for form storage
- ✅ Email service (SendGrid/Resend)
- ✅ PM2 cluster mode
- ✅ Load balancer (Nginx)

### High Traffic (100K+ visitors/day)
- ✅ Multiple servers with load balancer
- ✅ Redis cluster
- ✅ Database read replicas
- ✅ CDN with edge caching
- ✅ Queue system (Bull/BullMQ)
- ✅ Auto-scaling (Kubernetes/AWS)
- ✅ Comprehensive monitoring

## Performance Optimization Checklist

- [ ] Enable gzip compression
- [ ] Optimize images (WebP format)
- [ ] Lazy load components
- [ ] Code splitting
- [ ] Database indexing
- [ ] Query optimization
- [ ] Caching strategy
- [ ] CDN for static assets
- [ ] HTTP/2 or HTTP/3
- [ ] Service Worker for offline

## Testing Load Capacity

**Tools:**
- **Apache Bench (ab)**: `ab -n 10000 -c 100 http://localhost:5000/`
- **Artillery**: `npm install -g artillery`
- **k6**: Load testing tool
- **Loader.io**: Cloud-based load testing

**Example Test:**
```bash
# Test 10,000 requests with 100 concurrent users
ab -n 10000 -c 100 http://yourdomain.com/
```

## Environment Variables for Scaling

```env
# Rate Limiting
RATE_LIMIT_MAX_REQUESTS=500
CONTACT_FORM_LIMIT=20

# Redis (for distributed rate limiting)
REDIS_URL=redis://localhost:6379

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/db
DB_POOL_MAX=20

# Email Service
RESEND_API_KEY=your_key
# or
SENDGRID_API_KEY=your_key

# Monitoring
SENTRY_DSN=your_sentry_dsn
```

## Quick Wins for Immediate Scaling

1. **Increase Rate Limits** (if needed)
   ```env
   CONTACT_FORM_LIMIT=50
   RATE_LIMIT_MAX_REQUESTS=1000
   ```

2. **Add PM2 Cluster Mode**
   ```bash
   pm2 start dist/index.cjs -i max
   ```

3. **Enable Compression**
   ```typescript
   import compression from "compression";
   app.use(compression());
   ```

4. **Use CDN** (Cloudflare free tier)

5. **Monitor Performance** (PM2 built-in)

## Current Capacity Estimate

**With Current Setup:**
- **Concurrent Users**: ~500-1000 (single server)
- **Form Submissions**: ~20/hour per IP (configurable)
- **API Requests**: ~500/15min per IP (configurable)
- **Total Daily Capacity**: ~50K-100K requests (single server)

**With Optimizations:**
- **Concurrent Users**: 5000+ (with load balancing)
- **Form Submissions**: Unlimited (with queue system)
- **API Requests**: 10K+/15min (with Redis)
- **Total Daily Capacity**: 1M+ requests (distributed)

## Next Steps

1. Monitor current traffic patterns
2. Adjust rate limits based on actual usage
3. Add Redis if using multiple servers
4. Set up CDN for static assets
5. Implement database persistence
6. Add monitoring and alerts
7. Scale infrastructure as needed
