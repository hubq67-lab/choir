import { motion } from "motion/react";
import { MapPin, Phone, Clock, Music, Mail } from "lucide-react";

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="min-h-screen bg-edit-bg text-edit-text font-serif relative overflow-hidden">
      {/* Background Texture and Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-[800px] bg-edit-light z-0 opacity-50 hidden lg:block pointer-events-none"></div>
      <div className="absolute top-20 left-10 w-[1px] h-[600px] bg-edit-border hidden lg:block pointer-events-none"></div>

      {/* Gold Accent Lines */}
      <div className="absolute top-[40%] right-10 w-4 h-[1px] bg-edit-border hidden lg:block pointer-events-none z-0"></div>
      <div className="absolute top-[42%] right-10 w-2 h-[1px] bg-edit-border hidden lg:block pointer-events-none z-0"></div>

      {/* Navigation */}
      <nav className="relative z-50 flex justify-between items-center px-6 md:px-16 pt-10">
        <div className="text-xs tracking-[0.4em] font-sans font-bold text-edit-accent flex items-center gap-2">
          <Music className="w-4 h-4" />
          <span>ST. MARK CHURCH</span>
        </div>
        <div className="hidden md:flex gap-12 text-[11px] tracking-widest font-sans uppercase">
          <a href="#about" className="hover:text-edit-accent transition-colors">About</a>
          <a href="#join" className="hover:text-edit-accent transition-colors">Join Us</a>
          <a href="#info" className="hover:text-edit-accent transition-colors">Schedule</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col justify-center px-6 md:px-16 mt-16 lg:mt-0 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-7xl mx-auto w-full">
          
          {/* Vertical Title */}
          <div className="hidden lg:block col-span-1 h-full relative">
             <div className="absolute top-32 origin-top-left -rotate-90 -translate-x-4 text-[10px] tracking-[0.5em] uppercase font-sans text-edit-accent whitespace-nowrap">
              Established 1997 — Cathedral Choir
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="text-6xl md:text-7xl leading-[1.1] mb-8 italic tracking-tight font-light">
                Cecilia<br/>
                <span className="not-italic font-medium">Choir</span>
              </h1>
              <p className="font-sans text-sm leading-relaxed text-[#555] mb-10 lg:pr-10">
                안산 성마르코 성당 성가대는 찬양을 통해 하느님의 영광을 드러내고, 공동체 안에 기쁨과 평화를 전하는 고귀한 사명을 수행합니다. 세련된 선율과 깊은 울림으로 당신을 초대합니다.
              </p>
              <div className="flex items-center gap-6">
                <a href="#join" className="px-8 py-3 bg-[#1A1A1A] text-[#FDFCF9] text-xs font-sans tracking-widest uppercase hover:bg-[#333] transition-colors">
                  Apply Member
                </a>
                <a href="#info" className="text-xs italic border-b border-edit-border pb-1 hover:text-edit-accent transition-colors">
                  Check Schedule
                </a>
              </div>
            </motion.div>
          </div>

          {/* Image Display Area */}
          <div className="col-span-12 lg:col-span-6 relative mt-16 lg:mt-0">
             <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
              <div className="w-full aspect-[4/5] md:aspect-video lg:aspect-[4/5] bg-edit-light border border-edit-border p-4 relative overflow-hidden group max-w-md mx-auto lg:ml-auto lg:mr-0">
                <div className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center border border-dashed border-[#AAA]">
                  <img 
                    src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=2500&auto=format&fit=crop" 
                    alt="Cantate Domino Sheet Music" 
                    className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-40"
                  />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="text-edit-accent font-sans text-[10px] tracking-widest uppercase mb-2 block">Featured Archive</div>
                    <div className="w-16 h-[1px] bg-edit-accent mb-4"></div>
                    <div className="text-3xl md:text-4xl italic text-[#777]">Cantate Domino</div>
                  </div>
                  <div className="absolute bottom-8 left-8 text-left z-10">
                    <p className="text-xs font-sans font-bold uppercase tracking-widest text-[#444]">Ansan St. Mark</p>
                    <p className="text-[10px] font-sans text-[#777] mt-1">Sacred Choral Music</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 right-0 lg:-right-6 w-32 h-32 border border-edit-border opacity-30 hidden md:block pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-10 border-t border-edit-border/30 bg-edit-bg mt-10">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
            <motion.div {...fadeIn} className="md:col-span-5 flex flex-col">
               <div className="text-[10px] tracking-[0.2em] font-sans text-edit-accent uppercase mb-6 flex items-center gap-4">
                 <span className="w-8 h-[1px] bg-edit-border"></span>
                 Our Mission
               </div>
               <h3 className="text-4xl italic tracking-tight font-light leading-tight">두 배의 기도,<br/><span className="not-italic font-medium">하나된 찬미</span></h3>
            </motion.div>
            <motion.div {...fadeIn} className="md:col-span-7 space-y-6 text-[#555] font-sans text-sm leading-relaxed pt-2 md:pt-14">
              <p>
                <span className="text-base font-bold text-edit-text">"노래하는 것은 두 번 기도하는 것이다"</span> 라는 성 아우구스티노의 말씀처럼, 
                우리는 매 주일 모여 우리의 목소리를 하나로 모아 하느님께 봉헌합니다.
              </p>
              <p>
                나이와 직업, 배경은 모두 다르지만 성가라는 하나의 지향으로 모인 우리는 
                단순한 합창단을 넘어 서로를 위해 기도하고 기쁨과 슬픔을 나누는 
                아름다운 신앙 공동체입니다. 음악 전공자가 아니더라도, 찬미하고자 하는 
                열정만 있다면 누구나 함께할 수 있습니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recruitment Section */}
      <section id="join" className="py-24 border-t border-edit-border/30 bg-edit-light/40">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div {...fadeIn} className="grid md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-6 relative">
              <div className="text-[10px] tracking-[0.2em] font-sans text-edit-accent uppercase mb-6">Join The Choir</div>
              <h3 className="text-4xl font-light mb-8 leading-tight italic">
                새로운 단원을 <br />기다립니다
              </h3>
              <p className="text-[#555] font-sans text-sm leading-relaxed mb-10">
                안산 성마르코 성당 성가대에서 함께 찬미의 기쁨을 나눌 신입 단원을 상시 모집하고 있습니다.
                오디션에 대한 부담 없이 편안한 마음으로 문의해 주세요.
              </p>
              
              <ul className="space-y-6 font-sans text-xs text-[#444] border-t border-edit-border/50 pt-8">
                <li className="flex flex-col gap-1 pb-4">
                  <strong className="tracking-widest uppercase text-edit-accent">모집 파트</strong>
                  <span className="font-light">Soprano, Alto, Tenor, Bass 전 파트</span>
                </li>
                <li className="flex flex-col gap-1 pb-4">
                  <strong className="tracking-widest uppercase text-edit-accent">연습 시간</strong>
                  <span className="font-light">주일 교중미사 전후 및 별도 지정 평일</span>
                </li>
                <li className="flex flex-col gap-1 pb-4">
                  <strong className="tracking-widest uppercase text-edit-accent">자격 요건</strong>
                  <span className="font-light">본당 교적을 둔 신자 (성가에 관심있는 누구나)</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5 md:col-start-8 bg-edit-bg border border-edit-border p-8 relative">
              <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-edit-border bg-edit-bg translate-x-4 -translate-y-4"></div>
              <h4 className="text-xl italic mb-6">가입 문의</h4>
              <p className="font-sans text-xs text-[#555] leading-relaxed mb-8">
                아래 연락처로 문자나 전화를 주시면 친절하게 안내해 드리겠습니다.
              </p>
              <div className="space-y-6 font-sans">
                <div className="flex gap-4 items-start">
                  <Phone className="w-4 h-4 text-edit-accent mt-1" />
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-[#888] mb-1">성가대 단장</div>
                    <div className="text-sm">031-502-2124</div>
                  </div>
                </div>
                <div className="w-full h-[1px] border-b border-dashed border-[#DDD]"></div>
                <div className="flex gap-4 items-start">
                  <Mail className="w-4 h-4 text-edit-accent mt-1" />
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-[#888] mb-1">본당 사무실</div>
                    <div className="text-sm">031-502-2124</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Information Section */}
      <section id="info" className="py-24 border-t border-edit-border/30 bg-edit-bg relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div {...fadeIn} className="mb-16 flex items-center justify-between border-b border-edit-border pb-6">
            <h3 className="text-3xl italic font-light text-edit-text">본당 안내</h3>
            <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-edit-accent hidden sm:inline-block">Parish Information</span>
          </motion.div>

          <div className="grid md:grid-cols-12 gap-16 lg:gap-24">
            {/* Mass Times (Left Column) */}
            <motion.div {...fadeIn} className="md:col-span-7 pr-0 lg:pr-10 border-r-0 md:border-r border-edit-border/50">
              <div className="flex items-center gap-3 mb-10">
                <Clock className="w-5 h-5 text-edit-accent" />
                <h4 className="text-lg italic">미사 시간</h4>
              </div>
              
              <div className="space-y-12 font-sans text-sm">
                <div>
                  <h5 className="text-[10px] uppercase tracking-[0.2em] text-[#888] mb-6">평일 미사 (Weekday)</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex justify-between items-center border-b border-[#EEE] pb-2">
                       <span className="text-[#666]">월, 수, 금</span>
                       <span className="font-medium">10:00</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-[#EEE] pb-2">
                       <span className="text-[#666]">화, 목</span>
                       <span className="font-medium">19:30</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-[10px] uppercase tracking-[0.2em] text-[#888] mb-6">주일 미사 (Sunday)</h5>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-[#EEE] pb-3">
                      <div>
                        <span className="text-[#333] block">토요일</span>
                        <span className="text-[10px] text-[#888]">청년 미사</span>
                      </div>
                      <span className="font-medium">19:30</span>
                    </div>
                    <div className="flex justify-between items-center bg-edit-light/60 p-3 rounded-sm border border-edit-border/30">
                      <div>
                        <span className="text-edit-accent font-medium block">주일 교중미사</span>
                        <span className="text-[10px] text-edit-accent/70">성가대 봉사 미사</span>
                      </div>
                      <span className="font-bold text-edit-accent">10:00</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-[#EEE] pb-3 pt-2">
                      <div>
                        <span className="text-[#333] block">주일 오후</span>
                        <span className="text-[10px] text-[#888]">초, 중·고등부 미사</span>
                      </div>
                      <span className="font-medium">16:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Details (Right Column) */}
            <motion.div {...fadeIn} className="md:col-span-5 flex flex-col justify-start">
              <div className="mb-10">
                <div className="text-3xl italic mb-1">안산 성마르코 성당</div>
                <div className="text-edit-accent font-sans text-[10px] tracking-widest uppercase mb-8">st. Mark Church</div>
                
                <div className="space-y-6 font-sans text-xs text-[#555] leading-relaxed">
                  <div className="flex gap-4">
                    <MapPin className="w-4 h-4 text-edit-accent shrink-0 mt-0.5" />
                    <div>
                      경기도 안산시 상록구 일동로 6 <br />
                      <span className="text-[10px] text-[#999]">(우편번호 15357)</span>
                    </div>
                  </div>
                  <div className="w-full h-[1px] border-b border-dashed border-[#DDD]"></div>
                  <div className="flex gap-4">
                    <Phone className="w-4 h-4 text-edit-accent shrink-0" />
                    <div>
                      031-502-2124 <br/>
                      <span className="text-[#999]">Fax: 031-502-2279</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-edit-bg border border-edit-border/50 p-6 font-sans text-xs text-[#555] space-y-3">
                <div className="flex justify-between border-b border-dashed border-[#DDD] pb-2">
                  <span className="uppercase tracking-wider text-[10px] text-[#888]">주임신부</span>
                  <span className="font-medium text-[#222]">최재철 (대건안드레아)</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="uppercase tracking-wider text-[10px] text-[#888]">총회장</span>
                  <span className="font-medium text-[#222]">백주현 (스테파노)</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-edit-border bg-white/40">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-20 font-sans">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-edit-accent mb-2">Conductor</p>
              <p className="text-sm font-serif italic text-[#333]">Choir Director</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-edit-accent mb-2">Next Mass</p>
              <p className="text-sm text-[#333]">Sun 10:00 AM</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-edit-accent mb-2">Location</p>
              <p className="text-sm text-[#333]">6 Ildong-ro, Ansan-si, Gyeonggi-do, South Korea</p>
            </div>
          </div>
          <div className="text-[10px] font-sans text-edit-accent tracking-widest uppercase border-t border-edit-border pt-6 w-full md:border-none md:pt-0 md:w-auto md:text-right">
            &copy; {new Date().getFullYear()} ST. MARK CATHEDRAL CHOIR.<br className="hidden md:block" /> ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}

