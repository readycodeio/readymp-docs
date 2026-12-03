---
title: 'Class WorldRefs'
description: 'Finds the entities that stand for game refs and tells where they are. A lookup names its dimension: each dimension holds its own copy of a ref.'
---
# Class WorldRefs

Namespace: [OblivionMP.SDK.Serverside.World](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.md)  
Assembly: OblivionMP.SDK.Serverside.dll  

Finds the entities that stand for game refs and tells where they are. A lookup names its dimension: each dimension
holds its own copy of a ref.

```csharp
public sealed class WorldRefs
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[WorldRefs](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.WorldRefs.md)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs__ctor_ReadyM_SDK_Server_Entities_IEntities_ReadyM_SDK_Server_Dimensions_IDimensions_"></a> WorldRefs\(IEntities, IDimensions\)

Finds the entities that stand for game refs and tells where they are. A lookup names its dimension: each dimension
holds its own copy of a ref.

```csharp
public WorldRefs(IEntities entities, IDimensions dimensions)
```

#### Parameters

`entities` IEntities

`dimensions` IDimensions

## Methods

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_IsCellMaster_ReadyM_Api_Idents_FullCellId_ReadyM_Api_Idents_PlayerId_"></a> IsCellMaster\(FullCellId, PlayerId\)

```csharp
public bool IsCellMaster(FullCellId cellId, PlayerId player)
```

#### Parameters

`cellId` FullCellId

`player` PlayerId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_IsInArea_ReadyM_SDK_Entities_EntityHandle_ReadyM_Api_Idents_AreaId_"></a> IsInArea\(EntityHandle, AreaId\)

```csharp
public bool IsInArea(EntityHandle entity, AreaId area)
```

#### Parameters

`entity` EntityHandle

`area` AreaId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_IsLowProcessSimulatedBy_System_UInt32_ReadyM_Api_Idents_PlayerId_ReadyM_Api_Idents_DimensionId_"></a> IsLowProcessSimulatedBy\(uint, PlayerId, DimensionId\)

Whether the player's game simulates the low process of the ref in the dimension.

```csharp
public bool IsLowProcessSimulatedBy(uint refId, PlayerId player, DimensionId dimension)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`player` PlayerId

`dimension` DimensionId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_IsOriginalRefIdHeldOutsideOrigin_System_UInt32_ReadyM_Api_Idents_DimensionId_"></a> IsOriginalRefIdHeldOutsideOrigin\(uint, DimensionId\)

Whether the entity this ref belongs to in <code class="paramref">origin</code> has left for another dimension, so the
origin's games should hide their copy.

```csharp
public bool IsOriginalRefIdHeldOutsideOrigin(uint refId, DimensionId origin)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`origin` DimensionId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_IsSimulatedBy_OblivionMP_SDK_Common_Archetypes_NpcLowProcess_ReadyM_Api_Idents_PlayerId_ReadyM_Api_Idents_DimensionId_"></a> IsSimulatedBy\(NpcLowProcess, PlayerId, DimensionId\)

Whether the player's game simulates the npc in the dimension: it owns the npc's low process entity there. Each
dimension has its own, so one from another dimension never counts.

```csharp
public bool IsSimulatedBy(NpcLowProcess npc, PlayerId player, DimensionId dimension)
```

#### Parameters

`npc` NpcLowProcess

`player` PlayerId

`dimension` DimensionId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_LeveledListExists_ReadyM_Relay_Common_Oblivion_FormId_"></a> LeveledListExists\(FormId\)

```csharp
public bool LeveledListExists(FormId id)
```

#### Parameters

`id` FormId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_SimulationOf_OblivionMP_SDK_Common_Archetypes_NpcLowProcess_"></a> SimulationOf\(NpcLowProcess\)

The dimension of the npc's low process entity and the player whose game simulates it.

```csharp
public (DimensionId Dimension, PlayerId? Simulator) SimulationOf(NpcLowProcess npc)
```

#### Parameters

`npc` NpcLowProcess

#### Returns

 \(DimensionId [Dimension](https://learn.microsoft.com/dotnet/api/system.valuetuple\-readym.api.idents.dimensionid,system.nullable\-readym.api.idents.playerid\-\-.dimension), PlayerId? [Simulator](https://learn.microsoft.com/dotnet/api/system.valuetuple\-readym.api.idents.dimensionid,system.nullable\-readym.api.idents.playerid\-\-.simulator)\)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFind__1_System_UInt32_ReadyM_Api_Idents_DimensionId___0__"></a> TryFind<T\>\(uint, DimensionId, out T\)

The given part of a game ref. A ref can have more than one entity, each holding other parts of it.

```csharp
public bool TryFind<T>(uint refId, DimensionId dimension, out T part) where T : struct, IArchetypeMixin
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`part` T

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

