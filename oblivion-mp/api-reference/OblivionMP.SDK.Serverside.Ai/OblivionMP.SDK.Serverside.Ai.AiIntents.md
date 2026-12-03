---
title: 'Class AiIntents'
description: 'Gives orders to an NPC through its AI queue.'
---
# Class AiIntents

Namespace: [OblivionMP.SDK.Serverside.Ai](../OblivionMP.SDK.Serverside.Ai/OblivionMP.SDK.Serverside.Ai.md)  
Assembly: OblivionMP.SDK.Serverside.dll  

Gives orders to an NPC through its AI queue.

```csharp
public static class AiIntents
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[AiIntents](../OblivionMP.SDK.Serverside.Ai/OblivionMP.SDK.Serverside.Ai.AiIntents.md)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.MemberwiseClone\(\)](https://learn.microsoft.com/dotnet/api/system.object.memberwiseclone), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Methods

### <a id="OblivionMP_SDK_Serverside_Ai_AiIntents_Clear_OblivionMP_SDK_Common_Archetypes_Npc_"></a> Clear\(Npc\)

Empties the NPC's order queue.

```csharp
public static void Clear(Npc npc)
```

#### Parameters

`npc` Npc

### <a id="OblivionMP_SDK_Serverside_Ai_AiIntents_Count_OblivionMP_SDK_Common_Archetypes_Npc_"></a> Count\(Npc\)

How many orders are in the NPC's queue.

```csharp
public static int Count(Npc npc)
```

#### Parameters

`npc` Npc

#### Returns

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

### <a id="OblivionMP_SDK_Serverside_Ai_AiIntents_Enqueue_OblivionMP_SDK_Common_Archetypes_Npc_ReadyM_Relay_Common_Oblivion_ECS_Values_AiIntentEntry_"></a> Enqueue\(Npc, AiIntentEntry\)

Adds an order to the end of the NPC's queue under a new sequence number, and returns that number.

```csharp
public static ushort Enqueue(Npc npc, AiIntentEntry intent)
```

#### Parameters

`npc` Npc

`intent` AiIntentEntry

#### Returns

 [ushort](https://learn.microsoft.com/dotnet/api/system.uint16)

### <a id="OblivionMP_SDK_Serverside_Ai_AiIntents_Get_OblivionMP_SDK_Common_Archetypes_Npc_System_Int32_"></a> Get\(Npc, int\)

A copy of the order at <code class="paramref">index</code> in the NPC's queue, where 0 is the order it runs now.

```csharp
public static AiIntentEntry Get(Npc npc, int index)
```

#### Parameters

`npc` Npc

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

#### Returns

 AiIntentEntry


