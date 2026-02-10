function validQueens(n) {
    let solutions = [];

    function queensPosition(row, cols, diagonals1, diagonals2) {
        if (row === n) {
            solutions.push(cols.slice());
            return;
        }
        for (let col = 0; col < n; col++) {
            const diag1 = row - col + (n - 1);
            const diag2 = row + col;
            if (!diagonals1[diag1] && !diagonals2[diag2] && !cols[col]) {
                cols[col] = 1;
                diagonals1[diag1] = 1;
                diagonals2[diag2] = 1;
                queensPosition(row + 1, cols, diagonals1, diagonals2);
                cols[col] = 0;
                diagonals1[diag1] = 0;
                diagonals2[diag2] = 0;
            }
        }
    }

    queensPosition(0, new Array(n).fill(0), {}, {});
    return solutions;
}