# RecipeHub 🍽️

**RecipeHub** is a React-based recipe application built with Vite. It demonstrates React components, component tree hierarchy, reusable components, and passing data between components using props.

The application displays a collection of 10 American-style recipes, including ingredients and cooking instructions.

## Features

- Displays 10 American-style recipes.
- Reusable React components.
- Displays individual recipe titles.
- Shows ingredients for each recipe.
- Provides cooking instructions.
- Uses props to pass recipe data between components.
- Responsive two-column recipe layout.
- Handles an empty recipe list gracefully.

## Technologies Used

- React
- JavaScript
- JSX
- Vite
- HTML
- CSS
- Node.js
- npm

## Project Structure

```text
recipehub/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── RecipeList.jsx
│   │   ├── RecipeCard.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── eslint.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code or another code editor

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate into the project

```bash
cd recipehub
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173/
```

## React Components

### App.jsx

The parent component that stores the recipe data and passes it to RecipeList through props.

### RecipeList.jsx

Receives the recipes array and uses the JavaScript map() method to render individual RecipeCard components.

### RecipeCard.jsx

Receives an individual recipe through props and displays its title, ingredients, and cooking instructions.

### Footer.jsx

Displays the application footer.

## Component Data Flow

```text
App.jsx
   |
   v
RecipeList.jsx
   |
   v
RecipeCard.jsx

App.jsx
   |
   v
Footer.jsx
```

## Testing

The application should be tested to verify:

- All recipes display correctly.
- Recipe titles, ingredients, and instructions are rendered.
- Props are passed correctly between components.
- The footer appears correctly.
- An empty recipe list does not crash the application.

## Screenshots

Add screenshots of the working RecipeHub application in this section.

Suggested screenshot:

```markdown
![RecipeHub Application](./screenshots/recipehub.png)
```

## Learning Objectives

This project demonstrates:

1. Creating React functional components.
2. Understanding parent, child, and sibling component relationships.
3. Passing data between components using props.
4. Rendering lists using the map() method.
5. Using unique keys when rendering React lists.
6. Organizing a React application into reusable components.

---

**RecipeHub** — Built with React and Vite as part of the Moringa School Module 3 technical lesson on React Components, Component Tree, and Props.