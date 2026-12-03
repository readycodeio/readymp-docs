---
title: 'Class NpcOwners'
description: 'Tells when another game starts running an npc or a creature: a handoff between players, a mount given to its rider, or its player leaving. Server runs it while no player has it in scope.'
---
# Class NpcOwners

Namespace: [OblivionMP.SDK.Serverside.World](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.md)  
Assembly: OblivionMP.SDK.Serverside.dll  

Tells when another game starts running an npc or a creature: a handoff between players, a mount given to its
rider, or its player leaving. **Server** runs it while no player has it in scope.

```csharp
[Service]
public sealed class NpcOwners
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[NpcOwners](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.NpcOwners.md)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="OblivionMP_SDK_Serverside_World_NpcOwners__ctor_ReadyM_SDK_Server_Entities_IEntities_"></a> NpcOwners\(IEntities\)

Tells when another game starts running an npc or a creature: a handoff between players, a mount given to its
rider, or its player leaving. **Server** runs it while no player has it in scope.

```csharp
public NpcOwners(IEntities entities)
```

#### Parameters

`entities` IEntities

## Properties

### <a id="OblivionMP_SDK_Serverside_World_NpcOwners_Enabled"></a> Enabled

```csharp
public bool Enabled { get; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

## Methods

### <a id="OblivionMP_SDK_Serverside_World_NpcOwners_OwnerOf_OblivionMP_SDK_Common_Archetypes_Npc_"></a> OwnerOf\(Npc\)

The player whose game runs the npc, **Server** when none does.

```csharp
public PlayerId OwnerOf(Npc npc)
```

#### Parameters

`npc` Npc

#### Returns

 PlayerId

### <a id="OblivionMP_SDK_Serverside_World_NpcOwners_OnOwnerChanged"></a> OnOwnerChanged

Fires with the npc, the owner it had and the owner it has now.

```csharp
public event Action<Npc, PlayerId, PlayerId>? OnOwnerChanged
```

#### Event Type

 [Action](https://learn.microsoft.com/dotnet/api/system.action-3)<Npc, PlayerId, PlayerId\>?


