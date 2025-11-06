import {createContext , useState} from 'react';
import runChat from "../config/gemini";

const Context = createContext(); 

const ContextProvider = (props) => {

  const[input,setInput] = useState("");
  const [recentPrompt,setRecentPrompt] = useState("");
  const [prevPrompts,setPrevPrompts] = useState([]);
  const [showResult,setShowResult] = useState(false);
  const [loading,setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  /*display with typing effect */
  //animation code (delay of output by each word 1st word takes 100ms,2nd 200 ms,...)
  const delayPara = (index,nextWord) => {
    setTimeout(function(){
      setResultData(prev => prev + nextWord);
    },70*index)
  }

  const newChat = () => {
    setLoading(false)
    setShowResult(false)
  }
  const onSent = async (prompt) => {
    setResultData("")
    setLoading(true)
    setShowResult(true)

    let response;
    if(prompt !== undefined){
        if (prompt === input && input.trim() !== "") {
            setPrevPrompts(prev => [...prev, input]);
        }
        setRecentPrompt(prompt);
        response = await runChat(prompt);
    }
    else{
        if (input.trim() !== "") {
          setPrevPrompts(prev => [...prev, input]);
        }
        setRecentPrompt(input)
        response = await runChat(input)
    }


    // setPrevPrompts(prev => [...prev,input])
    // response = await runChat(input)

    /* Typing effect*/

    //"Hello, **this is bold** and this is **also bold** text."
    //["Hello, ", "this is bold", " and this is ", "also bold", " text."]

    let responseArray = response.split("**");  //to negotiate ** from an response
    let newResponse="";
    for(let i=0; i < responseArray.length ; i++){
        if(i === 0 || i%2 !==1){
          newResponse += responseArray[i];
        }
        else{
          newResponse += "<b>" + responseArray[i] + "</b>";
        }
    }

    //the place where * exist make it in next line
    let newResponse2 = newResponse.split("*").join("</br>")
    // setResultData(newResponse2)
    /* Triggers the animation */
    let newResponseArray = newResponse2.split(" ");
    for(let i=0;i<newResponseArray.length;i++){
      const nextWord = newResponseArray[i];
      delayPara(i,nextWord + " ")
    }
    setLoading(false)
    setInput("")
  }

  // onSent("What is react JS?")  (no need)

  const contextValue = {
      prevPrompts,
      setPrevPrompts,
      onSent,
      setRecentPrompt,
      recentPrompt,
      showResult,loading,resultData,
      input,setInput,newChat
  }

  return(
    <Context.Provider value = {contextValue}>
      {props.children}
    </Context.Provider>
  )
}

export default ContextProvider
export {Context}