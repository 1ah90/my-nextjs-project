'use client'
import { useState, useEffect } from "react"

// icons 
import { Dark } from "./Icons";
import { Light } from "./Icons";

function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false)

  // أول مرة يفتح الموقع: اقرأ من localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setDarkMode(true)
      document.documentElement.classList.add("dark")
    } else {
      setDarkMode(false)
      document.documentElement.classList.remove("dark")
    }
  }, [])

  // كل ما يتغير darkMode نحفظ القيمة
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [darkMode])

  // handel toggle onClick 
  function handelDarkModeChange() {
    setDarkMode((prev) => !prev);
  }

  return (
    <div 
      onClick={handelDarkModeChange}  
      className={`transition-all duration-100 pb-0 hover:pb-1 hover:shadow-md shadow-DarkColor/50 inset-shadow-sm inset-shadow-DarkColor/70 border border-gray-50 w-15 h-7 cursor-pointer bg-white rounded-4xl flex items-center overflow-hidden relative`}
    >
      {/* ball  */}
      <button 
        className={`rounded-full flex items-center absolute transition duration-500  
          ${darkMode 
            ? "translate-x-1 bg-white shadow-sm shadow-yellow-500/50" 
            : "translate-x-9 bg-DarkColor shadow-sm shadow-DarkColor/80"}  
          w-5 h-5 block`}
      >
        {darkMode ? Light : Dark}
      </button>
    </div>
  )
}

export default DarkModeToggle
