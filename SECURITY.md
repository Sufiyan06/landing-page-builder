# Security Implementation Guide

## Overview
This application implements multiple layers of security to protect against common web vulnerabilities.

## Security Features Implemented

### 1. **HTTP Security Headers (Helmet.js)**
- **Content Security Policy (CSP)**: Restricts resource loading to prevent XSS attacks
- **X-Content-Type-Options**: Prevents MIME type sniffing
- **X-Frame-Options**: Prevents clickjacking attacks
- **X-XSS-Protection**: Enables browser XSS filter
- **Strict Transport Security (HSTS)**: Forces HTTPS in production
- **Referrer Policy**: Controls referrer information
- **Permissions Policy**: Restricts browser features

### 2. **Rate Limiting**
- **General API Rate Limit**: 100 requests per 15 minutes per IP
- **Contact Form Rate Limit**: 5 submissions per hour per IP
- Prevents brute force attacks and spam

### 3. **CORS Configuration**
- Restricts cross-origin requests to allowed domains only
- Credentials handling configured securely
- Production vs Development environment handling

### 4. **Input Validation & Sanitization**
- **Zod Schema Validation**: All form inputs validated on client and server
- **Character Limits**: Prevents buffer overflow attacks
- **Regex Validation**: Prevents injection attacks
- **Email Normalization**: Lowercase and trim email inputs
- **XSS Prevention**: Input sanitization in contact form

### 5. **Error Handling**
- **No Information Leakage**: Production errors don't expose stack traces
- **Generic Error Messages**: Prevents information disclosure
- **Proper Logging**: Errors logged server-side only

### 6. **Request Size Limits**
- JSON body limit: 10MB
- URL-encoded body limit: 10MB
- Prevents DoS attacks via large payloads

## Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Security Configuration
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Session Secret (generate a random 32+ character string)
SESSION_SECRET=your-super-secret-session-key-change-this
```

## Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure `ALLOWED_ORIGINS` with your actual domain(s)
- [ ] Generate a strong `SESSION_SECRET` (use `openssl rand -base64 32`)
- [ ] Enable HTTPS/SSL certificate
- [ ] Set up proper firewall rules
- [ ] Configure database connection securely
- [ ] Enable database encryption
- [ ] Set up regular security audits
- [ ] Configure backup and disaster recovery
- [ ] Enable monitoring and alerting

## Additional Security Recommendations

### 1. **Database Security**
- Use parameterized queries (already using Drizzle ORM)
- Enable database encryption at rest
- Use connection pooling with limits
- Regular database backups

### 2. **Authentication (if adding later)**
- Use bcrypt for password hashing
- Implement JWT with short expiration times
- Use secure, httpOnly cookies
- Implement refresh token rotation

### 3. **Monitoring**
- Set up error tracking (Sentry, LogRocket)
- Monitor rate limit violations
- Track suspicious activity patterns
- Set up alerts for security events

### 4. **Dependencies**
- Regularly run `npm audit` to check for vulnerabilities
- Keep dependencies updated
- Remove unused dependencies
- Use `npm audit fix` for known vulnerabilities

### 5. **Content Security Policy**
The CSP is configured in `server/security.ts`. Adjust directives based on your needs:
- Add trusted CDN domains if needed
- Configure for analytics scripts
- Adjust for third-party integrations

## Testing Security

1. **Rate Limiting Test**: Try submitting the contact form more than 5 times in an hour
2. **XSS Test**: Try injecting scripts in form fields
3. **CORS Test**: Try accessing API from unauthorized domains
4. **Header Test**: Use securityheaders.com to check your headers

## Security Updates

Regularly update:
- Node.js and npm
- All dependencies (`npm update`)
- Security packages (helmet, express-rate-limit, etc.)
- Operating system patches

## Reporting Security Issues

If you discover a security vulnerability, please report it responsibly.
