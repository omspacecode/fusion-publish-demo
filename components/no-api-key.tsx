export function NoApiKey() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
      <div className="max-w-lg rounded-xl border border-amber-200 bg-amber-50 p-10 shadow-sm">
        <div className="mb-4 text-5xl">🔑</div>
        <h1 className="text-2xl font-bold text-gray-900">
          Add your Builder API key
        </h1>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          Copy your Public API key from{" "}
          <a
            href="https://www.builder.io/account/space"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 underline"
          >
            builder.io/account/space
          </a>{" "}
          and add it to{" "}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-xs font-mono">
            .env.local
          </code>
          :
        </p>
        <pre className="mt-4 rounded-md bg-gray-900 px-4 py-3 text-left text-xs text-green-400 leading-relaxed overflow-x-auto">
          {`NEXT_PUBLIC_BUILDER_API_KEY=your_key_here`}
        </pre>
        <p className="mt-4 text-xs text-gray-500">
          Then restart the dev server with{" "}
          <code className="font-mono">pnpm dev</code>.
        </p>
      </div>
    </main>
  );
}
