---
title: 'Class SpawnPoints'
description: 'Where characters start after every world load: the game start, a rebirth, a dimension change and a world reload. Without a spawn point a character starts where the world save says. A spawn point is saved with its character.'
---
# Class SpawnPoints

Namespace: [OblivionMP.SDK.Serverside.World](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.md)  
Assembly: OblivionMP.SDK.Serverside.dll  

Where characters start after every world load: the game start, a rebirth, a dimension change and a world reload.
Without a spawn point a character starts where the world save says. A spawn point is saved with its character.

```csharp
public sealed class SpawnPoints
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[SpawnPoints](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.SpawnPoints.md)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="OblivionMP_SDK_Serverside_World_SpawnPoints__ctor_ReadyM_SDK_Server_Entities_IEntities_Microsoft_Extensions_Logging_ILogger_"></a> SpawnPoints\(IEntities, ILogger\)

Where characters start after every world load: the game start, a rebirth, a dimension change and a world reload.
Without a spawn point a character starts where the world save says. A spawn point is saved with its character.

```csharp
public SpawnPoints(IEntities entities, ILogger logger)
```

#### Parameters

`entities` IEntities

`logger` [ILogger](https://learn.microsoft.com/dotnet/api/microsoft.extensions.logging.ilogger)

## Methods

### <a id="OblivionMP_SDK_Serverside_World_SpawnPoints_Get_OblivionMP_SDK_Common_Archetypes_MainCharacter_"></a> Get\(MainCharacter\)

The character's spawn point, or null when it starts where the world save says.

```csharp
public SpawnPoint? Get(MainCharacter character)
```

#### Parameters

`character` MainCharacter

#### Returns

 SpawnPoint?

### <a id="OblivionMP_SDK_Serverside_World_SpawnPoints_Set_OblivionMP_SDK_Common_Archetypes_MainCharacter_System_Nullable_OblivionMP_SDK_Common_SpawnPoint__"></a> Set\(MainCharacter, SpawnPoint?\)

Sets the character's spawn point, or clears it with null. It applies from the character's next world load and
never moves the character now: raise a <code>PlayerTeleportEvent</code> for that.

```csharp
public void Set(MainCharacter character, SpawnPoint? spawnPoint)
```

#### Parameters

`character` MainCharacter

`spawnPoint` SpawnPoint?


