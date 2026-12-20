# Deploying ICEGUARD (`iceguard-web`) on AWS

This guide covers deploying the ICEGUARD showcase, interactive demo, and documentation website (`iceguard-web/`) to AWS for **AWS WinterHacks**.

---

## Option 1: AWS Amplify Hosting (Recommended — 2 Minutes, CI/CD from GitHub)

An `amplify.yml` file is already included at `iceguard-web/amplify.yml`, and SPA routing is configured in `iceguard-web/public/_redirects`.

1. Open the **AWS Amplify Console** (`ap-south-1` Mumbai or your preferred region).
2. Click **Create new app** → **Host web app** → **GitHub**.
3. Select the **`Sumit-ai-dev/ICEGUARD`** repository and branch **`main`**.
4. When asked about monorepo / app root:
   - Enable **My app is a monorepo** and set the root folder to **`iceguard-web`** (or let Amplify auto-detect `iceguard-web/amplify.yml`).
5. Click **Save and deploy**.
6. Amplify installs dependencies (`npm ci`), builds (`npm run build`), and publishes `iceguard-web/dist/` over CloudFront with HTTPS.

---

## Option 2: Amazon S3 + CloudFront (CLI Static Hosting)

```bash
# 1. Build the production bundle
cd iceguard-web
npm ci
npm run build

# 2. Create an S3 bucket (use a globally unique name)
aws s3 mb s3://iceguard-winterhacks-web --region ap-south-1

# 3. Upload the built site
aws s3 sync dist/ s3://iceguard-winterhacks-web --delete

# 4. (Recommended) Serve via Amazon CloudFront with OAC and custom error response
#    Map 403/404 -> /index.html (200) for SPA routing, then invalidate cache:
aws cloudfront create-invalidation --distribution-id <YOUR_DIST_ID> --paths "/*"
```

---

## Full-Stack AWS Architecture Mapping

| Layer | Local / Hackathon Component | AWS Production Target |
| :--- | :--- | :--- |
| **Showcase & Docs** | `iceguard-web/` | AWS Amplify / Amazon S3 + CloudFront |
| **Rescue Command UI** | `aegis-dashboard/` | AWS Amplify / Amazon S3 + CloudFront |
| **API & WebSockets** | `aegis-backend/` | Amazon API Gateway (REST + WS) + AWS Lambda / ECS Fargate |
| **Geospatial DB** | PostGIS / In-Memory Pool | Amazon RDS for PostgreSQL (PostGIS) |
| **Mesh Hop Logs** | Room DB / RelayInbox | Amazon DynamoDB |
| **S&R Alerts** | SMS Fallback / WS Push | Amazon SNS (ITBP / BRO / SDRF dispatch) |
