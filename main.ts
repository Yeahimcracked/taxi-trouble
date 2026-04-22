let mySprite = sprites.create(img`
    . . . . . . . e e e e e . . . . 
    . . . . . e e 5 5 5 5 5 e . . . 
    . . . . e e 5 5 5 5 5 5 5 e . . 
    . . . . e 9 5 5 5 5 5 5 5 b e . 
    . . e e 9 9 5 5 5 5 5 5 5 9 b e 
    . e 5 5 9 9 5 5 5 5 5 5 5 9 9 e 
    e 5 5 5 9 9 5 5 5 5 5 5 5 9 9 e 
    e 5 5 5 9 9 e e e e e e e 9 9 e 
    e 5 5 5 9 b e b b b e b e b 9 e 
    e 5 e e e e b b b b e b b e b e 
    e e 3 e e e 5 5 5 5 e 5 5 e e e 
    e 3 e e e e e e e e e e e e e e 
    e e e e e e e e e e e e e e e e 
    e e e e f f f e e e e f f f e e 
    e e e f c b b f e e f c b b f . 
    . . . . f f f . . . . f f f . . 
    `, SpriteKind.Player)
tiles.setCurrentTilemap(tilemap`level1`)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
