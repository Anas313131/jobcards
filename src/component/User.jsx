import React from 'react'

const user = (props) => {

   console.log(props);
   
    
  return (
    <div style={{color:'white'}}>
      Anas, {props.name} 
    </div>
  )
}

export default user
