---
title: 'Class EventContextExtensions'
description: 'What a server handler of a networked event can read about its dimension.'
---
# Class EventContextExtensions

Namespace: [ReadyM.SDK.Server.Dimensions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.md)  
Assembly: ReadyM.SDK.Server.dll  

What a server handler of a networked event can read about its dimension.

```csharp
public static class EventContextExtensions
```

#### Inheritance

[object](https://learn.microsoft.com/dotnet/api/system.object) ← 
[EventContextExtensions](../ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.EventContextExtensions.md)

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.MemberwiseClone\(\)](https://learn.microsoft.com/dotnet/api/system.object.memberwiseclone), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Methods

### <a id="ReadyM_SDK_Server_Dimensions_EventContextExtensions_get_Dimension_ReadyM_SDK_Events_EventContext__"></a> get\_Dimension\(in EventContext\)

The dimension the event is in: where its origin is, or its subject's for an event the server raised. Pass it
to lookups that should see it.

```csharp
public static DimensionId get_Dimension(in EventContext context)
```

#### Parameters

`context` EventContext

#### Returns

 DimensionId


