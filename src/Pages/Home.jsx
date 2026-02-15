import image from '../assets/image.png'
import image1 from '../assets/image1.png'
import { GoArrowRight } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
import { GiPikeman } from "react-icons/gi";
import { FaHatCowboySide } from "react-icons/fa";
import { useState } from 'react';
import { GiGraduateCap } from "react-icons/gi";
import { GiTeacher } from "react-icons/gi";
import { FaMoneyBills } from "react-icons/fa6";
import { MdContactSupport } from "react-icons/md";
import { FaHandsHelping } from "react-icons/fa";
import { BsQuestionDiamondFill } from "react-icons/bs";
import Footer from '../components/Footer';


function Home() {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);
  return (
    <div className='w-full mt-[10vh] '>

      {/* Hero Section */}
      <div className='w-full h-[90vh] flex  shadow'>

        {/* desktop view */}
        <div className={`w-full h-full hidden md:flex justify-between items-center p-20  ${hover ? 'bg-black text-white' : ''}`}>
          <div className='flex-1 flex flex-col  justify-center items-center '>
            <div className='w-[40vw] text-left space-y-5 '>
              <h1 className='m-auto text-5xl font-bold '>Carreer-Ready IT <br /> Tranning In Nepal</h1>
              <p className='mt-1.5'>Gain job-ready skills with our IT courses in Nepal. Elevate your carrer prospects today!</p>
              <button className='flex justify-center items-center gap-1.5 px-4 py-2  border rounded-md  hover:bg-black hover:text-white' onClick={() => navigate('/courses')}>
                <p>Find the courses</p>
                <GoArrowRight size={20} className='mt-1' />
              </button>
            </div>
          </div>
          <div className='flex-1 flex items-center justify-center  '>
            {/* <img src={image1} alt="image not found" width={600} className='group-hover:hidden'/>
            <img
              src={image2}
              alt="image not found"
              width={600}
              className="hidden group-hover:block"
            /> */}
            <div
              className="flex-1 flex items-center justify-center"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              <img
                src={hover ? image : image}
                alt="image not found"
                width={600}
              />
            </div>

          </div>
        </div>

        {/* mobile view */}
        <div className='md:hidden flex flex-col justify-evenly px-5'>
          <img src={image} alt="image not found" width={600} />
          <div className=''>
            <div className='space-y-5'>
              <div className='space-y-2.5'>
                <h1 className='m-auto text-2xl font-bold '>Carreer-Ready IT Tranning In Nepal</h1>
                <p className='text-sm mt-1.5'>Gain job-ready skills with our IT courses in Nepal. Elevate your carrer prospects today!</p>
              </div>
              <button className='flex justify-center items-center gap-0.5 px-4 py-2  border rounded-2xl' onClick={() => navigate('/courses')}>
                <p>Find the courses</p>
                <GoArrowRight size={20} className='mt-1' />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className='w-full bg-gray-100 '>
        <div className='flex flex-col md:flex-row items-center justify-center gap-10 pt-10 md:px-30 '>
          <div className='w-[90vw] h-[20vh] flex justify-center items-center gap-5 p-2  bg-white shadow rounded-md hover:bg-black hover:text-white duration-300  active:bg-black active:text-white  '>

            <div>
              <GiPikeman size={45} className='border p-2 rounded-full ' />
            </div>

            <div className='w-full  flex flex-col  '>
              <h1 className='text-xl font-bold '>Be Your Own Boss</h1>
              <p className='text-sm mt-1.5'>Embrace Independence: Be Your Own Boss and Shape Your Future!</p>
            </div>
          </div>
          <div className='w-[90vw] h-[20vh] flex justify-center items-center gap-5 p-2 bg-white shadow rounded-md hover:bg-black hover:text-white duration-300  active:bg-black active:text-white'>

            <div>
              <FaHatCowboySide size={50} className='border p-2 rounded-full ' />
            </div>

            <div className='w-full h-fit flex flex-col    '>
              <h1 className='text-xl font-bold '>Reach Your Career Goals</h1>
              <p className='text-sm mt-1.5'>Strive for Success: Reach Your Career Goals and Unlock Your Potential</p>
            </div>
          </div>
          <div className='w-[90vw] h-[20vh] flex justify-center items-center gap-5 p-2 bg-white shadow rounded-md hover:bg-black hover:text-white duration-300  active:bg-black active:text-white'>

            <div><GiPikeman size={50} className='border p-2 rounded-full ' /></div>

            <div className='w-full h-fit flex flex-col    '>
              <h1 className='text-xl font-bold '>Get Hired</h1>
              <p className='text-sm mt-1.5'>Validate Your Skills, Open Doors: Earn Industry-Recognized Certificates!</p>
            </div>
          </div>


        </div>

        <div className='w-full flex flex-col mt-10'>
          <div className='text-center space-y-2 md:space-y-5 px-10 mt-5 '>
            <h1 className='text-4xl md:text-5xl font-bold'>Why choose Sipalaya?</h1>
            <p className='text-sm md:text-xl'>Seize the future: Secure your carrer with Sipalaya's cutting-edge resources and transformative learning experiences.</p>
          </div>

          {/* desktop view stats */}
          <div className={`hidden md:flex justify-center items-center gap-10 p-5`} >
            {/* One */}
            <div className='rounded-md '>
              <img src={image1} alt="image not found" width={400}  />
            </div>
            {/* Two */}
            <div className='flex flex-col justify-evenly gap-5 p-2.5 '>
              <div className={`flex items-center gap-5 px-4 py-2 rounded-md`}>
                <div>
                  <GiGraduateCap size={50} className='border p-2 rounded-full ' />
                </div>
                <div>
                  <h1 className='text-2xl font-bold'>5k+</h1>
                  <p className='text-sm'>Students Graduated</p>
                </div>
              </div>
              <div className={`flex items-center gap-5 px-4 py-2 rounded-md`}>
                <div>
                  <GiTeacher size={50} className='border p-2 rounded-full ' />
                </div>
                <div>
                  <h1 className='text-2xl font-bold'>30 +</h1>
                  <p className='text-sm'>Industry Mentors</p>
                </div>
              </div>
              <div className={`flex items-center gap-5 px-4 py-2 rounded-md `}>
                <div>
                  <FaMoneyBills size={50} className='border p-2 rounded-full ' />
                </div>
                <div>
                  <h1 className='text-2xl font-bold'>3L-10L</h1>
                  <p className='text-sm'>Salary Package</p>
                </div>
              </div>
            </div>
            {/* Three */}
            <div className='flex flex-col justify-evenly gap-5 p-2.5 '>
              <div className={`flex items-center gap-5 px-4 py-2 rounded-md `}>
                <div>
                  <MdContactSupport size={50} className='border p-2 rounded-full ' />
                </div>
                <div>
                  <h1 className='text-2xl font-bold'>1:1</h1>
                  <p className='text-sm'>Carrer Support</p>
                </div>
              </div>
              <div className={`flex items-center gap-5 px-4 py-2 rounded-md `}>
                <div>
                  <FaHandsHelping size={50} className='border p-2 rounded-full ' />
                </div>
                <div>
                  <h1 className='text-2xl font-bold'>50+</h1>
                  <p className='text-sm'>Hiring Partners</p>
                </div>
              </div>
              <div className={`flex items-center gap-5 px-4 py-2 rounded-md `}>
                <div>
                  <BsQuestionDiamondFill size={50} className='border p-2 rounded-full ' />
                </div>
                <div>
                  <h1 className='text-2xl font-bold'>500+</h1>
                  <p className='text-sm'>Interview Coding Questions</p>
                </div>
              </div>
            </div>
          </div>

          {/* mobile view stats */}
          <div className='md:hidden px-10 space-y-5 mt-5 '>
            
            <div>
              <img src={image1} alt="" width={300} className='m-auto rounded-md bg-white shadow active:bg-black' />
            </div>
            
            <div className='flex items-center gap-5 p-3 rounded-md bg-white shadow active:bg-black active:text-white'>
              <div>
                <GiGraduateCap size={40} className='border p-2 rounded-full ' />
              </div>
              <div>
                <h1 className='text-2xl font-bold'>5k+</h1>
                <p className='text-sm'>Students Graduated</p>
              </div>
            </div>
            <div className='flex items-center gap-5 p-3 rounded-md bg-white shadow active:bg-black active:text-white'>
              <div>
                <GiTeacher size={40} className='border p-2 rounded-full ' />
              </div>
              <div>
                <h1 className='text-2xl font-bold'>30 +</h1>
                <p className='text-sm'>Industry Mentors</p>
              </div>
            </div>
            <div className='flex items-center gap-5 p-3 rounded-md bg-white shadow active:bg-black active:text-white'>
              <div>
                <FaMoneyBills size={40} className='border p-2 rounded-full ' />
              </div>
              <div>
                <h1 className='text-2xl font-bold'>3L-10L</h1>
                <p className='text-sm'>Salary Package</p>
              </div>
            </div>
            <div className='flex items-center gap-5 p-3 rounded-md bg-white shadow active:bg-black active:text-white'>
              <div>
                <MdContactSupport size={40} className='border p-2 rounded-full ' />
              </div>
              <div>
                <h1 className='text-2xl font-bold'>1:1</h1>
                <p className='text-sm'>Carrer Support</p>
              </div>
            </div>
            <div className='flex items-center gap-5 p-3 rounded-md bg-white shadow active:bg-black active:text-white'>
              <div>
                <FaHandsHelping size={40} className='border p-2 rounded-full ' />
              </div>
              <div>
                <h1 className='text-2xl font-bold'>50+</h1>
                <p className='text-sm'>Hiring Partners</p>
              </div>
            </div>
            <div className='flex items-center gap-5 p-3 rounded-md bg-white shadow active:bg-black active:text-white'>
              <div>
                <BsQuestionDiamondFill size={40} className='border p-2 rounded-full ' />
              </div>
              <div>
                <h1 className='text-2xl font-bold'>500+</h1>
                <p className='text-sm'>Interview Coding Questions</p>
              </div>
            </div>
          </div>

          {/* Details Section for Desktop */}
          <div className='hidden w-full h-50 mt-5 md:flex justify-center items-center '>
            <div className={`relative flex justify-between items-center sm:w-full md:w-[70vw] h-full py-5 px-30 rounded-md shadow bg-white  hover:bg-black hover:text-white`}>
              <div>
                <h1 className='text-2xl font-bold'>Learn, Build & Implement</h1>
                <br />
                <h1 className='text-2xl font-bold'>For Internship Guaranteed Physical<br /> / OnLine Live Classes</h1>
              </div>
              <button className={`hidden md:block w-30 h-10 p-2 border rounded-md`}>Register Now</button>
            </div>
          </div>

          {/* Mobile Section */}
          <div className='md:hidden w-full  p-5 mt-5  '>
            <div className='bg-white shadow rounded-md p-5 '>
              <h1 className='text-2xl font-bold'>Learn, Build & Implement</h1>
              <br />
              <h1 className='text-2xl font-bold'>For Internship Guaranteed Physical / OnLine Live Classes</h1>
              <div className='w-full h-12 relative mt-2.5 '>
                <button className='absolute right-0 w-32 h-12    border rounded-md'>Register Now</button>
              </div>
            </div>
          </div>

          <div className='mt-10 h-[90vh] w-full bg-black'>najsnckjsnjcs</div>
        </div>
      </div>
    </div>
  )
}

export default Home

