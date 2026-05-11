import React from 'react'
import { useIntersection } from '../hooks/useIntersection';

const PrimaryHeader = () => {
    const [triggerRef, isVisible] = useIntersection({
    threshold: 1,
    rootMargin: '0px',
  });
  const isClubbed = isVisible;
  console.log(isClubbed);

  return (
    <div className="fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ">
      {/* Container for the Header */}
      <div className={`mx-auto bg-white shadow-md transition-all duration-500 
        ${isClubbed ? 'max-w-4xl mt-2 rounded-full py-2' : 'max-w-full py-4'}`}>
        
        <nav className="flex items-center justify-between px-8">
          {/* Logo */}
          <div className="font-bold text-xl text-blue-600">Tradingoo</div>

          {/* Clubbed Content Area */}
          <div className="flex items-center gap-6">
            
            {/* Options Group A */}
            <div className="flex gap-4">
              <span className="text-sm font-medium">Markets</span>
              <span className="text-sm font-medium">Portfolio</span>
            </div>

            {/* Options Group B - Shifts slightly when clubbed */}
            <div className={`flex gap-4 transition-all duration-500 overflow-hidden
              ${isClubbed ? 'opacity-100 max-w-xs ml-4 border-l pl-4' : 'opacity-100'}`}>
              <button className="text-sm bg-blue-600 text-white px-4 py-1 rounded-full">
                Trade
              </button>
              <span className="text-sm font-medium pt-1">Account</span>
            </div>

          </div>
        </nav>
      </div>
      {/* <div 
        ref={triggerRef} 
        className="absolute top-[80vh] bg-red-800 w-full h-100 pointer-events-none" 
      /> */}
    </div>
  )
}

export default PrimaryHeader