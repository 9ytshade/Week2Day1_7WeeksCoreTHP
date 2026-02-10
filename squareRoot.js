'use strict';

function squareRoot(n, guess = n / 2) {
    if (Math.abs(guess * guess - n) < 0.00001) {
        return guess;
    } else {
        return squareRoot(n, (guess + n / guess) / 2);
    }
}