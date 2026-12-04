/* hy4-ryancv — i18n dictionaries (fa default, en fallback) */
(function (global) {
  'use strict';
  const I18N = {
    fa: {
      lang: 'fa', dir: 'rtl',
      nav: { about: 'درباره من', resume: 'رزومه', works: 'نمونه کارها', blog: 'وبلاگ', contact: 'تماس', products: 'محصولات' },
      hero: { hello: 'سلام! من', name: 'رایان ادلرد', role: 'طراح و توسعهدهنده وب', location: 'کالیفرنیا، آمریکا', download: 'دانلود رزومه', contactMe: 'با من تماس بگیر', available: 'آماده همکاری هستم' },
      about: { title: 'درباره من', lead: 'سلام! من رایان ادلرد هستم.', body: 'طراح وب از کالیفرنیا، آمریکا. تجربه گستردهای در طراحی و ساخت وبسایت دارم و در وردپرس هم مهارت بالایی دارم.', age: 'سن', freedom: 'آزادی', work: 'کار', website: 'وبسایت' },
      services: { title: 'خدمات من', items: [
        { t: 'توسعه وب', d: 'وبسایتهای مدرن و سازگار با موبایل.' },
        { t: 'نویسندگی موسیقی', d: 'کپی، نوشتن، تنظیم و آهنگسازی.' },
        { t: 'عکاسی', d: 'عکاسی حرفهای محصول و پرتره.' },
        { t: 'برندسازی', d: 'ساخت هویت بصری برای برند شما.' }
      ] },
      pricing: { title: 'قیمتگذاری', popular: 'محبوب', hour: 'ساعت', order: 'سفارش دهید', features: ['توسعه وب','تبلیغات','توسعه بازی','نویسندگی موسیقی','عکاسی'] },
      facts: { title: 'حقایق جالب', albums: 'آلبوم گوش دادهشده', awards: 'جایزه کسبشده', coffee: 'فنجان قهوه', countries: 'کشور دیدنشده' },
      quote: { title: 'نقل قول', by: 'طراح وب' },
      resume: { title: 'رزومه', experience: 'تجربه', education: 'تحصیلات', jobs: [
        { date: '۲۰۱۳ - اکنون', role: 'طراح ارشد وب', company: 'Envato', desc: 'طراحی و توسعه رابطهای کاربری.' },
        { date: '۲۰۱۰ - ۲۰۱۳', role: 'توسعهدهنده فرانتاند', company: 'Creative Studio', desc: 'ساخت وبسایتهای واکنشگرا.' },
        { date: '۲۰۰۸ - ۲۰۱۰', role: 'طراح گرافیک', company: 'Design Co', desc: 'هویت بصری و مواد چاپی.' }
      ], schools: [ { date: '۲۰۰۴ - ۲۰۰۸', role: 'کارشناس طراحی گرافیک', company: 'دانشگاه هنر', desc: 'طراحی و رسانههای دیجیتال.' } ] },
      skills: { title: 'مهارتها', design: 'طراحی', coding: 'کدنویسی', knowledge: 'دانش', items: [
        { n: 'طراحی وب', v: 95 }, { n: 'UI/UX', v: 90 }, { n: 'فتوشاپ', v: 85 },
        { n: 'وردپرس', v: 90 }, { n: 'HTML/CSS', v: 95 }, { n: 'JavaScript', v: 80 }
      ] },
      testimonials: { title: 'نظرات مشتریان' },
      works: { title: 'نمونه کارها', all: 'همه', video: 'ویدیو', music: 'موسیقی', link: 'لینک', image: 'تصویر', gallery: 'گالری' },
      blog: { title: 'وبلاگ', readMore: 'بیشتر بخوانید' },
      contact: { title: 'تماس با من', address: 'آدرس:', email: 'ایمیل:', phone: 'تلفن:', form: 'فرم تماس', name: 'نام شما', subject: 'موضوع', message: 'پیام شما', send: 'ارسال پیام' },
      products: { title: 'محصولات', addToCart: 'افزودن به سبد', sale: 'تخفیف!' },
      footer: { rights: 'کلیه حقوق محفوظ است.', by: 'طراحی شده توسط' },
      admin: { title: 'پنل کاربری hy4-ryancv', subtitle: 'مدیریت قالبها و اطلاعات سایت', lang: 'زبان پیشفرض', template: 'قالب', theme: 'رنگ تم', dark: 'حالت تاریک', edit: 'ویرایش اطلاعات', save: 'ذخیره', reset: 'بازنشانی', preview: 'پیشنمایش', export: 'دریافت JSON', import: 'واردات JSON', data: 'دادهها', hi: 'خوش آمدید', logout: 'خروج', content: 'ویرایش محتوا', tabs: { general: 'عمومی', content: 'محتوا', theme: 'قالبها', advanced: 'پیشرفته' } }
    },
    en: {
      lang: 'en', dir: 'ltr',
      nav: { about: 'ABOUT', resume: 'RESUME', works: 'WORKS', blog: 'BLOG', contact: 'CONTACT', products: 'PRODUCTS' },
      hero: { hello: "Hello! I'm", name: 'Ryan Adlard', role: 'Web Designer & Developer', location: 'California, USA', download: 'DOWNLOAD CV', contactMe: 'CONTACT ME', available: 'Available for work' },
      about: { title: 'About Me', lead: "Hello! I'm Ryan Adlard.", body: 'Web designer from USA, California. I have rich experience in web site design and building.', age: 'Age', freedom: 'Freedom', work: 'Work', website: 'Website' },
      services: { title: 'My Services', items: [
        { t: 'Web Development', d: 'Modern and mobile-ready website.' },
        { t: 'Music Writing', d: 'Music copying, writing, arranging and composition.' },
        { t: 'Photography', d: 'Professional product and portrait photography.' },
        { t: 'Branding', d: 'Build a visual identity for your brand.' }
      ] },
      pricing: { title: 'Pricing', popular: 'Popular', hour: 'hour', order: 'ORDER NOW', features: ['Web Development','Advertising','Game Development','Music Writing','Photography'] },
      facts: { title: 'Fun Facts', albums: 'Albumes Listened', awards: 'Awards Won', coffee: 'Cups Of Coffee', countries: 'Countries Visited' },
      quote: { title: 'Quote', by: 'Web Designer' },
      resume: { title: 'Resume', experience: 'Experience', education: 'Education', jobs: [
        { date: '2013 - Present', role: 'Senior Web Designer', company: 'Envato', desc: 'Designing and developing UIs.' },
        { date: '2010 - 2013', role: 'Frontend Developer', company: 'Creative Studio', desc: 'Building responsive websites.' },
        { date: '2008 - 2010', role: 'Graphic Designer', company: 'Design Co', desc: 'Visual identity and print materials.' }
      ], schools: [ { date: '2004 - 2008', role: 'BA Graphic Design', company: 'Art University', desc: 'Design and multimedia.' } ] },
      skills: { title: 'Skills', design: 'Design', coding: 'Coding', knowledge: 'Knowledge', items: [
        { n: 'Web Design', v: 95 }, { n: 'UI/UX', v: 90 }, { n: 'Photoshop', v: 85 },
        { n: 'WordPress', v: 90 }, { n: 'HTML/CSS', v: 95 }, { n: 'JavaScript', v: 80 }
      ] },
      testimonials: { title: 'Testimonials' },
      works: { title: 'Works', all: 'All', video: 'Video', music: 'Music', link: 'Link', image: 'Image', gallery: 'Gallery' },
      blog: { title: 'Blog', readMore: 'Read More' },
      contact: { title: 'Get in Touch', address: 'Address:', email: 'Email:', phone: 'Phone:', form: 'Contact Form', name: 'Your Name', subject: 'Subject', message: 'Your Message', send: 'Send Message' },
      products: { title: 'Products', addToCart: 'Add to cart', sale: 'Sale!' },
      footer: { rights: 'All Rights Reserved.', by: 'Designed by' },
      admin: { title: 'hy4-ryancv User Panel', subtitle: 'Manage templates and site information', lang: 'Default language', template: 'Template', theme: 'Theme color', dark: 'Dark mode', edit: 'Edit information', save: 'Save', reset: 'Reset', preview: 'Preview', export: 'Export JSON', import: 'Import JSON', data: 'Data', hi: 'Welcome', logout: 'Logout', content: 'Edit content', tabs: { general: 'General', content: 'Content', theme: 'Templates', advanced: 'Advanced' } }
    }
  };
  global.I18N = I18N;
})(window);