let Luminosité = 0
/**
 */
basic.forever(function () {
    basic.showNumber(Luminosité)
})
basic.forever(function () {
    Luminosité = input.lightLevel()
    if (Luminosité < 60) {
        pins.digitalWritePin(DigitalPin.P2, 1)
    }
    if (Luminosité > 60) {
        pins.digitalWritePin(DigitalPin.P2, 0)
    }
})
