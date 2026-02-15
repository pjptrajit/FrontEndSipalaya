import { IoLogoGameControllerA } from "react-icons/io";
import { FaRobot } from "react-icons/fa";
import { FaCookieBite } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

function About() {
  return (
    <div className='w-full mt-[10vh]'>
      <div className=' text-center space-y-5 py-20'>
        <h1 className='text-5xl font-bold'>Our Story</h1>
        <p>Make learning and teaching more effective with active <br /> participation and student collaboration</p>
      </div>

      <div className='bg-black text-white py-10 px-10 md:px-52 space-y-20'>

        <div className='space-y-5 p-5 '>
          <h1 className='text-2xl font-bold'>Background</h1>
          <p className='px-5'>Sipalaya empowers professionals and students in the tech industrywith tailored, top-notch tranning programs. Our expert
            instructors and flexible learning options ensure you stay ahead in a rapidly evolving field. Join us to achieve your goals confidently.
          </p>
        </div>

        <div className='space-y-5 p-5 '>
          <h1 className='text-2xl font-bold'>Mission & Vision</h1>
          <div className='space-y-5  '>
            <div className='space-y-2.5'>
              <h1 className='font-bold'>Mission:</h1>
              <ol className='list-decimal pl-10 '>
                <li>Provide high quality, comprehensive IT Tranning and development programs.</li>
                <li>Empower professionals and students and students to advance their carrers and achieve their goals.</li>
              </ol>
            </div>
            <div className='space-y-2.5'>
              <h1 className='font-bold'>Vision:</h1>
              <ol className='list-decimal pl-10 '>
                <li>Become the leading provider of IT training and development programs.</li>
                <li>Recognized for our commitment to excellence and helping students succeed in the tech industry.</li>
              </ol>
            </div>
            <div className='space-y-2.5 '>
              <h1 className='font-bold'>Approach:</h1>
              <ol className='list-decimal pl-10 '>
                <li>Foster a positive, supportive learning environment.</li>
                <li>Keep pace with the latest technologies and industry best practices.</li>
                <li>Equip students with necessary tools and resources for success.</li>
                <li>Believe in and support every student’s potential for success in the tech industry.</li>
              </ol>
            </div>
          </div>
        </div>

          <div className="mt-20 space-y-5 p-5 ">
            <h1 className="text-center text-2xl font-bold ">Things that make us proud</h1>
            <div className="space-y-10  md:flex gap-5 ">
              <div className="space-y-5 ">
                <div className="md:flex gap-5 space-y-2.5 p-5">
                  <div><IoLogoGameControllerA size={50} /></div>
                  <div>
                    <h1 className="font-bold">The success of our students</h1>
                    <p>Empowering success fules our purpose. Proudly guiding countless professionals and students to reach their potential.</p>
                  </div>
                </div>
                <div className="md:flex gap-5 space-y-2.5 p-5">
                  <div><FaRobot size={50} /></div>
                  <div >
                    <h1 className="font-bold">The support of our team</h1>
                    <p>Our dedicated team of professionals is committed to providing exceptional support and guidance to every student.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-5 ">
                <div className="md:flex gap-5 space-y-2.5 p-5">
                  <div><FaCookieBite size={50} /> </div>
                  <div>
                    <h1 className="font-bold">The quality of our programs</h1>
                    <p>Our programs are designed to be comprehensive, engaging, and effective in helping students achieve their goals.</p>
                  </div>
                </div>
                <div className="md:flex gap-5 space-y-2.5 p-5">
                  <div><FaStar size={50} /></div>
                  <div>
                    <h1 className="font-bold">Our reputation in the industry</h1>
                    <p>Recognized for excellence and innovation in IT training and development programs.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  )
}

export default About