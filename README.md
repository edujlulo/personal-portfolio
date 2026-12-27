# Eduardo Javier Lulo | Software & Web Developer

Croydon, London · Eligible to work in the UK · English and Spanish

[View portfolio](https://eduardo-lulo-portfolio.netlify.app/) · [Read my CV](./CV%20-%20Eduardo%20Lulo.pdf) · [LinkedIn](https://www.linkedin.com/in/eduardo-lulo/) · [GitHub](https://github.com/edujlulo)

I build full-stack web applications with React, Next.js and TypeScript, and internal business applications with Microsoft Power Platform. My work includes a learner management system for a London training provider and a reporting app used by veterinary sonographers.

I’m looking for a junior software or web development role. I’m also interested in opportunities in QA, application support and web administration.

## Selected projects

### Intech Pathway Manager (IPM)

**Intech Centre, London · Software & Web Developer**

I built a model-driven Power Apps application to help staff manage course applications, enrolments and learner progress reviews.

- Designed the Dataverse tables and relationships that connect applicants, enrolments and learners.
- Customised forms with JavaScript so staff see the fields relevant to each learning aim.
- Automated appointment scheduling in Outlook and generated enrolment forms, individual learning plans and progress review PDFs from learner records.

**One upload workflow for 28 document types**

I replaced 28 separate upload workflows with one configurable Power Automate flow. Staff select a document type, and the flow routes the file to the correct SharePoint folder. Dataverse tracks the upload status without storing a second copy of the file.

I tested all 28 document types and verified the destination folder for each one.

_IPM is an internal application. Access to the app and its source code is restricted to authorised users._

### EchoSoft – Veterinary Ultrasound Reporting

**React · Next.js · TypeScript · Tailwind CSS · Supabase · PostgreSQL**

I built and maintained a web application that veterinary sonographers use to manage consultations, store ultrasound images and produce clinical reports.

- Created reusable templates for recording findings by organ and exporting completed reports as PDFs.
- Built responsive interfaces for desktop and mobile, with Supabase authentication and image storage.
- Tested new features and fixed issues reported by veterinary staff.

[View EchoSoft](https://eco-soft-web.vercel.app/en) · [Source code](https://github.com/edujlulo/echo-soft)

### Sami Vet – Veterinary Clinic Management

**React · Next.js · TypeScript · Tailwind CSS · Supabase · PostgreSQL**

I built Sami Vet to help clinic staff find a pet’s medical history, review previous visits and track vaccinations.

- Modelled the relationships between owners, pets and visits in PostgreSQL.
- Built reusable React components and defined TypeScript types for clinic records.

[View Sami Vet](https://sami-vet.netlify.app/) · [Source code](https://github.com/edujlulo/sami-vet)

## Early work

### Task Manager

I built this project while learning React to practise state management, hooks and controlled inputs. Users can create and edit tasks, filter by completion status and sort by date. Tasks persist across browser sessions using `localStorage`.

[View Task Manager](https://task-manager-eduardo.netlify.app/) · [Source code](https://github.com/edujlulo/task-manager)

## About this repository

This repository contains the source code for my portfolio website. I built it with HTML, Tailwind CSS and JavaScript, and deployed it on Netlify. The site loads individual project cards from HTML files in the `components` directory.

### Run locally

From the repository root, start a local HTTP server with Python 3.

```bash
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/) in your browser. The site uses `fetch()` to load the project cards, so serve it over HTTP instead of opening `index.html` directly.

## Get in touch

If you’re hiring or would like to discuss a project, [message me on LinkedIn](https://www.linkedin.com/in/eduardo-lulo/).
