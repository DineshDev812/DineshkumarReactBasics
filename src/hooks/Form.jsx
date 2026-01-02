import React,{useState} from 'react'

const Form = () => {
    const [form,setForm]=useState({
        name:"",
        age:"",
        email:""
    })
    const handleChange =(e)=> {
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(form);
    }
  return (
    <div>
        <h1>Form</h1>
        <form onSubmit={handleSubmit}>
    <label htmlFor="name">Enter your user name:   </label>
    <input type="text" name ="name"value={form.name} placeholder="Enter your name" onChange={handleChange} height={100}width={20}/>
    <br></br><br>
    </br>
    <label htmlFor="age">Enter your age:  </label>
    <input type="number" name ="age"value={form.age} placeholder="Enter your age" onChange={handleChange}/>
    <br></br>
    <br>
    </br>
    <label htmlFor="email">Enter your Email:  </label>
    <input type="email" name ="email"value={form.email} placeholder="Enter your email id" onChange={handleChange}/>
    <br></br>
    <br>
    </br>
    <button type="submit">Submit</button>
    </form>
    </div>
  )
}

export default Form