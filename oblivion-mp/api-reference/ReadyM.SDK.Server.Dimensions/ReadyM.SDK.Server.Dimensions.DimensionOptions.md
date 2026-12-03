---
title: 'Class DimensionOptions'
description: 'How a dimension behaves. Given when it is created and fixed from then on.'
---
# Class DimensionOptions

Namespace: [ReadyM.SDK.Server.Dimensions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.md)  
Assembly: ReadyM.SDK.Server.dll  

How a dimension behaves. Given when it is created and fixed from then on.

```csharp
public sealed record DimensionOptions : IEquatable<DimensionOptions>
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)

#### Implements

[IEquatable<DimensionOptions\>](https://learn.microsoft.com/dotnet/api/system.iequatable-1)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions__ctor"></a> DimensionOptions\(\)

```csharp
public DimensionOptions()
```

## Properties

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_Areas"></a> Areas

The areas it covers; null covers every area.

```csharp
public IReadOnlySet<AreaId>? Areas { get; init; }
```

#### Property Value

 [IReadOnlySet](https://learn.microsoft.com/dotnet/api/system.collections.generic.ireadonlyset-1)<AreaId\>?

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_DeleteWhenEmpty"></a> DeleteWhenEmpty

Deleted when it becomes empty: no player in it, no child dimension, after a player has been in it.

```csharp
public bool DeleteWhenEmpty { get; init; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_Name"></a> Name

Required when **Persistent**: the save's folder, and how a later create finds it.

```csharp
public string? Name { get; init; }
```

#### Property Value

 [string](https://learn.microsoft.com/dotnet/api/system.string)?

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_Parent"></a> Parent

Where players are moved after leaving dimension areas. The main dimension unless given.

```csharp
public DimensionId Parent { get; init; }
```

#### Property Value

 DimensionId

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_Persistent"></a> Persistent

Saved, and loaded back when created again with the same name.

```csharp
public bool Persistent { get; init; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_Seed"></a> Seed

Whether a new area or cell runs the registered seeders; off leaves it empty for a mod to fill.

```csharp
public bool Seed { get; init; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

## Methods

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions__Clone__"></a> <Clone\>$\(\)

```csharp
public DimensionOptions <Clone>$()
```

#### Returns

 [DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_Equals_System_Object_"></a> Equals\(object?\)

```csharp
public override bool Equals(object? obj)
```

#### Parameters

`obj` [object](https://learn.microsoft.com/dotnet/api/system.object)?

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_Equals_ReadyM_SDK_Server_Dimensions_DimensionOptions_"></a> Equals\(DimensionOptions?\)

```csharp
public bool Equals(DimensionOptions? other)
```

#### Parameters

`other` [DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)?

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_GetHashCode"></a> GetHashCode\(\)

```csharp
public override int GetHashCode()
```

#### Returns

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_ToString"></a> ToString\(\)

```csharp
public override string ToString()
```

#### Returns

 [string](https://learn.microsoft.com/dotnet/api/system.string)

## Operators

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_op_Equality_ReadyM_SDK_Server_Dimensions_DimensionOptions_ReadyM_SDK_Server_Dimensions_DimensionOptions_"></a> operator ==\(DimensionOptions?, DimensionOptions?\)

```csharp
public static bool operator ==(DimensionOptions? left, DimensionOptions? right)
```

#### Parameters

`left` [DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)?

`right` [DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)?

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_SDK_Server_Dimensions_DimensionOptions_op_Inequality_ReadyM_SDK_Server_Dimensions_DimensionOptions_ReadyM_SDK_Server_Dimensions_DimensionOptions_"></a> operator \!=\(DimensionOptions?, DimensionOptions?\)

```csharp
public static bool operator !=(DimensionOptions? left, DimensionOptions? right)
```

#### Parameters

`left` [DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)?

`right` [DimensionOptions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)?

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)


