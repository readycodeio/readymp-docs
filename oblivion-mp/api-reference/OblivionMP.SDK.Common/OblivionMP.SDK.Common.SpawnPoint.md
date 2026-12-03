---
title: 'Struct SpawnPoint'
description: 'Where a character starts after a world load.'
---
# Struct SpawnPoint

Namespace: [OblivionMP.SDK.Common](../OblivionMP.SDK.Common/OblivionMP.SDK.Common.md)  
Assembly: OblivionMP.SDK.Common.dll  

Where a character starts after a world load.

```csharp
public readonly struct SpawnPoint : IEquatable<SpawnPoint>
```

#### Implements

[IEquatable<SpawnPoint\>](https://learn.microsoft.com/dotnet/api/system.iequatable-1)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="OblivionMP_SDK_Common_SpawnPoint__ctor_ReadyM_Api_Idents_AreaId_System_Numerics_Vector3_System_Single_"></a> SpawnPoint\(AreaId, Vector3, float\)

Where a character starts after a world load.

```csharp
public SpawnPoint(AreaId Area, Vector3 Position, float Rotation)
```

#### Parameters

`Area` AreaId

The area to start in.

`Position` [Vector3](https://learn.microsoft.com/dotnet/api/system.numerics.vector3)

The position in Unreal units (cm), as a character's transform has it.

`Rotation` [float](https://learn.microsoft.com/dotnet/api/system.single)

Rotation around the vertical axis (yaw) in degrees.

## Properties

### <a id="OblivionMP_SDK_Common_SpawnPoint_Area"></a> Area

The area to start in.

```csharp
public AreaId Area { get; init; }
```

#### Property Value

 AreaId

### <a id="OblivionMP_SDK_Common_SpawnPoint_Position"></a> Position

The position in Unreal units (cm), as a character's transform has it.

```csharp
public Vector3 Position { get; init; }
```

#### Property Value

 [Vector3](https://learn.microsoft.com/dotnet/api/system.numerics.vector3)

### <a id="OblivionMP_SDK_Common_SpawnPoint_Rotation"></a> Rotation

Rotation around the vertical axis (yaw) in degrees.

```csharp
public float Rotation { get; init; }
```

#### Property Value

 [float](https://learn.microsoft.com/dotnet/api/system.single)

## Methods

### <a id="OblivionMP_SDK_Common_SpawnPoint_Deconstruct_ReadyM_Api_Idents_AreaId__System_Numerics_Vector3__System_Single__"></a> Deconstruct\(out AreaId, out Vector3, out float\)

```csharp
public void Deconstruct(out AreaId Area, out Vector3 Position, out float Rotation)
```

#### Parameters

`Area` AreaId

`Position` [Vector3](https://learn.microsoft.com/dotnet/api/system.numerics.vector3)

`Rotation` [float](https://learn.microsoft.com/dotnet/api/system.single)

### <a id="OblivionMP_SDK_Common_SpawnPoint_Equals_System_Object_"></a> Equals\(object\)

```csharp
public override bool Equals(object obj)
```

#### Parameters

`obj` [object](https://learn.microsoft.com/dotnet/api/system.object)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Common_SpawnPoint_Equals_OblivionMP_SDK_Common_SpawnPoint_"></a> Equals\(SpawnPoint\)

```csharp
public bool Equals(SpawnPoint other)
```

#### Parameters

`other` [SpawnPoint](../OblivionMP.SDK.Common/OblivionMP.SDK.Common.SpawnPoint.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Common_SpawnPoint_GetHashCode"></a> GetHashCode\(\)

```csharp
public override int GetHashCode()
```

#### Returns

 [int](https://learn.microsoft.com/dotnet/api/system.int32)

### <a id="OblivionMP_SDK_Common_SpawnPoint_ToString"></a> ToString\(\)

```csharp
public override string ToString()
```

#### Returns

 [string](https://learn.microsoft.com/dotnet/api/system.string)

## Operators

### <a id="OblivionMP_SDK_Common_SpawnPoint_op_Equality_OblivionMP_SDK_Common_SpawnPoint_OblivionMP_SDK_Common_SpawnPoint_"></a> operator ==\(SpawnPoint, SpawnPoint\)

```csharp
public static bool operator ==(SpawnPoint left, SpawnPoint right)
```

#### Parameters

`left` [SpawnPoint](../OblivionMP.SDK.Common/OblivionMP.SDK.Common.SpawnPoint.md)

`right` [SpawnPoint](../OblivionMP.SDK.Common/OblivionMP.SDK.Common.SpawnPoint.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)

### <a id="OblivionMP_SDK_Common_SpawnPoint_op_Inequality_OblivionMP_SDK_Common_SpawnPoint_OblivionMP_SDK_Common_SpawnPoint_"></a> operator \!=\(SpawnPoint, SpawnPoint\)

```csharp
public static bool operator !=(SpawnPoint left, SpawnPoint right)
```

#### Parameters

`left` [SpawnPoint](../OblivionMP.SDK.Common/OblivionMP.SDK.Common.SpawnPoint.md)

`right` [SpawnPoint](../OblivionMP.SDK.Common/OblivionMP.SDK.Common.SpawnPoint.md)

#### Returns

 [bool](https://learn.microsoft.com/dotnet/api/system.boolean)


