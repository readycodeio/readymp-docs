---
title: 'Struct NpcLowProcess'
description: 'The script variables of a person or creature the game keeps running in nobody''s sight, held on every client whether or not its Npc is loaded. Its owner is the player whose game simulates the actor: its packages and script.'
---
# Struct NpcLowProcess

Namespace: [OblivionMP.SDK.Common.Archetypes](../OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.md)  
Assembly: OblivionMP.SDK.Common.dll  

The script variables of a person or creature the game keeps running in nobody's sight, held on every client
whether or not its **Npc** is loaded. Its owner is the player whose game simulates the actor: its packages and script.

```csharp
[Archetype]
[Include(typeof(RefIdMixin), "")]
[Include(typeof(BaseIdMixin), "")]
[Include(typeof(ScriptVariables), "")]
public readonly struct NpcLowProcess : IArchetype, IArchetypeQueryable, IEntityShape
```

#### Implements

IArchetype, 
IArchetypeQueryable, 
IEntityShape

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Properties

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_BaseId"></a> BaseId

The form this entity is made from, such as which kind of chest or which creature.

```csharp
public NetworkFormId BaseId { get; set; }
```

#### Property Value

 NetworkFormId

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_IsAwayFromOrigin"></a> IsAwayFromOrigin

Whether it is away from its origin dimension, under a server ref.

```csharp
public bool IsAwayFromOrigin { get; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_IsValid"></a> IsValid

```csharp
public bool IsValid { get; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_OriginalRefId"></a> OriginalRefId

The placed ref it has in its origin dimension, while it is away from there under a server ref. 0 while it holds
its own ref.

```csharp
public uint OriginalRefId { get; set; }
```

#### Property Value

 [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_RefId"></a> RefId

The ref id of this placed object or actor.

```csharp
public uint RefId { get; set; }
```

#### Property Value

 [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_RollIndex"></a> RollIndex

How many random rolls the script made, so every client continues the same sequence.

```csharp
public uint RollIndex { get; set; }
```

#### Property Value

 [uint](https://learn.microsoft.com/dotnet/api/system.uint32)

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_VariablesCount"></a> VariablesCount

```csharp
public int VariablesCount { get; }
```

#### Property Value

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

## Methods

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_AddVariables_ReadyM_Relay_Common_Oblivion_ECS_Values_ScriptVariable__"></a> AddVariables\(in ScriptVariable\)

```csharp
[Changes("ScriptVariables.Field.Variables")]
public void AddVariables(in ScriptVariable value)
```

#### Parameters

`value` ScriptVariable

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_As__1"></a> As<T\>\(\)

```csharp
public T As<T>() where T : struct, IArchetypeQueryable
```

#### Returns

 T

#### Type Parameters

`T` 

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_ClearVariables"></a> ClearVariables\(\)

```csharp
[Changes("ScriptVariables.Field.Variables")]
public void ClearVariables()
```

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_ContainsVariables_ReadyM_Relay_Common_Oblivion_ECS_Values_ScriptVariable__"></a> ContainsVariables\(in ScriptVariable\)

```csharp
public bool ContainsVariables(in ScriptVariable value)
```

#### Parameters

`value` ScriptVariable

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_GetVariables"></a> GetVariables\(\)

```csharp
public NativeList<ScriptVariable>.ReadOnly GetVariables()
```

#### Returns

 NativeList<ScriptVariable\>.ReadOnly

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_GetVariables_System_Int32_"></a> GetVariables\(int\)

```csharp
public ScriptVariable GetVariables(int index)
```

#### Parameters

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

#### Returns

 ScriptVariable

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_InsertVariables_System_Int32_ReadyM_Relay_Common_Oblivion_ECS_Values_ScriptVariable__"></a> InsertVariables\(int, in ScriptVariable\)

```csharp
[Changes("ScriptVariables.Field.Variables")]
public void InsertVariables(int index, in ScriptVariable value)
```

#### Parameters

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

`value` ScriptVariable

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_Is__1"></a> Is<T\>\(\)

```csharp
public bool Is<T>() where T : struct, IArchetypeQueryable
```

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

#### Type Parameters

`T` 

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_Keep"></a> Keep\(\)

This entity, which it already is: a loop over this shape hands over the shape itself.

```csharp
public NpcLowProcess Keep()
```

#### Returns

 [NpcLowProcess](../OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.NpcLowProcess.md)

#### Remarks

Here so taking something out of a loop reads the same whichever way the loop walks. Whether a
shape is walked by chunk follows from what it includes, which the call site cannot see and which
changes when an include does.

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_RemoveAtVariables_System_Int32_"></a> RemoveAtVariables\(int\)

```csharp
[Changes("ScriptVariables.Field.Variables")]
public ScriptVariable RemoveAtVariables(int index)
```

#### Parameters

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

#### Returns

 ScriptVariable

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_SetVariables_ReadyM_Native_Container_NativeList_ReadyM_Relay_Common_Oblivion_ECS_Values_ScriptVariable___"></a> SetVariables\(in NativeList<ScriptVariable\>\)

```csharp
[Changes("ScriptVariables.Field.Variables")]
public void SetVariables(in NativeList<ScriptVariable> value)
```

#### Parameters

`value` NativeList<ScriptVariable\>

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_SetVariables_System_Int32_ReadyM_Relay_Common_Oblivion_ECS_Values_ScriptVariable__"></a> SetVariables\(int, in ScriptVariable\)

```csharp
[Changes("ScriptVariables.Field.Variables")]
public void SetVariables(int index, in ScriptVariable value)
```

#### Parameters

`index` [int](https://learn.microsoft.com/dotnet/api/system.int32)

`value` ScriptVariable

### <a id="OblivionMP_SDK_Common_Archetypes_NpcLowProcess_TryAs__1___0__"></a> TryAs<T\>\(out T\)

```csharp
public bool TryAs<T>(out T archetype) where T : struct, IArchetypeQueryable
```

#### Parameters

`archetype` T

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

#### Type Parameters

`T` 


