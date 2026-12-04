# hy4-ryancv

بازسازی ۱۰۰٪ قالب RyanCV 4.1 (bslthemes) — سایت استاتیک data-driven با ۲۲ دمو، فارسی (پیشفرض) و انگلیسی (RTL/LTR)، پنل کاربری و استقرار Cloudflare Worker.

## ویژگیها
- ۲۲ دمو با رنگ و حالت روشن/تاریک مخصوص
- دو زبانه: فارسی پیشفرض + انگلیسی، جابجایی RTL/LTR
- پنل کاربری `/admin/` — ویرایش اطلاعات، انتخاب قالب، رنگ تم، حالت تاریک، پشتیبانگیری JSON
- تمام سکشنها: About، Services، Pricing، Fun Facts، Quote، Resume، Skills، Testimonials، Works، Blog، Contact، Products
- ذخیره در localStorage و همگامسازی بین تبها
- استقرار Cloudflare Worker با دامنه workers.dev

## اجرا
```bash
npm install
npm run dev       # http://localhost:8787
npm run deploy    # wrangler deploy
```

## پنل کاربری
`/admin/` — رمز پیشفرض `admin123`.

---
HY4 · https://ryancv.bslthemes.com