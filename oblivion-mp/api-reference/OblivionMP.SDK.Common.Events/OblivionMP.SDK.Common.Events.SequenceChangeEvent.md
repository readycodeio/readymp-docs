---
title: 'Struct SequenceChangeEvent'
description: 'A ref plays an animation sequence, as the block''s owner reports it. The result is the ref''s last finished sequence.'
---
# Struct SequenceChangeEvent

Namespace: [OblivionMP.SDK.Common.Events](../OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.md)  
Assembly: OblivionMP.SDK.Common.dll  

A ref plays an animation sequence, as the block's owner reports it. The result is the ref's last finished sequence.

```csharp
[NetworkedEvent(EventScope.Server, Policy.Anyone, Reject = typeof(SequenceChangeReject))]
public struct SequenceChangeEvent
```

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Properties

### <a id="OblivionMP_SDK_Common_Events_SequenceChangeEvent_Code"></a> Code

This event's code on the wire, once the host has placed its mod's block.

```csharp
public RelayMessageCode Code { get; }
```

#### Property Value

 RelayMessageCode

### <a id="OblivionMP_SDK_Common_Events_SequenceChangeEvent_RefId"></a> RefId

```csharp
public uint RefId { readonly get; set; }
```

#### Property Value

 [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

### <a id="OblivionMP_SDK_Common_Events_SequenceChangeEvent_Sequence"></a> Sequence

```csharp
public string Sequence { readonly get; set; }
```

#### Property Value

 [string](https://learn.microsoft.com/dotnet/api/system.string)

### <a id="OblivionMP_SDK_Common_Events_SequenceChangeEvent_SimulatingNpc"></a> SimulatingNpc

The npc whose own script played it, as the game that simulates it names it. Null for a player's act and for a script that runs on no npc.

```csharp
public NpcLowProcess? SimulatingNpc { readonly get; set; }
```

#### Property Value

 [NpcLowProcess](../OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.NpcLowProcess.md)?


