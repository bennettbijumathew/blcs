'use client'
import QuickAccessSidebar from "@/components/student/quick-access/sidebar";

export default function ClassAbout() {
  return (
    <div className="flex flex-col sm:flex-row lg:flex-row m-3 sm:m-4 lg:m-5 gap-x-3 sm:gap-x-4 lg:gap-x-5">
      <QuickAccessSidebar/>

      {/* Main Content Container */}
      <div className="flex-1 bg-white border border-gray-400 rounded-lg p-6">
        <div className="flex">
          {/* Left Content */}
          <div className="flex-1 pr-8">
            <h2 className="text-lg font-bold text-black mb-4">About Language Basics</h2>
            
            <div className="space-y-4 text-sm text-black leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel augue et eros 
                ultrices egestas. Praesent viverra velit vitae ex luctus accumsan. Aenean justo 
                libero, bibendum sit amet nunc et, ornare pulvinar mauris.
              </p>
              <p>
                Cras a varius lectus. Praesent et velit sed mauris malesuada commodo. 
                Maecenas pellentesque quam vitae ex scelerisque aliquet.
              </p>
              
              <h3 className="text-md font-bold text-black mt-6 mb-3">Teaching Team</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel augue et eros 
                ultrices egestas. Praesent viverra velit vitae ex luctus accumsan. Aenean justo 
                libero, bibendum sit amet nunc et, ornare pulvinar mauris.
              </p>
              <p>
                Cras a varius lectus. Praesent et velit sed mauris malesuada commodo. 
                Maecenas pellentesque quam vitae ex scelerisque aliquet.
              </p>
            </div>
          </div>

          {/* Right Content - Bengali Text */}
          <div className="w-80 flex items-start justify-center pt-4">
            <div className="text-gray-400 leading-tight" style={{fontSize: '14px', fontFamily: 'serif'}}>
              <div className="mb-2">
                বাংলা ভাষা বিশ্বের সপ্তম বৃহত্তম ভাষা এবং<br/>
                দক্ষিণ এশিয়ার দ্বিতীয় বৃহত্তম ভাষা। এটি<br/>
                বাংলাদেশের রাষ্ট্রভাষা এবং ভারতের পশ্চিমবঙ্গ,<br/>
                ত্রিপুরা ও আসামের সরকারি ভাষা।
              </div>
              <div className="mb-2">
                <span className="text-red-500 font-bold text-lg">বাংলা</span>
              </div>
              <div className="mb-2">
                বাংলা সাহিত্য অত্যন্ত সমৃদ্ধ। রবীন্দ্রনাথ<br/>
                ঠাকুর, কাজী নজরুল ইসলাম, জীবনানন্দ দাশ<br/>
                প্রমুখ কবি-সাহিত্যিকদের অবদানে বাংলা<br/>
                সাহিত্য বিশ্বমানের।
              </div>
              <div className="mb-2">
                <span className="text-red-500 font-bold">বাংলা!</span> <span className="text-red-500 font-bold">বাংলা ভাষা!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
