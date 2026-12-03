---
title: 'Enum LinkedPathPointsChangeReject'
description: 'Why a linked path points change is refused.'
---
# Enum LinkedPathPointsChangeReject

Namespace: [OblivionMP.SDK.Common.Events](../OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.md)  
Assembly: OblivionMP.SDK.Common.dll  

Why a linked path points change is refused.

```csharp
public enum LinkedPathPointsChangeReject
```

## Fields

`Refused = 0` 

A rule of a mod.



`NoEntity = 1` 

No entity with linked path points holds that ref.



`Claimed = 2` 

A mod is the ref's only writer, no script changes it.



`NotSimulating = 3` 

Another player's game simulates the npc whose script made the change.




