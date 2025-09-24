# GitHub Pages Deployment Guide

## การตั้งค่า GitHub Pages

### 1. เปิดใช้งาน GitHub Pages
1. ไปที่ repository ของคุณบน GitHub
2. คลิกที่ **Settings** tab
3. เลื่อนลงไปที่ **Pages** section
4. ใน **Source** เลือก **GitHub Actions**

### 2. การ Deploy อัตโนมัติ
- เมื่อคุณ push code ไปที่ branch `main` GitHub Actions จะทำการ build และ deploy อัตโนมัติ
- เว็บไซต์จะอยู่ที่: `https://[username].github.io/Jakkrapart_portfolio/`

### 3. การ Deploy แบบ Manual
หากต้องการ deploy แบบ manual:

```bash
# Build โปรเจค
npm run build

# Deploy ไปยัง gh-pages branch
npx gh-pages -d dist
```

### 4. การตั้งค่า Custom Domain (Optional)
หากต้องการใช้ custom domain:
1. สร้างไฟล์ `CNAME` ในโฟลเดอร์ `public/`
2. ใส่ domain name ของคุณในไฟล์
3. ตั้งค่า DNS records ตามที่ GitHub แนะนำ

## ไฟล์ที่สำคัญ
- `vite.config.ts` - ตั้งค่า base URL สำหรับ GitHub Pages
- `.github/workflows/deploy.yml` - GitHub Actions workflow
- `package.json` - build scripts

## Troubleshooting
- หากเว็บไซต์ไม่แสดงผล ให้ตรวจสอบ base URL ใน `vite.config.ts`
- หาก build ล้มเหลว ให้ตรวจสอบ dependencies และ TypeScript errors
- หาก GitHub Actions ล้มเหลว ให้ตรวจสอบ secrets และ permissions
