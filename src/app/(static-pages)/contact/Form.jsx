'use client'
import MyBtn from '@/elements/Button'
import { useState } from 'react'
function Form() {
  const [inputValues , setInputValues] = useState({
    name:'' , email:'' , message:''
  })

  function handelChange(event,field){
    setInputValues({...inputValues,[field]:event.target.value})
  }
  function fieldChecker(){
  return Object.values(inputValues).every((value) => value.trim() !== "");
  }
  return (
    <div className={`bg-MainColor px-5  py-10 rounded-2xl flex flex-1 flex-col justify-center items-center space-y-5  transition-all duration-1000 ${fieldChecker() ? "border-MainColor border-4  py-10 px-10 rounded-2xl ":"border-0 border-transparent" }`}>
      {/* naem field  */}
        <div className="flex items-center border-2 transition-all border-DarkColor rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-MainColor/10 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-MainColor w-70 md:w-100 mx-auto">
          <div className="shrink-0 text-base text-DarkColor select-none sm:text-sm/6">Name: </div>
          <input onChange={(e)=>{handelChange(e,"name")}} value={inputValues.name} id="username" type="text" name="username" placeholder="Ahmad.." className="block min-w-0 grow bg-transparent py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6" />
        </div>
        {/* email field */}
        <div className="flex items-center border-2 transition-all border-DarkColor rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-MainColor/10 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-MainColor w-70 md:w-100 mx-auto">
          <div className="shrink-0 text-base text-DarkColor select-none sm:text-sm/6">Email: </div>
          <input onChange={(e)=>{handelChange(e,"email")}}  value={inputValues.email} id="email" type="email" name="email" placeholder="Skornia@gmail.com" className="block min-w-0 grow bg-transparent py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6" />
        </div>
        {/* textarea field  */}
        <div className="flex items-center border-2 transition-all border-DarkColor rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-MainColor/10 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-MainColor w-70 md:w-100 mx-auto">
          <textarea onChange={(e)=>{handelChange(e,"message")}}  value={inputValues.message} name="userMessage" id="message" placeholder="We Intrested to hear form you " className="block min-w-0 grow h-52 bg-transparent py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6" />
        </div>
        {/* btn send data  */}
        <MyBtn style={`bottom-5 bg-green-800 transform transition-all duration-700 ease-out
    ${fieldChecker() ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}
    text={'Send'}  handleEvent={null} url='/'/>

    </div>
  )
}

export default Form