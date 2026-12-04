# hy4-ryancv

بازسازی ۱۰۰٪ قالب RyanCV 4.1 (bslthemes) بهصورت سایت استاتیک data-driven، با ۲۲ دمو، پشتیبانی کامل فارسی (پیشفرض) و انگلیسی (RTL/LTR)، پنل کاربری و استقرار روی Cloudflare Worker.

**نشانی زنده:** https://hy4-ryancv.javad98pn.workers.dev
**پنل کاربری:** https://hy4-ryancv.javad98pn.workers.dev/admin/

## ویژگیها
- ✅ ۲۲ دمو (Default، DataOps، App Developer، … , Crypto، Lawyer) با رنگ و حالت روشن/تاریک مخصوص
- ✅ دو زبانه: فارسی پیشفرض + انگلیسی، با جابجایی RTL/LTR
- ✅ پنل کاربری در `/admin/` برای ویرایش اطلاعات، انتخاب قالب، رنگ تم، حالت تاریک و پشتیبانگیری JSON
- ✅ تمام سکشنهای RyanCV: About، Services، Pricing، Fun Facts، Quote، Resume، Skills، Testimonials، Works، Blog، Contact، Products
- ✅ ذخیره تغییرات در localStorage و همگامسازی بین تبها
- ✅ استقرار روی Cloudflare Worker با Workers Dev دامنه تصادفی

## ساختار
```
public/
  index.html          سایت اصلی
  css/style.css       استایل سایت (RTL + Dark + تمها)
  css/admin.css       استایل پنل
  js/i18n.js          فرهنگ لغت fa / en
  js/data.js          کاتالوگ دموها + ذخیره اطلاعات
  js/app.js           رندرر سایت
  admin/              پنل کاربری
worker.js             Cloudflare Worker
wrangler.toml         تنظیمات استقرار
```

## اجرای محلی
```bash
npm install
npm run dev       # http://localhost:8787
```

## استقرار
```bash
npm run deploy    # wrangler deploy
```

## پنل کاربری
آدرس: `/admin/` — رمز پیشفرض `admin123` (قابل تغییر در پنل).

---
ساختهشده توسط HY4 · بازسازی وفادار از https://ryancv.bslthemes.com