#### Type Parameters

`T` 

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindActor_ReadyM_Api_Idents_PlayerId_System_UInt32_ReadyM_Api_Idents_DimensionId_ReadyM_SDK_Entities_EntityHandle__"></a> TryFindActor\(PlayerId, uint, DimensionId, out EntityHandle\)

```csharp
public bool TryFindActor(PlayerId player, uint refId, DimensionId dimension, out EntityHandle entity)
```

#### Parameters

`player` PlayerId

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`entity` EntityHandle

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindByOwnOrOriginalRefId_System_UInt32_ReadyM_Api_Idents_DimensionId_ReadyM_SDK_Entities_EntityHandle__"></a> TryFindByOwnOrOriginalRefId\(uint, DimensionId, out EntityHandle\)

Finds the entity for a ref the game reported, in a dimension: the entity with that ref, else one from another
dimension that had it at home (now under a server ref).

```csharp
public bool TryFindByOwnOrOriginalRefId(uint refId, DimensionId dimension, out EntityHandle entity)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`entity` EntityHandle

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindContainer_System_UInt32_ReadyM_Api_Idents_DimensionId_OblivionMP_SDK_Common_Archetypes_Container__"></a> TryFindContainer\(uint, DimensionId, out Container\)

```csharp
public bool TryFindContainer(uint refId, DimensionId dimension, out Container container)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`container` Container

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindDoor_System_UInt32_ReadyM_Api_Idents_DimensionId_OblivionMP_SDK_Common_Archetypes_Door__"></a> TryFindDoor\(uint, DimensionId, out Door\)

```csharp
public bool TryFindDoor(uint refId, DimensionId dimension, out Door door)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`door` Door

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindDoorFollowerInAnyDimension_ReadyM_Api_Idents_PlayerId_System_UInt32_ReadyM_SDK_Entities_EntityHandle__"></a> TryFindDoorFollowerInAnyDimension\(PlayerId, uint, out EntityHandle\)

Finds the npc with this ref that follows <code class="paramref">followedPlayer</code> through a load door, in any
dimension: one that followed its player out of an instance is under a server ref in the player's new dimension,
which may hold its own entity for the same game ref.

```csharp
public bool TryFindDoorFollowerInAnyDimension(PlayerId followedPlayer, uint refId, out EntityHandle entity)
```

#### Parameters

`followedPlayer` PlayerId

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`entity` EntityHandle

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindFlora_System_UInt32_ReadyM_Api_Idents_DimensionId_OblivionMP_SDK_Common_Archetypes_Flora__"></a> TryFindFlora\(uint, DimensionId, out Flora\)

```csharp
public bool TryFindFlora(uint refId, DimensionId dimension, out Flora flora)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`flora` Flora

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindLinkedDoor_ReadyM_SDK_Entities_EntityHandle_ReadyM_Api_Idents_DimensionId_OblivionMP_SDK_Common_Archetypes_Door__"></a> TryFindLinkedDoor\(EntityHandle, DimensionId, out Door\)

The other door of a load door pair, which shares its lock.

```csharp
public bool TryFindLinkedDoor(EntityHandle door, DimensionId dimension, out Door partner)
```

#### Parameters

`door` EntityHandle

`dimension` DimensionId

`partner` Door

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindLock_System_UInt32_ReadyM_Api_Idents_DimensionId_ReadyM_SDK_Entities_EntityHandle__"></a> TryFindLock\(uint, DimensionId, out EntityHandle\)

```csharp
public bool TryFindLock(uint refId, DimensionId dimension, out EntityHandle holder)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`holder` EntityHandle

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_TryFindNpc_System_UInt32_ReadyM_Api_Idents_DimensionId_OblivionMP_SDK_Common_Archetypes_Npc__"></a> TryFindNpc\(uint, DimensionId, out Npc\)

```csharp
public bool TryFindNpc(uint refId, DimensionId dimension, out Npc npc)
```

#### Parameters

`refId` [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

`dimension` DimensionId

`npc` Npc

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Serverside_World_WorldRefs_OnActorDiscovered"></a> OnActorDiscovered

Fires when a game reported an npc or creature the server did not know and its entity exists, with its ref and
base ids, position and rolled inventory set.

```csharp
public event Action<Npc>? OnActorDiscovered
```

#### Event Type

 [Action](https://learn.microsoft.com/dotnet/api/system.action-1)<Npc\>?


