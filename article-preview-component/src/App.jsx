import bg_img from './assets/images/drawers.jpg';
import user from './assets/images/avatar-michelle.jpg';
import share_icon from './assets/images/icon-share.svg';
import share_icon2 from './assets/images/Share Button.svg';
import {useState} from "react";
import fb_icon from './assets/images/icon-facebook.svg';
import twitter_icon from './assets/images/icon-twitter.svg';
import pinterest_icon from './assets/images/icon-pinterest.svg';
import arrow from './assets/images/share(2).svg';
import './App.css'


function App() {
    const [isOpen, setIsOpen] = useState(false);
    const [isOpenFooter, setIsOpenFooter] = useState(false);
    function setToggles(){
        setIsOpen(!isOpen);
        setIsOpenFooter(!isOpenFooter);
    }
  return (
    <div className="min-h-screen flex flex-row justify-center items-center bg-[#ECF2F8] w-full">
        <div className="flex flex-col md:flex-row w-[327px] md:w-[608px] lg:w-[730px] shadow-[0_40px_40px_-10px_rgba(201,213,225,0.5)] ">
        <img className="md:rounded-l-[10px] rounded-t-[10px]  w-[327px] h-[200px] md:w-[229px] md:h-auto lg:w-[285px] lg:h-[280px]" src={bg_img} />
        <div className="md:rounded-r-[10px] md:rounded-b-[10px] py-[32px] px-[30px] md:py-[41px] md:px-[32px] lg:py-[30px] lg:px-[40px] bg-[#FFFFFF] flex flex-col justify-center items-center gap-[24px]">
            <div className="font-manrope font-bold text-[20px] leading-[130%] tracking-[0.25px] text-[#48556A]">Shift the overall look and feel by adding these wonderful touches to furniture in your home</div>
            <div className="font-manrope font-medium text-[13px] leading-[140%] tracking-[0.12%] text-[#6E8098]">Ever been in a room and felt like something was missing? Perhaps it felt slightly bare and uninviting. I’ve got some simple tips to help you make any room feel complete.</div>
            <div className={isOpenFooter ? `hidden md:flex md:flex-row` : `flex flex-row`}>
                <img className="w-[40px] h-[40px] rounded-full" src={user} />
                <div className="flex flex-col ml-[16px]">
                <div className="font-manrope font-bold text-[13px] leading-[140%] tracking-[0.12%] text-[#48556A] ">Michelle Appleton</div>
                    <div className="font-manrope font-medium text-[13px] leading-[140%] tracking-[0.12%] text-[#9DAEC2]">28 Jun 2020</div>
                </div>
                <div className="relative">
                {/*POPOVER BUTTON*/}
                {isOpen && (
                    <div className="absolute hidden md:bottom-[135%] md:-translate-x-1 lg:bottom-[135%] lg:translate-x-12 md:flex flex-col justify-center items-center ">
                    <div className="w-[267px] md:w-[248px] bg-[#48556A] flex flex-row gap-[24px] py-[22px] px-[30px] md:py-[18px] md:px-[38px] rounded-b-[10px] md:rounded-[10px]">
                        <div className="font-manrope font-medium text-[13px] leading-[140%] tracking-[25%] text-[#9DAEC2]">S H A R E</div>
                        <div className="flex flex-row gap-[16px]">
                        <img className="w-[20px] h-auto" src={fb_icon} />
                        <img className="w-[20px] h-auto" src={twitter_icon} />
                        <img className="w-[20px] h-auto" src={pinterest_icon} />
                        </div>
                    </div>
                        <div className="hidden md:block md:w-0 md:h-0 md:border-l-[12px] md:border-l-transparent md:border-r-[12px] md:border-r-transparent md:border-t-[12px] md:border-t-[#48556a]">
                        </div>
                    </div>
                )
                }

                <button onClick={() => setToggles()}>
                <div className={isOpen ? `bg-[#6E8098] ml-[64px] md:ml-[104px] lg:ml-[160px] w-[32px] h-[32px] rounded-full relative` : `bg-[#ECF2F8] ml-[64px] md:ml-[104px] lg:ml-[160px] w-[32px] h-[32px] rounded-full relative`}>
                    {isOpen ?
                <img className=" w-[15px] h-[12px] absolute translate-x-2.5 translate-y-2.5" src={arrow} /> :
                        <img className=" w-[15px] h-[12px] absolute translate-x-2.5 translate-y-2.5" src={share_icon} />}
                </div>
                </button>
                </div>
            </div>

            { isOpenFooter && (
                <div className="absolute top-[83%] md:hidden flex flex-col justify-center items-center ">
                    <div className="w-[327px]  bg-[#48556A] flex flex-row gap-[24px] py-[28px] px-[30px] rounded-b-[10px]">
                        <div className="font-manrope font-medium text-[13px] leading-[140%] tracking-[25%] text-[#9DAEC2]">S H A R E</div>
                        <div className="flex flex-row gap-[64px]">
                            <div className="flex flex-row gap-[16px]">
                            <img className="w-[20px] h-[20px]" src={fb_icon} />
                            <img className="w-[20px] h-[20px]" src={twitter_icon} />
                            <img className="w-[20px] h-[20px]" src={pinterest_icon} />
                            </div>
                            <div className="-translate-y-1 ">
                            <img className="w-[32px] h-[32px]" src={share_icon2}/>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block md:w-0 md:h-0 md:border-l-[12px] md:border-l-transparent md:border-r-[12px] md:border-r-transparent md:border-t-[12px] md:border-t-[#48556a]">
                    </div>
                </div>

            ) }
        </div>
        </div>
    </div>
  )
}

export default App
