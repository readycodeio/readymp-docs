---
title: 'Struct RpcContext'
description: 'Contextual information passed to every generated OnX server RPC stub. Wraps per-message metadata so handler signatures stay clean as the context grows.'
---
# Struct RpcContext

Namespace: [ReadyM.Relay.Server.Sdk.Rpc](../ReadyM.Relay.Server.Sdk.Rpc/ReadyM.Relay.Server.Sdk.Rpc.md)  
Assembly: ReadyM.Relay.Server.Sdk.dll  

Contextual information passed to every generated <code>OnX</code> server RPC stub.
Wraps per-message metadata so handler signatures stay clean as the context grows.

```csharp
public readonly struct RpcContext
```

#### Inherited Members

[object.GetType\(\)](https://learn.microsoft.com/dotnet/api/system.object.gettype), 
[object.ToString\(\)](https://learn.microsoft.com/dotnet/api/system.object.tostring), 
[object.Equals\(object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\)), 
[object.Equals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.equals\#system\-object\-equals\(system\-object\-system\-object\)), 
[object.ReferenceEquals\(object?, object?\)](https://learn.microsoft.com/dotnet/api/system.object.referenceequals), 
[object.GetHashCode\(\)](https://learn.microsoft.com/dotnet/api/system.object.gethashcode)

## Constructors

### <a id="ReadyM_Relay_Server_Sdk_Rpc_RpcContext__ctor_ReadyM_Api_Idents_PlayerId_ReadyM_Api_Idents_DimensionId_"></a> RpcContext\(PlayerId, DimensionId\)

Contextual information passed to every generated <code>OnX</code> server RPC stub.
Wraps per-message metadata so handler signatures stay clean as the context grows.

```csharp
public RpcContext(PlayerId sender, DimensionId dimension)
```

#### Parameters

`sender` PlayerId

`dimension` DimensionId

## Properties

### <a id="ReadyM_Relay_Server_Sdk_Rpc_RpcContext_Dimension"></a> Dimension

Where the sender is: their area's dimension, else theirs. Pass it to lookups that should see it.

```csharp
public DimensionId Dimension { get; }
```

#### Property Value

 DimensionId

### <a id="ReadyM_Relay_Server_Sdk_Rpc_RpcContext_Sender"></a> Sender

The client player who sent this RPC.

```csharp
public PlayerId Sender { get; }
```

#### Property Value

 PlayerId


