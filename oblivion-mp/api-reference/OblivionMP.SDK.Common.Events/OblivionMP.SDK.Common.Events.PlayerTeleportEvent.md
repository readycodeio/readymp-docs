---
title: 'Struct PlayerTeleportEvent'
description: 'The server moves a player to a position in any area. Every move loads. A request arriving during a load runs after it.'
---
# Struct PlayerTeleportEvent

Namespace: [OblivionMP.SDK.Common.Events](../OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.md)  
Assembly: OblivionMP.SDK.Common.dll  

The server moves a player to a position in any area. Every move loads. A request arriving during a load runs after it.

```csharp
[NetworkedEvent(EventScope.Single, Policy.ServerAuthoritative)]
public struct PlayerTeleportEvent
```

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Properties

### <a id="OblivionMP_SDK_Common_Events_PlayerTeleportEvent_Area"></a> Area

The area to move to: an ReadyM.SDK.Archetypes.Core.Area.AreaId, or one built with
**OblivionAreaIds**.

```csharp
public AreaId Area { readonly get; set; }
```

#### Property Value

 AreaId

### <a id="OblivionMP_SDK_Common_Events_PlayerTeleportEvent_Code"></a> Code

This event's code on the wire, once the host has placed its mod's block.

```csharp
public RelayMessageCode Code { get; }
```

#### Property Value

 RelayMessageCode

### <a id="OblivionMP_SDK_Common_Events_PlayerTeleportEvent_Player"></a> Player

The player to move.

```csharp
[Target]
public Player Player { readonly get; set; }
```

#### Property Value

 Player

### <a id="OblivionMP_SDK_Common_Events_PlayerTeleportEvent_Position"></a> Position

Where, in the units of **Position**.

```csharp
public Vector3 Position { readonly get; set; }
```

#### Property Value

 [Vector3](https://learn.microsoft.com/dotnet/api/system.numerics.vector3)

### <a id="OblivionMP_SDK_Common_Events_PlayerTeleportEvent_Rotation"></a> Rotation

The yaw, in the units of **Rotation** (degrees).

```csharp
public float Rotation { readonly get; set; }
```

#### Property Value

 [float](https://learn.microsoft.com/dotnet/api/system.single)


