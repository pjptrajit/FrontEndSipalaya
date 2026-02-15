import { CiMenuBurger } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import { useState } from "react";

function Header() {
  const navLink = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "All Courses", link: "/Courses" },
    { name: "Contact", link: "/contacts" },
    { name: "Blogs", link: "/blogs" }
  ]
  const [open, setOpen] = useState(false);
  return (
    <div>
      <nav className='w-full h-[10vh] fixed top-0 left-0 bg-white shadow z-50 hover:bg-black hover:text-white'>
        {/*  Desktop Navigation  */}
        <div className='w-full h-full flex justify-around items-center '>
          <div className="font-bold text-xl">
            Logo
          </div>
          <div className='hidden md:flex gap-8 '>
            {
              navLink.map((obj, index) => (
                <div key={index}>
                  <a href={obj.link} key={obj.name} className="hover:underline">
                    {obj.name}
                  </a>
                </div>
              ))
            }
          </div>
          <button className="md:hidden " onClick={() => { setOpen(true) }}>
            {!open && (<CiMenuBurger size={25} />)}
          </button>

        </div>

        {/* Mobile Navigation Menu  */}
        <div className={`md:hidden fixed top-0 left-0 h-full  bg-white shadow-lg w-64 p-6  transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>

          <div className='md:hidden flex flex-col gap-8 '>
            {
              navLink.map((obj, index) => (
                <div key={index}>
                  <a href={obj.link} key={obj.name}>
                    {obj.name}
                  </a>
                </div>
              ))
            }
          </div>
          <div className=" absolute top-7 right-5 ">
            {open && (
              <button onClick={() => { setOpen(false) }}>
                <RxCross1 size={20} />
              </button>
            )}
          </div>
        </div>




      </nav>

    </div>
  )
}

export default Header