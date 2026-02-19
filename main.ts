namespace SpriteKind {
    export const Secret = SpriteKind.create()
}
function createTallBackground () {
    bg = image.create(160, 360)
    bg.fill(7)
    bg.fillRect(0, 120, 160, 240, 7)
    bg.fillRect(0, 0, 160, 120, 7)
    bg.drawLine(0, 119, 159, 119, 7)
    bg.drawRect(0, 0, 160, 360, 7)
    scene.setBackgroundImage(bg)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Secret, function (sprite, otherSprite) {
    if (askedSecretQuestion) {
        return
    }
    askedSecretQuestion = true
    otherSprite.setFlag(SpriteFlag.Ghost, true)
    if (game.ask("Öffnen Sie es?")) {
        secretBox.destroy()
        secretBox = sprites.create(img`
            . b b b b b b b b b b b b b b . 
            b e 4 4 4 4 4 4 4 4 4 4 4 4 4 b 
            b e 4 4 4 4 4 4 4 4 4 4 4 4 e b 
            b e e 4 4 4 4 4 4 4 4 4 4 e e b 
            b b b b b b b d d b b b b b b b 
            . b b b b b b c c b b b b b b . 
            b c c c c c b c c b c c c c c b 
            b c c c c c c b b c c c c c c b 
            b c c c c c c c c c c c c c c b 
            b c c c c c c c c c c c c c c b 
            b b b b b b b b b b b b b b b b 
            b e e e e e e e e e e e e e e b 
            b e e e e e e e e e e e e e e b 
            b c e e e e e e e e e e e e c b 
            b b b b b b b b b b b b b b b b 
            . b b . . . . . . . . . . b b . 
            `, SpriteKind.Secret)
        secretBox.setPosition(89, 249)
        game.setDialogFrame(img`
            ..................................................................
            ....33.......33...........dddd............dddd............aaa.....
            ...a533.....393....ddddddd1111d....ddddddd1111d....3333...a35a....
            ...a553aaa339993.dd1111dd111111dddd1111dd111111dd.39393aaa3553aa..
            ..a355555a3999993d11911111111111dd11911111111111d339993a555555553.
            .a555555333399933119991111111111111999111111111113999993a55555533.
            .a355555333393931111911111115511111191111111551111399933a3555533..
            .aa355555a1333311111111111115511111111111111551111339331a55555a...
            ...a55355a1111111111111111111111111111111111111111133311a55335a...
            ...a5aaaaa1111191111111111111111111111111111111111111111aaa33aa...
            ...aa3311115511111111111111111111111111111111111119111111113333...
            ..3339331115511111111111111111111111111111111111111111551133393...
            ..39999331111111111111111111111111111111111111111111115511399993..
            ..339999311111111111111111111111111111111111111111111111113399993.
            ..399993311111111111111111111111111111111111111111111111113999933.
            ...339331191111111111111111111111111111111111111111111119113393...
            ....3311111111111111111111111111111111111111111111111111111133....
            ...dd11111111111111111111111111111111111111111111111111111111dd...
            ...d1111111111111111111111111111111111111111111111111111111111d...
            ..d111111111111111111111111111111111111111111111111111111111911d..
            .d1111551111111111111111111111111111111111111111111111111119991d..
            .d1111551111111111111111111111111111111111111111111111111111911d..
            .d1111111111111111111111111111111111111111111111111111111111111d..
            .d111111111111111111111111111111111111111111111111111111111111dd..
            ..d11111111111111111111111111111111111111111111111111111111111dd..
            ..dd11111111111111111111111111111111111111111111111111111111111d..
            ..dd111111111111111111111111111111111111111111111111111111111111d.
            ..d1111111111111111111111111111111111111111111111111111111111111d.
            ..d1191111111111111111111111111111111111111111111111111111551111d.
            ..d1999111111111111111111111111111111111111111111111111111551111d.
            ..d119111111111111111111111111111111111111111111111111111111111d..
            ...d1111111111111111111111111111111111111111111111111111111111d...
            ...dd11111111111111111111111111111111111111111111111111111111dd...
            ...dd11111111111111111111111111111111111111111111111111111111dd...
            ...d1111111111111111111111111111111111111111111111111111111111d...
            ..d111111111111111111111111111111111111111111111111111111111911d..
            .d1111551111111111111111111111111111111111111111111111111119991d..
            .d1111551111111111111111111111111111111111111111111111111111911d..
            .d1111111111111111111111111111111111111111111111111111111111111d..
            .d111111111111111111111111111111111111111111111111111111111111dd..
            ..d11111111111111111111111111111111111111111111111111111111111dd..
            ..dd11111111111111111111111111111111111111111111111111111111111d..
            ..dd111111111111111111111111111111111111111111111111111111111111d.
            ..d1111111111111111111111111111111111111111111111111111111111111d.
            ..d1191111111111111111111111111111111111111111111111111111551111d.
            ..d1999111111111111111111111111111111111111111111111111111551111d.
            ..d119111111111111111111111111111111111111111111111111111111111d..
            ...d1111111111111111111111111111111111111111111111111111111111d...
            ...dd11111111111111111111111111111111111111111111111111111111dd...
            ....3311111111111111111111111111111111111111111111111111111133....
            ...393311911111111111111111111111111111111111111111111191133933...
            .339999311111111111111111111111111111111111111111111111113399993..
            .399993311111111111111111111111111111111111111111111111113999933..
            ..39999311551111111111111111111111111111111111111111111113399993..
            ...3933311551111111111111111111111111111111111111111155111339333..
            ...3333111111119111111111111111111111111111111111111155111133aa...
            ...aa33aaa1111111111111111111111111111111111111111911111aaaaa5a...
            ...a53355a1133311111111111111111111111111111111111111111a55355a...
            ...a55555a1339331111551111111111111155111111111111133331a555553aa.
            ..3355553a339993111155111111191111115511111119111139393333555553a.
            .33555555a399999311111111111999111111111111199911339993333555555a.
            .355555555a399933d11111111111911dd11111111111911d3999993a555553a..
            ..aa3553aaa39393.dd111111dd1111dddd111111dd1111dd.399933aaa355a...
            ....a53a...3333....d1111ddddddd....d1111ddddddd....393.....335a...
            .....aaa............dddd............dddd...........33.......33....
            ..................................................................
            `)
        game.setDialogCursor(img`
            . . . . . . . . 
            . . . . . . . . 
            . . . . . . . . 
            . . . . . . . . 
            . b b d d b b . 
            b 1 1 3 3 1 1 b 
            b 1 3 5 5 3 1 b 
            b d 3 5 5 3 d b 
            c 1 1 d d 1 1 c 
            c d 1 d d 1 d c 
            . c c 7 6 c c . 
            . . 6 7 6 . . . 
            . . 6 6 8 8 8 6 
            . . 6 8 7 7 7 6 
            . . 8 7 7 7 6 . 
            . . 8 8 8 6 . . 
            `)
        game.showLongText("Neg yum asuuya.", DialogLayout.Top)
        game.showLongText("Hoyulaa uyrheh uu?", DialogLayout.Top)
        game.setGameOverEffect(true, effects.hearts)
        game.gameOver(true)
    } else {
        game.splash("Vielleicht später.")
        game.reset()
    }
})
info.onCountdownEnd(function () {
    if (lostMode) {
        return
    }
    lostMode = true
    game.splash("Zeit ist leider um!", "Sind Sie fröh?")
    game.splash("Info:", "Es gibt ein Kästchen.")
    createTallBackground()
    scene.cameraFollowSprite(player2)
    for (let value of sprites.allOfKind(SpriteKind.Food)) {
        value.destroy(effects.hearts, 200)
        music.baDing.play()
    }
    tiles.setCurrentTilemap(tilemap`Level1`)
    music.play(music.createSong(hex`0069000408060100001c00010a006400f401640000040000000000000000000000000005000004f00000000400012004000800011d08000c0001250c001000012710001800012918002000012720002200012922002400012724002800012528002c0001222c003000012030003400012234003800012438004000012540004400012744004800012948005000012c50005400012954005800012758006000012560006400012064006800011d68006c0001256c007000012770007800012978008000012780008200012982008400012784008800012588008c0001228c00900001209000940001229400980001249800a0000125a000a4000127a400a8000129a800b000012cb000b4000129b400b8000127b800c0000125`), music.PlaybackMode.InBackground)
    if (!(secretBox)) {
        secretBox = sprites.create(img`
            . . b b b b b b b b b b b b . . 
            . b e 4 4 4 4 4 4 4 4 4 4 e b . 
            b e 4 4 4 4 4 4 4 4 4 4 4 4 e b 
            b e 4 4 4 4 4 4 4 4 4 4 4 4 e b 
            b e 4 4 4 4 4 4 4 4 4 4 4 4 e b 
            b e e 4 4 4 4 4 4 4 4 4 4 e e b 
            b e e e e e e e e e e e e e e b 
            b e e e e e e e e e e e e e e b 
            b b b b b b b d d b b b b b b b 
            c b b b b b b c c b b b b b b c 
            c c c c c c b c c b c c c c c c 
            b e e e e e c b b c e e e e e b 
            b e e e e e e e e e e e e e e b 
            b c e e e e e e e e e e e e c b 
            b b b b b b b b b b b b b b b b 
            . b b . . . . . . . . . . b b . 
            `, SpriteKind.Secret)
        secretBox.setPosition(89, 249)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    count += 1
    info.changeScoreBy(1)
    otherSprite.destroy()
    otherSprite.startEffect(effects.smiles, 200)
    if (count > 10 + level) {
        level += 1
        music.jumpUp.play()
        startLevel()
    } else {
        music.baDing.play()
    }
})
function startLevel () {
    if (!(lostMode)) {
        scene.setBackgroundColor(randint(3, 7))
    }
    count = 0
    for (let index = 0; index <= 10 + level; index++) {
        food = sprites.create(sprites.food.smallCherries, SpriteKind.Food)
        food.setPosition(randint(20, 140), randint(20, 100))
    }
    player2.say("Level " + level, 1000)
    info.startCountdown(15)
}
let food: Sprite = null
let count = 0
let lostMode = false
let secretBox: Sprite = null
let askedSecretQuestion = false
let bg: Image = null
let player2: Sprite = null
let level = 0
game.splash("Yummy", "yummy!")
level = 1
player2 = sprites.create(sprites.castle.princessFront0, SpriteKind.Player)
player2.setPosition(80, 60)
controller.moveSprite(player2, 70, 70)
startLevel()
