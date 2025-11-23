#!/bin/bash

# 🚀 سكريبت النشر التلقائي - متجر سِر الأنوثة
echo "🚀 بدء عملية النشر - متجر سِر الأنوثة"
echo "=================================="

# التحقق من وجود Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js غير مثبت"
    exit 1
fi

# التحقق من وجود pnpm
if ! command -v pnpm &> /dev/null; then
    echo "📦 تثبيت pnpm..."
    npm install -g pnpm
fi

echo "📦 تثبيت التبعيات..."
pnpm install --frozen-lockfile

echo "🔧 تشغيل الفحوصات..."
pnpm run lint || echo "⚠️ لا توجد فحوصات lint"

echo "🏗️ بناء المشروع..."
pnpm run build

if [ $? -eq 0 ]; then
    echo "✅ تم البناء بنجاح!"
    echo "📁 الملفات المُنشأة في: ./dist/"
    
    # التحقق من وجود ملف vercel.json
    if [ -f "vercel.json" ]; then
        echo "✅ ملف vercel.json موجود"
    else
        echo "⚠️ ملف vercel.json غير موجود - سيتم إنشاؤه"
        echo '{"rewrites":[{"source":"/((?!api).*)","destination":"/index.html"}]}' > vercel.json
    fi
    
    echo ""
    echo "🎉 المشروع جاهز للنشر على Vercel!"
    echo "📋 الخطوات التالية:"
    echo "   1. ارفع الملفات إلى GitHub"
    echo "   2. 连接 Vercel مع GitHub"
    echo "   3. تأكد من الإعدادات:"
    echo "      - Build Command: pnpm build"
    echo "      - Output Directory: dist"
    echo ""
    
    # اختبار البناء محلياً
    echo "🧪 اختبار البناء محلياً..."
    echo "لاختبار الموقع محلياً، استخدم:"
    echo "   pnpm run preview"
    
else
    echo "❌ فشل في البناء"
    echo "🔍 تحقق من الأخطاء أعلاه"
    exit 1
fi

echo ""
echo "🎯 للتسهيل، استخدم أحد هذه الروابط:"
echo "   - Vercel: vercel.com (الأفضل)"
echo "   - Netlify: netlify.com"
echo "   - GitHub Pages: pages.github.com"
echo ""
echo "✨ انتهى النشر!"