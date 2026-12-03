---
title: 'Interface IDimensionSeeder'
description: 'Fills a new dimension that seeds (DimensionOptions.Seed), the main one included. Declare it on a [Service]. The server calls it once, when the dimension is created.'
---
# Interface IDimensionSeeder

Namespace: [ReadyM.SDK.Server.Seeding](../ReadyM.SDK.Server.Seeding/ReadyM.SDK.Server.Seeding.md)  
Assembly: ReadyM.SDK.Server.dll  

Fills a new dimension that seeds (<code>DimensionOptions.Seed</code>), the main one included. Declare it on a
<code>[Service]</code>. The server calls it once, when the dimension is created.

```csharp
public interface IDimensionSeeder
```

## Remarks

Game thread, inside the dimension's creation, after the World's. A mod has at most one dimension seeder.

## Methods

### <a id="ReadyM_SDK_Server_Seeding_IDimensionSeeder_Seed_ReadyM_SDK_Archetypes_Core_Dimension_"></a> Seed\(Dimension\)

```csharp
void Seed(Dimension dimension)
```

#### Parameters

`dimension` Dimension


