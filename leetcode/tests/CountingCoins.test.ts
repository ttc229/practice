import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import path from "node:path";

function runCountingCoins(): string {
	const sourcePath = path.resolve(__dirname, "..", "CountingCoins.ts");
	const command = `npx --yes ts-node --compiler-options '{"module":"CommonJS"}' "${sourcePath}"`;

	return execSync(command, {
		encoding: "utf8",
		maxBuffer: 10 * 1024 * 1024,
	});
}

function runTest(name: string, testFn: () => void): void {
	try {
		testFn();
		console.log(`PASS: ${name}`);
	} catch (error) {
		console.error(`FAIL: ${name}`);
		throw error;
	}
}

runTest("prints total combination count", () => {
	const output = runCountingCoins();
	assert.match(output, /Total combinations:\s*57/);
});

runTest("prints recursive hit logs", () => {
	const output = runCountingCoins();
	assert.match(output, /valueSoFar === totalValue\. Combination Length:/);
});

runTest("prints expected coin combination examples", () => {
	const output = runCountingCoins();
	assert.match(output, /\[\s*50\s*\]/);
	assert.match(output, /\[\s*10,\s*20,\s*20\s*\]/);
});

console.log("All CountingCoins tests passed.");
