import { ShapeRepository } from './repository/ShapeRepository.js';
import { Warehouse } from './warehouse/Warehouse.js';
import { Oval } from './entities/Oval.js';
import { Tetrahedron } from './entities/Tetrahedron.js';
import { Point } from './entities/Point.js';

import { IdSpecification } from './specifications/IdSpecification.js';
import { NameSpecification } from './specifications/NameSpecification.js';
import { FirstQuadrantSpecification } from './specifications/FirstQuadrantSpecification.js';
import { AreaRangeSpecification } from './specifications/AreaRangeSpecification.js';
import { VolumeRangeSpecification } from './specifications/VolumeRangeSpecification.js';
import { DistanceFromOriginSpecification } from './specifications/DistanceFromOriginSpecification.js';

import { IdComparator } from './comparators/IdComparator.js';
import { NameComparator } from './comparators/NameComparator.js';
import { FirstPointXComparator } from './comparators/FirstPointXComparator.js';

class Task2Application {
  private readonly repository: ShapeRepository;

  private readonly warehouse: Warehouse;

  constructor() {
    this.repository = new ShapeRepository();
    this.warehouse = Warehouse.getInstance();
  }

  run(): void {

    this.demonstrateRepositoryPattern();
    this.demonstrateWarehouseSingleton();
    this.demonstrateObserverPattern();
    this.demonstrateSpecificationPattern();
    this.demonstrateComparatorPattern();
    this.demonstrateRepositoryOperations();

  }

  private demonstrateRepositoryPattern(): void {
    console.log('▶ Repository Pattern');
    console.log('  Creating and storing geometric shapes...\n');

    const shapes = [
      new Oval('oval1', 'MiniCircle', new Point(0, 8), new Point(8, 0)),
      new Oval('oval2', 'MaxiCircle', new Point(-15, 25), new Point(15, -25)),
      new Oval('oval3', 'StandardCircle', new Point(0, 12), new Point(12, 0)),
      new Tetrahedron('tetra1', 'BasicPyramid', new Point(0, 0, 0), new Point(2, 0, 0), new Point(0, 2, 0), new Point(0, 0, 2)),
      new Tetrahedron('tetra2', 'RegularPyramid', new Point(3, 3, 3), new Point(5, 3, 3), new Point(3, 5, 3), new Point(3, 3, 5)),
    ];

    shapes.forEach((shape) => this.repository.add(shape));
    console.log(`  ✓ Repository now contains: ${shapes.length} shapes`);
    console.log(`  ✓ IDs: ${shapes.map((s) => s.id).join(', ')}\n`);
  }

  private demonstrateWarehouseSingleton(): void {
    console.log('▶ Warehouse (Singleton Pattern)');
    console.log('  Metrics calculated and stored automatically:\n');

    const oval1Metrics = this.warehouse.getMetrics('oval1');
    const tetra1Metrics = this.warehouse.getMetrics('tetra1');

    console.log(`  MiniCircle     → Area: ${oval1Metrics?.area?.toFixed(2)} sq.units`);
    console.log(`  BasicPyramid   → Volume: ${tetra1Metrics?.volume?.toFixed(4)} cu.units`);
    console.log(`                 → Surface: ${tetra1Metrics?.surfaceArea?.toFixed(2)} sq.units\n`);
  }

  private demonstrateObserverPattern(): void {
    console.log('▶ Observer Pattern');
    console.log('  Modifying shape triggers automatic recalculation:\n');

    const miniCircle = this.repository.getById('oval1') as Oval;
    const beforeMetrics = this.warehouse.getMetrics('oval1');
    const radiusBefore = (miniCircle.bottomRight.x - miniCircle.topLeft.x) / 2;

    console.log('  Initial state: MiniCircle');
    console.log(`    Radius: ${radiusBefore.toFixed(1)}, Area: ${beforeMetrics?.area?.toFixed(2)}`);

    miniCircle.updatePoints(new Point(0, 18), new Point(18, 0));

    const afterMetrics = this.warehouse.getMetrics('oval1');
    const radiusAfter = (miniCircle.bottomRight.x - miniCircle.topLeft.x) / 2;

    console.log('  After update: MiniCircle');
    console.log(`    Radius: ${radiusAfter.toFixed(1)}, Area: ${afterMetrics?.area?.toFixed(2)}`);
    console.log('  → Warehouse automatically updated! ✓\n');
  }

  private demonstrateSpecificationPattern(): void {
    console.log('▶ Specification Pattern (Search Queries)');
    console.log('  Flexible search with composable criteria:\n');

    // By ID
    const byId = this.repository.find(new IdSpecification('oval2'));
    console.log(`  [ID Search] oval2 → Found: ${byId.map((s) => s.name).join(', ')}`);

    // By Name
    const byName = this.repository.find(new NameSpecification('BasicPyramid'));
    console.log(`  [Name Search] "BasicPyramid" → Found: ${byName.map((s) => s.id).join(', ')}`);

    // First quadrant
    const inQuadrant = this.repository.find(new FirstQuadrantSpecification());
    console.log(`  [Quadrant] First quadrant shapes: ${inQuadrant.length} found`);

    // Distance from origin
    const nearOrigin = this.repository.find(new DistanceFromOriginSpecification(0, 10));
    console.log(`  [Distance] Within 10 units from origin: ${nearOrigin.map((s) => s.name).join(', ')}`);

    // Area range
    const smallArea = this.repository.find(new AreaRangeSpecification(50, 300));
    console.log(`  [Area Range] 50-300 sq.units: ${smallArea.length} shapes`);

    // Volume range
    const mediumVolume = this.repository.find(new VolumeRangeSpecification(1, 10));
    console.log(`  [Volume Range] 1-10 cu.units: ${mediumVolume.length} shapes`);

    // Composite specification (OR)
    const idOrName = new IdSpecification('oval1').or(new NameSpecification('RegularPyramid'));
    const combined = this.repository.find(idOrName);
    console.log(`  [Composite OR] oval1 OR RegularPyramid → ${combined.map((s) => s.id).join(', ')}\n`);
  }

  private demonstrateComparatorPattern(): void {
    console.log('▶ Comparator Pattern (Sorting)');
    console.log('  Multiple sorting strategies:\n');

    const byId = this.repository.sort(new IdComparator());
    console.log(`  [By ID] → ${byId.map((s) => s.id).join(' < ')}`);

    const byName = this.repository.sort(new NameComparator());
    console.log(`  [By Name] → ${byName.map((s) => s.name).join(' < ')}`);

    const byX = this.repository.sort(new FirstPointXComparator());
    console.log(`  [By X coordinate] → ${byX.map((s) => s.id).join(' < ')}\n`);
  }

  private demonstrateRepositoryOperations(): void {
    console.log('▶ Repository CRUD Operations\n');

    console.log(`  Current repository size: ${this.repository.count()} shapes`);

    this.repository.remove('oval2');
    console.log('  Removed: oval2 (MaxiCircle)');
    console.log(`  New repository size: ${this.repository.count()} shapes`);

    const metricsExist = this.warehouse.getMetrics('oval2');
    console.log(`  Warehouse metrics for oval2: ${metricsExist === undefined ? 'Cleaned ✓' : 'Still exists'}`);
  }
}

function main(): void {
  const app = new Task2Application();
  app.run();
}

main();
