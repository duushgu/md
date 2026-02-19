// Automatisch generierter Code. Nicht bearbeiten.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "Level1":
            case "Level1":return tiles.createTilemap(hex`100010000308030308031102120803030803030103010301030303050f03070706060803080308010306031102120306030303081507160303030101050f0808030103030308060308030310021303030303030801030803030301051303030103030603030803030103100f03080303030308060303030303061102120103080301030303060306080301050f0308030303030603030301030303110f0303080303080103080308180301031112030306030303010803010803060303051203030108030c190d0303030303030513030803080304090b0e0308031014130301030301080a0a040b0e011002130103030303030304090a090e0811130803080306060317`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . 2 2 . . 
. . . . . 2 . . . . . 2 . . . . 
. . . . . . . . . . . . . . . . 
. . 2 . . . . . . . . . . . . . 
. . . . . . . . . . . . . . 2 . 
. . . . . . . . . . . . . . . 2 
. . . . . 2 . . . . . . . . . . 
. 2 . 2 . . . . . . . . . . . 2 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . 2 . . . 
. . . . . . 2 . . . . . . . . . 
2 2 2 . . . . . . . . . . . . . 
. . 2 2 . . . . . . . . . . . . 
. . . 2 2 . . . . . . . . . . . 
. . . . 2 . . . . . . . 2 2 . . 
`, [myTiles.transparency16,sprites.castle.tileGrass2,sprites.castle.tilePath5,sprites.castle.tileGrass1,sprites.castle.tileDarkGrass3,sprites.castle.tilePath4,sprites.builtin.forestTiles0,sprites.swamp.swampTile1,sprites.castle.tileGrass3,sprites.castle.tileDarkGrass2,sprites.castle.tileDarkGrass1,sprites.builtin.forestTiles8,sprites.builtin.forestTiles16,sprites.builtin.forestTiles3,sprites.builtin.forestTiles4,sprites.castle.tilePath6,sprites.castle.tilePath1,sprites.castle.tilePath7,sprites.castle.tilePath3,sprites.castle.tilePath9,sprites.castle.tilePath2,sprites.swamp.swampTile0,sprites.swamp.swampTile2,sprites.builtin.coral1,sprites.swamp.swampTile3,sprites.builtin.forestTiles2], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Automatisch generierter Code. Nicht bearbeiten.
