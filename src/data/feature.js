  export const features = [
    {
      title : "AI Code completion" ,
      description : "Intelegent code suggestions powred by advanced AI that learns from your coding patterns. Get real-time assistance with syntax, logic, and best practices" ,
      codeSnippets : `
        import { useState } from "react";
        export default function App() {
          const [count, setCount] = useState(0);
          return <button 
          onClick={() => setCount(count + 1)}>
          {count}</button>;
        }
      `,
      imagePosition : "left" ,
    } ,
    {
      title : "Automated Testing" ,
      description : "generate comprehensive test suites automatically. Our AI analyes your code and creates units test, integration tests, and edge case coverage" ,
      codeSnippets : `
      import { useEffect } from "react";
      const App = () => {
        useEffect(() => console.log("Mounted"),
         []);
        return <div>Check console</div>;
      };
      export default App;
      `,
      imagePosition : "right" ,
    } ,
    {
      title : "Smart Debugging" ,
      description : "Identify and fix bugs before they reach production. AI-powered error detection and resolution suggestions help you debug faster " ,
      codeSnippets : `
      import React from "react";
      class App extends React.Component {
        render() {
          return <h3>Class Component</h3>;
        }
      }
      export default App;
      `,
      imagePosition : "left" ,
    } 
  ]