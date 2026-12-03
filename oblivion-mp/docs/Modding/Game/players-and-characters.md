---
sidebar_position: 1
---

# Players and characters

Every player on the server is two entities: a `Player`, which says who they are, and a `MainCharacter`, which is
their body in the game world with its health, position, skills and inventory. The game's own people and creatures
are `Npc` entities, and creatures a player summons are `ServerSummon` entities. `MainCharacter` and `Npc` are both a
`Character`, the part they share. This page shows what each one holds and how a mod reads and changes it.

```csharp title="MyMod.Server/SecondWind.cs"
using Microsoft.Extensions.Logging;
using OblivionMP.SDK.Common.Archetypes;
using OblivionMP.SDK.Common.Archetypes.Mixins;
using ReadyM.SDK.Archetypes.Core;
using ReadyM.SDK.Attributes;
using ReadyM.SDK.Server.Entities;

namespace MyMod.Server;

// Refills a player who is out of combat and below a quarter of their health.
[Service]
public sealed partial class SecondWind(IEntities entities, ILogger logger)
{
    private void Update()
    {
        foreach (var main in entities.Query<MainCharacter>())
        {
            if (main.IsDead || main.InCombat || main.Hp >= main.HpBase * 0.25f)
                continue;

            main.Hp = main.HpBase;

            if (entities.TryLookup(main.PlayerId, out Player player))
                logger.LogInformation("{Name} got a second wind", player.Nickname.ToString());
        }
    }
}
```

## How it works

### Player and MainCharacter

| | `Player` | `MainCharacter` |
| --- | --- | --- |
| What it is | The connected player: one per player, from the moment they finish connecting until they leave. It is also a [scope](../Concepts/scopes.md). | The player's character in the world. The server creates it from the player's save when they join. |
| What it holds | `PlayerId`, and `Nickname` from the `NicknameMixin`. Your own mod's per-player values go here too, with `[Extends(typeof(Player))]`. | Everything the game knows about the character: position, health, level, appearance, skills, inventory. |
| Look it up | `entities.TryLookup(playerId, out Player player)` | `entities.TryLookup(playerId, out MainCharacter main)` |

Both are looked up by the player's [`PlayerId`](../Concepts/identity.md), and `MainCharacter` carries it too, so you
can go from one to the other. Keep the `PlayerId` when you need to remember a player, and look the entity up again
when you use it.

`Nickname` is a fixed-size game string; call `ToString()` on it to get a `string`.

### What a character holds

`MainCharacter` is built from mixins, and their values read as properties of the character itself:

