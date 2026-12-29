const BASE = 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/';

let loading: Promise<any> | null = null;

async function load() {
	const w = window as unknown as { loadPyodide?: (options: object) => Promise<any> };
	if (!w.loadPyodide) {
		await new Promise<void>((resolve, reject) => {
			const script = document.createElement('script');
			script.src = `${BASE}pyodide.js`;
			script.onload = () => resolve();
			script.onerror = () => {
				script.remove();
				reject(new Error('Python could not be downloaded'));
			};
			document.head.append(script);
		});
	}
	const python = await w.loadPyodide!({ indexURL: BASE });
	// input() opens the browser's own prompt. Cancel gives an empty answer.
	await python.runPythonAsync(`
import builtins, js
builtins.input = lambda text="": js.prompt(text) or ""
`);
	return python;
}

/** Downloads Python once per visit, and only when somebody runs code. */
export function getPython() {
	loading ??= load().catch((err) => {
		loading = null; // allow another try
		throw err;
	});
	return loading;
}

/** Runs code with its own variables, sending each printed line to `print`. */
export async function runPython(python: any, code: string, print: (line: string) => void) {
	python.setStdout({ batched: print });
	python.setStderr({ batched: print });
	const globals = python.toPy({ __name__: '__main__' });
	try {
		await python.runPythonAsync(code, { globals });
	} finally {
		globals.destroy();
	}
}

/** Keeps the useful end of a Python error: the line number and what went wrong. */
export function explainError(err: unknown) {
	const lines = String(err).trim().split('\n');
	const where = lines.filter((l) => l.includes('File "<exec>"')).pop();
	const line = where?.match(/line (\d+)/)?.[1];
	return (line ? `Line ${line}: ` : '') + lines[lines.length - 1];
}
