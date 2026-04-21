input.onButtonPressed(Button.A, function () {
    if (!(countingDown)) {
        basic.showString("30s")
        countingDown = true
        paused = false
        pauseReason = 0
        endTime = input.runningTime() + 30000
        frame = 0
    }
})
input.onButtonPressed(Button.B, function () {
    if (countingDown) {
        timeleft = Math.idiv(endTime - input.runningTime() + 999, 1000)
        if (timeleft < 0) {
            timeleft = 0
        }
        basic.showNumber(timeleft)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
let timeleft = 0
let frame = 0
let endTime = 0
let pauseReason = 0
let paused = false
let countingDown = false
let soundThreshold = 180
let lightThreshold = 180
basic.showIcon(IconNames.Heart)
basic.forever(function () {
	
})
basic.forever(function () {
    if (!(paused) && input.soundLevel() > soundThreshold) {
        timeleft = 0
        if (true) {
        	
        }
    }
})
