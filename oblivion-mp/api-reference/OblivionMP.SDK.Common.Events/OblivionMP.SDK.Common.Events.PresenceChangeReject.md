---
title: 'Enum PresenceChangeReject'
description: 'Why a presence change is refused.'
---
# Enum PresenceChangeReject

Namespace: [OblivionMP.SDK.Common.Events](../OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.md)  
Assembly: OblivionMP.SDK.Common.dll  

Why a presence change is refused.

```csharp
public enum PresenceChangeReject
```

## Fields

`Refused = 0` 

A rule of a mod.



`NoEntity = 1` 

No entity with a presence holds that ref.



`Claimed = 2` 

A mod is the ref's only writer, no script changes it.



`NotSimulating = 3` 

Another player's game simulates the npc whose script made the change.




