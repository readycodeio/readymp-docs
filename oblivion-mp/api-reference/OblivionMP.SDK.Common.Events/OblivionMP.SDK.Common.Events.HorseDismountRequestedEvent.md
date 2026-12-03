---
title: 'Struct HorseDismountRequestedEvent'
description: 'A player asks to get off the horse. The player''s own game starts the dismount once the server agrees. A rider thrown off (death, paralysis, fast travel) does not ask.'
---
# Struct HorseDismountRequestedEvent

Namespace: [OblivionMP.SDK.Common.Events](../OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.md)  
Assembly: OblivionMP.SDK.Common.dll  

A player asks to get off the horse. The player's own game starts the dismount once the server agrees.
A rider thrown off (death, paralysis, fast travel) does not ask.

```csharp
[NetworkedEvent(EventScope.Area, Policy.SubjectOwner, Reject = typeof(HorseDismountReject))]
public struct HorseDismountRequestedEvent
```

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Properties

### <a id="OblivionMP_SDK_Common_Events_HorseDismountRequestedEvent_Code"></a> Code

This event's code on the wire, once the host has placed its mod's block.

```csharp
public RelayMessageCode Code { get; }
```

#### Property Value

 RelayMessageCode

### <a id="OblivionMP_SDK_Common_Events_HorseDismountRequestedEvent_Horse"></a> Horse

```csharp
public Npc Horse { readonly get; set; }
```

#### Property Value

 [Npc](../OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.Npc.md)

### <a id="OblivionMP_SDK_Common_Events_HorseDismountRequestedEvent_Rider"></a> Rider

```csharp
[Subject]
public MainCharacter Rider { readonly get; set; }
```

#### Property Value

 [MainCharacter](../OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.MainCharacter.md)


