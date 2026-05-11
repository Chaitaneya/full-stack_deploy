# Deploy to Render (No Docker)

Render is a modern cloud platform that deploys directly from Git. No Docker configuration needed!

## 📋 Prerequisites

- GitHub/GitLab account with your code pushed
- Render account (free tier available at https://render.com)
- Git installed locally

## 🚀 Quick Deployment Steps

### Step 1: Push Code to GitHub

```bash
# Initialize git repository
git init
git add .
git commit -m "Initial commit: Full stack app"

# Add remote (replace with your repo)
git remote add origin https://github.com/yourusername/fullstack-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 2: Connect Render to GitHub

1. Go to https://render.com/dashboard
2. Click **New +** → **Web Service**
3. Click **Connect account** next to GitHub
4. Authorize Render to access your GitHub account
5. Select your `fullstack-app` repository

### Step 3: Deploy Backend

1. **Create Backend Service**
   - Name: `fullstack-backend`
   - Environment: **Node**
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Plan: **Free**

2. **Add Environment Variables**
   - `PORT`: `10000` (or leave empty for Render's default)
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: (Will be set after frontend deployment)

3. **Click Deploy** ✅

4. **Get Backend URL** (e.g., `https://fullstack-backend.onrender.com`)

### Step 4: Deploy Frontend

1. **Create Frontend Service**
   - Name: `fullstack-frontend`
   - Environment: **Static Site**
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/build`
   - Plan: **Free**

2. **Add Environment Variables**
   - `REACT_APP_API_URL`: `https://fullstack-backend.onrender.com` (from step 3)

3. **Click Deploy** ✅

4. **Get Frontend URL** (e.g., `https://fullstack-frontend.onrender.com`)

### Step 5: Update Backend with Frontend URL

1. Go to Backend service settings
2. Update `FRONTEND_URL` with your frontend URL from Step 4
3. **Redeploy** backend

---

## 📝 Using render.yaml for Infrastructure as Code

Instead of manual steps, you can use `render.yaml`:

1. **Push render.yaml to GitHub**
   ```bash
   git add render.yaml
   git commit -m "Add Render configuration"
   git push
   ```

2. **Deploy with Blueprint**
   - Go to Render Dashboard → **Blueprints**
   - Click **New Blueprint Instance**
   - Select your GitHub repository
   - Render automatically creates both services!

---

## 🔧 File Structure for Render

Your project should look like:
```
fullstack-app/
├── backend/
│   ├── server.js
│   ├── package.json    ✅ Must have scripts
│   └── .gitignore
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json    ✅ Must have build script
│   └── .gitignore
├── render.yaml         ✅ Infrastructure as Code
└── README.md
```

### Key package.json Requirements

**backend/package.json:**
```json
{
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

**frontend/package.json:**
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  }
}
```

---

## 🌍 Environment Variables on Render

### Backend Environment Variables
```
PORT=10000              (Auto-assigned by Render)
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.onrender.com
```

### Frontend Environment Variables
```
REACT_APP_API_URL=https://your-backend-url.onrender.com
```

⚠️ **Important**: Frontend environment variables must start with `REACT_APP_`

---

## 🔄 Automatic Deployments

Render automatically redeploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update API endpoint"
git push origin main

# Render automatically detects changes and redeploys! ✅
```

### Manual Redeploy
If needed, go to your service → **Manual Deploy** → **Deploy Latest Commit**

---

## ✅ Testing Your Deployment

### Check Backend
```bash
curl https://fullstack-backend.onrender.com/api/hello
```

Expected response:
```json
{
  "message": "Hello from Backend! 🎉 Your frontend successfully connected to the backend.",
  "timestamp": "2026-05-11T...",
  "status": "success"
}
```

### Check Frontend
Visit `https://fullstack-frontend.onrender.com` in your browser

You should see: **"Hello from Backend! 🎉 Your frontend successfully connected to the backend."**

---

## 📊 Render Pricing (as of May 2026)

| Service | Free | Pro |
|---------|------|-----|
| Web Services | ✅ Included | $7/month |
| Static Sites | ✅ Included | - |
| Databases | ❌ Not available | - |
| Bandwidth | Limited | Generous |
| Sleep | ✅ After 15 min inactivity | ❌ No sleep |
| Auto-deploy | ✅ Yes | ✅ Yes |

### Free Tier Limitations
- Services may spin down after 15 minutes of inactivity (cold start ~30 seconds)
- 500 hours/month uptime limit
- 100 GB/month bandwidth
- Shared resources

### Upgrade to Pro
For production reliability, upgrade to paid plan to prevent service spin-down.

---

## 🐛 Troubleshooting

### Frontend Shows "Error: Failed to connect to backend"

**Solution:**
1. Check backend service is deployed and running
2. Verify `REACT_APP_API_URL` environment variable
3. Check backend CORS settings allow your frontend URL
4. Redeploy frontend after updating backend URL

### Backend Service Won't Start

**Solution:**
1. Check `npm start` script exists in backend/package.json
2. View deployment logs in Render Dashboard
3. Verify all dependencies in package.json
4. Check for port conflicts

### Build Command Fails

**Solution:**
```bash
# Test locally first
cd backend && npm install  # or cd frontend
npm run build
```

### 502 Bad Gateway Error

**Solution:**
- Backend service may be cold starting (takes 30-60 seconds)
- Wait a moment and refresh
- Check service logs for errors

---

## 📚 Deployment Architecture

```
GitHub Repository
       ↓
   [Render]
       ↓
   ┌───┴───┐
   ↓       ↓
Backend  Frontend
(Node)   (Static)
   ↓       ↓
  API    Website
```

**Deployment Flow:**
1. Push code to GitHub
2. Render webhook triggers automatically
3. Backend: `npm install` → `npm start`
4. Frontend: `npm install && npm run build` → static files served
5. Services communicate via HTTPS URLs

---

## 🔐 Security Best Practices

### Do's ✅
- Use environment variables for sensitive data
- Never commit `.env` file to Git
- Use HTTPS URLs for API calls
- Keep dependencies updated

### Don'ts ❌
- Don't hardcode API URLs
- Don't commit API keys or secrets
- Don't use HTTP in production
- Don't forget to update CORS settings

**Update backend CORS for production:**
```javascript
// backend/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

---

## 📈 Scaling Up

When ready for production:

1. **Upgrade Services to Pro** ($7/month each)
2. **Add Database** (PostgreSQL, MongoDB, etc.)
3. **Enable Custom Domain** (Point your domain to Render)
4. **Set up Monitoring** (Render provides logs and metrics)
5. **Configure Auto-scaling** (Pro plan feature)

---

## 🎓 Next Steps

After successful deployment:
1. Share your live app with others!
2. Monitor logs in Render Dashboard
3. Make code changes and watch auto-deploy
4. Consider upgrading for better reliability
5. Add database when needed

---

## 📞 Support Resources

- **Render Docs**: https://render.com/docs
- **Render Support**: support@render.com
- **Status Page**: https://status.render.com

---

**Your App is Now Live! 🎉** 

Visit your frontend URL and start using your deployed full-stack application!
