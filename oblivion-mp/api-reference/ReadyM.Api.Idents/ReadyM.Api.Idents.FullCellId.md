---
title: 'Struct FullCellId'
description: 'Fully identifies a cell across the whole server: its dimension, its parent area and the cell. A CellId only has to be unique within its parent AreaId, and an area within its dimension, so a cell is only uniquely identified by all three.'
---
# Struct FullCellId

Namespace: [ReadyM.Api.Idents](../ReadyM.Api.Idents/ReadyM.Api.Idents.md)  
Assembly: ReadyM.Api.dll  

Fully identifies a cell across the whole server: its dimension, its parent area and the cell.
A **CellId** only has to be unique within its parent **AreaId**, and an area within its
dimension, so a cell is only uniquely identified by all three.

```csharp
public struct FullCellId : INetSerializable, IEquatable<FullCellId>
```

#### Implements

INetSerializable, 
[IEquatable<FullCellId\>](https://learn.microsoft.com/dotnet/api/system.iequatable-1)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Remarks

This struct doesn't replace **CellId**, because most of the time 
**AreaId** can be inferred from the context of which area is a given player in.
Cells are only used in OblivionMP for now. WukongMP does not use cells.

## Constructors

### <a id="ReadyM_Api_Idents_FullCellId__ctor_ReadyM_Api_Idents_DimensionId_ReadyM_Api_Idents_AreaId_ReadyM_Api_Idents_CellId_"></a> FullCellId\(DimensionId, AreaId, CellId\)

```csharp
public FullCellId(DimensionId dimension, AreaId areaId, CellId cellId)
```

#### Parameters

`dimension` [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

`areaId` [AreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.AreaId.md)

`cellId` [CellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.CellId.md)

### <a id="ReadyM_Api_Idents_FullCellId__ctor_ReadyM_Api_Idents_FullAreaId_ReadyM_Api_Idents_CellId_"></a> FullCellId\(FullAreaId, CellId\)

```csharp
public FullCellId(FullAreaId area, CellId cellId)
```

#### Parameters

`area` [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

`cellId` [CellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.CellId.md)

## Properties

### <a id="ReadyM_Api_Idents_FullCellId_Area"></a> Area

The cell's area, in its dimension.

```csharp
public FullAreaId Area { get; }
```

#### Property Value

 [FullAreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md)

### <a id="ReadyM_Api_Idents_FullCellId_AreaId"></a> AreaId

```csharp
public AreaId AreaId { get; }
```

#### Property Value

 [AreaId](../ReadyM.Api.Idents/ReadyM.Api.Idents.AreaId.md)

### <a id="ReadyM_Api_Idents_FullCellId_CellId"></a> CellId

```csharp
public CellId CellId { get; }
```

#### Property Value

 [CellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.CellId.md)

### <a id="ReadyM_Api_Idents_FullCellId_Dimension"></a> Dimension

```csharp
public DimensionId Dimension { get; }
```

#### Property Value

 [DimensionId](../ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md)

## Methods

### <a id="ReadyM_Api_Idents_FullCellId_Equals_ReadyM_Api_Idents_FullCellId_"></a> Equals\(FullCellId\)

```csharp
public bool Equals(FullCellId other)
```

#### Parameters

`other` [FullCellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullCellId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_FullCellId_Equals_System_Object_"></a> Equals\(object?\)

```csharp
public override bool Equals(object? obj)
```

#### Parameters

`obj` [object](https://learn.microsoft.com/dotnet/api/system.object)?

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_FullCellId_GetHashCode"></a> GetHashCode\(\)

```csharp
public override int GetHashCode()
```

#### Returns

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

### <a id="ReadyM_Api_Idents_FullCellId_ToString"></a> ToString\(\)

```csharp
public override string ToString()
```

#### Returns

 [string](https://learn.microsoft.com/dotnet/api/system.string)

## Operators

### <a id="ReadyM_Api_Idents_FullCellId_op_Equality_ReadyM_Api_Idents_FullCellId_ReadyM_Api_Idents_FullCellId_"></a> operator ==\(FullCellId, FullCellId\)

```csharp
public static bool operator ==(FullCellId left, FullCellId right)
```

#### Parameters

`left` [FullCellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullCellId.md)

`right` [FullCellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullCellId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="ReadyM_Api_Idents_FullCellId_op_Inequality_ReadyM_Api_Idents_FullCellId_ReadyM_Api_Idents_FullCellId_"></a> operator \!=\(FullCellId, FullCellId\)

```csharp
public static bool operator !=(FullCellId left, FullCellId right)
```

#### Parameters

`left` [FullCellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullCellId.md)

`right` [FullCellId](../ReadyM.Api.Idents/ReadyM.Api.Idents.FullCellId.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)


