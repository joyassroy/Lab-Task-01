
import { useState, useEffect } from 'react';
import './App.css';
import PostCard from './components/PostCard';

function App() {
  const [posts, setPosts] = useState([]);



  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=12')
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
       
      })
      
  }, []);

  return (
    <div className="container">
      <h1 className="header">Lab Task</h1>
      
      
        <div className="grid">
          {posts.map((post) => (
            <PostCard 
              key={post.id} 
              title={post.title} 
              body={post.body} 
            />
          ))}
        </div>
      
    </div>
  );
}

export default App;