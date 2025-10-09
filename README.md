# Simple-Calculator
## Deployment: https://serzhkonserzh.github.io/Simple-Calculator

### 1. Task: https://docs.google.com/document/d/1zpXXeSae-BlcxPKgw3DhxZA92cspVailrPYoaXSYrW8/edit
### 2. How to run the app:

- **Clone the repository:**

 ``` git clone https://github.com/SerzhKonserzh/Simple-Calculator.git ```

- **Install dependencies:**

 ``` npm install ```

- **Dev:**

    Start dev-server with live-reload:

    ``` npm run dev ```

- **Build:**
  
    Generate an optimized production build:

    ``` npm run build ```

    The bundled files will be placed in the dist/ folder, ready for deployment.
      
### 3. Description:

A simple calculator built with vanilla JavaScript, HTML, and CSS. Supports basic arithmetic operations: addition, subtraction, multiplication, division, percentage, and sign toggle.

### 4. Features:
- **Basic operations: +, −, ×, ÷**
- **Percentage (%) calculation**
- **Sign toggle (±)**
- **Division by zero protection**
- **User-friendly UI**

### 5. Project Structure:


        ```
        calculator/
        ├── src/
        │   ├── index.html
        │   ├── main.js
        │   └── js/
        |       ├── calculations/
        |       |   └── ...
        |       ├── components/
        |       └── ...
        |       ├── functions/
        |       └── ...
        ├── dist/
        │   ├── index.html
        │   ├── main.js
        ├── .husky
        ├── .prettierrc
        ├── eslint.config.mjs
        ├── package-lock.json
        ├── package.json
        ├── webpack.config.js
        
        ```

  The `calculations` folder contains functions for converting mathematical expressions into Reverse Polish Notation (RPN), as well as functions for evaluating the resulting RPN expressions.
  
  The `functions` folder contains additional functions required for correct computation handling.
  
  The `components` folder contains the logic for the main application component (the calculator) and the logic for the theme-switching component.



### 6. Technologies Used:
- JavaScript (ES6+)
- Webpack 5 – for module bundling and optimization
- HTML5 & CSS3 – for structure and styling
