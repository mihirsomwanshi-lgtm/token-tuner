## 1. What was the hardest bug you encountered?

The hardest bug I encountered was a rendering compatibility issue involving Next.js 16 Cache Components. I was implementing the public report page and dynamic Open Graph image for sharing reports on social media. Some of the runtime configuration I initially considered was incompatible with the newer Next.js rendering behavior.

The issue took time to understand because the application needed to support both dynamic report content and social preview generation. I investigated the compatibility problem and adjusted the implementation by removing the incompatible Edge runtime declaration from the Open Graph image route. I then verified that the production build completed successfully.

This experience taught me that framework versions and rendering behavior matter when implementing server-side features. I also learned to investigate the actual error rather than repeatedly trying configuration changes without understanding their effect.

## 2. What decision did you reverse, and why?

Initially, I wanted the plain-English AI intake feature to be the main way users entered their workloads. The idea was that users could describe their usage in ordinary language and the application would extract the required structured information automatically.

However, I encountered an OpenAI API insufficient-quota error because I did not have available API credits for successful live testing. I realized that making the entire application dependent on AI intake would prevent users from accessing the main cost-analysis functionality.

I therefore kept manual workload entry available as a fallback and added handling for AI intake failures. This allowed users to enter their workload details directly and still receive cost calculations and optimization recommendations.

I reversed this decision because reliability and usability were more important than making one feature mandatory. I learned that an AI-powered application should still provide useful functionality when its AI service is unavailable.

## 3. How did your intake prompt evolve? Include a failed input.

My initial AI intake prompt was relatively simple. I wanted users to describe their LLM usage in plain English and have the application extract the workload information.

As I developed the feature, I realized that a general text response was not sufficient for reliable cost calculations. The application needed specific structured fields, including provider, model, request volume, input tokens, and output tokens.

I therefore improved the prompt to request structured JSON output containing the required workload fields. I also added schema validation using Zod so that the application could check the extracted data before using it. Invalid or incomplete AI output should not be treated as valid workload information.

One important limitation I encountered was that live testing was restricted by an OpenAI insufficient-quota error. This meant I could not fully verify successful live extraction. I kept manual workload entry available so users could still use the analyzer.

This taught me that good prompting is not just about asking an AI model a question. The output must also follow a predictable structure and be validated before the application depends on it.

## 4. How did you use an AI coding tool, and what error did you catch?

I used ChatGPT as an AI coding assistant throughout the development of TokenTuner. I used it to understand implementation approaches, debug errors, improve TypeScript and React code, write and review functions, and help organize project documentation.

ChatGPT helped me work through issues involving Next.js, Supabase integration, API validation, and automated testing. However, I learned that AI-generated code should not be accepted without verification.

One example was during the development of the analyzer interface. Some suggested JSX changes resulted in duplicate elements and syntax errors. I caught these issues by running ESLint and checking the production build. I then corrected the duplicate markup and reran the checks.

This taught me that AI coding assistants can improve development speed, but the developer is still responsible for understanding, testing, and verifying the generated code. I used automated checks rather than assuming that code suggested by AI was automatically correct.

## 5. What are your self-ratings?

I would rate my current skills as follows:

- **Programming: 4.5/5** — I was able to build a full-stack application using Next.js, TypeScript, Supabase, and other tools. I also implemented cost calculations, API routes, validation, and automated tests. I still have more to learn about production-level architecture and security.

- **Product thinking: 4/5** — I understood the main problem TokenTuner was trying to solve and built features around workload analysis, cost optimization, and report sharing. I also considered fallback behavior when AI services were unavailable.

- **AI tool usage: 3.5/5** — I used ChatGPT to assist with coding, debugging, and documentation. I learned that AI-generated suggestions need to be checked and tested rather than accepted automatically.

- **Debugging: 4.1/5** — I worked through issues involving JSX syntax, Next.js rendering compatibility, API validation, and build failures. I used linting, automated tests, and production builds to identify and correct problems.

- **Communication: 5/5** — I documented implementation decisions, limitations, pricing assumptions, and development progress. I also conducted three genuine customer conversations and used feedback to understand the problem better.

These ratings represent my current confidence after completing the project. They are self-assessments, not formal evaluations. I recognize that I still need to improve my experience with production security, financial accuracy, and independent model benchmarking.
