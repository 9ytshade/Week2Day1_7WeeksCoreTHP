const factorial = (n) => {
    if (n < 0) return 0;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};

const factorialRecursive = (n) => {
    if (n < 0) return 0;
    if (n === 0 || n === 1) return 1;
    return n * factorialRecursive(n - 1);
};

