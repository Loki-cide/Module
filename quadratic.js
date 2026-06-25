function solveQuadratic(a, b, c) {
    const d = b * b - 4 * a * c;

    if (d > 0) {
        const x1 = (-b + Math.sqrt(d)) / (2 * a);
        const x2 = (-b - Math.sqrt(d)) / (2 * a);

        return {
            type: "Two Real Roots",
            roots: [x1, x2]
        };
    }

    if (d === 0) {
        const x = -b / (2 * a);

        return {
            type: "One Real Root",
            roots: [x]
        };
    }

    const realPart = -b / (2 * a);
    const imaginaryPart = Math.sqrt(-d) / (2 * a);

    return {
        type: "Complex Roots",
        roots: [
            `${realPart} + ${imaginaryPart}i`,
            `${realPart} - ${imaginaryPart}i`
        ]
    };
}

module.exports = { solveQuadratic };