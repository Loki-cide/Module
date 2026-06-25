const readline = require("readline");
const { solveQuadratic } = require('./quadratic');

function runApp() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question("Enter a: ", (a) => {
        rl.question("Enter b: ", (b) => {
            rl.question("Enter c: ", (c) => {
                const result = solveQuadratic(
                    Number(a),
                    Number(b),
                    Number(c)
                );
                
                console.log("\n--- Results ---");
                console.log(`Root Type: ${result.type}`);

                if (result.roots.length === 1) {
                    console.log(`Root: ${result.roots[0]}`);
                } else {
                    console.log(`Root 1: ${result.roots[0]}`);
                    console.log(`Root 2: ${result.roots[1]}`);
                }
                rl.close();
            });
        });
    });
}

module.exports = { runApp };