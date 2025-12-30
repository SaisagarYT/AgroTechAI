import React from 'react'
import { useState } from 'react'
import heroImage1 from '../assets/golden-fields-crop-landscape-blue-sky-white-clouds-wheat-3840x2160-4479.jpg';
import heroImage2 from '../assets/greencrops.jpg';
import LandingpageDeisgnLabel from '../components/reusable/LandingpageDeisgnLabel';
import LandingPageCard from '../Json/LandingpageCard.js';
import Arrow from '../components/ui/arrow.jsx';

const Landingpage = () => {
    const [isNavbarOpen, setIsNavbarOpen] = useState(true);
    console.log(isNavbarOpen);
  return (
    <div className='w-screen h-screen'>
      <span className='w-full h-10 bg-black flex text-white justify-center items-center'>
        <p className='text-sm'>We are currently only available in India.</p>
      </span>
      {/* Hero Section */}
      <section className={`${isNavbarOpen?"max-sm:w-full":"w-0"} transition-all duration-700 w-full`}>
        <nav className={`${isNavbarOpen?"max-sm:w-full":"max-sm:w-0 max-sm:m-0 max-sm:pl-0 max-sm:pr-0"} max-sm:items-start min-lg:hidden transition-all bg-green-200 top-0 max-sm:pr-0  max-sm:flex-col  justify-between px-10 max-sm:p-0 gap-5 items-center flex`}>
            <div className={`max-sm:flex items-center justify-between w-full `}>
                <i onClick={() => setIsNavbarOpen(true)} className="ri-sidebar-unfold-line ml-2 text-2xl font-medium px-3 py-2"></i>
                <h1 className='text-2xl font-medium max-sm:mr-0 pr-5'>AgroCrop</h1>
            </div>
        </nav>

        <nav className={`${isNavbarOpen?"max-sm:w-full":"max-sm:w-0 max-sm:m-0 max-sm:pl-0 max-sm:pr-0"} max-sm:absolute lg:py-2 lg:items-center w-full max-sm:rounded-r-4xl top-0 left-0 max-sm:items-start transition-all bg-green-200 lg:bg-amber-300 max-sm:pr-0  max-sm:flex-col  justify-between px-10 max-sm:p-0 gap-5 items-center flex`}>
            <div className={`max-sm:flex ${isNavbarOpen?"opacity-100":"opacity-0"} max-sm:mt-3 lg:items-center max-sm:w-full max-sm:items-center justify-between`}>
                <h1 className='text-2xl max-sm:justify-start flex font-medium w-[10%] max-sm:w-full pl-5'>AgroCrop</h1>
                <i onClick={() => setIsNavbarOpen(false)} className={`ri-close-large-line mr-2 text-xl font-medium px-3 py-2 lg:hidden rounded-full border`}></i>
            </div>
            <div className={`w-[80%] ${isNavbarOpen?"opacity-100 max-sm:":"opacity-0 max-sm:p-0"} lg:items-center max-sm:w-full pl-5 max-sm:flex-col flex-2 items-start flex`}>
                <ul className='flex max-sm:flex-col justify-center gap-8 w-full'>
                    <li className='font-medium text-black/80'>Home</li>
                    <li className='font-medium text-black/80'>Crop Doctor</li>
                    <li className='font-medium text-black/80'>Voice Help</li>
                    <li className='font-medium text-black/80'>Gov Schemes</li>
                    <li className='font-medium text-black/80'>Market Trends</li>
                </ul>
                <button className='w-[10%] max-sm:mb-4 max-sm:w-full lg:mt-0 bg-amber-300 border-black/45 h-11 mt-4 rounded-2xl px-5 border'>Contact Us</button>
            </div>
        </nav>
        {/* Hero Section */}
        <section className='w-full'>
            <div className='flex flex-col px-20 bg-[#04271f] text-white pt-20'>
                <div className='-translate-y-3'>
                    <LandingpageDeisgnLabel
                        text={"Solutions"}
                        size={"sm"}
                        color={"text-(--primary-text)"}
                        rotation={"rotate-50"}
                        bg={"bg-(--primary-textBG)"}
                        />
                </div>
                <h1 className='text-5xl font-medium'>Resolving Agriculture</h1>
                <div className='flex'>
                    <h1 className='text-5xl font-medium'> Problems Using AI:</h1>
                    <LandingpageDeisgnLabel
                     text={"Technology"}
                     size={"4xl"}
                     color={"text-(--primary-text)"}
                     rotation={"rotate-24"}
                     bg={"bg-(--primary-textBG)"}
                    />
                </div>
                <div className='w-120'>
                    <p>Our planet's population is growing rapidly - so is the need for more food. Already, 800 million people go to bed hungry each night.</p>
                </div>
                <div className='w-full h-140 relative mt-8 mb-15'>
                    <div className='w-60 h-20 flex justify-around items-start absolute top-0 left-0 bg-[#04271f] rounded-br-3xl'>
                        <button className='text-(--primary-bg) rounded-full bg-(--primary-text) py-3 px-5'>Start Free Trail</button>
                        <Arrow direction={'ri-arrow-right-up-long-line'}/>
                    </div>
                    <div className='w-full h-full object-cover rounded-3xl overflow-hidden'>
                        <img className='object-cover' src={heroImage2} alt="heorimage" />
                    </div>
                    <div className='w-40 h-20 absolute bottom-0 right-0 bg-[#04271f] rounded-3xl'>
                        <div className='w-40 h-20 flex justify-around items-end absolute top-0 right-0 bg-[#04271f] rounded-tl-3xl'>
                            <Arrow direction={'ri-arrow-left-long-line'}/>
                            <Arrow direction={'ri-arrow-right-long-line'}/>
                        </div>
                    </div>
                </div>
            </div>
            {/* section-2 */}
            <div className='w-full px-20 h-screen text-2xl py-10 font-medium text-(--primary-bg) bg-gray-100'>
                <div className='flex justify-between relative items-center'>
                    <div className='absolute top-0 -translate-y-3'>
                        <LandingpageDeisgnLabel
                     text={"About"}
                     size={"sm"}
                     color={"text-(--primary-textBG)"}
                     rotation={"-rotate-24"}
                     bg={"bg-(--primary-text)"}
                    />
                    </div>
                    <p className='w-4/8'>
                    We are passionate about empowering learners Worldwide with high-quality, accessible & engaging education. Our mission offering a diverse range of courses.
                    </p>
                    <div className='w-2/6 '>
                        <img className='scale-75 w-3/4 h-60 rounded-2xl -rotate-20' src={heroImage1} alt="image1" />
                    </div>
                </div>
                <div className='w-full flex gap-5 mt-10 transition-all duration-300'>
                     {
                         LandingPageCard.map((item,i) =>{
                             return<div className='flex-1 overflow-hidden hover:z-20 cursor-pointer transition-all duration-300 relative flex flex-col pb-10 justify-between px-5 h-100 bg-white shadow-2xl rounded-2xl'>
                                <img className='absolute hover:scale-120 z-[-1] transition-all h-full w-full left-0' src={heroImage1} alt="" />
                                <div className='pl-5'>
                                    <LandingpageDeisgnLabel
                                    text={item.type}
                                    size={"sm"}
                                    color={"text-(--primary-textBG)"}
                                    rotation={"-rotate-0"}
                                    bg={"bg-(--primary-text)"}
                                />
                                </div>
                                <div className='w-full'>
                                    <p>{item.title}</p>
                                </div>
                            </div>
                        })
                    } 
                </div>
                {/* section-3 */}
                <section className='w-full'>
                    <div className='w-full text-6xl flex justify-between items-center flex-col mt-20'>
                        <h1>One Platform to Make</h1>
                        <h1 className='flex'><LandingpageDeisgnLabel
                        text={"Solutions"}
                        size={"5xl"}
                        color={"text-(--primary-text)"}
                        rotation={"rotate-4"}
                        bg={"bg-(--primary-textBG)"}
                        /> Resilient</h1>
                    </div>

                    <div className='w-full h-screen flex justify-center gap-25 py-15 items-center'>
                        <div className='h-full bg-amber-200 rounded-3xl overflow-hidden w-2/5'>
                            <img className='object-cover w-full h-full' src={heroImage1} />
                        </div>
                        <div className='w-1/3 flex flex-col gap-10'>
                            <h1 className='text-4xl'>Baseline & identify the Drivers of your Scope 3 Emissions</h1>
                            <p className='text-lg text-gray-500 font-normal'>Our planet's population is growing rapidly - and so is the need for more food. Already, 800 million people go to bed hungry each night.</p>
                            <div className='flex items-center gap-5'>
                                <button className='px-5 py-3 bg-green-900 rounded-full text-white'>Explore Problem</button>
                            <Arrow type={"dark"} direction={'ri-arrow-right-up-long-line'}/>     
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </section>
      </section>

    </div>
  )
}

export default Landingpage
