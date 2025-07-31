import { useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
}

const API_URL = '/api/data/users?timeout=10000';

const App = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = () => {
    setError(null);
    setLoading(true);

    const controller = new AbortController();
    const fetchData = fetch(API_URL, { signal: controller.signal });

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 5000);

    fetchData
      .then(async (response) => {
        clearTimeout(timeoutId);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          console.error('Request was aborted due to timeout: ', err);
          setError('Timeout error');
        } else {
          console.error('Fetch error:', err.message);
          setError('Fetch error');
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    request();
  }, []);

  return (
    <div>
      <div className="flex flex-row items-center justify-between py-4">
        <h1 className="text-2xl font-bold">Users</h1>
        <div className="flex flex-row items-center">
          {loading ? (
            <p className="mr-2">Fetching data. Please wait...</p>
          ) : error ? (
            <>
              <p className="mr-2">
                Sorry, there seems to be connectivity issues...
              </p>
              <button
                className="text-blue-400 bg-blue-200 hover:text-blue-200 hover:bg-blue-400 rounded-md p-4"
                onClick={request}
              >
                Try again
              </button>
            </>
          ) : null}
        </div>
      </div>
      <ul className="space-y-2">
        {users?.map((user) => (
          <li
            className="bg-white p-4 rounded-md border border-gray-100"
            key={user.id}
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
