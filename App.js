import { useState } from 'react';
import './App.css';

function App() {
  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8080/api/weather/today');
      const data = await res.json();
      setWeather(data);
    } catch (e) {
      alert('Could not reach the weather server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Today's Weather</h1>
      <button onClick={fetchWeather} disabled={loading}>
        {loading ? 'Loading...' : "Get Today's Weather"}
      </button>
      {weather.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Temperature</th>
              <th>Conditions</th>
            </tr>
          </thead>
          <tbody>
            {weather.map((h, i) => (
              <tr key={i}>
                <td>{h.time}</td>
                <td>{h.temperature}°C</td>
                <td>{h.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;