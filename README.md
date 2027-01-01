# 🌐 LeadScout

### Discover. Extract. Organize. 

**LeadScout** is a lead discovery dashboard that helps users find potential business leads based on industry keywords and target countries. It discovers companies, extracts publicly available contact information from their websites, and stores the results in a PostgreSQL database.

---

<div align="left">

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

## ✨ Features

- **Company Discovery:** Search for companies using industry keywords and country codes.
- **Contact Extraction:** Scrape publicly available email addresses and phone numbers from company websites.
- **Search Insights:** View total matching companies, returned results, and saved records.
- **Dashboard Overview:** Monitor total leads, companies, countries covered, and recently discovered leads.
- **Lead Management:** View previously discovered companies and their extracted contact information.
- **Persistent Storage:** Store discovered leads in PostgreSQL.
- **Responsive Interface:** Clean dashboard interface with navigation and route-aware active states.
- **Error Handling:** Loading indicators, empty states, and API error feedback.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive layouts |
| shadcn/ui | UI components |
| Lucide React | Icons |
| Hunter API | Company discovery |
| Cheerio | Website HTML parsing and contact extraction |
| Prisma ORM | Database access and queries |
| PostgreSQL | Lead storage |
| Neon | Serverless PostgreSQL hosting |
| Vercel | Application deployment |

## 🏗️ Application Workflow

1. User enters an industry keyword and target country.
2. Hunter Discover API returns matching companies.
3. The application visits company websites and extracts available contact details.
4. Extracted information is processed and stored in PostgreSQL using Prisma.
5. Users can view search results, dashboard statistics, and saved leads.

## 📁 Project Structure

```text
lead-scraper/
├── app/
│   ├── api/
│   │   ├── discover/
│   │   │   └── route.ts
│   │   └── leads/
│   │       └── route.ts
│   ├── dashboard/
│   │   └── page.tsx
│   ├── discover/
│   │   └── page.tsx
│   ├── leads/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── dashboard/
│   ├── discover/
│   ├── layout/
│   ├── leads/
│   └── ui/
├── lib/
│   ├── prisma.ts
│   └── scraper.ts
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── generated/
│   └── prisma/
├── prisma7.config.ts
├── package.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL database
- Hunter API key

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/lead-scraper.git
cd lead-scraper
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_neon_pooled_connection_string"
DIRECT_URL="your_neon_direct_connection_string"
HUNTER_API_KEY="your_hunter_api_key"
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Apply database migrations

```bash
npx prisma migrate deploy
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access LeadScout.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL pooled connection string |
| `DIRECT_URL` | Direct PostgreSQL connection string for migrations |
| `HUNTER_API_KEY` | API key for Hunter company discovery |

**Important:** Never commit your `.env` file or expose API credentials publicly.

## 🚀 Deployment

LeadScout is designed to be deployed using **Vercel** with **Neon PostgreSQL**.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.
5. Verify database connectivity and lead discovery in production.

## 🔮 Possible Future Improvements

- Industry-based lead categorization.
- Advanced lead filtering and sorting.
- Pagination for large lead collections.
- Export leads to CSV or Excel.
- Improved contact validation and extraction.
- Duplicate lead management.

## 👨‍💻 Author

**Shital Ghatole**

Frontend / Web Engineer

[LinkedIn](YOUR_LINKEDIN_URL)

---

<div align="center">

**Built with ❤️ using Next.js, TypeScript and PostgreSQL.**

⭐ If you find this project interesting, consider giving it a star!

</div>