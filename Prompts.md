Phase 1: Architecture & Setup
Prompt 1: "I am building a vanilla JavaScript application that interfaces with the GitHub REST API. Can you provide a semantic HTML boilerplate and CSS structure for a user profile card and a search bar?"

Prompt 2: "What is the cleanest architectural pattern for handling asynchronous network requests using fetch() and async/await in JavaScript? I need to ensure I am properly transitioning between 'idle', 'loading', and 'success' states."

Phase 2: Core Logic & Error Handling
Prompt 3: "GitHub's API returns a 404 status code when a user isn't found, but fetch() doesn't throw an error for 404s. How can I manually catch this and render a clean 'User Not Found' UI state without crashing the app?"

Prompt 4: "The API returns timestamps in ISO 8601 format (e.g., 2023-01-25T12:00:00Z). Can you help me write a lightweight JavaScript utility function to parse this into a human-readable 'DD Mon YYYY' format?"

Prompt 5: "I need to chain API requests. Once I resolve the first promise for the user's profile, how can I use the repos_url from that payload to fetch their latest 5 repositories and map them to the DOM?"

Phase 3: Advanced Features & Refinement
Prompt 6: "For a 'Battle Mode' feature, I need to fetch data for two different GitHub users at the same time. Can you explain how to use Promise.all() to execute these requests concurrently rather than sequentially?"

Prompt 7: "What are the best practices for implementing a Dark Mode toggle using CSS custom properties (variables)? I want to ensure the transition is smooth and the color contrast remains accessible."
