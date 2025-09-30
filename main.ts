/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Alexander
 * Created on: Sep 2025
 * This program makes the microbit a cookie clicker
*/

let numberOfCookies: number = 0

// setup
basic.clearScreen()
basic.showNumber(numberOfCookies)

// shows the number of cookies
input.onButtonPressed(Button.A, function () {
    numberOfCookies = numberOfCookies + 1
    basic.clearScreen()
    basic.showNumber(numberOfCookies)
})
