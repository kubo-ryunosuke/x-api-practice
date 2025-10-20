import { useEffect, useState } from 'react';

type ApiMessage = {
  message: string;
};

function App() {
  const [apiMessage, setApiMessage] = useState<ApiMessage | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }
        return res.json() as Promise<ApiMessage>;
      })
      .then((data) => setApiMessage(data))
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
      });
  }, []);

  return (
    <main style={{ fontFamily: 'sans-serif', margin: '2rem auto', maxWidth: 600 }}>
      <h1>X API Practice Frontend</h1>
      <p>Docker上でNestJSバックエンドと通信するReactアプリのひな形です。</p>
      {apiMessage && (
        <section>
          <h2>バックエンドからの応答</h2>
          <pre
            style={{
              background: '#f5f5f5',
              borderRadius: '8px',
              padding: '1rem',
              whiteSpace: 'pre-wrap'
            }}
          >
            {JSON.stringify(apiMessage, null, 2)}
          </pre>
        </section>
      )}
      {error && (
        <section>
          <h2>通信エラー</h2>
          <p>{error}</p>
        </section>
      )}
    </main>
  );
}

export default App;
