
function layout({children}) {
  return (
    <div className="px-5 py-10 md:px-20 overflow-hidden"> 
      <h1 className="text-6xl m-0 p-0 relative  before:absolute before:-inset-full before:-skew-3 before:-z-40 before:block  before:bg-DarkColor">Our Works</h1>
      {children}
    </div>
  )
}

export default layout