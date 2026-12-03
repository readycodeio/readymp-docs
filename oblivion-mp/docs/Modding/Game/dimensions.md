---
sidebar_position: 3.5
---

# Dimensions

A dimension is a parallel copy of the world, or of some of its areas. Players in different dimensions do not see each
other, and do not see each other's NPCs, items, doors or chests: each dimension keeps its own copy of everything in its
areas. Use one for an instanced dungeon, a private house, a match that should not spill into the open world, or a whole
second world. Every server starts with one dimension, the main one, and a server mod creates the rest.

```csharp title="MyMod.Server/Instances.cs"
using ReadyM.Api.Idents;
using ReadyM.Relay.Server.Sdk.Players;
using ReadyM.SDK.Attributes;
using ReadyM.SDK.Server.Dimensions;

namespace MyMod.Server;

// Gives a player their own copy of the area they stand in. The copy is deleted once nobody is in it.
[Service]
public sealed partial class Instances(IDimensions dimensions, IPlayers players)
{
    public void EnterOwnCopy(PlayerId player)
    {
        if (players.GetCurrentArea(player) is not { } area)
            return;

        var copy = dimensions.Create(new DimensionOptions
        {
            Parent = area.Dimension,
            Areas = new HashSet<AreaId> { area.Area },
            DeleteWhenEmpty = true,
        });

        dimensions.SetPlayerDimension(player, copy);
    }
}
```

The player's game reloads into the copy at once. When they walk out of that area, the next area comes from the
parent, so they are back in the shared world. Once they have left, the copy is deleted.

## How it works

### Dimensions and areas

A dimension is named by a [`DimensionId`](../../../api-reference/ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md).
`DimensionId.Main` is the main dimension, the live world every player starts in.

Each dimension covers some areas: all of them, or the set given when it is created. An area a dimension does not
cover comes from its parent, and so on up to the main dimension, which covers every area. So an area always resolves
to exactly one dimension's copy of it: `IDimensions.ResolveArea(dimension, areaId)` says which.

Because the same area can exist in several dimensions, areas and cells are named with their dimension:

| Id | Holds |
| --- | --- |
| `FullAreaId` | A `DimensionId` and an `AreaId`. `FullAreaId.InMain(areaId)` is the area in the main dimension. |
| `FullCellId` | A `DimensionId`, an `AreaId` and a `CellId`. Its `Area` member is the `FullAreaId`. |

See [Identity](../Concepts/identity.md).

### Creating one

`IDimensions.Create` takes a [`DimensionOptions`](../../../api-reference/ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md),
fixed for the dimension's life:

| Option | Default | Meaning |
| --- | --- | --- |
| `Name` | none | Required when `Persistent`. `TryFind(name, out id)` finds a live dimension by it. |
| `Parent` | `DimensionId.Main` | Where the areas it does not cover come from, and where its players go when it is deleted. |
| `Areas` | `null`, every area | The areas it covers. |
| `Persistent` | `false` | Saved under its name, and loaded back when a dimension with the same name is created again. A dimension that is not persistent is never saved. |
| `Seed` | `true` | Whether its new areas and cells are [seeded](../Advanced/world-seeding.md) from the game data. Off leaves them empty for a mod to fill. |
| `DeleteWhenEmpty` | `false` | Deleted once a player has been in it and none is left. |

`Create` throws `InvalidOperationException` when the name is taken or the parent is not live, and
`ArgumentException` for a persistent dimension without a name.

`Delete(id)` deletes a dimension, though not at once: its players go to its parent, and it goes once none of them is in
one of its areas. The main dimension and a dimension with child dimensions cannot be deleted.

### Moving players between dimensions

`SetPlayerDimension(player, id)` puts a player in a dimension. It decides where their next area join resolves from.
When the area they stand in resolves to another copy in the new dimension, the SDK reloads their game into it straight
away. When it resolves to the same copy, for example a dimension that covers only some other area, nothing happens
until they next change areas.

It works the other way too: a player who walks into an area their dimension does not cover moves up to the dimension
that area comes from. That is how leaving an instance puts a player back in the shared world, and how a dimension with
`DeleteWhenEmpty` empties.

