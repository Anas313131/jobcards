import React from 'react'
import {Bookmark} from 'lucide-react' 

const Card = (props) => {
  
  return (
 
    
      <div className="card">
        

        <div>
         <div className="top">
          <img src={props.pimg} alt="" />
          <button>Save <Bookmark  size={12}/></button>
         </div>

         <div className="center">
          <h3>{props.cname}<span>{props.posted}</span></h3>
          <h2>{props.title}</h2>
            <div className="tag">
            <h4>{props.tagy}</h4>
            <h4>{props.tagyy}</h4>
            </div>

         </div>
        </div>

        <div className="bottom">
          <div>
           <h3>{props.salary}</h3>
           <p>{props.locat}</p>
          </div>

          <button>Apply Now</button>
        </div>
      </div>

     )
}

export default Card
