---
sidebar_position: 1.5
---

# Horses and mounts

Getting on a horse and getting off it both go through the server, so a mod can refuse either. While someone rides, the
rider's game runs the horse, and every other player sees the rider in the saddle. This page covers the mount events,
who runs a horse, and the movement mode that makes a jumping, falling or flying mount look right on other players'
screens.

```csharp title="MyMod.Server/NoMidairDismount.cs"
using OblivionMP.SDK.Common.Events;
using ReadyM.Relay.Common.Oblivion.ECS.Values;
using ReadyM.SDK.Attributes;
using ReadyM.SDK.Events;

namespace MyMod.Server;

// A rider cannot get off while the mount is in the air.
[Service]
public sealed partial class NoMidairDismount
{
    [EventHandler(Stage.Validate)]
    public void Check(in HorseDismountRequestedEvent e, EventContext ctx)
    {
        if (e.Horse.Mode is MovementMode.Flying or MovementMode.Falling)
            ctx.Cancel(HorseDismountReject.Refused);
    }
}
```

## How it works

### Getting on and off

| Event | Scope | Refuse with | What it reports |
| --- | --- | --- | --- |
| [`HorseMountRequestedEvent`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseMountRequestedEvent.md) | `Server` | [`HorseMountReject`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseMountReject.md) | A character starts getting on a horse. The server names it as the rider and gives the horse to the rider's game. A horse that already has a rider refuses with `Occupied`. |
| [`HorseMountedEvent`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseMountedEvent.md) | `Area` | `ctx.Cancel()` | The rider sits in the saddle. |
| [`HorseDismountRequestedEvent`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseDismountRequestedEvent.md) | `Area` | [`HorseDismountReject`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseDismountReject.md) | A player asks to get off. Their game starts the dismount only once the server agrees, so a refusal keeps them in the saddle. |
| [`HorseDismountedEvent`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseDismountedEvent.md) | `Server` | `ctx.Cancel()` | The rider got off. |

All four are raised by the game that runs the rider (`Policy.SubjectOwner`). Each carries the `Horse`, an `Npc`, and the
`Rider`.

A rider who is thrown off, by dying, by paralysis or by fast travel, does not ask, so `HorseDismountRequestedEvent`
does not fire for them and they cannot be kept on. A mount that skips the getting-on animation, such as an NPC that
the engine puts straight into the saddle or a rider coming through a load door, still raises `HorseMountedEvent`, so
other players see the rider seated.

### Who rides and who runs the horse

The server writes who rides into [`RiddenBy`](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.RiddenBy.md),
which every `Npc` carries:

| Member | Meaning |
| --- | --- |
| `Rider` | The player whose game runs the ride, `PlayerId.Invalid` when nobody rides. |
| `RiderRefId` | The NPC in the saddle, when an NPC rides. `0` when a player does. |

While a player rides, their game runs the horse: it moves it and reports its position. The horse stays in its
rider's cell, so it does not drop out from under them when they ride fast across cell borders, and a player who fast
travels on horseback arrives with the horse.

To know when another game takes over an NPC, a horse included, ask for
[`NpcOwners`](../../../api-reference/OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.NpcOwners.md) on
the server. `OnOwnerChanged` fires with the NPC, the owner it had and the owner it has now: when a horse goes to its
rider, when an NPC is handed from one player to another, and when its player leaves. `PlayerId.Server` means no
game runs it. `OwnerOf(npc)` asks the same at any time. A mod with a flying mount can use it to land the mount when
its rider disconnects.

### Movement mode

`Mode`, from the [`CharacterMovement`](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.CharacterMovement.md)
mixin, is how the engine moves a character or an NPC right now:
[`MovementMode`](../../../api-reference/ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.MovementMode.md)
`Walking`, `Falling`, `Swimming`, `Flying` and a few more. The game that runs the character reports it, and every other
game plays it on its copy, so a mount in the air plays its falling or flying animation for everyone. A copy flies while
`Mode` is `Flying`, and drops back to the ground once it is not.

A mod may write `Mode`. The write goes to the game as it is, but the engine still corrects it on its next tick: it
stops walking with no floor underneath, stops falling on landing, and stops swimming out of water.

`Transform` has `Pitch` and `Roll` too, in degrees, next to `Rotation`, the yaw. They are zero unless the entity is
tilted.

## Reference

* [HorseMountRequestedEvent](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseMountRequestedEvent.md),
  [HorseMountedEvent](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseMountedEvent.md),
  [HorseDismountRequestedEvent](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseDismountRequestedEvent.md),
  [HorseDismountedEvent](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.HorseDismountedEvent.md)
* [RiddenBy](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.RiddenBy.md)
* [NpcOwners](../../../api-reference/OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.NpcOwners.md)
* [CharacterMovement](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.CharacterMovement.md),
  [MovementMode](../../../api-reference/ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.MovementMode.md)
* [Transform](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.Transform.md)