| Call | Answers |
| --- | --- |
| `GetPlayerDimension(player)` | The dimension `SetPlayerDimension` gave the player. |
| `GetCurrentDimension(player)` | The dimension of the area the player stands in, which is what they see. |
| `GetEntityDimension(entity)` | An entity's dimension. `DimensionId.Shared` for an entity every dimension shares. |

After a dimension change the player's character starts at its [spawn point](players-and-characters.md#moving-players),
if it has one.

### NPCs and other entities

Each dimension seeds its own copy of its areas, so the same game ref has an entity in every dimension where its cell is
loaded. An NPC that follows its player through a door into another dimension takes a new ref there, made by the server,
and keeps its old one in `OriginalRefId`. `IsAwayFromOrigin` is `true` while it is away. Its own copy back home stays
hidden until it returns.

### Finding things in a dimension

Lookups and queries that take a dimension see only that one, and those that take none see every dimension.

| To | Write |
| --- | --- |
| Walk one dimension's entities | `entities.Query<Npc>().InDimension(dimension)` |
| Look up an area or a cell | `entities.TryLookup(fullAreaId, out Area area)`, `entities.TryLookup(fullCellId, out Cell cell)` |
| List the players in an area or a cell of one dimension | `players.InArea(fullAreaId)`, `players.InCell(fullCellId)` |
| List them in every dimension | `players.InArea(areaId)`, `players.InCell(areaId, cellId)` |
| Find a game ref's entity | `worldRefs.TryFindNpc(refId, dimension, out npc)` and the other lookups on `WorldRefs` |

Handlers already know their dimension:

* an [RPC handler](../Concepts/rpc.md) reads the sender's from `context.Dimension`;
* a server [networked event](../Concepts/networked-events.md) handler reads the event's from `ctx.Dimension`, with
  `using ReadyM.SDK.Server.Dimensions;`.

Pass it on to the lookups above. A networked event raised by the server goes to the dimension of its subject.
`INetworkedEvents.RaiseIn(dimension, e)` raises one with no subject in a given dimension; `Raise` puts it in the
main one.

### Server events

[`IServerEvents`](server-events.md) has two events for dimensions:

| Event | Hands you | Fires when |
| --- | --- | --- |
| `OnPlayerDimensionChanged` | player, from, to | A player's dimension changes. The player still stands where they were. |
| `OnEntityDimensionChanged` | entity, from, to | An entity has moved from one dimension to another, such as an NPC following a player. |

### Seeding a new dimension

A dimension with `Seed` on gets its cells seeded as players first enter them, like the main one. A mod that needs to
put something in a whole dimension when it is created implements
[`IDimensionSeeder`](../../../api-reference/ReadyM.SDK.Server.Seeding/ReadyM.SDK.Server.Seeding.IDimensionSeeder.md) on
a `[Service]`. The server calls `Seed(dimension)` once for each new dimension that seeds, the main one included, and
not for one loaded back from a save. The seed loader uses it for each dimension's NPCs and persistent refs.

## On the client and on the server

| | Client | Server |
| --- | --- | --- |
| Dimensions it sees | The one its player is in, as a `Dimension` scope | All of them |
| Creating, deleting and switching | No | `IDimensions` |

A client only ever holds one dimension's entities, so client code needs no dimension of its own.

## Reference

* [IDimensions](../../../api-reference/ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.IDimensions.md)
* [DimensionOptions](../../../api-reference/ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.DimensionOptions.md)
* [DimensionId](../../../api-reference/ReadyM.Api.Idents/ReadyM.Api.Idents.DimensionId.md),
  [FullAreaId](../../../api-reference/ReadyM.Api.Idents/ReadyM.Api.Idents.FullAreaId.md),
  [FullCellId](../../../api-reference/ReadyM.Api.Idents/ReadyM.Api.Idents.FullCellId.md)
* [Dimension](../../../api-reference/ReadyM.SDK.Archetypes.Core/ReadyM.SDK.Archetypes.Core.Dimension.md)
* [EventContextExtensions](../../../api-reference/ReadyM.SDK.Server.Dimensions/ReadyM.SDK.Server.Dimensions.EventContextExtensions.md)
* [IDimensionSeeder](../../../api-reference/ReadyM.SDK.Server.Seeding/ReadyM.SDK.Server.Seeding.IDimensionSeeder.md)
* [WorldRefs](../../../api-reference/OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.WorldRefs.md)
