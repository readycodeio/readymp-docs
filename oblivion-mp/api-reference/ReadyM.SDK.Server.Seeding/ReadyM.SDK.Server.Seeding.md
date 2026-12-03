---
title: 'ReadyM.SDK.Server.Seeding'
description: 'The types in the ReadyM.SDK.Server.Seeding namespace.'
---
# ReadyM.SDK.Server.Seeding

### Interfaces

 [IAreaSeeder](../ReadyM.SDK.Server.Seeding/ReadyM.SDK.Server.Seeding.IAreaSeeder.md)

Fills a new area. Declare it on a <code>[Service]</code>; the server calls it once, when the area is created rather
than loaded from the save.

 [ICellSeeder](../ReadyM.SDK.Server.Seeding/ReadyM.SDK.Server.Seeding.ICellSeeder.md)

Fills a new cell. Declare it on a <code>[Service]</code>; the server calls it once, when the cell is created rather
than loaded from the save.

 [IDimensionSeeder](../ReadyM.SDK.Server.Seeding/ReadyM.SDK.Server.Seeding.IDimensionSeeder.md)

Fills a new dimension that seeds (<code>DimensionOptions.Seed</code>), the main one included. Declare it on a
<code>[Service]</code>. The server calls it once, when the dimension is created.

 [IWorldSeeder](../ReadyM.SDK.Server.Seeding/ReadyM.SDK.Server.Seeding.IWorldSeeder.md)

Fills a new World. Declare it on a <code>[Service]</code>; the server calls it once, when the World is created rather
than loaded from the save.


