import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import all images
import Image2 from '../assets/figma_images/Image2.png';
import Img1f0d from '../assets/figma_images/1f0d0d0aa89f3d15049f94a3416737231.png';
import Rectangle566 from '../assets/figma_images/Rectangle566.png';
import Rectangle566_1 from '../assets/figma_images/Rectangle566(1).png';
import Rectangle566_2 from '../assets/figma_images/Rectangle566(2).png';
import Rectangle846 from '../assets/figma_images/Rectangle846.png';
import Rectangle847 from '../assets/figma_images/Rectangle847.png';
import Image2_1 from '../assets/figma_images/Image2(1).png';
import Modules1 from '../assets/figma_images/Modules1.png';
import Modules1_1 from '../assets/figma_images/Modules1(1).png';
import Modules1_2 from '../assets/figma_images/Modules1(2).png';
import Instock11 from '../assets/figma_images/Instock11.png';
import Instock11_1 from '../assets/figma_images/Instock11(1).png';
import Instock11_2 from '../assets/figma_images/Instock11(2).png';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div 
      className="min-w-screen min-h-screen overflow-hidden font-inter"
      style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.91) 31.74%, rgba(4,98,192,0.91) 100%)' }}
    >
      
      {/* 1. Navbar */}
      <nav 
        className="w-full h-[120px] flex flex-wrap items-center justify-between px-8 md:px-12 relative z-50 shadow-sm"
        style={{ background: 'linear-gradient(90deg, rgba(4,98,192,0.91) 0%, rgba(255,255,255,0.91) 75.49%)' }}
      >
        <div className="flex items-center gap-4">
          <div className="w-[100px] h-[100px] flex items-center justify-center bg-white rounded-full p-2">
             <img src={Image2} className="w-full h-full object-contain" alt="logo" />
          </div>
          <span className="text-3xl md:text-4xl font-bold text-white drop-shadow-md tracking-wide">HybridLMS</span>
        </div>
        
        {/* Search */}
        <div className="flex-1 max-w-[500px] mx-8 hidden md:block">
          <div className="relative flex items-center bg-white rounded-xl border border-gray-200 h-[50px] px-4 shadow-md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-3">
              <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 12.7543 18.1045 14.9163 16.5104 16.5104C14.9163 18.1045 12.7543 19 10.5 19C8.24566 19 6.08365 18.1045 4.48959 16.5104C2.89553 14.9163 2 12.7543 2 10.5C2 8.24566 2.89553 6.08365 4.48959 4.48959C6.08365 2.89553 8.24566 2 10.5 2C12.7543 2 14.9163 2.89553 16.5104 4.48959C18.1045 6.08365 19 8.24566 19 10.5V10.5Z" stroke="#9E9E9E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <input type="text" placeholder="Cari Kursus......" className="flex-1 outline-none text-gray-500 font-montserrat text-sm font-medium bg-transparent" />
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={() => navigate('/login')} className="px-8 py-3 rounded-xl bg-[#1b62b7] text-white text-xl font-medium hover:bg-blue-800 transition">
            Sign in
          </button>
          <button onClick={() => navigate('/register')} className="px-8 py-3 rounded-xl bg-[#624DE3] text-white text-xl font-medium hover:bg-purple-700 transition">
            Sign up
          </button>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="w-full relative min-h-[700px] flex items-center justify-between px-8 md:px-16 overflow-hidden pb-12">
        <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: `url(${Rectangle846})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 flex justify-between items-center mt-10">
          
          {/* Left Column */}
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-2 border border-[#83b0e3] bg-[rgba(131,176,227,0.3)] text-[#1b5087] rounded-lg mb-6 font-semibold text-xl shadow-sm">
              Platform Edukasi #1 Indonesia
            </div>
            
            <h1 className="text-6xl md:text-[80px] font-bold leading-[1.1] mb-6 text-[#5c74e2]">
              Kuasai Full <br/> Stack Web <br/> Development.
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed font-medium">
              Raih karir impianmu dengan belajar dari ribuan kursus<br/> berkualitas. Mulai dari dasar hingga mahir, semua ada di<br/> sini.
            </p>
            
            <div className="relative flex items-center bg-white rounded-lg border border-[#9E9E9E] w-full max-w-[700px] h-[60px] px-4 mb-6 shadow-md">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-3">
                <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 12.7543 18.1045 14.9163 16.5104 16.5104C14.9163 18.1045 12.7543 19 10.5 19C8.24566 19 6.08365 18.1045 4.48959 16.5104C2.89553 14.9163 2 12.7543 2 10.5C2 8.24566 2.89553 6.08365 4.48959 4.48959C6.08365 2.89553 8.24566 2 10.5 2C12.7543 2 14.9163 2.89553 16.5104 4.48959C18.1045 6.08365 19 8.24566 19 10.5V10.5Z" stroke="#9E9E9E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <input type="text" placeholder="Cari Kursus......" className="flex-1 outline-none text-[#9E9E9E] font-montserrat text-lg font-medium bg-transparent" />
              <button className="w-[120px] h-[40px] rounded-[10px] bg-[#759ad7] text-white font-inter text-[15px] font-semibold hover:bg-blue-600 transition">
                Cari Kursus
              </button>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-[rgba(0,0,0,0.51)] font-inter text-2xl font-bold">Popular:</span>
              <div className="flex gap-4">
                <span className="rounded-[20px] bg-[#89b3e1] px-5 py-2 text-white font-semibold">HTML & CSS</span>
                <span className="rounded-[20px] bg-[#89b3e1] px-5 py-2 text-white font-semibold">JavaScript</span>
                <span className="rounded-[20px] bg-[#89b3e1] px-5 py-2 text-white font-semibold">Node JS</span>
              </div>
            </div>
          </div>

          {/* Right Column (Floating Stats) */}
          <div className="relative hidden lg:block w-[450px] h-[550px]">
             {/* 3.2K+ Kursus Box */}
             <div 
               className="absolute top-10 right-20 border border-[#7caadd] rounded-xl p-6 px-10 shadow-xl backdrop-blur-sm text-center"
               style={{ background: 'linear-gradient(180deg, rgba(152,192,226,0.5) 0%, rgba(135,178,214,0.6) 100%)' }}
             >
                <div className="text-[40px] font-black text-[#0c3666] mb-1">3.2K+</div>
                <div className="text-[#0c3666] font-bold text-2xl">Kursus</div>
             </div>
             
             {/* 100+ Pelajar Box */}
             <div 
               className="absolute top-80 right-0 border border-[#7caadd] rounded-xl p-6 px-10 shadow-xl backdrop-blur-sm text-center"
               style={{ background: 'linear-gradient(180deg, rgba(168,206,236,0.5) 0%, rgba(155,195,227,0.6) 100%)' }}
             >
                <div className="text-[36px] font-black text-[#0c3666] mb-1">100+</div>
                <div className="text-[#0c3666] font-bold text-2xl">Pelajar</div>
             </div>
          </div>

        </div>
      </section>

      {/* 2.5 Pengajar Section */}
      <section 
        className="w-full py-16 px-8 border-y-[6px] border-[#072456] shadow-[inset_0px_10px_20px_rgba(0,0,0,0.3)] mt-8 relative z-20"
        style={{ background: 'linear-gradient(180deg, #004ab4 0%, #000049 100%)' }}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-4xl md:text-5xl font-bold text-[#8ca3d2] mb-16 drop-shadow-md">Pengajar Dari Institusi Ternama</h2>
          <div className="flex flex-wrap justify-around items-center px-4 md:px-12 gap-12">
            {/* UI Placeholder */}
            <div className="text-[#ffce00] font-bold text-2xl tracking-widest flex flex-col items-center drop-shadow-lg">
              <div className="w-28 h-28 bg-transparent rounded-full flex items-center justify-center mb-3 border-[6px] border-[#ffce00]">
                <span className="text-[#ffce00] text-5xl">UI</span>
              </div>
              <span className="text-base text-center leading-tight text-[#ffce00]">UNIVERSITAS<br/>INDONESIA</span>
            </div>
            {/* ITB Placeholder */}
            <div className="text-white font-bold text-2xl flex flex-col items-center drop-shadow-lg">
              <div className="w-28 h-28 bg-[#0d4080] rounded-full flex items-center justify-center mb-3 border-[6px] border-[#3b82f6]">
                <span className="text-white text-4xl">ITB</span>
              </div>
              <span className="text-base text-center leading-tight text-white">INSTITUT TEKNOLOGI<br/>BANDUNG</span>
            </div>
            {/* UGM Placeholder */}
            <div className="text-[#e2b95c] font-bold text-2xl flex flex-col items-center drop-shadow-lg">
              <div className="w-28 h-28 bg-transparent rounded-full flex items-center justify-center mb-3 border-[6px] border-[#e2b95c]">
                <span className="text-[#e2b95c] text-4xl">UGM</span>
              </div>
              <span className="text-base text-center leading-tight text-[#e2b95c]">UNIVERSITAS GADJAH<br/>MADA</span>
            </div>
            {/* BINUS Placeholder */}
            <div className="bg-white rounded-lg px-8 py-5 flex items-center justify-center border-l-[8px] border-red-500 shadow-xl">
               <span className="text-[#10243e] font-black text-5xl tracking-tighter">BINUS</span>
               <span className="text-[#00b0e5] font-black text-2xl uppercase ml-1 relative top-1">University</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Kursus Populer Section */}
      <section className="w-full relative py-16 px-8 md:px-16 z-20">
        <div className="max-w-6xl mx-auto flex flex-col">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-0.5 bg-blue-800"></div>
            <h3 className="text-blue-900 font-bold text-3xl font-inter">Kursus Populer</h3>
            <div className="w-16 h-0.5 bg-blue-800"></div>
          </div>
          <h2 className="text-[40px] font-bold text-[#454fcc] font-inter mb-1">Pilih Kursus Terbaik Untukmu</h2>
          <p className="text-xl text-gray-700 font-medium font-inter mb-12">Tersedia kursus individu dan paket bundling dengan harga lebih hemat</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl">
            {/* Package 1 */}
            <div className="rounded-[10px] bg-[#1e4d7b] border-[3px] border-[#377cc6] w-full p-8 shadow-xl relative overflow-visible transform transition hover:-translate-y-2">
               <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#c6e5ff] text-[#0d345e] px-4 py-1 rounded-full text-xs font-bold border border-[#a6d5fa]">
                 Paling Populer
               </div>
               <h3 className="text-white text-3xl font-bold mb-1">Web Dev Full Path</h3>
               <p className="text-blue-200 text-lg mb-6">5 kursus lengkap</p>
               
               <div className="flex flex-wrap gap-2 mb-6">
                 <span className="bg-white/40 text-white px-4 py-1.5 rounded-full text-sm font-medium">HTML</span>
                 <span className="bg-white/40 text-white px-4 py-1.5 rounded-full text-sm font-medium">CSS</span>
                 <span className="bg-white/40 text-white px-4 py-1.5 rounded-full text-sm font-medium">Java Script</span>
                 <span className="bg-white/40 text-white px-4 py-1.5 rounded-full text-sm font-medium">React</span>
                 <span className="bg-white/40 text-white px-4 py-1.5 rounded-full text-sm font-medium">Node JS</span>
               </div>
               
               <ul className="text-white space-y-3 mb-10 text-sm">
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Akses selamanya ke semua kursus</li>
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Sertifikat resmi per kursus</li>
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Komunitas eksklusif</li>
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> 1-on-1 mentoring session</li>
               </ul>
               
               <div className="border-t border-white/20 pt-6 mt-auto">
                 <div className="flex items-end gap-3 mb-4">
                   <span className="text-white text-3xl font-bold">Rp 999.000</span>
                   <span className="text-gray-400 line-through text-lg">Rp 1.299.000</span>
                 </div>
                 <button 
                   className="w-full text-white font-bold py-3 rounded-lg shadow-lg hover:brightness-110 transition"
                   style={{ background: 'linear-gradient(180deg, #3b82f6 0%, #1e3a8a 100%)' }}
                 >
                   Beli Paket
                 </button>
               </div>
            </div>

            {/* Package 2 */}
            <div className="rounded-[10px] bg-[#1b3d5c] border-[3px] border-[#294d6e] w-full p-8 shadow-xl relative overflow-visible transform transition hover:-translate-y-2">
               <h3 className="text-white text-3xl font-bold mb-1">Front-End Specialist</h3>
               <p className="text-blue-200 text-lg mb-6">4 kursus lengkap</p>
               
               <div className="flex flex-wrap gap-2 mb-6">
                 <span className="bg-white/30 text-white px-4 py-1.5 rounded-full text-sm font-medium">HTML</span>
                 <span className="bg-white/30 text-white px-4 py-1.5 rounded-full text-sm font-medium">CSS</span>
                 <span className="bg-white/30 text-white px-4 py-1.5 rounded-full text-sm font-medium">Java Script</span>
                 <span className="bg-white/30 text-white px-4 py-1.5 rounded-full text-sm font-medium">React</span>
               </div>
               
               <ul className="text-white space-y-3 mb-10 text-sm">
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-[#8a5ae0]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Akses selamanya ke semua kursus</li>
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-[#8a5ae0]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Sertifikat resmi per kursus</li>
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-[#8a5ae0]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Project portfolio</li>
                 <li className="flex items-center gap-2"><svg className="w-4 h-4 text-[#8a5ae0]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Code review</li>
               </ul>
               
               <div className="border-t border-white/10 pt-6 mt-auto">
                 <div className="flex items-end gap-3 mb-4">
                   <span className="text-white text-3xl font-bold">Rp 699.000</span>
                   <span className="text-gray-400 line-through text-lg">Rp 899.000</span>
                 </div>
                 <button className="w-full bg-[#9e9e9e] text-white font-bold py-3 rounded-lg shadow-lg hover:brightness-110 transition cursor-not-allowed">
                   Beli Paket
                 </button>
               </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Learning Path Section */}
      <section className="w-full relative px-8 py-16 md:px-16 lg:px-24">
         <div className="bg-[#0b1016] w-full rounded-2xl p-12 border border-[#1b2531] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full"></div>
            
            <div className="flex justify-center items-center gap-4 mb-2 relative z-10">
              <div className="w-16 h-0.5 bg-gray-500"></div>
              <h3 className="text-[#a1afdb] font-bold text-3xl font-inter">Learning Path</h3>
              <div className="w-16 h-0.5 bg-gray-500"></div>
            </div>
            
            <h2 className="text-center text-[40px] font-bold text-white font-inter mb-10 relative z-10">Pilih Jalur Belajar Yang Tepat Untukmu</h2>
            
            <div className="flex flex-wrap justify-between items-center bg-[#174668] rounded-xl p-4 mb-12 shadow-lg max-w-6xl mx-auto relative z-10 border border-[#21618e]">
               <div className="text-white font-bold px-4">Web Dev Path:</div>
               <div className="flex flex-wrap gap-6 text-white font-semibold text-sm">
                 <div className="flex items-center gap-2"><span className="text-green-400">⚡</span> HTML & CSS</div>
                 <div className="flex items-center gap-2"><span className="text-yellow-400">⚡</span> JavaScript</div>
                 <div className="flex items-center gap-2"><span className="text-blue-400">⚡</span> React JS</div>
                 <div className="flex items-center gap-2"><span className="text-green-500">⚡</span> Node.js & API</div>
                 <div className="flex items-center gap-2"><span className="text-yellow-500">🏆</span> Full Stack Project</div>
               </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto relative z-10">
              {/* Course 1 */}
              <div className="rounded-[10px] bg-[#FFF] w-full overflow-hidden shadow-lg flex flex-col">
                <div className="relative h-56 w-full">
                  <img src={Rectangle566} className="w-full h-full object-cover" alt="course 1" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="rounded-[20px] bg-[rgba(168,235,200,0.88)] border border-[rgba(26,177,95,0.05)] px-3 py-1 text-[#1AB15F] font-inter text-xs md:text-[13px] font-semibold flex items-center gap-1 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1AB15F]"></span> Beginner
                    </span>
                    <span className="rounded-[20px] bg-[rgba(158,158,158,0.85)] border border-[rgba(0,0,0,0.27)] px-3 py-1 text-white font-inter text-xs md:text-[13px] backdrop-blur-sm shadow-sm">
                      WD-02
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white font-inter text-xs md:text-sm font-medium drop-shadow-md bg-black/40 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                     🕒 1 Feb - 28 Feb 2025
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-[#000] font-inter text-2xl font-bold mb-2">JavaScript Dasar</h4>
                  <p className="text-[rgba(0,0,0,0.64)] font-inter text-lg font-medium mb-4 line-clamp-2">Variabel, tipe data, fungsi, objek, DOM manipulation, event handling, dan ES6+ modern syntax.</p>
                  
                  <div className="flex justify-between items-center mb-4 text-[rgba(0,0,0,0.58)] font-inter text-[15px] font-medium">
                    <div className="flex gap-4">
                      <div className="flex items-center gap-2">
                        <img src={Modules1} className="w-5 h-5" alt="icon" /> 14 Modul
                      </div>
                      <div className="flex items-center gap-2">
                        <img src={Instock11} className="w-5 h-5 opacity-50" alt="icon" /> 30 Siswa
                      </div>
                    </div>
                    <div className="text-[#1AB15F] font-bold">Active</div>
                  </div>
                  
                  <div className="rounded-[10px] bg-[#f0f0f0] w-full py-2 px-4 text-[rgba(0,0,0,0.82)] font-inter text-sm mb-6 flex items-center gap-2">
                     <span className="text-yellow-500">💡</span> <span>Lulus WD-01 (HTML & CSS Dasar)</span>
                  </div>

                  <hr className="border-[rgba(0,0,0,0.1)] mb-4" />
                  
                  <div className="flex justify-between items-end mt-auto gap-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#165593] flex items-center justify-center text-white font-medium shadow-inner">AS</div>
                        <div>
                          <p className="text-[#000] font-inter text-xs font-semibold opacity-50">Pengajar</p>
                          <p className="text-[#000] font-inter text-sm font-bold">Dr. Ahmad Subarjo</p>
                        </div>
                     </div>
                     <div className="text-right flex flex-col justify-end items-end">
                       <p className="text-[#1b5bd1] font-anonymousPro text-lg font-bold mb-2">Rp 299.000</p>
                       <button className="rounded-[10px] bg-[#165697] px-6 py-2 text-white font-inter text-sm font-semibold flex items-center gap-2 hover:bg-blue-800 transition shadow-md">
                         Enroll <span className="ml-1">→</span>
                       </button>
                     </div>
                  </div>
                </div>
              </div>

              {/* Course 2 */}
              <div className="rounded-[10px] bg-[#FFF] w-full overflow-hidden shadow-lg flex flex-col">
                <div className="relative h-56 w-full">
                  <img src={Rectangle566_1} className="w-full h-full object-cover" alt="course 2" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="rounded-[20px] bg-[rgba(246,183,124,0.88)] border border-[rgba(245,133,26,0.05)] px-3 py-1 text-[#F5851A] font-inter text-xs md:text-[13px] font-semibold flex items-center gap-1 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5851A]"></span> Intermediate
                    </span>
                    <span className="rounded-[20px] bg-[rgba(158,158,158,0.85)] border border-[rgba(0,0,0,0.27)] px-3 py-1 text-white font-inter text-xs md:text-[13px] backdrop-blur-sm shadow-sm">
                      WD-04
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 text-white font-inter text-xs font-medium bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                     Segera
                  </div>
                  <div className="absolute bottom-4 left-4 text-white font-inter text-xs md:text-sm font-medium drop-shadow-md bg-black/40 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                     Segera Di Buka
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-[#000] font-inter text-2xl font-bold mb-2">Node.js & API Dev</h4>
                  <p className="text-[rgba(0,0,0,0.64)] font-inter text-lg font-medium mb-4 line-clamp-2">Backend dengan Node.js, Express, REST API, MongoDB, autentikasi JWT, dan deployment.</p>
                  
                  <div className="flex gap-4 mb-4 text-[rgba(0,0,0,0.58)] font-inter text-[15px] font-medium">
                    <div className="flex items-center gap-2">
                      <img src={Modules1_1} className="w-5 h-5" alt="icon" /> 0
                    </div>
                    <div className="flex items-center gap-2">
                      <img src={Instock11_1} className="w-5 h-5 opacity-50" alt="icon" /> 0
                    </div>
                  </div>
                  
                  <div className="rounded-[10px] bg-[#f0f0f0] w-full py-2 px-4 text-[rgba(0,0,0,0.82)] font-inter text-sm mb-6 flex items-center gap-2">
                     <span className="text-yellow-500">💡</span> <span>Lulus WD-03</span>
                  </div>

                  <hr className="border-[rgba(0,0,0,0.1)] mb-4" />
                  
                  <div className="flex justify-between items-end mt-auto gap-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#165593] flex items-center justify-center text-white font-medium shadow-inner">AS</div>
                        <div>
                          <p className="text-[#000] font-inter text-xs font-semibold opacity-50">Pengajar</p>
                          <p className="text-[#000] font-inter text-sm font-bold">Dr. Ahmad Subarjo</p>
                        </div>
                     </div>
                     <div className="text-right flex flex-col justify-end items-end">
                       <p className="text-[#FF2D31] font-anonymousPro text-lg font-bold mb-2">Rp 499.000</p>
                       <button className="rounded-[10px] bg-[#9E9E9E] px-6 py-2 text-white font-inter text-sm font-semibold flex items-center gap-2 cursor-not-allowed shadow-md">
                         Terkunci
                       </button>
                     </div>
                  </div>
                </div>
              </div>
              
              {/* Course 3 */}
              <div className="rounded-[10px] bg-[#FFF] w-full overflow-hidden shadow-lg flex flex-col">
                <div className="relative h-56 w-full">
                  <img src={Rectangle566_2} className="w-full h-full object-cover" alt="course 3" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="rounded-[20px] bg-[rgba(183,156,157,0.88)] border border-[rgba(255,45,49,0.05)] px-3 py-1 text-[#9A0B0E] font-inter text-xs md:text-[13px] font-semibold flex items-center gap-1 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9A0B0E]"></span> Advanced
                    </span>
                    <span className="rounded-[20px] bg-[rgba(158,158,158,0.85)] border border-[rgba(0,0,0,0.27)] px-3 py-1 text-white font-inter text-xs md:text-[13px] backdrop-blur-sm shadow-sm">
                      WD-06
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white font-inter text-xs md:text-sm font-medium drop-shadow-md bg-black/40 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                     Segera Di Buka
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-[#000] font-inter text-2xl font-bold mb-2">Full Stack Capstone</h4>
                  <p className="text-[rgba(0,0,0,0.64)] font-inter text-lg font-medium mb-6 line-clamp-2">Bangun aplikasi full stack dari nol sebagai proyek capstone akhir Web Development Program.</p>
                  
                  <div className="flex gap-4 mb-4 text-[rgba(0,0,0,0.58)] font-inter text-[15px] font-medium">
                    <div className="flex items-center gap-2">
                      <img src={Modules1_2} className="w-5 h-5" alt="icon" /> 0
                    </div>
                    <div className="flex items-center gap-2">
                      <img src={Instock11_2} className="w-5 h-5 opacity-50" alt="icon" /> 0
                    </div>
                  </div>
                  
                  <div className="rounded-[10px] bg-[#f0f0f0] w-full py-2 px-4 text-[rgba(0,0,0,0.82)] font-inter text-sm mb-6 flex items-center gap-2">
                     <span className="text-yellow-500">💡</span> <span>Syarat: Lulus semua WD-01 + WD-02 + WD-03 + WD-04</span>
                  </div>

                  <hr className="border-[rgba(0,0,0,0.1)] mb-4" />
                  
                  <div className="flex justify-between items-end mt-auto gap-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#165593] flex items-center justify-center text-white font-medium shadow-inner">AS</div>
                        <div>
                          <p className="text-[#000] font-inter text-xs font-semibold opacity-50">Pengajar</p>
                          <p className="text-[#000] font-inter text-sm font-bold">Dr. Ahmad Subarjo</p>
                        </div>
                     </div>
                     <div className="text-right flex flex-col justify-end items-end">
                       <p className="text-[#FF2D31] font-anonymousPro text-lg font-bold mb-2">Rp 799.000</p>
                       <button className="rounded-[10px] bg-[#9E9E9E] px-6 py-2 text-white font-inter text-sm font-semibold flex items-center gap-2 cursor-not-allowed shadow-md">
                         Terkunci
                       </button>
                     </div>
                  </div>
                </div>
              </div>

              {/* Course 4 (Duplicated per request) */}
              <div className="rounded-[10px] bg-[#FFF] w-full overflow-hidden shadow-lg flex flex-col">
                <div className="relative h-56 w-full">
                  <img src={Rectangle566_2} className="w-full h-full object-cover" alt="course 4" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="rounded-[20px] bg-[rgba(183,156,157,0.88)] border border-[rgba(255,45,49,0.05)] px-3 py-1 text-[#9A0B0E] font-inter text-xs md:text-[13px] font-semibold flex items-center gap-1 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9A0B0E]"></span> Advanced
                    </span>
                    <span className="rounded-[20px] bg-[rgba(158,158,158,0.85)] border border-[rgba(0,0,0,0.27)] px-3 py-1 text-white font-inter text-xs md:text-[13px] backdrop-blur-sm shadow-sm">
                      WD-06
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white font-inter text-xs md:text-sm font-medium drop-shadow-md bg-black/40 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                     Segera Di Buka
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-[#000] font-inter text-2xl font-bold mb-2">Full Stack Capstone</h4>
                  <p className="text-[rgba(0,0,0,0.64)] font-inter text-lg font-medium mb-6 line-clamp-2">Bangun aplikasi full stack dari nol sebagai proyek capstone akhir Web Development Program.</p>
                  
                  <div className="flex gap-4 mb-4 text-[rgba(0,0,0,0.58)] font-inter text-[15px] font-medium">
                    <div className="flex items-center gap-2">
                      <img src={Modules1_2} className="w-5 h-5" alt="icon" /> 0
                    </div>
                    <div className="flex items-center gap-2">
                      <img src={Instock11_2} className="w-5 h-5 opacity-50" alt="icon" /> 0
                    </div>
                  </div>
                  
                  <div className="rounded-[10px] bg-[#f0f0f0] w-full py-2 px-4 text-[rgba(0,0,0,0.82)] font-inter text-sm mb-6 flex items-center gap-2">
                     <span className="text-yellow-500">💡</span> <span>Syarat: Lulus semua WD-01 + WD-02 + WD-03 + WD-04</span>
                  </div>

                  <hr className="border-[rgba(0,0,0,0.1)] mb-4" />
                  
                  <div className="flex justify-between items-end mt-auto gap-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#165593] flex items-center justify-center text-white font-medium shadow-inner">AS</div>
                        <div>
                          <p className="text-[#000] font-inter text-xs font-semibold opacity-50">Pengajar</p>
                          <p className="text-[#000] font-inter text-sm font-bold">Dr. Ahmad Subarjo</p>
                        </div>
                     </div>
                     <div className="text-right flex flex-col justify-end items-end">
                       <p className="text-[#FF2D31] font-anonymousPro text-lg font-bold mb-2">Rp 799.000</p>
                       <button className="rounded-[10px] bg-[#9E9E9E] px-6 py-2 text-white font-inter text-sm font-semibold flex items-center gap-2 cursor-not-allowed shadow-md">
                         Terkunci
                       </button>
                     </div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="w-full relative py-20 md:py-24">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${Rectangle847})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center">
          <div 
            className="rounded-[20px] w-full h-[400px] md:h-[450px] flex flex-col items-center justify-center relative overflow-hidden shadow-2xl py-16 md:py-0"
            style={{ background: 'linear-gradient(180deg, rgba(4,98,192,0.91) 0%, rgba(255,255,255,0.91) 99.99%, rgba(98,77,227,0.91) 100%)' }}
          >
            
            {/* Background decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
              <div className="rounded-full bg-[#D9D9D9] w-full h-full absolute top-0 left-0"></div>
              <img src={Image2_1} className="w-[95%] h-full absolute left-[5%] top-0 object-contain" alt="decorative" />
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 mt-12 md:mt-16">
               <button onClick={() => navigate('/register')} className="rounded-[20px] bg-[rgba(4,98,192,0.91)] px-8 md:px-12 py-4 md:py-5 text-[#FFF] font-inter text-xl md:text-3xl font-bold hover:bg-blue-800 transition shadow-lg w-full md:w-auto text-center">
                 Daftar Gratis
               </button>
               <button onClick={() => navigate('/login')} className="rounded-[20px] bg-[#624DE3] px-8 md:px-12 py-4 md:py-5 text-[#FFF] font-inter text-xl md:text-3xl font-bold hover:bg-purple-700 transition shadow-lg w-full md:w-auto text-center">
                 Lihat Semua kursus
               </button>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
