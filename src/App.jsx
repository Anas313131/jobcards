import React from 'react'
import Card from './component/Card';

const App = () => {

  // const arr = [{
  //   user: "anas",
  //   age: 30
  // }, {
  //   user: "azam",
  //   age: 34
  // }, {
  //   user: "mohad",
  //   age: 23
  // }];

  // const arr = [1,2,3,4,5,6];

  const jobs = [
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hour",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRURb8n-hmXx9zW6sitSkjYFa7CPekza_sxoA&s",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hour",
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "UI Engineer",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$60/hour",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
    companyName: "Microsoft",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15844974/netflixlogo.0.0.1466448626.png?quality=90&strip=all&crop=1.2535702951444,0,97.492859409711,100",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Web Engineer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$75/hour",
    location: "Los Gatos, USA"
  },
    {
    brandLogo: "https://i.pinimg.com/474x/21/96/57/2196570b96e6f0b28756868340286794.jpg",
    companyName: "Infosys",
    datePosted: "2 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$43/hour",
    location: "Menlo Park, USA"
  }
];


  return (
    

      
    <div className='parent'>
    {jobs.map(function(elem){
    return  <Card pimg={elem.brandLogo} cname = {elem.companyName} posted = {elem.datePosted} title={elem.post} tagy={elem.tag1} tagyy={elem.tag2} locat={elem.location} salary={elem.pay}/>
    // <h1 style={{color:'white'}}>{elem.companyName}</h1>
    })}

      {/* {arr.map(function(e){
       return <User name={e} />
              
      })}
   */}


    </div>
  )
}

export default App
