# Project: Geometric Shapes (Oval and Tetrahedron)

## Assignment Variants

- **Variant 3**: Oval
- **Variant 6**: Tetrahedron

## Functionality

### Oval
- Area and perimeter calculation
- Check if the shape is a circle
- Check intersection with coordinate axes
- Oval correctness validation

### Tetrahedron
- Volume and surface area calculation
- Tetrahedron correctness validation
- Determine if the base lies on coordinate planes
- Calculate volume ratio when intersected by a coordinate plane

## Project Structure

```
Design_Patterns/
├── src/
│   ├── entities/          # Entity classes
│   │   ├── Point.ts
│   │   ├── Shape.ts
│   │   ├── Oval.ts
│   │   └── Tetrahedron.ts
│   ├── factories/         # Factory Method pattern
│   │   ├── ShapeFactory.ts
│   │   ├── OvalFactory.ts
│   │   └── TetrahedronFactory.ts
│   ├── services/          # Business logic (calculations)
│   │   ├── OvalService.ts
│   │   └── TetrahedronService.ts
│   ├── validators/        # Data and result validation
│   │   ├── DataValidator.ts
│   │   ├── OvalValidator.ts
│   │   └── TetrahedronValidator.ts
│   ├── parsers/           # File reading and parsing
│   │   ├── FileParser.ts
│   │   └── ShapeParser.ts
│   ├── exceptions/        # Custom exceptions
│   │   ├── ValidationException.ts
│   │   ├── InvalidShapeException.ts
│   │   └── ParseException.ts
│   ├── constants/         # Constants and regular expressions
│   │   ├── regex.ts
│   │   └── shapes.ts
│   ├── utils/             # Utilities (logging)
│   │   └── logger.ts
│   ├── __tests__/         # Unit tests
│   └── index.ts           # Main application file
├── data/                  # Data files
│   ├── ovals.txt
│   └── tetrahedrons.txt
├── logs/                  # Application logs
├── package.json
├── tsconfig.json
├── jest.config.js
└── .eslintrc.json
```

## Technologies

- **TypeScript 5.3+** - static typing
- **Jest** - unit testing
- **Pino** - logging (console + file)
- **ESLint** - code style checking (Airbnb configuration)
- **ES6 Modules** - module system

## Installation and Usage

### Install Dependencies

```bash
npm install
```

### Build Project

```bash
npm run build
```

### Run Application

```bash
npm start
```

### Run in Development Mode

```bash
npm run dev
```

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Check Code Style

```bash
# Check
npm run lint

# Auto-fix
npm run lint:fix
```

## Input Data Format

### File for Ovals (data/ovals.txt)

Each line contains 4 numbers: `x1 y1 x2 y2`
- `(x1, y1)` - top-left point of the bounding rectangle
- `(x2, y2)` - bottom-right point of the bounding rectangle

Example:
```
0 4 6 0
-5 5 5 -5
1.5 3.5 4.5 0.5
```

### File for Tetrahedrons (data/tetrahedrons.txt)

Each line contains 12 numbers: `x1 y1 z1 x2 y2 z2 x3 y3 z3 x4 y4 z4`
- Coordinates of four vertices of the tetrahedron in 3D space

Example:
```
0 0 0 1 0 0 0 1 0 0 0 1
-1 -1 -1 1 -1 -1 -1 1 -1 -1 -1 1
```