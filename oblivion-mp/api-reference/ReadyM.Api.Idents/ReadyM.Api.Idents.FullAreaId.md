---
title: 'Struct FullAreaId'
description: 'Fully identifies an area: the area and the dimension it is in. The same AreaId in two dimensions is two areas, so an area scope is keyed by this.'
---
# Struct FullAreaId

Namespace: [ReadyM.Api.Idents](../ReadyM.Api.Idents/ReadyM.Api.Idents.md)  
Assembly: ReadyM.Api.dll  

Fully identifies an area: the area and the dimension it is in. The same **AreaId** in two dimensions is
two areas, so an area scope is keyed by this.

```csharp
public struct FullAreaId : INetSerializable, IEquatable<FullAreaId>
```

#### Implements

INetSerializable, 
[IEquatable<FullAreaId\>](https://learn.microsoft.com/dotnet/api/system.iequatable-1)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="ReadyM_Api_Idents_FullAreaId__ctor_ReadyM_Api_Idents_DimensionId_ReadyM_Api_Idents_AreaId_"></a> FullAreaId\(DimensionId, AreaId\)

```csharp
public FullAreaId(DimensionId dimension, AreaId area)
```

#### Parameters

`dimension` [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

`area` [AreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.AreaId.md)

## Properties

### <a id="ReadyM_Api_Idents_FullAreaId_Area"></a> Area

```csharp
public AreaId Area { get; }
```

#### Property Value

 [AreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.AreaId.md)

### <a id="ReadyM_Api_Idents_FullAreaId_Dimension"></a> Dimension

```csharp
public DimensionId Dimension { get; }
```

#### Property Value

 [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

## Methods

### <a id="ReadyM_Api_Idents_FullAreaId_Equals_ReadyM_Api_Idents_FullAreaId_"></a> Equals\(FullAreaId\)

```csharp
public bool Equals(FullAreaId other)
```

#### Parameters

`other` [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_FullAreaId_Equals_System_Object_"></a> Equals\(object?\)

```csharp
public override bool Equals(object? obj)
```

#### Parameters

`obj` [object](https://learn.microsoft.com/dotnet/api/system.object)?

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_FullAreaId_GetHashCode"></a> GetHashCode\(\)

```csharp
public override int GetHashCode()
```

#### Returns

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

### <a id="ReadyM_Api_Idents_FullAreaId_InMain_ReadyM_Api_Idents_AreaId_"></a> InMain\(AreaId\)

The area in the main dimension.

```csharp
public static FullAreaId InMain(AreaId area)
```

#### Parameters

`area` [AreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.AreaId.md)

#### Returns

 [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

### <a id="ReadyM_Api_Idents_FullAreaId_ToString"></a> ToString\(\)

```csharp
public override string ToString()
```

#### Returns

 [string](https://learn.microsoft.com/dotnet/api/system.string)

## Operators

### <a id="ReadyM_Api_Idents_FullAreaId_op_Equality_ReadyM_Api_Idents_FullAreaId_ReadyM_Api_Idents_FullAreaId_"></a> operator ==\(FullAreaId, FullAreaId\)

```csharp
public static bool operator ==(FullAreaId left, FullAreaId right)
```

#### Parameters

`left` [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

`right` [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_FullAreaId_op_Inequality_ReadyM_Api_Idents_FullAreaId_ReadyM_Api_Idents_FullAreaId_"></a> operator \!=\(FullAreaId, FullAreaId\)

```csharp
public static bool operator !=(FullAreaId left, FullAreaId right)
```

#### Parameters

`left` [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

`right` [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)


