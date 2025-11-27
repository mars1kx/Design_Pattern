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
# Run Task 1 application (Factory Method pattern demonstration)
npm start

# Run Task 2 application (Repository, Specification, Observer patterns demonstration)
npm run start:task2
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

## Task 2 - Additional Patterns

### Implemented Patterns

#### 1. **Repository Pattern** (`ShapeRepository`)
- Centralized storage for all geometric shapes
- Methods: `add()`, `remove()`, `getById()`, `getAll()`, `find()`, `sort()`, `count()`, `clear()`
- Automatic integration with Warehouse (Observer pattern)

#### 2. **Specification Pattern** (Search & Query)
Flexible search criteria for finding shapes:
- **`IdSpecification`** - search by ID
- **`NameSpecification`** - search by name
- **`FirstQuadrantSpecification`** - find shapes in the first quadrant/octant
- **`AreaRangeSpecification`** - find ovals with area in a range
- **`VolumeRangeSpecification`** - find tetrahedrons with volume in a range
- **`DistanceFromOriginSpecification`** - find shapes by distance from origin
- **Composite Specifications**: `and()`, `or()`, `not()` - combine criteria

Example:
```typescript
const inQuadrant = new FirstQuadrantSpecification();
const areaRange = new AreaRangeSpecification(10, 50);
const combined = inQuadrant.and(areaRange); // Find shapes in first quadrant with area 10-50
const results = repository.find(combined);
```

#### 3. **Comparator Pattern** (Sorting)
Sort shapes by various criteria:
- **`IdComparator`** - sort by ID (alphabetically)
- **`NameComparator`** - sort by name (alphabetically)
- **`FirstPointXComparator`** - sort by X coordinate of the first point
- **`FirstPointYComparator`** - sort by Y coordinate of the first point

Example:
```typescript
const sorted = repository.sort(new IdComparator());
```

#### 4. **Observer Pattern** (Change Tracking)
Automatic metric recalculation when shapes are modified:
- Shapes implement `IObservable` interface
- Warehouse implements `IObserver` interface
- When a shape is updated (e.g., `oval.updatePoints()`), the Warehouse is automatically notified
- Warehouse recalculates and stores updated metrics (area, perimeter, volume, surface area)

Example:
```typescript
oval.updatePoints(new Point(0, 8), new Point(8, 0));
// Warehouse automatically recalculates and stores new area and perimeter
```

#### 5. **Singleton Pattern** (Warehouse)
- `Warehouse` ensures only one instance exists
- Centralized storage for all shape metrics
- Access via `Warehouse.getInstance()`

### Mutable Shapes

Shapes now support updates with automatic validation:

**Oval:**
- `updatePoints(topLeft, bottomRight)` - update both points
- `updateTopLeft(point)` - update top-left point
- `updateBottomRight(point)` - update bottom-right point

**Tetrahedron:**
- `updateVertices(v1, v2, v3, v4)` - update all vertices
- `updateVertex1(point)`, `updateVertex2(point)`, etc. - update individual vertices

All updates trigger:
1. Geometric validation
2. Observer notification
3. Automatic metric recalculation in Warehouse

### Running Task 2 Demonstration

```bash
npm run build
npm run start:task2
```

This will demonstrate:
- Adding shapes to repository
- Searching with specifications
- Sorting with comparators
- Updating shapes and observing automatic metric recalculation