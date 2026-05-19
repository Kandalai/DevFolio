# Premium Full-Stack Portfolio

A modern, server-side rendered personal portfolio website designed to showcase projects and skills with a highly premium aesthetic.

## Features
- **Pure HTML/CSS Frontend**: The frontend relies entirely on HTML and CSS for maximum performance and accessibility, utilizing CSS-only scroll and hover animations.
- **Server-Side Rendered (SSR)**: Powered by a Node.js and Express backend using the EJS template engine to dynamically inject project data directly into the HTML before sending it to the client.
- **MongoDB Integration**: Pre-configured Mongoose schemas ready to pull your live project data from a MongoDB database. (Falls back gracefully to mock data if a database isn't connected).
- **Premium Design**: Dark-mode styling, glassmorphism elements, and vibrant gradient accents for a striking first impression.

## Tech Stack
*   **Frontend**: HTML5, Vanilla CSS3 (Custom Variables, Flexbox, Grid)
*   **Backend**: Node.js, Express.js, EJS (Embedded JavaScript templates)
*   **Database**: MongoDB & Mongoose (ODM)
*   **Deployment**: Pre-configured for Vercel Serverless Functions

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your local machine.

### Installation & Local Setup
1. Clone the repository to your local machine.
2. Navigate into the project directory and install the dependencies:
   ```bash
   npm install
   ```
3. Start the local server:
   ```bash
   node api/index.js
   ```
4. Open your browser and navigate to `http://localhost:3000`.

### Database Configuration (Optional)
To use your own project data instead of the built-in mock data:
1. Create a MongoDB database (e.g., using MongoDB Atlas).
2. Create a `.env` file in the root of your project.
3. Add your connection string to the `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/portfolio
   ```

## Deployment
This project is configured out-of-the-box for **Vercel**.
1. Push this code to a GitHub repository.
2. Log into [Vercel](https://vercel.com/) and create a new project.
3. Import your GitHub repository. Vercel will automatically detect the `vercel.json` configuration and deploy your Express backend as serverless functions.
