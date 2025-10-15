This is a Next.js landing page for a family dentist, styled with Tailwind CSS.

## Getting Started

1) Install dependencies
npm install
npm install resend
```

2) Environment variables

Create `.env.local` in the project root:

```
RESEND_API_KEY=your_resend_api_key_here
```

3) Images

Copy your assets:

- From `D:\Dentist web\dentist images` to `public/dentist/`
- From `D:\Dentist web\people` to `public/people/`

Update component image paths if your filenames differ.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Main sections live in `src/components/` and are composed in `src/app/page.tsx`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Deploy (Vercel)

1) Push this repo to GitHub.
2) Import the repo in Vercel.
3) Set Environment Variable `RESEND_API_KEY` in Vercel Project Settings.
4) Deploy.

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
