# Study Point Teaching Center - Coaching Management System

একটি সম্পূর্ণ পেশাদার কোচিং ম্যানেজমেন্ট সিস্টেম যা ডকুমেন্ট, স্টুডেন্ট অ্যাক্টিভিটি, পেমেন্ট, রেজাল্ট এবং ভর্তি সব কিছু পরিচালনা করে।

## 🌟 প্রধান ফিচার

✅ **ড্যাশবোর্ড** - সম্পূর্ণ ওভারভিউ  
✅ **ডকুমেন্ট ম্যানেজমেন্ট** - সব ডকুমেন্ট সংরক্ষণ ও সম্পাদনা  
✅ **স্টুডেন্ট ম্যানেজমেন্ট** - রেজিস্ট্রেশন ও প্রোফাইল  
✅ **অ্যাক্টিভিটি ট্র্যাকিং** - ক্লাস, অ্যাসাইনমেন্ট, ট্যাস্ক  
✅ **পেমেন্ট গেটওয়ে** - অনলাইন পেমেন্ট ইন্টিগ্রেশন  
✅ **রেজাল্ট ম্যানেজমেন্ট** - পরীক্ষার ফলাফল  
✅ **মোবাইল রেসপন্সিভ** - সব ডিভাইসে কাজ করে  
✅ **মাল্টি-ইউজার সাপোর্ট** - Admin, Manager, Teacher, Student, Parent

## 🛠️ টেকনোলজি

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Python 3.8+ (Flask)
- **Database**: MySQL 5.7+
- **Server**: Apache/Nginx

## 📁 প্রজেক্ট স্ট্রাকচার

```
Study-Point-Teaching-Center/
├── frontend/
│   ├── index.html
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   │   └── dashboard.css
│   ├── js/
│   │   ├── app.js
│   │   ├── api.js
│   │   ├── auth.js
│   │   └── utils.js
│   └── pages/
│       ├── dashboard.html
│       ├── students.html
│       ├── documents.html
│       ├── payments.html
│       ├── results.html
│       └── admission.html
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── requirements.txt
│   ├── routes/
│   │   ├── auth.py
│   │   ├── students.py
│   │   ├── documents.py
│   │   ├── payments.py
│   │   ├── results.py
│   │   └── admission.py
│   ├── models/
│   │   ├── user.py
│   │   ├── student.py
│   │   ├── document.py
│   │   ├── payment.py
│   │   ├── result.py
│   │   └── admission.py
│   └── utils/
│       ├── database.py
│       ├── validators.py
│       └── helpers.py
├── database/
│   ├── schema.sql
│   └── seed_data.sql
├── config/
│   ├── database.ini
│   └── app.config.json
└── docs/
    ├── INSTALLATION.md
    ├── API_DOCUMENTATION.md
    └── USER_GUIDE.md
```

## 🚀 দ্রুত শুরু

### Prerequisites
- Python 3.8+
- MySQL 5.7+
- Modern Web Browser

### ইনস্টলেশন

1. Repository ক্লোন করুন
2. Database সেটআপ করুন (database/schema.sql)
3. Backend dependencies ইনস্টল করুন: `pip install -r requirements.txt`
4. Backend চালান: `python app.py`
5. Frontend ব্রাউজারে খুলুন

## 👥 ইউজার টাইপ

- **Admin**: সম্পূর্ণ কন্ট্রোল এবং অ্যাক্সেস
- **Manager**: কোচিং সেন্টার ম্যানেজমেন্ট
- **Teacher**: ক্লাস এবং স্টুডেন্ট ম্যানেজমেন্ট
- **Student**: নিজের তথ্য এবং রেজাল্ট দেখা
- **Parent**: সন্তানের অগ্রগতি ট্র্যাক করা

## 📞 সাপোর্ট

যেকোনো সমস্যার জন্য Issues খুলুন অথবা Pull Request সাবমিট করুন।

---

**ডেভেলপার**: ranamozumder841  
**লাইসেন্স**: MIT  
**আপডেট**: 2026-05-09
