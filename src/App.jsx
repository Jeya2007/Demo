import { useEffect, useState } from 'react';
import axios from "axios";
import BasicCard from './components/BasicCard';
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [post, SetPost] = useState([]);
  const[loading,SetLoading]=userState(false)

  async function getData() {
    try {
      SetLoading(true)
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
      SetPost(response.data)
      SetLoading(false)
    } catch (error) {
      console.log("Error:", error);
    }
    finally{
      SetLoading(false)
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div style={{
        display: "flex",
        border: "13px solid pink",
        justifyContent: "center",
        alignItems: "center",
        gap: 30,
        flexWrap: "wrap",
        flexDirection: "row"
      }}>
        <h1>HELLLOOO FROM BHARU!!!!!!!</h1>

        <BasicCard
          title={"FIRST CARD TITLE"}
          discription={"FIRST CARD DISCRIPTION"}
          buttontext={"DO SOMETHING"}
        />

        <BasicCard
          title={"SECOND CARD TITLE"}
          discription={"SECOND CARD DISCRIPTION"}
          buttontext={"DO NOTHING"}
        />

        <p>HIIIII</p>

        <div>
          {post.map((item) => (
            <p key={item.id}>{item.title}</p>
          ))}
        </div>
      </div>
    </>
  )
}

export default App;