| Mixin | Members on `MainCharacter` |
| --- | --- |
| `Transform` | `Position` (a `Vector3`, in centimeters) and `Rotation` (yaw, in degrees) |
| `Vitals` | `Hp`, `Magicka`, `Fatigue`, their maximums `HpBase`, `MagickaBase`, `FatigueBase`, and `IsDead`, which is worked out from `Hp` |
| `LevelMixin` | `Level`, and `LevelExperience`, the progress towards the next one |
| `PlayerActivity` | `InCombat`, `InDialogue`, and `DetectedByOtherPlayer`: the player is sneaking and another player's character can see them |
| `Appearance` | `Sex` (a `CharacterSex`), the race, hair, eye and face asset paths, and the face morph and skin collections |
| `CharacterIdentity` | `Name`, `Race`, `IsFemale`, `Class` and `Birthsign`: who the character is, as picked in character creation. `Race`, `Class` and `Birthsign` are form ids. See [Changing who a character is](#changing-who-a-character-is). |
| `Quiver` | `HasQuiver` and `ArrowCount` |
| `Equipment` | The inventory. See [Items and inventories](items-and-inventories.md). |
| `ParentCell` | `ParentCellKind`, `ParentCellX`, `ParentCellY`: the cell the character stands in. See [World and cells](world-and-cells.md). |
| `BaseIdMixin` | `BaseId`, the game form the character is made from |
| `BaseSkillAttributes`, `SkillAttributes`, `EffectsAttributes`, `SocialAttributes` | The attribute maps, below |

A few flags from the game's animation state are useful too: `WeaponDrawn`, `IsMoving`, and `CharacterStateFlags`,
which says whether the character is running, sneaking, swimming, jumping, blocking, staggered, falling, dodging or
holding a torch:

```csharp
var sneaking = (main.CharacterStateFlags & CharacterStateFlags.IsSneaking) != 0;
```

To work with one mixin on its own, for example to hand the inventory to a method that takes any inventory, ask the
character for it: `main.As<Equipment>()`.

### Character

`Character` holds what every character has, player or NPC: `Transform`, `Vitals`, `LevelMixin`, `Equipment`,
`ParentCell`, `BaseIdMixin` and the animation state. `MainCharacter` and `Npc` are built on it, so each converts to a
`Character` wherever one is asked for, and a cast goes back, throwing `InvalidCastException` when the entity is the
other kind:

```csharp
void Heal(Character character) => character.Hp = character.HpBase;

Heal(main);
Heal(npc);

if (character.TryAs(out MainCharacter player))
    logger.LogInformation("Healed player {Player}", player.PlayerId);
```

Take a `Character` in your own code, and in your own [networked events](../Concepts/networked-events.md), when it
should work for both. The SDK's own events do, such as `HealthChangedEvent`'s `Attacker`.

### Attributes, skills and effects

A character has three maps of numbers, each keyed by an enum cast to `byte`:

| Map | Key | Read | Write |
| --- | --- | --- | --- |
| Attributes and skills | `CharacterAttribute` (`Strength` to `Luck`, then `Armorer` to `Speechcraft`) | `TryGetBaseSkillAttributeValue`, `GetBaseSkillAttribute` | `SetBaseSkillAttribute` |
| Active effects | `CharacterEffect` (`ResistFire`, `NightEyeBonus`, `WaterBreathing`, ...) | `TryGetEffectAttributeValue`, `GetEffectAttribute` | `SetEffectAttribute` |
| Social values | `CharacterSocialAttribute` (`Bounty`, `Fame`, `Infamy`, ...) | `TryGetSocialAttributeValue`, `GetSocialAttribute` | `SetSocialAttribute` |

```csharp
if (main.TryGetBaseSkillAttributeValue((byte)CharacterAttribute.Blade, out var blade) && blade < 25f)
    main.SetBaseSkillAttribute((byte)CharacterAttribute.Blade, 25f);

main.SetSocialAttribute((byte)CharacterSocialAttribute.Bounty, 0f);
```

A map only holds the keys the game has reported, so prefer the `TryGet...Value` form, or check with
`ContainsBaseSkillAttributeKey` (and its `Effect` and `Social` twins) first.

#### Base and effective skills

The attributes and skills above are the character's **base** values, which is what a save file keeps. What the
character is actually fighting at is the base plus whatever fortify or drain effects are running, and that is the
`SkillAttributes` mixin. It is read-only, because its values belong to the owner's game:

```csharp
var blade = main.As<SkillAttributes>().GetEffective(CharacterAttribute.Blade);
```

Note the key: the `...BaseSkillAttribute` members above take a `byte`, so they need the cast, while `GetEffective`
and `TryGetEffective` take the `CharacterAttribute` itself. `GetEffective` throws if the owner's game has not
reported that attribute yet; `TryGetEffective` returns `false` instead.

Write `BaseSkillAttributes` and the effective values follow. Only the base is saved, so a bonus you write there is
permanent, and one the game puts in `SkillAttributes` goes when its effect ends.

### Changing who a character is

When the server writes a `CharacterIdentity` value, the player's own game applies it on its next frame. Nothing waits
for a reload or a Rebirth:

| Field | What the game does |
| --- | --- |
| `Name` | Takes the new name. An empty name leaves the old one. |
| `Race` | Takes away the old race's spells, abilities and powers and gives the new race's, in effect at once. |
| `IsFemale` | Sets the character's sex. |
| `Class` | Takes the new class. `0` leaves the old one. |
| `Birthsign` | Takes away the old sign's spells, abilities and powers and gives the new sign's, in effect at once. `0` leaves the old one. |

A write only changes those, which is not all that the game's race, class and birthsign menus change:

* The model does not change. How the character looks is `Appearance`, its race and sex included; write it too.
* Attributes and skills keep their values: no racial or class bonus is added or taken away. Write them as well when
  you restore a saved character.
* While `Race` is `0`, the game ignores the whole write.

A form id the game has not loaded yet is applied once it is. A form id of the wrong kind, such as a class id in
`Race`, leaves that field as it was and logs a warning in the game's log. The values are saved with the player, and the
game applies them again whenever the character is loaded.

### NPCs and summons

An `Npc` is a person or creature from the game. It has the same `Transform`, `Vitals`, `LevelMixin`, `Equipment`,
`ParentCell` and `BaseIdMixin` members as a character, plus:

* `RefId`, the reference the game knows it by;
* `SpawnerRefId`, set when it came from a spawner (see [Spawning](spawning.md));
* its AI state, and a queue of orders the server can give it (see [AI](ai.md));
* `Rider` and `RiderRefId`, who rides it, and `Mode`, how the engine moves it (see
  [Horses and mounts](horses-and-mounts.md)).

NPCs have no appearance, attributes or activity flags in the SDK.

A `ServerSummon` is an `Npc` that a player summoned with a spell. The server creates it when the spell is cast and
deletes it when the summon ends. On top of everything an `Npc` has, it carries `SummonedBy`: who cast it
(`Requester`), the player it follows (`MasterPlayer`), and whether and when it runs out (`Expires`, `ExpiresAtMs`).
A `ServerSummon` converts to an `Npc` wherever one is asked for.

Each NPC is simulated by one player's game, usually the master client of the cell it is in. That game moves it,
fights with it and reports its values; everyone else sees a copy. An NPC that walks off where no player can see it
goes on living, run by one player's game; see [AI](ai.md#npcs-out-of-sight). To know when another game takes an NPC
over, see [Horses and mounts](horses-and-mounts.md#who-rides-and-who-runs-the-horse).

### Who changes what

The game that owns an entity reports its values: each player's game reports their own character, and the game that
simulates an NPC reports that NPC. A write from the server overrules the report, and the owning game applies it,
which is how the example refills a player's health.

| | Client | Server |
| --- | --- | --- |
| Read any character or NPC | Yes | Yes |
| Change a character or NPC | Only your own character, with `Override` (below) | Any of them, with the property setters and `Set...` methods |
| Change an inventory or attribute map | No | Yes |

The full rules are in [Replication](../Concepts/replication.md).

## On the client

Ask for `IPlayers` to reach the local player:

| Member | What it gives |
| --- | --- |
| `LocalPlayer` | This player's `Player`, or `null` before they have one. |
| `LocalMainCharacter` | This player's `MainCharacter`, or `null` before the character exists. |
| `AreaPlayers` | Every character in the area the local player is in, theirs included. Empty while they are in none. |

```csharp title="MyMod.Client/LowHealthWarning.cs"
using OblivionMP.SDK;
using ReadyM.SDK.Attributes;

namespace MyMod.Client;

[Service]
public sealed partial class LowHealthWarning(IPlayers players, IUserInterface ui)
{
    private bool _warned;

    private void Update()
    {
        if (players.LocalMainCharacter is not { } me)
            return;

        var low = me.Hp < me.HpBase * 0.25f;
        if (low && !_warned)
            ui.ShowMessage("You are badly hurt.");

        _warned = low;
    }
}
```

A client changes a value of its own character with `Override` and the value's field token. A plain setter does not
build on the client (see below). `Override` returns `false`, and changes nothing, on a character that is not yours:

```csharp
using OblivionMP.SDK.Common.Archetypes.Mixins;
using ReadyM.SDK.Client;

if (players.LocalMainCharacter is { } me)
    me.Override(Vitals.Field.Hp, me.HpBase);
```

`MainCharacterExtensions` adds actions on the local player's character. Each one only works on that character, and
logs a warning and does nothing on anyone else's:

| Method | What it does |
| --- | --- |
| `ResurrectLocalPlayer()` | Brings the dead local player back to life. |
| `OpenCharacterCreator()` | Opens the race and face menu. Skills and level progress stay; only racial bonuses change, and active spell and potion effects end. |
| `OpenClassMenu()` | Opens the class menu. Skills and level progress stay; only the major skill bonus moves to the new class. |
| `OpenBirthSignMenu()` | Opens the birthsign menu. |

```csharp
using OblivionMP.SDK.Archetypes.Extensions;

if (players.LocalMainCharacter is { IsDead: true } me)
    me.ResurrectLocalPlayer();
```

Two client-only mixins add what only this game knows about each character it shows (with
`using OblivionMP.SDK.Archetypes.Mixins;`):

| Mixin | Member | Meaning |
| --- | --- | --- |
| `LocalVisibility` | `Hidden` | How hard the character is to see here: 0 in plain sight, 1 invisible. |
| `MappedActor` | `Pawn` | The address of the Unreal `AActor` that shows this character, as UE4SS's `UObject:GetAddress()` gives it (not the TES actor), or `IntPtr.Zero` while there is none. Use it to match that actor or to notice that it changed, never to read memory through it. An `Npc` has it too. |
| `LocalRefId` | `LocalRefId` | The reference id this game knows the character by. Dropped items, furniture, containers and flora have it too. |

The MarkerMod in the SDK repository uses both to fade a name marker over each player as they hide.

## On the server

Server mods read and write characters through `IEntities`, as in the example at the top. To look up the player
behind an RPC, use the sender: `entities.TryLookup(context.Sender, out MainCharacter main)`. The Arena template
does this to heal and move players on request.

`IPlayers` from `ReadyM.Relay.Server.Sdk.Players` covers what is about the player rather than their character. It is
the server's own interface, not the client's `IPlayers` above, and you ask for it the same way:

| Method | What it does |
| --- | --- |
| `Kick(playerId)` | Disconnects the player at once. They cannot rejoin until they restart the game. |
| `GetReadyMId(playerId)` | The id of the player's ReadyM account, or `null` if the server has not seen them since it started. |
| `GetCurrentArea(playerId)` | The area the player stands in, as a `FullAreaId`, or `null` while they are in none. |
| `InArea(fullAreaId)` | The players in one [dimension](../Concepts/dimensions.md)'s copy of an area. `InArea(areaId)` counts every dimension. |
| `InCell(fullCellId)` | The players who have one dimension's copy of a cell loaded. `InCell(areaId, cellId)` counts every dimension. |

A `PlayerId` is only good for one connection. The account id stays the same across reconnects, server restarts and
servers, so key anything you keep on disk by it:

```csharp title="MyMod.Server/Visits.cs"
using ReadyM.Api.Idents;
using ReadyM.Relay.Server.Sdk.Players;
using ReadyM.SDK.Attributes;

namespace MyMod.Server;

[Service]
public sealed partial class Visits(IPlayers players)
{
    private readonly Dictionary<Guid, int> _visits = [];

    public void Count(PlayerId player)
    {
        if (players.GetReadyMId(player) is { } account)
            _visits[account] = _visits.GetValueOrDefault(account) + 1;
    }
}
```

To run code when a player connects or leaves, see [Server events](server-events.md).

### Moving players {#moving-players}

The server moves a player with a
[`PlayerTeleportEvent`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.PlayerTeleportEvent.md):
the `Player`, the `Area` to go to, a `Position` and a `Rotation` (the yaw), in the units of `Transform`. The area can
be an interior or an exterior world space, near or far. Every move goes through a loading screen, as a load door does,
and a move asked for during a load runs after it.

A spawn point is where a character starts after every load of the world: joining the server, a rebirth, a
[dimension](../Concepts/dimensions.md) change, and a world reload. Without one, a character starts where the world save
OblivionMP ships with puts it. Ask for
[`SpawnPoints`](../../../api-reference/OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.SpawnPoints.md)
in a constructor: `Set(main, spawnPoint)` gives a character one, `Set(main, null)` takes it away, and `Get(main)` reads
it. A spawn point is saved with the character. It applies from the next load and never moves the character now, so
raise a `PlayerTeleportEvent` as well to move them straight away.

This pair of handlers gives each player a home they can set and go back to:

```csharp title="MyMod.Server/RpcHandlers.cs"
using OblivionMP.SDK.Common;
using OblivionMP.SDK.Common.Archetypes;
using OblivionMP.SDK.Common.Events;
using OblivionMP.SDK.Serverside.World;
using ReadyM.Relay.Server.Sdk.Rpc;
using ReadyM.SDK.Archetypes.Core;
using ReadyM.SDK.Attributes;
using ReadyM.SDK.Events;
using ReadyM.SDK.Server.Entities;

namespace MyMod.Server;

// SetHome and GoHome are [ClientToServer] contracts with no parameters.
[RpcHandlersFor(typeof(RpcContracts))]
public sealed partial class RpcHandlers(IEntities entities, SpawnPoints spawnPoints, INetworkedEvents events)
{
    // Where the player stands becomes their home: they start there after a rebirth or when they join again.
    partial void OnSetHome(RpcContext context)
    {
        if (entities.TryLookup(context.Sender, out MainCharacter main) && entities.TryGetScope(main, out Area area))
            spawnPoints.Set(main, new SpawnPoint(area.FullAreaId.Area, main.Position, main.Rotation));
    }

    // Takes the player home now.
    partial void OnGoHome(RpcContext context)
    {
        if (!entities.TryLookup(context.Sender, out MainCharacter main)
            || spawnPoints.Get(main) is not { } home
            || !entities.TryLookup(context.Sender, out Player player))
            return;

        events.Raise(new PlayerTeleportEvent
        {
            Player = player,
            Area = home.Area,
            Position = home.Position,
            Rotation = home.Rotation,
        });
    }
}
```

An `AreaId` comes from an area the server has (`area.FullAreaId.Area`), or from `OblivionAreaIds`:
`BuildInterior(cellRefId)` for an interior and `BuildExterior(worldSpaceEditorId)` for a world space.

A [`WorldReloadEvent`](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.WorldReloadEvent.md)
asks a player's game to load its world again, which also applies the character's spawn point. The SDK raises it
itself when a dimension change needs one.

## Related diagnostics

| Id | What it means | How to fix it |
| --- | --- | --- |
| `READYM017` | Client code assigns a synced value through its setter, such as `me.Hp = 100`. | Use `me.Override(Vitals.Field.Hp, 100f)` on your own character, or make the change on the server. |
| `READYM019` | Client code changes a synced collection, such as `AddItems` or `SetSkillAttribute`. | Make the change on the server, for example from an [RPC](../Concepts/rpc.md) the client sends. |

## Reference

* [MainCharacter](../../../api-reference/OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.MainCharacter.md)
* [Npc](../../../api-reference/OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.Npc.md)
* [ServerSummon](../../../api-reference/OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.ServerSummon.md)
* [Character](../../../api-reference/OblivionMP.SDK.Common.Archetypes/OblivionMP.SDK.Common.Archetypes.Character.md)
* [Player](../../../api-reference/ReadyM.SDK.Archetypes.Core/ReadyM.SDK.Archetypes.Core.Player.md)
* [PlayerTeleportEvent](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.PlayerTeleportEvent.md),
  [WorldReloadEvent](../../../api-reference/OblivionMP.SDK.Common.Events/OblivionMP.SDK.Common.Events.WorldReloadEvent.md)
* [SpawnPoints](../../../api-reference/OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.SpawnPoints.md),
  [SpawnPoint](../../../api-reference/OblivionMP.SDK.Common/OblivionMP.SDK.Common.SpawnPoint.md)
* [OblivionAreaIds](../../../api-reference/ReadyM.Relay.Common.Oblivion/ReadyM.Relay.Common.Oblivion.OblivionAreaIds.md)
* [NicknameMixin](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.NicknameMixin.md)
* [Transform](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.Transform.md)
* [Vitals](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.Vitals.md)
  and its [field tokens](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.Vitals.Field.md)
* [LevelMixin](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.LevelMixin.md)
* [Appearance](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.Appearance.md)
* [CharacterIdentity](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.CharacterIdentity.md)
* [PlayerActivity](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.PlayerActivity.md)
* [Quiver](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.Quiver.md)
* [BaseSkillAttributes](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.BaseSkillAttributes.md),
  [SkillAttributes](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.SkillAttributes.md),
  [EffectsAttributes](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.EffectsAttributes.md),
  [SocialAttributes](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.SocialAttributes.md)
* [CharacterAttribute](../../../api-reference/ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.CharacterAttribute.md),
  [CharacterEffect](../../../api-reference/ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.CharacterEffect.md),
  [CharacterSocialAttribute](../../../api-reference/ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.CharacterSocialAttribute.md),
  [CharacterSex](../../../api-reference/ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.CharacterSex.md),
  [CharacterStateFlags](../../../api-reference/ReadyM.Relay.Common.Oblivion.ECS.Values/ReadyM.Relay.Common.Oblivion.ECS.Values.CharacterStateFlags.md)
* [SummonedBy](../../../api-reference/OblivionMP.SDK.Common.Archetypes.Mixins/OblivionMP.SDK.Common.Archetypes.Mixins.SummonedBy.md)
* [IPlayers](../../../api-reference/OblivionMP.SDK/OblivionMP.SDK.IPlayers.md) (client)
* [MainCharacterExtensions](../../../api-reference/OblivionMP.SDK.Archetypes.Extensions/OblivionMP.SDK.Archetypes.Extensions.MainCharacterExtensions.md)
* [LocalVisibility](../../../api-reference/OblivionMP.SDK.Archetypes.Mixins/OblivionMP.SDK.Archetypes.Mixins.LocalVisibility.md)
* [MappedActor](../../../api-reference/OblivionMP.SDK.Archetypes.Mixins/OblivionMP.SDK.Archetypes.Mixins.MappedActor.md)
* [LocalRefId](../../../api-reference/OblivionMP.SDK.Archetypes.Mixins/OblivionMP.SDK.Archetypes.Mixins.LocalRefId.md)
* [WriteExtensions](../../../api-reference/ReadyM.SDK.Client/ReadyM.SDK.Client.WriteExtensions.md)
* [IPlayers](../../../api-reference/ReadyM.Relay.Server.Sdk.Players/ReadyM.Relay.Server.Sdk.Players.IPlayers.md) (server)
