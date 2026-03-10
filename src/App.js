import "./App.css";
import { useState } from "react";

function App() {

const roles = {
  "Data Scientist":[
    {question:"What is Machine Learning?", keywords:["data","model","algorithm","prediction"]},
    {question:"What is Supervised Learning?", keywords:["labeled","data","training"]},
    {question:"What is Overfitting?", keywords:["model","training","data"]}
  ],

  "Python Developer":[
    {question:"What is Python?", keywords:["programming","language","high-level"]},
    {question:"What is a List in Python?", keywords:["collection","elements","mutable"]},
    {question:"What is a Function?", keywords:["code","reuse","task"]}
  ],

  "HR":[
    {question:"Tell me about yourself.", keywords:["skills","experience","background"]},
    {question:"Why should we hire you?", keywords:["skills","company","value"]},
    {question:"What are your strengths?", keywords:["communication","team","problem"]}
  ]
};

const [page,setPage] = useState("home");
const [role,setRole] = useState("");
const [questions,setQuestions] = useState([]);
const [current,setCurrent] = useState(0);
const [answer,setAnswer] = useState("");
const [score,setScore] = useState(0);

const startRole = (selectedRole)=>{
  setRole(selectedRole);
  setQuestions(roles[selectedRole]);
  setPage("question");
};

const submitAnswer = ()=>{

  let count = 0;

  questions[current].keywords.forEach(word=>{
    if(answer.toLowerCase().includes(word)){
      count++;
    }
  });

  if(count>=2){
    setScore(score+1);
  }

  setAnswer("");

  if(current+1 < questions.length){
    setCurrent(current+1);
  }else{
    setPage("result");
  }

};

const progress = ((current)/questions.length)*100;

return(

<div className="main">

{page==="home" && (

<div className="card">

<h1>Smart Interview Preparation Platform</h1>
<p>Practice technical and HR interviews like real companies</p>

<div className="logos">
<img src="https://cdn-icons-png.flaticon.com/512/300/300221.png"/>
<img src="https://cdn-icons-png.flaticon.com/512/5968/5968866.png"/>
<img src="https://cdn-icons-png.flaticon.com/512/732/732221.png"/>
</div>

<button onClick={()=>setPage("role")}>Start Interview</button>

</div>

)}

{page==="role" && (

<div className="card">

<h2>Select Job Role</h2>

<button onClick={()=>startRole("Data Scientist")}>Data Scientist</button>
<button onClick={()=>startRole("Python Developer")}>Python Developer</button>
<button onClick={()=>startRole("HR")}>HR Interview</button>

</div>

)}

{page==="question" && (

<div className="card">

<h2>{role} Interview</h2>

<div className="progress">
<div className="bar" style={{width:progress+"%"}}></div>
</div>

<h3>Question {current+1}</h3>

<p>{questions[current].question}</p>

<textarea
rows="5"
placeholder="Type your professional answer..."
value={answer}
onChange={(e)=>setAnswer(e.target.value)}
/>

<br/>

<button onClick={submitAnswer}>Submit Answer</button>

</div>

)}

{page==="result" && (

<div className="card">

<h2>Interview Completed</h2>

<h3>Your Score: {score}/{questions.length}</h3>

{score===3 && <p className="good">Excellent! You are ready for {role} interviews.</p>}
{score===2 && <p className="avg">Good performance. Improve technical explanations.</p>}
{score<=1 && <p className="bad">Need more preparation for {role} interviews.</p>}

<button onClick={()=>window.location.reload()}>Restart Interview</button>

</div>

)}

</div>

);

}

export default App;