import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";
import type { Express } from "express";

// Rate limiting configuration
// For high traffic: Increased limits while maintaining security
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "500", 10), // 500 requests per 15 min (adjustable)
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
  // Use Redis store in production for distributed rate limiting
  store: process.env.REDIS_URL ? undefined : undefined, // Add Redis store if available
});

// Contact form rate limit - balanced for legitimate traffic
// Allows 20 submissions per hour per IP (reasonable for businesses)
export const contactFormLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: parseInt(process.env.CONTACT_FORM_LIMIT || "20", 10), // 20 submissions per hour (configurable)
  message: "Too many contact form submissions. Please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
  // For high traffic, consider using Redis store
  store: process.env.REDIS_URL ? undefined : undefined,
});

// CORS configuration
const corsOptions = {
  origin: process.env.NODE_ENV === "production" 
    ? process.env.ALLOWED_ORIGINS?.split(",") || ["https://yourdomain.com"]
    : ["http://localhost:5000", "http://localhost:3000"],
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Helmet security headers configuration
const helmetConfig: Parameters<typeof helmet>[0] = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: [
        "'self'",
        "'unsafe-inline'", // Needed for Tailwind and inline styles
        "https://fonts.googleapis.com",
      ],
      fontSrc: [
        "'self'",
        "https://fonts.gstatic.com",
        "data:",
      ],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'", // Needed for Vite in dev
        "'unsafe-eval'", // Needed for Vite in dev
      ],
      imgSrc: [
        "'self'",
        "data:",
        "https:",
        "blob:",
      ],
      connectSrc: [
        "'self'",
        "https://formsubmit.co",
        "https://api.formsubmit.co",
      ],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
      ...(process.env.NODE_ENV === "production" && { upgradeInsecureRequests: [] }),
    },
  },
  crossOriginEmbedderPolicy: false, // Disable for Vite compatibility
  crossOriginResourcePolicy: { policy: "cross-origin" as const },
  hsts: {
    maxAge: 31536000, // 1 year
    includeSubDomains: true,
    preload: true,
  },
  frameguard: { action: "deny" },
  noSniff: true,
  xssFilter: true,
  referrerPolicy: { policy: "strict-origin-when-cross-origin" as const },
};

export function setupSecurity(app: Express) {
  // Apply CORS
  app.use(cors(corsOptions));

  // Apply Helmet security headers
  app.use(helmet(helmetConfig));

  // Apply general rate limiting to all API routes
  app.use("/api", apiLimiter);

  // Additional security headers
  app.use((req, res, next) => {
    // Remove X-Powered-By header
    res.removeHeader("X-Powered-By");
    
    // Add custom security headers
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("X-XSS-Protection", "1; mode=block");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
    
    next();
  });
}
