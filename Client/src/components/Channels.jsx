import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Channels() {
  const [channels, setChannels] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      // 🔒 Redirect to login if token is missing
      navigate('/register');
      return;
    }

    // Replace with real API call if needed
    // Dummy channel data
    setChannels([
      { channelId: "channel01", name: 'Tech Explained', subscribers: 1200 },
      { channelId: "channel02", name: 'Travel Diaries', subscribers: 3000 },
      { channelId: "channel03", name: 'Cooking Magic', subscribers: 1500 },
      { channelId: "channel04", name:  'Music', subscribers: 1800}
    ]);
  }, [navigate]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📺 Your Channels</h2>
      <ul>
        {channels.map(channel => (
          <li key={channel.channelId} style={{ marginBottom: "10px" }}>
            <strong>{channel.name}</strong><br />
            Subscribers: {channel.subscribers}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Channels;