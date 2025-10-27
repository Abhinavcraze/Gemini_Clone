import React ,{useContext} from 'react'
import './Main.css'
import {assets} from '../../assets/assets'
import {Context} from '../../context/context'


const Main = () => {
  const name="Abhinav"
  const {onSent,recentPrompt,showResult,loading,resultData,setInput,input} = useContext(Context)

  return (
    <div className = 'main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt=""/>
      </div>

      <div className="main-container">

        {!showResult ? 
          <>
            <div className="greet">
              <p><span>Hello,{name}</span></p>
              <p>How can I help You today?!</p>
            </div>

            <div className="cards">
              <div className="card">
                <p>I'm planning a road trip soon—any must-see spots along the way?</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Briefly! Summarize Community Planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Nature is not separate from our cities — it’s the blueprint</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Improve readability of Following Code!</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
          :
          <div className = 'result'>
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>

            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading ? 
                <div className='loader'>
                  <hr />
                  <hr />
                  <hr />
                </div>
                : <p dangerouslySetInnerHTML = {{__html : resultData}}></p>
                  //<p dangerouslySetInnerHTML = {{__html : resultData}}>{resultData}</p>    {/*this line gives an error */}
              }
              
            </div>
          </div>
        }
        

        <div className="main-bottom">
          <div className="search-box">
            <input onChange={(e) => setInput(e.target.value)} value={input} type="text" placeholder='Enter a prompt here..'  />
            <div>
              <img src={assets.gallery_icon} alt="" width = "40" height="50"/> 
              <img className="img1" src={assets.mic_icon} alt="" />
              <img className="img1" onClick={()=>onSent(input) } src={assets.send_icon} alt="" />
            </div>
          </div>

          <p className="bottom-info">
            Soruban Gemini may give inaccurate info,including about people so double check the response!
          </p>
        </div>

        

      </div>
    </div>
  )
}

export default Main


