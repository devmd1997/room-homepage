# Room Homepage

This is a solution to the [Room homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/room-homepage-BtdBY_ENq). This project is a fully responsive landing page built with modern web technologies, focusing on a clean design, interactive elements, and optimized performance.

![Project Screenshot](./screenshot.jpg) 
*(Note: You'll need to add a `screenshot.jpg` of your project to the root directory for the image to display.)*

**Live Demo:** your-live-demo-url.com

---

## ✨ Features

- **Fully Responsive Design**: Adapts seamlessly to mobile, tablet, and desktop screen sizes.
- **Interactive Hero Slider**: Users can cycle through featured content with interactive arrow buttons.
- **Mobile-First Navigation**: A clean, accessible hamburger menu for smaller screens.
- **Modern CSS Layouts**: Utilizes CSS Grid and Flexbox for robust and flexible page structure.
- **Optimized Assets**: Leverages the Next.js Image component for automatic image optimization and improved loading performance.

---

## 🛠️ Tools & Technologies Used

This project was built using a modern tech stack to ensure a high-quality, maintainable, and performant web application.

- **Next.js**: A powerful React framework that enables features like server-side rendering and static site generation. It provides a great developer experience with features like file-system based routing and built-in optimizations.
- **React**: A JavaScript library for building user interfaces with a component-based architecture.
- **TypeScript**: Adds static typing to JavaScript, which helps in catching errors early and improving code quality and maintainability.
- **Sass/SCSS**: A CSS preprocessor that adds powerful features like variables, nesting, and mixins to CSS, making stylesheets more organized and manageable.
- **CSS Modules**: Used for scoping CSS styles locally to components, preventing class name conflicts and creating a modular styling system.
- **Material-UI**: The `useMediaQuery` hook was used to implement responsive logic directly within React components, allowing for dynamic changes based on screen size.

---

## 🎨 Sass (SCSS) Implementation

Sass was used to create a structured, maintainable, and scalable styling architecture. The approach is broken down as follows:

### 1. **Modular Structure**
The styles are organized into logical modules:
- `_variables.scss`: Centralizes all design tokens, such as colors, font families, font sizes, and spacing units. This makes it easy to maintain a consistent design system and apply global theme changes.
- `_mixins.scss`: Contains reusable blocks of CSS, most notably a `breakpoint` mixin. This allows for writing media queries in a clean and consistent way across all component styles.

### 2. **Global Styles & Presets**
`globals.scss` sets the base styles for the entire application. It also defines typography helper classes (e.g., `.text-preset-1`, `.text-preset-3-semi-bold`) that apply consistent text formatting, reducing code duplication.

### 3. **Component-Scoped Styles**
By using **CSS Modules** (e.g., `hero.module.scss`), styles are scoped to their respective components. This is a powerful feature that prevents style leakage and conflicts. Each class name is automatically made unique, so you can use simple, descriptive names like `.container` or `.title` in different files without any issues.

---

## 🖼️ Next.js Image Component

The Next.js `<Image>` component was used in place of the standard HTML `<img>` tag to take advantage of its powerful built-in optimizations.

### Key Benefits Utilized:

- **Automatic Optimization**: Next.js automatically serves images in modern, optimized formats like WebP (if the browser supports it) and resizes them for different devices. This significantly reduces file size and improves page load times.
- **Lazy Loading**: Images are loaded only when they enter the viewport, which speeds up the initial page load and saves bandwidth.
- **Cumulative Layout Shift (CLS) Prevention**: The `<Image>` component requires `width` and `height` props (or the `fill` prop), which allows the browser to reserve space for the image before it loads, preventing the page content from jumping around.

### Implementation Example

In this project, the `fill` prop was used to make images responsive within their parent containers. The `sizes` attribute was also provided to give the browser more information about how the image will be displayed at different viewport sizes, allowing Next.js to serve the most appropriately sized image file.

```typescriptreact
<div className="displayImage">
  <Image
    fill
    src="/image-about-dark.jpg"
    alt="about us"
    sizes="100vw, (min-width: 1440px) 33vw"
    style={{ objectFit: 'cover' }}
  />
</div>
```

---

## 🚀 Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/room-homepage.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd room-homepage
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

Open http://localhost:3000 in your browser to see the result.