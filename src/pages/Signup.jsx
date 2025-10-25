import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; 


//schema validatrion for singup page
const singupSchema =z.object({
    firstName:z.string().min(3,"Name should contain atleast 3 char"),
    emailId:z.string().email(),
    password: z.string().min(8,"Password should cotain atleast 8 character")
})


function Signup(){

      const {register,handleSubmit,formState: { errors },} = useForm({resolver:zodResolver(singupSchema)});

      const submittedData =(data)=>{
        console.log(data)
      }

    return(
        <>
        <form onSubmit={handleSubmit(submittedData)}>
            <input {...register('firstName')}      //firts name is kay 
            placeholder="Enter your first name"/>
            {errors.firstName && (<span>{errors.firstName.message}</span>)}
            <input {...register('emailId')} 
            placeholder="Enter your Email"/>
            <input {...register('password')} placeholder="Enter your Password" type="password"/>
            <button type='submit' className='btn btn-lg'>Submit</button>
        </form>
        </>
    )
}

export default Signup;



// import { useState,useEffect } from "react";


// function Signup(){
//     const[name,setName]=useState('');
//     const[email,setEmail]=useState('');
//     const [password,setPassword]=useState('');

//   const handleSubmit=(e)=>{

//     e.preventDefault();

//     console.log(name,email,password)
//     //validation

//     //fornm ko submit

//     //backend submit

//   }

//     return(
//         <>
//         <form onSubmit={handleSubmit} className="min-h-screen flex flex-col justify-center items-center gap-y-3">
//             <input type="text" value={name} placeholder="Enter your first name" onChange={(e)=>setName(e.target.value)}></input>
//             <input type="text" value={email} placeholder="Enter your Email" onChange={(e)=>setEmail(e.target.value)}></input>
//             <input type="text" value={password} placeholder="Enter your Password" onChange={(e)=>setPassword(e.target.value)}></input>
//              <button type="submit">Submit</button>
//         </form>
//         </>
//     )
// }