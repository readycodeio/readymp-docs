---
title: 'OblivionMP.SDK.Serverside.World'
description: 'The types in the OblivionMP.SDK.Serverside.World namespace.'
---
# OblivionMP.SDK.Serverside.World

### Classes

 [NpcOwners](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.NpcOwners.md)

Tells when another game starts running an npc or a creature: a handoff between players, a mount given to its
rider, or its player leaving. **Server** runs it while no player has it in scope.

 [SpawnPoints](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.SpawnPoints.md)

Where characters start after every world load: the game start, a rebirth, a dimension change and a world reload.
Without a spawn point a character starts where the world save says. A spawn point is saved with its character.

 [WorldRefs](../OblivionMP.SDK.Serverside.World/OblivionMP.SDK.Serverside.World.WorldRefs.md)

Finds the entities that stand for game refs and tells where they are. A lookup names its dimension: each dimension
holds its own copy of a ref.


