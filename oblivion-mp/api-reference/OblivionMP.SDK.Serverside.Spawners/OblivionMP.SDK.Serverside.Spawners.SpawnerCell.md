---
title: 'Class SpawnerCell'
description: 'Turns a ParentCell into a cell id.'
---
# Class SpawnerCell

Namespace: [OblivionMP.SDK.Serverside.Spawners](../OblivionMP.SDK.Serverside.Spawners/OblivionMP.SDK.Serverside.Spawners.md)  
Assembly: OblivionMP.SDK.Serverside.dll  

Turns a **ParentCell** into a cell id.

```csharp
public static class SpawnerCell
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[SpawnerCell](../OblivionMP.SDK.Serverside.Spawners/OblivionMP.SDK.Serverside.Spawners.SpawnerCell.md)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.MemberwiseClone\(\)](https://learn.microsoft.com/dotnet/api/system.object.memberwiseclone), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Methods

### <a id="OblivionMP_SDK_Serverside_Spawners_SpawnerCell_ToFullCellId_OblivionMP_SDK_Common_Archetypes_Mixins_ParentCell__ReadyM_Api_Idents_FullAreaId_"></a> ToFullCellId\(in ParentCell, FullAreaId\)

The id of this cell in <code class="paramref">area</code>; throws for a cell of unknown kind.

```csharp
public static FullCellId ToFullCellId(this in ParentCell parentCell, FullAreaId area)
```

#### Parameters

`parentCell` ParentCell

`area` FullAreaId

#### Returns

 FullCellId


