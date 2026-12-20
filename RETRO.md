# TokenTuner — Project Retrospective

## 1. What went well?

Building TokenTuner helped me understand how a full-stack application is developed step by step. I successfully set up a Next.js and TypeScript project, created the landing page and analyzer, and connected Supabase for storing reports. I also implemented report sharing and email delivery.

One of the most useful achievements was building a deterministic cost calculation system. This separates the financial calculations from AI-generated information, making the estimates easier to test and explain.

I also added automated tests using Vitest. The test suite currently contains 17 passing tests across four test files. Running a production build helped me identify and fix a Next.js rendering compatibility issue.

## 2. What was the most challenging part?

Connecting different services was challenging because each service has its own configuration and requirements. Supabase needed database configuration and server-side credentials, while Resend required email API configuration.

Another challenge was handling AI intake without available API credits. Rather than spending money, I implemented a fallback response so users can continue with manual workload entry.

Understanding Next.js 16 Cache Components and its rendering behavior also required debugging. I learned that configuration approaches from older Next.js versions do not always work with newer features.

## 3. What would I improve with more time?

I would improve the accuracy and coverage of the model pricing catalogue by verifying every price directly against official provider documentation. I would also improve model-quality tiers with stronger benchmark evidence.

I would add more automated API tests, improve rate limiting with a persistent storage solution, and strengthen validation of public report data. I would also complete dynamic social-sharing images and improve the mobile user experience.

## 4. What did I learn?

I learned how to structure a Next.js application, use TypeScript, validate data with Zod, store records in Supabase, send emails through Resend, and write automated tests with Vitest.

I also learned the importance of protecting server-side secrets, validating API requests, handling external service failures, and keeping cost calculations deterministic.

Most importantly, I learned to break a large development assignment into smaller tasks and test each part before moving forward.

## 5. What would I do differently next time?

I would begin by converting the assignment into a detailed checklist and creating a smaller working prototype before adding external services.

I would also write tests earlier, maintain accurate development notes, verify pricing sources before using them, and plan security requirements before exposing API endpoints.

I would reserve time for deployment, documentation, and final testing instead of treating them as last-minute tasks.