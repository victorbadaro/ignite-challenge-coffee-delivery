# Ignite Coffee Delivery

This project was developed during Rocketseat's Ignite course.

## Technologies Used

- [React](https://reactjs.org)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Styled Components](https://styled-components.com/)
- [React Router DOM](https://reactrouter.com/web/guides/quick-start)
- [Phosphor Icons](https://phosphoricons.com/)
- [Biome](https://biomejs.dev/)

## Design Patterns

- **Styled Components**: Used for component styling, enabling the creation of reusable UI components with their own styles.
- **Component Composition**: Components are divided into smaller and reusable parts, following React principles.

## Setup and Configuration

### Prerequisites

- [Node.js](https://nodejs.org/en/) (version 18 or higher)
- [pnpm](https://pnpm.io/installation)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/victorbadaro/ignite-challenge-coffee-delivery.git
   ```
2. Navigate to the project directory:

   ```bash
   cd ignite-challenge-coffee-delivery
   ```
3. Install dependencies:

   ```bash
   pnpm install
   ```

### Running the Project

To start the development server, run the following command:

```bash
pnpm run dev
```

The application will be available at `http://localhost:5173`.

### Available Scripts

- **dev**: Starts the development server with hot reload

  ```bash
  pnpm run dev
  ```

- **build**: Generates the production version of the project (compiles TypeScript and runs Vite build)

  ```bash
  pnpm run build
  ```

- **lint**: Checks the code using Biome to find quality and style issues

  ```bash
  pnpm run lint
  ```

- **lint:write**: Checks the code using Biome and applies safe lint fixes

  ```bash
  pnpm run lint:write
  ```

- **format**: Checks the code formatting using Biome

  ```bash
  pnpm run format
  ```

- **format:write**: Formats the code using Biome

  ```bash
  pnpm run format:write
  ```

- **check**: Runs Biome lint and format checks together

  ```bash
  pnpm run check
  ```

- **check:write**: Runs Biome lint and format checks and applies safe fixes

  ```bash
  pnpm run check:write
  ```

- **preview**: Locally previews the production build

  ```bash
  pnpm run preview
  ```
