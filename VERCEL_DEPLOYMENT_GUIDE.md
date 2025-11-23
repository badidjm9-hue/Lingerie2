# 🚀 إرشادات النشر على Vercel - متجر سِر الأنوثة

## حل مشكلة 404: `lingerie-omega.vercel.app`

### 📋 المشاكل المحتملة والحلول:

#### 1. **مشكلة إعدادات Vercel**
تأكد من هذه الإعدادات في مشروع Vercel:

```
Framework Preset: Vite
Build Command: pnpm run build
Output Directory: dist
Install Command: pnpm install
```

#### 2. **عدم وجود ملف vercel.json**
تم إنشاء ملف `vercel.json` في المشروع لمعالجة مشاكل التوجيه في SPA.

#### 3. **حذف ونشر جديد**
إذا كانت المشكلة مستمرة، اتبع هذه الخطوات:

**أ) احذف النشر الحالي من Vercel:**
1. اذهب إلى dashboard Vercel
2. احذف المشروع `lingerie-omega`
3. احذف الملف المضغوط أو الرابط

**ب) أنشئ نشر جديد:**
```bash
# 1. ارفع الملفات إلى GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/repo-name.git
git push -u origin main

# 2. 连接 Vercel مع GitHub
# - اذهب إلى vercel.com
# - انقر "New Project"
# - اختر المستودع من GitHub
```

#### 4. **التحقق من البناء محلياً**
```bash
pnpm install
pnpm run build
pnpm run preview
```

#### 5. **رابط بديل للاختبار**
رابط GitHub Pages (إذا لم يعمل Vercel):
- احفظ الملفات في مجلد `dist`
- ارفع إلى GitHub Pages

#### 6. **تفحص الأخطاء**
إذا لم تعمل الحلول:
- فتح console المطور في المتصفح
- البحث عن أخطاء JavaScript
- تحقق من Network tab للأخطاء 404

### 🎯 **النتيجة المطلوبة:**
يجب أن يعمل الموقع على: `https://lingerie-omega.vercel.app`

### 📞 **الدعم:**
إذا استمرت المشكلة، قم بتوضيح:
1. الخطوة التي واجهت فيها الخطأ
2. screenshot للخطأ
3. كود الخطأ من console

---

## 🔧 **حلول سريعة:**

### حل 1: تحديث إعدادات Vercel
```
Build Command: pnpm build
Output Directory: dist
Install Command: pnpm install --frozen-lockfile
```

### حل 2: تغيير اسم المشروع
في Vercel Dashboard:
- غيّر اسم المشروع إلى: `sirr-alonoutha-lingerie`
- أو `sirr-lingerie-store`

### حل 3: استخدام npm بدلاً من pnpm
```json
{
  "scripts": {
    "build": "npm run build"
  }
}
```

---

**ملاحظة**: الملف `vercel.json` موجود الآن في المشروع وحل مشكلة 404 لـ SPA.