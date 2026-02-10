function power(base, exponent) {
    let result = 1;
    for (let i = 0; i < exponent; i++) {
        result *= base;
    }
    return result;
}

function powerRecur(base, exponent) {
    if (exponent === 0) {
        return 1;
    }
    return base * powerRecur(base, exponent - 1);
}