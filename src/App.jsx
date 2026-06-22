import "./App.css";

function App() {
  return (
    <>
     <h1 className="title">Student Profile Dashboard</h1>
    <div className="container">

      <div className="profile">
        <img src="/sonilpanphoto.jpg" alt="Aryan" />

        <h2>Aryan Jha</h2>

        <p>Course: B.Tech CSE</p>
        <p>Year: 2nd Year</p>
        <p>CGPA: 8.9</p>
      </div>

      <div className="profile">
        <img src="/papa.png" alt="Priya" />

        <h2>Priya Sharma</h2>

        <p>Course: BCA</p>
        <p>Year: 3rd Year</p>
        <p>CGPA: 9.3</p>
      </div>

    </div>
    </>
  );
}

export default App;