// Button A: Pick ROCK (1 - Red)
input.buttonA.onEvent(ButtonEvent.Click, function () {
    my_choice = 1
    light.setAll(0xff0000)
    music.playTone(262, music.beat(BeatFraction.Half))
    light.clear()
})
// Shake to shoot your choice!
input.onGesture(Gesture.Shake, function () {
    network.infraredSendNumber(my_choice)
    music.pewPew.play()
})
// Receive opponent's choice and check who won!
network.onInfraredReceivedNumber(function (num) {
    diff = my_choice - num
    if (diff == 0) {
        light.showRing(
            `yellow yellow yellow yellow yellow yellow yellow yellow yellow yellow`
        )
        music.jumpUp.play()
    } else if (diff == 1 || diff == -2) {
        music.baDing.play()
        light.showAnimation(light.rainbowAnimation, 2000)
    } else {
        light.showRing(
            "red red red red red red red red red red"
        )
        music.wawawawaa.play()
    }
    control.waitMicros(2000000)
    light.clear()
})
// Button B: Pick PAPER (2 - Blue)
input.buttonB.onEvent(ButtonEvent.Click, function () {
    my_choice = 2
    light.setAll(0x0000ff)
    music.playTone(330, music.beat(BeatFraction.Half))
    light.clear()
})
// Buttons A+B: Pick SCISSORS (3 - Green)
input.buttonsAB.onEvent(ButtonEvent.Click, function () {
    my_choice = 3
    light.setAll(0x00ff00)
    music.playTone(392, music.beat(BeatFraction.Half))
    light.clear()
})
let diff = 0
let my_choice = 0
my_choice = 1
forever(function () {

})
