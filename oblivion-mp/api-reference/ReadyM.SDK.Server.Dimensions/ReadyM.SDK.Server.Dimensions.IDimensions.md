---
title: 'Interface IDimensions'
description: 'The server''s dimensions: parallel copies of the world, or of some areas of it. A dimension is data a mod passes: queries, lookups and player lists take one, and those that take none see every dimension.'
---
# Interface IDimensions

Namespace: [ReadyM.SDK.Server.Dimensions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.md)  
Assembly: ReadyM.SDK.Server.dll  

The server's dimensions: parallel copies of the world, or of some areas of it. A dimension is data a mod passes:
queries, lookups and player lists take one, and those that take none see every dimension.

```csharp
public interface IDimensions
```

## Methods

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_Create_ReadyM_SDK_Server_Dimensions_DimensionOptions_"></a> Create\(DimensionOptions\)

Creates a dimension. Its areas and cells are provided as players join them; a persistent one's saved areas and
cells are loaded back from its save, found by its name.

```csharp
DimensionId Create(DimensionOptions options)
```

#### Parameters

`options` [DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)

#### Returns

 DimensionId

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

The name is taken, or the parent is not live.

 [ArgumentException](https://learn.microsoft.com/dotnet/api/system.argumentexception)

A persistent dimension has no name.

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_Delete_ReadyM_Api_Idents_DimensionId_"></a> Delete\(DimensionId\)

Deletes a dimension, not at once: its players go to its parent, and it goes once none of them is in one of its
areas.

```csharp
void Delete(DimensionId id)
```

#### Parameters

`id` DimensionId

#### Exceptions

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

It is the main dimension, or it has child dimensions.

 [KeyNotFoundException](https://learn.microsoft.com/dotnet/api/system.collections.generic.keynotfoundexception)

It is not live.

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_Exists_ReadyM_Api_Idents_DimensionId_"></a> Exists\(DimensionId\)

Whether a dimension is live.

```csharp
bool Exists(DimensionId id)
```

#### Parameters

`id` DimensionId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_GetCurrentDimension_ReadyM_Api_Idents_PlayerId_"></a> GetCurrentDimension\(PlayerId\)

The dimension the player is in now: the dimension of the area they stand in, else **PlayerId)**.
What <code>RpcContext.Dimension</code> holds for a sender.

```csharp
DimensionId GetCurrentDimension(PlayerId player)
```

#### Parameters

`player` PlayerId

#### Returns

 DimensionId

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_GetEntityDimension_ReadyM_SDK_Entities_EntityHandle_"></a> GetEntityDimension\(EntityHandle\)

The entity's dimension; **Shared** for one in no dimension.

```csharp
DimensionId GetEntityDimension(EntityHandle entity)
```

#### Parameters

`entity` EntityHandle

#### Returns

 DimensionId

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_GetPlayerDimension_ReadyM_Api_Idents_PlayerId_"></a> GetPlayerDimension\(PlayerId\)

The dimension **DimensionId)** gave the player: where their next area join resolves from.

```csharp
DimensionId GetPlayerDimension(PlayerId player)
```

#### Parameters

`player` PlayerId

#### Returns

 DimensionId

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_IsEntityOriginDimension_ReadyM_SDK_Entities_EntityHandle_ReadyM_Api_Idents_DimensionId_"></a> IsEntityOriginDimension\(EntityHandle, DimensionId\)

Whether the dimension is the entity's origin: the one it was created in, or loaded into when its origin was not
saved (a temporary dimension's). A persistent origin matches that dimension again once a mod creates it.
False for an entity that has not been in a dimension.

```csharp
bool IsEntityOriginDimension(EntityHandle entity, DimensionId dimension)
```

#### Parameters

`entity` EntityHandle

`dimension` DimensionId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_ResolveArea_ReadyM_Api_Idents_DimensionId_ReadyM_Api_Idents_AreaId_"></a> ResolveArea\(DimensionId, AreaId\)

The area an entity from <code class="paramref">from</code> enters: <code class="paramref">area</code> in the first dimension, from
<code class="paramref">from</code> up through the parents, whose areas include it. The main dimension covers every area,
and a dimension that is not live resolves to it.

```csharp
FullAreaId ResolveArea(DimensionId from, AreaId area)
```

#### Parameters

`from` DimensionId

`area` AreaId

#### Returns

 FullAreaId

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_SetPlayerDimension_ReadyM_Api_Idents_PlayerId_ReadyM_Api_Idents_DimensionId_"></a> SetPlayerDimension\(PlayerId, DimensionId\)

Moves a player to a dimension. They stay in the area they stand in until their next area join, which resolves
from the new dimension.

```csharp
void SetPlayerDimension(PlayerId player, DimensionId id)
```

#### Parameters

`player` PlayerId

`id` DimensionId

#### Exceptions

 [KeyNotFoundException](https://learn.microsoft.com/dotnet/api/system.collections.generic.keynotfoundexception)

The dimension is not live, or the player is not connected.

 [InvalidOperationException](https://learn.microsoft.com/dotnet/api/system.invalidoperationexception)

The dimension is being deleted.

### <a id="ReadyM_SDK_Server_Dimensions_IDimensions_TryFind_System_String_ReadyM_Api_Idents_DimensionId__"></a> TryFind\(string, out DimensionId\)

The live dimension with this name.

```csharp
bool TryFind(string name, out DimensionId id)
```

#### Parameters

`name` [string](https://learn.microsoft.com/dotnet/api/system.string)

`id` DimensionId

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)


