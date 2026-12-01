player.onChat("BAM", function () {
    mobs.spawn(PRIMED_TNT, pos(0, 3, 0))
})
player.onChat("chicken", function () {
    for (let index = 0; index < 100; index++) {
        mobs.spawn(CHICKEN, pos(0, 10, 0))
    }
})
