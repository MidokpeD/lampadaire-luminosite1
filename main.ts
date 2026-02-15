basic.forever(function () {
    if (pins.analogReadPin(AnalogReadWritePin.P1) < 300) {
        pins.digitalWritePin(DigitalPin.P2, 1)
        basic.pause(3000)
        pins.digitalWritePin(DigitalPin.P2, 0)
    } else {
        pins.digitalWritePin(DigitalPin.P2, 0)
    }
})
