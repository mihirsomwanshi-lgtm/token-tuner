# TokenTuner — Project Retrospective

## 1. What went well?

Building TokenTuner helped me understand how a full-stack web application can be developed step by step. I successfully set up a Next.js project using TypeScript and created the main landing page and analyzer interface. I also learned how to organize application code into separate components and library files instead of putting all the functionality in one place.

One of the most useful achievements was implementing a deterministic cost calculation system. It calculates estimated monthly spending using request volume, input tokens, output tokens, and model pricing. I separated these calculations from AI-generated information, which makes the financial logic easier to test and explain.

I also integrated Supabase to store reports and implemented public report-sharing links. Resend was added for sending report links through email. These integrations helped me understand how a frontend application communicates with external services through backend API routes.

Another positive result was setting up automated tests using Vitest. The project now has 20 passing automated tests across four test files. I also successfully ran ESLint and the production build without errors. Overall, completing the main working features gave me confidence in building and testing a full-stack application.

## 2. What was the most challenging part?

The most challenging part was connecting different external services and understanding how they work together. Supabase required database configuration, environment variables, and separate handling of public and server-side credentials. Resend also required API configuration and an understanding of email delivery restrictions.

Another challenge was working with AI-powered intake without having available OpenAI API credits. The original idea was to let users describe their workloads in plain English and convert those descriptions into structured information. However, the API returned an insufficient-quota error. Instead of spending money to continue, I kept manual workload entry available and implemented fallback handling so that the rest of the application could still be used.

Understanding newer Next.js behavior was also difficult. I encountered a rendering compatibility issue involving Next.js 16 Cache Components. Some configuration approaches I initially considered did not work with the version of Next.js being used, so I had to investigate the problem and adjust the implementation.

I also found that building an optimizer involves more than comparing prices. Caching, batch processing, model selection, and quality requirements must be handled carefully to avoid misleading savings estimates. These challenges taught me the importance of debugging, validating assumptions, and keeping the application usable when external services are unavailable.

## 3. What would I improve with more time?

With more development time, I would first improve the accuracy and completeness of the model pricing catalogue. Pricing changes frequently, so I would verify every model's input and output prices against official provider documentation and record when each price was last checked. I would also improve the model-quality tiers using reliable benchmark evidence instead of relying only on price differences.

I would strengthen the optimization engine by adding more accurate model eligibility rules for different workload types. For example, a model that is inexpensive may not necessarily provide sufficient quality for complex coding or agentic tasks. The recommendations should clearly explain their assumptions and limitations.

I would also improve backend security. The current prototype uses basic in-memory rate limiting, which is not sufficient for a production application with multiple server instances. I would replace it with a persistent rate-limiting solution and add stronger request validation, safer public-report handling, and additional protection against automated abuse.

Another improvement would be to add more automated API tests, especially for report creation, email delivery, invalid requests, and failure scenarios. I would further verify dynamic social-sharing previews, improve mobile responsiveness, and conduct Lighthouse performance testing. These changes would make TokenTuner more reliable, secure, and useful for real users.


## 4. What did I learn?

This project helped me develop a better understanding of full-stack web development. I learned how to create a Next.js application using TypeScript, organize its pages and components, and implement API routes for server-side functionality. I also gained practical experience using Zod to validate structured input and reject invalid data.

I learned how Supabase can be used to store application records and how server-side credentials must be protected. Integrating Resend helped me understand how an application can send emails through an external service. I also learned that external services can have configuration requirements and usage restrictions that affect development.

A particularly important lesson was how to keep financial calculations deterministic. The cost engine should use defined pricing data and mathematical calculations rather than depending on an AI model to calculate costs. I also learned how caching and batch processing can affect estimated spending, and why optimization assumptions must be clearly explained.

Using Vitest taught me how automated tests can check individual functions and catch errors before deployment. Running ESLint and the production build also helped me understand the importance of checking code quality and application compatibility.

Finally, I learned that a large assignment becomes more manageable when divided into smaller tasks. Building, testing, debugging, and documenting features separately made the development process easier to follow.

## 5. What would I do differently if I started again?

If I started this project again, I would begin by converting the assignment into a detailed checklist and dividing the work into smaller milestones. This would help me understand all the requirements before writing code and reduce the chance of forgetting important deliverables.

I would first create a smaller working prototype with the main workload form, cost calculation, and results page. Once those features were working correctly, I would add external services such as Supabase, email delivery, and AI-powered intake. This would make debugging easier and help me avoid depending on external services too early.

I would also write automated tests earlier in development. Testing the cost calculations, optimization logic, input validation, and savings calculations from the beginning would make it easier to identify mistakes. I would maintain more accurate development notes and update documentation whenever I completed a major feature.

Another improvement would be to verify provider pricing and model capabilities carefully before using them in recommendations. I would also plan security requirements earlier, including request limits, input validation, protection of API keys, and safe handling of public reports.

Finally, I would reserve dedicated time for deployment, documentation, and final testing instead of treating them as last-minute tasks. Overall, I would follow a more structured development process and validate each feature before moving to the next one.