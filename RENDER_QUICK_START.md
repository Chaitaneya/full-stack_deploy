# Render Deployment - Quick Reference

## ⚡ 30-Second Overview

**Render** is a simple cloud platform that deploys directly from GitHub with zero Docker configuration needed.

### What is Render?
- Free tier available
- Auto-deploy from GitHub
- No Docker or Kubernetes knowledge needed
- Perfect for learning deployment

---

## 🎯 5-Minute Quick Start

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Full stack app"
git remote add origin https://github.com/YOUR_USERNAME/fullstack-app.git
git push -u origin main
```

### 2. Create Backend on Render
- Go to https://render.com
- New → Web Service
- Connect GitHub repository
- **Build Command**: `cd backend && npm install`
- **Start Command**: `cd backend && npm start`
- **Environment Variables**:
  - `NODE_ENV` = `production`
  - `FRONTEND_URL` = (Set after frontend deployment)
- Deploy ✅

### 3. Create Frontend on Render
- New → Static Site
- Select same repository
- **Build Command**: `cd frontend && npm install && npm run build`
- **Publish Directory**: `frontend/build`
- **Environment Variables**:
  - `REACT_APP_API_URL` = `https://YOUR-BACKEND.onrender.com`
- Deploy ✅

### 4. Update Backend
- Add backend Frontend URL environment variable
- Redeploy

---

## 📋 Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Render
- [ ] Backend URL added to frontend env vars
- [ ] Frontend URL added to backend env vars
- [ ] Both services redeployed
- [ ] Test frontend → connects to backend ✅

---

## 🔗 Quick Links

- **Full Guide**: See `DEPLOY_RENDER.md`
- **Render Dashboard**: https://render.com/dashboard
- **Status Page**: https://status.render.com

---

## 💡 Tips

✅ **Free tier works great** for learning
✅ **Auto-redeploy** on every GitHub push
✅ **Easy environment variables** setup
✅ **Logs available** in dashboard

⚠️ Services may sleep after 15 min inactivity (first request takes ~30 sec)
✅ Upgrade to Pro ($7/month) for always-on

---

**Ready?** Open [DEPLOY_RENDER.md](DEPLOY_RENDER.md) for full step-by-step guide!
