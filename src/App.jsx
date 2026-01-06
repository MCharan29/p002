import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(){
    super();
    this.state = {data: {
      name: "M Charan",
      role: "Developer",
      bio: "I am a student pursuing engineering with a focus on developing practical technical skills.",
      status: [{label:"posts", value:"84"},
        {label: "followers", value:"25.3k"},
        {label: "following", value:"210"}]
    }};
  }

  render() {
    const {data} = this.state;
    const BASEURL = import.meta.env.BASE_URL;
    return (
      <div className='app'>
        <div className='profile'>
          <img src={BASEURL+"user.png"} alt="" />
          <div className='info'>
            <legend className='name'>{data.name}</legend>
            <legend className='role'>{data.role}</legend>
            <legend className='bio'>{data.bio}</legend>
            <button className='follow'>Follow</button>
            <button className='message'>Message</button>
          </div>
        </div>
        <div className='status'>
          {data.status.map((d)=>(
            <div className='info'>
              <legend className='value'>{d.value}</legend>
              <legend className='label'>{d.label.toLocaleUpperCase()}</legend>
            </div>
          ))}

        </div>
      </div>
    );
  }
}

export default App;
