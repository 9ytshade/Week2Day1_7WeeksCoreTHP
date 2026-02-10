function primeTest(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function nextPrime(n) {
    if (primeTest(n)) {
        return n;
    } else {
        return nextPrime(n + 1);
    }
}

module.exports = nextPrime;