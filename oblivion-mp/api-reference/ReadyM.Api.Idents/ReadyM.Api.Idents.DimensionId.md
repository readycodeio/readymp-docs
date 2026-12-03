---
title: 'Struct DimensionId'
description: 'Identifies a dimension: one copy of the game world on a server. The main dimension is Main; a persistent dimension keeps its id for good, a temporary one for the run. Sent to clients and saved as its Value. The default value is Invalid.'
---
# Struct DimensionId

Namespace: [ReadyM.Api.Idents](../ReadyM.Api.Idents/ReadyM.Api.Idents.md)  
Assembly: ReadyM.Api.dll  

Identifies a dimension: one copy of the game world on a server. The main dimension is **Main**; a
persistent dimension keeps its id for good, a temporary one for the run. Sent to clients and saved as its
**Value**. The default value is **Invalid**.

```csharp
public struct DimensionId : IEquatable<DimensionId>, INetSerializable
```

#### Implements

[IEquatable<DimensionId\>](https://learn.microsoft.com/dotnet/api/system.iequatable-1), 
INetSerializable

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="ReadyM_Api_Idents_DimensionId__ctor_System_Int32_"></a> DimensionId\(int\)

A dimension id from the server's handle.

```csharp
public DimensionId(int value)
```

#### Parameters

`value` [int](https://learn.microsoft.com/dotnet/api/system.int32)

## Properties

### <a id="ReadyM_Api_Idents_DimensionId_Invalid"></a> Invalid

No dimension: what an id nobody set holds.

```csharp
public static DimensionId Invalid { get; }
```

#### Property Value

 [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

### <a id="ReadyM_Api_Idents_DimensionId_IsMain"></a> IsMain

Whether this is the main dimension.

```csharp
public bool IsMain { get; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_DimensionId_IsShared"></a> IsShared

Whether this marks an entity every dimension shares.

```csharp
public bool IsShared { get; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_DimensionId_IsValid"></a> IsValid

Whether this names a dimension, or marks a shared entity.

```csharp
public bool IsValid { get; }
```

#### Property Value

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_DimensionId_Main"></a> Main

The main dimension: the live world, which every chain of parents ends in.

```csharp
public static DimensionId Main { get; }
```

#### Property Value

 [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

### <a id="ReadyM_Api_Idents_DimensionId_Shared"></a> Shared

```csharp
public static DimensionId Shared { get; }
```

#### Property Value

 [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

### <a id="ReadyM_Api_Idents_DimensionId_Value"></a> Value

The server's handle.

```csharp
public int Value { get; }
```

#### Property Value

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

## Methods

### <a id="ReadyM_Api_Idents_DimensionId_Equals_ReadyM_Api_Idents_DimensionId_"></a> Equals\(DimensionId\)

```csharp
public bool Equals(DimensionId other)
```

#### Parameters

`other` [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_DimensionId_Equals_System_Object_"></a> Equals\(object?\)

```csharp
public override bool Equals(object? obj)
```

#### Parameters

`obj` [object](https://learn.microsoft.com/dotnet/api/system.object)?

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_DimensionId_GetHashCode"></a> GetHashCode\(\)

```csharp
public override int GetHashCode()
```

#### Returns

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

### <a id="ReadyM_Api_Idents_DimensionId_ToString"></a> ToString\(\)

```csharp
public override string ToString()
```

#### Returns

 [string](https://learn.microsoft.com/dotnet/api/system.string)

## Operators

### <a id="ReadyM_Api_Idents_DimensionId_op_Equality_ReadyM_Api_Idents_DimensionId_ReadyM_Api_Idents_DimensionId_"></a> operator ==\(DimensionId, DimensionId\)

```csharp
public static bool operator ==(DimensionId left, DimensionId right)
```

#### Parameters

`left` [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

`right` [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_DimensionId_op_Inequality_ReadyM_Api_Idents_DimensionId_ReadyM_Api_Idents_DimensionId_"></a> operator \!=\(DimensionId, DimensionId\)

```csharp
public static bool operator !=(DimensionId left, DimensionId right)
```

#### Parameters

`left` [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

`right` [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)


