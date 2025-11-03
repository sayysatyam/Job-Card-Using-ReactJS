import React from 'react'
import { BriefcaseBusiness  } from 'lucide-react'
import { Wallet  } from 'lucide-react'
const Cards = (props) => {
  console.log(props);
  return (
    <div className="main">
        <div className="cards">
          <div className="top">
            <img src={props.profile} alt="" />
            <div className="profile">
              <h2>{props.name}</h2>
            <span>{props.address}</span>
            <p>Available</p>
            </div>
          </div>
          <div className="center">
            <span>Description</span>
            <p>{props.des}</p>
         </div>
         <div className="center2">
          <span>Focus Area</span>
          <div className="tag">
            {props.focus.map((item , idx)=>(
              <h4 key={idx}> {item}</h4>
          ))}
          </div>
          <div className="bottom">
            <div className="project">
             <p> <BriefcaseBusiness size={25} strokeWidth={1} /></p>
             <h3>{props.project} Project</h3>
            </div>
            <div className="pay">
              <p><Wallet size={25} strokeWidth={1} /></p>
              <h3>{props.pay}</h3>
            </div>
          </div>
          </div>
          <div className="btn">
            <button>Invite for Job</button>
          </div>
        </div>
      </div>
  )
}

export default Cards