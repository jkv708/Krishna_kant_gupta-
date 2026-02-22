# LIC Agent Website PRD

## Project Overview
Professional website for KrishnaKant Gupta, Independent LIC Agent

## Original Problem Statement
Create a modern, professional, mobile-first website for an independent agent of Life Insurance Corporation of India (LIC). Features include LIC plans showcase, lead generation via WhatsApp and contact forms, premium calculator, awards management, blog section, and admin dashboard.

## User Personas
1. **Prospective Insurance Buyers** - Individuals/families looking for LIC plans
2. **Existing Clients** - People seeking claim support or policy information
3. **Agent (Admin)** - KrishnaKant Gupta managing leads and content

## Core Requirements
- Showcase LIC insurance plans with details
- Generate leads via WhatsApp and contact form
- Premium calculator for quick estimates
- Awards & achievements display
- Blog for insurance education
- Admin dashboard for content management
- Mobile-first, professional design
- Legal compliance (Independent LIC Agent disclaimer)

## What's Been Implemented (Jan 2026)

### Backend (FastAPI + MongoDB)
- Plans API (CRUD) - 10 seeded LIC plans
- Leads API - Contact form submissions
- Awards API - Achievements management
- Testimonials API - Client reviews
- Blog API - Educational content
- Agent Info API - Profile management
- Admin authentication (Basic Auth)

### Frontend (React + Tailwind + Shadcn)
- **Home Page**: Hero section, stats, popular plans, testimonials, CTA
- **Plans Page**: Categorized plans (Term, Endowment, Money Back, Child, Pension, ULIP) with search/filter
- **Plan Detail**: Full plan info, benefits, eligibility, FAQs, WhatsApp CTA
- **Awards Page**: Achievements showcase
- **About Page**: Agent profile and philosophy
- **Contact Page**: Lead capture form
- **Blog Page**: Insurance articles
- **Calculator Page**: Premium estimation tool
- **Admin Dashboard**: Leads management, awards CRUD, profile settings

### Key Features
- Floating WhatsApp widget with quick options
- Pre-filled WhatsApp messages for each plan
- Premium calculator with multiple plan types
- Mobile-responsive design
- Royal Blue (#1e3a8a) + Amber (#d97706) theme
- Merriweather + Lato typography

## Technical Stack
- Frontend: React 19, Tailwind CSS, Shadcn UI
- Backend: FastAPI, Motor (MongoDB async)
- Database: MongoDB
- Styling: CSS-in-JS, Custom animations

## Prioritized Backlog

### P0 - Critical (Completed)
- [x] All pages functional
- [x] Lead capture working
- [x] WhatsApp integration
- [x] Admin dashboard

### P1 - High Priority (Future)
- [ ] Email notifications for leads (Skipped by user choice)
- [ ] Image upload for awards/agent photo
- [ ] Google Reviews integration
- [ ] SEO optimization

### P2 - Medium Priority (Future)
- [ ] WhatsApp Business API integration
- [ ] Multi-language support (Hindi)
- [ ] Lead analytics dashboard
- [ ] Appointment booking system

### P3 - Nice to Have
- [ ] Customer login/portal
- [ ] Policy renewal reminders
- [ ] Referral program tracking

## Next Action Items
1. Add agent's professional photo
2. Add LIC Agency Code to profile
3. Customize blog content with real articles
4. Set up Google Analytics
5. Consider email notifications integration

## Admin Credentials
- Username: admin
- Password: licagent2024
