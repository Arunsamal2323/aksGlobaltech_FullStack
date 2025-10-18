# AKS Globaltech Website

Welcome to **AKS Globaltech**, a modern IT services and solutions company. This repository contains the codebase for the official AKS Globaltech website, showcasing company services, projects, internship programs, contact forms, and more.

---

## 🌐 Website Features

- Responsive design for desktop, tablet, and mobile
- Services Section: IT Consulting, Software Development, Mobile App Development, Data Science, Blockchain, Digital Marketing
- About Us: Company overview, stats, core values, and achievements
- Portfolio: Showcase completed projects
- Client Reviews: Highlight testimonials
- Internship Programs: List available internships with details and apply option
- Contact Form: Users can send inquiries directly via email
- SEO Optimized
- Tailwind CSS for modern UI
- React Router SPA navigation
- Django Admin for backend management
- Email notifications for user queries

---

## 🛠️ Technology Stack

- **Frontend**: React.js, Tailwind CSS, Lucide Icons, React Hot Toast
- **Backend**: Django, Django REST Framework
- **Database**: SQLite (default), compatible with PostgreSQL/MySQL
- **API**: RESTful APIs
- **Deployment**: Nginx + uWSGI or preferred hosting

---

## 🏗️ Project Structure
```

aks-globaltech/
│
├── backend/ # Django backend
│ ├── coremodels/ # Models for Services, Internship Programs, Contact Messages
│ ├── serializers.py
│ ├── views.py
│ ├── admin.py
│ └── settings.py
│
├── frontend/ # React frontend
│ ├── src/
│ │ ├── components/ # Hero, Services, About, Contact, etc.
│ │ ├── pages/ # AboutUs, ContactUs, Services detail pages
│ │ ├── services/ # API service functions
│ │ ├── App.jsx
│ │ └── index.jsx
│ └── public/
│ └── index.html
│
├── README.md
└── requirements.txt

```


---

## 🚀 Getting Started

### Backend

1. Create and activate a virtual environment , Create superuser and Start server
```bash
python -m venv venv
source venv/bin/activate   # Linux/Mac
venv\Scripts\activate      # Windows

pip install -r requirements.txt

python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```



