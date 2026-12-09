import React from 'react' //this state,ent was earlier needed (react 17) so that transofrmation could jappen in realtime. now in react 19 it is by default imported automatically . so we dont need this line anymore at the top . 

function Greeting({name}){
    return (
        <h2>Hi {name}, Welcome to React with Vite!</h2>
    )
}

// In our CDN setup with Babel's classic transformation, this became:

// function Greeting({ name }) {
//   return React.createElement("h2", null, "Welcome, " + name + "!");
// }


// In our Vite project, the transformation produces something different:


// import { jsx as _jsx } from "react/jsx-runtime"; //our vite tool imports this uaotmatically , so that transformation happens seamlessly
// function Greeting({ name }) {
//   return _jsx("h2", { children: "Welcome, " + name + "!" });
// }


export default Greeting;