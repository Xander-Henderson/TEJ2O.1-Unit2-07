"""
Created by: Alexander
Created on: Sep 2025
This module is a cookie cliker
"""

from microbit import *


number_of_cookies = 0

while True:
    if button_a.is_pressed():
        number_of_cookies = number_of_cookies + 1
        display.clear()
        display.show(number_of_cookies)
