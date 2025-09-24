# GitHub Pages Deployment Guide

## การตั้งค่า GitHub Pages

### 1. เปิดใช้งาน GitHub Pages
1. ไปที่ repository ของคุณบน GitHub
2. คลิกที่ **Settings** tab
3. เลื่อนลงไปที่ **Pages** section
4. ใน **Source** เลือก **GitHub Actions**

### 2. การตั้งค่า Environment
1. ไปที่ **Settings** → **Environments**
2. คลิก **New environment**
3. ตั้งชื่อเป็น `github-pages`
4. คลิก **Configure environment**
5. ใน **Environment protection rules** ให้เลือก **Required reviewers** (optional)
6. คลิก **Save protection rules**

### 3. การ Deploy อัตโนมัติ
- เมื่อคุณ push code ไปที่ branch `main` GitHub Actions จะทำการ build และ deploy อัตโนมัติ
- เว็บไซต์จะอยู่ที่: `https://[username].github.io/Jakkrapart_portfolio/`

### 4. การ Deploy แบบ Manual
หากต้องการ deploy แบบ manual:

```bash
# Build โปรเจค
npm run build

# Deploy ไปยัง gh-pages branch
npx gh-pages -d dist
```

### 5. การตั้งค่า Custom Domain (Optional)
หากต้องการใช้ custom domain:
1. สร้างไฟล์ `CNAME` ในโฟลเดอร์ `public/`
2. ใส่ domain name ของคุณในไฟล์
3. ตั้งค่า DNS records ตามที่ GitHub แนะนำ

## ไฟล์ที่สำคัญ
- `vite.config.ts` - ตั้งค่า base URL สำหรับ GitHub Pages
- `.github/workflows/deploy.yml` - GitHub Actions workflow (ใช้ official actions)
- `package.json` - build scripts

## การแก้ไขปัญหา

### ปัญหา Permission Denied
หากเจอ error `Permission denied to github-actions[bot]`:
1. ตรวจสอบว่าได้ตั้งค่า **Environment** แล้ว
2. ตรวจสอบ **Permissions** ใน repository settings
3. ใช้ official GitHub Actions (`actions/deploy-pages@v4`)

### ปัญหาอื่นๆ
- หากเว็บไซต์ไม่แสดงผล ให้ตรวจสอบ base URL ใน `vite.config.ts`
- หาก build ล้มเหลว ให้ตรวจสอบ dependencies และ TypeScript errors
- หาก GitHub Actions ล้มเหลว ให้ตรวจสอบ workflow permissions

## ข้อมูลเพิ่มเติม
- ใช้ official GitHub Actions สำหรับความเสถียร
- ตั้งค่า proper permissions ใน workflow
- ใช้ environment protection rules สำหรับความปลอดภัย
