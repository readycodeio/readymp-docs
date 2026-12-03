---
title: 'Enum MovementMode'
description: 'How a character''s movement component moves it, with the engine''s own values.'
---
# Enum MovementMode

Namespace: [ReadyM.Relay.Common.Oblivion.ECS.Values](../ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.md)  
Assembly: ReadyM.Relay.Common.Oblivion.dll  

How a character's movement component moves it, with the engine's own values.

```csharp
public enum MovementMode : byte
```

## Fields

`None = 0` 

Not moved by the movement component.



`Walking = 1` 

On the ground.



`NavWalking = 2` 

On the ground, along the navigation mesh.



`Falling = 3` 

In the air under gravity.



`Swimming = 4` 

In water.



`Flying = 5` 

In the air without gravity.



`Custom = 6` 

A mode of the game's own.




