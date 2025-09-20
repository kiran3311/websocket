// App.js (React WebSocket Client for Two-Person Chat)
import { IoLogoSnapchat } from "react-icons/io";
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [name, setName] = useState('');
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const ws = new WebSocket(`ws://192.168.100.183:8080`);
    //const ws = new WebSocket('ws://localhost:8080');
    setSocket(ws);
    ws.onmessage = (event) => {
      const reader = new FileReader();
      reader.readAsText(event.data);
      reader.onload = () => {
        setMessages((prev) => [...prev, reader.result]);
      };
    };
    return () => ws.close();
  }, []);

  const sendMessage = () => {
    if (socket && input.trim() && name.trim()) {
      socket.send(`${name}: ${input}`);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <h1><IoLogoSnapchat/></h1>
      <input
        className="input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className="message">{String(msg)}</div>
        ))}
      </div>
      <input
        className="input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message"
      />
      <button className="send-button" onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;