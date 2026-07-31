import "../styles/Goal.css";

function Goal({ completed }){

const goal=5;

return(

<div className="goal">

<h2>🎯 Today's Goal</h2>

<h3>

{completed}/{goal}

</h3>

<progress

value={completed}

max={goal}

/>

</div>

)

}

export default Goal;