import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  HiOutlineClock, 
  HiOutlineBookOpen, 
  HiOutlineUsers, 
  HiOutlineArrowRight, 
  HiOutlineInformationCircle,
  HiOutlineTag,
  HiOutlineTrash,
  HiOutlineClipboardDocumentList
} from 'react-icons/hi2';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const KursusTersedia: React.FC = () => {
  const navigate = useNavigate();
  const activePath = 'Web Development';

  const [activeFilter, setActiveFilter] = useState<'Semua' | 'Free' | 'Berbayar' | 'Course map' | 'Referall'>('Semua');
  const [courseMapMode, setCourseMapMode] = useState<'Individual learn' | 'Paket Learn'>('Individual learn');
  const [selectedRoadmapPackage, setSelectedRoadmapPackage] = useState('Web Dev Full Path');
  const [enrollModalItem, setEnrollModalItem] = useState<{ title: string, price: string } | null>(null);
  const [activeReferralTab, setActiveReferralTab] = useState<'Riwayat Referral' | 'Riwayat Pembayaran'>('Riwayat Referral');

  // Hardcoded static courses matching Figma design
  const staticCourses = [
    {
      id: 'wd-01',
      kode: 'WD-01',
      nama: 'HTML & CSS Dasar',
      level: 'Beginner',
      deskripsi: 'Pelajari dasar HTML, CSS, Flexbox, Grid, dan cara membangun halaman web responsif.',
      jumlahPertemuan: 14,
      siswa: 30,
      warna: 'Gratis',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: true,
      progress: 65,
      isLocked: false,
      isSegera: false,
      prereqText: ''
    },
    {
      id: 'wd-02',
      kode: 'WD-02',
      nama: 'JavaScript Dasar',
      level: 'Beginner',
      deskripsi: 'Variabel, tipe data, fungsi, objek, DOM manipulation, event handling, dan ES6+ modern syntax.',
      jumlahPertemuan: 14,
      siswa: 30,
      warna: 'Rp 299.000',
      image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: true,
      progress: 0,
      isLocked: false,
      isSegera: false,
      prereqText: 'Lulus WD-01 (HTML & CSS Dasar)'
    },
    {
      id: 'wd-03',
      kode: 'WD-03',
      nama: 'React JS',
      level: 'Intermediate',
      deskripsi: 'Bangun UI modern dengan React: hooks, state management, routing, API integration, dan best practices.',
      jumlahPertemuan: 12,
      siswa: 30,
      warna: 'Rp 499.000',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: false,
      progress: 0,
      isLocked: false,
      isSegera: false,
      prereqText: 'Lulus WD-01 + WD-02'
    },
    {
      id: 'wd-04',
      kode: 'WD-04',
      nama: 'Node.js & API Dev',
      level: 'Intermediate',
      deskripsi: 'Backend dengan Node.js, Express, REST API, MongoDB, autentikasi JWT, dan deployment.',
      jumlahPertemuan: 0,
      siswa: 0,
      warna: 'Rp 499.000',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: false,
      progress: 0,
      isLocked: true,
      isSegera: true,
      prereqText: 'Lulus WD-03'
    },
    {
      id: 'wd-05',
      kode: 'WD-05',
      nama: 'Database & ORM',
      level: 'Intermediate',
      deskripsi: 'Variabel, tipe data, fungsi, objek, DOM manipulation, event handling, dan ES6+ modern syntax.',
      jumlahPertemuan: 0,
      siswa: 0,
      warna: 'Rp 499.000',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: false,
      progress: 0,
      isLocked: true,
      isSegera: true,
      prereqText: 'Lulus WD-04'
    },
    {
      id: 'wd-04b',
      kode: 'WD-04',
      nama: 'React JS(Lanjutan)',
      level: 'Intermediate',
      deskripsi: 'State management tingkat lanjut, Next.js, performa, dan arsitektur.',
      jumlahPertemuan: 14,
      siswa: 248,
      warna: 'Rp 499.000',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: false,
      progress: 0,
      isLocked: true,
      isSegera: false,
      prereqText: 'Lulus WD-03'
    },
    {
      id: 'wd-07',
      kode: 'WD-07',
      nama: 'Express JS',
      level: 'Intermediate',
      deskripsi: 'Membangun REST API backend dengan Express JS dan middleware.',
      jumlahPertemuan: 14,
      siswa: 248,
      warna: 'Rp 499.000',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: false,
      progress: 0,
      isLocked: true,
      isSegera: false,
      prereqText: 'Lulus Node.js'
    },
    {
      id: 'wd-08',
      kode: 'WD-08',
      nama: 'MongoDB',
      level: 'Intermediate',
      deskripsi: 'Mendesain arsitektur database NoSQL dan query dengan MongoDB.',
      jumlahPertemuan: 14,
      siswa: 248,
      warna: 'Rp 499.000',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: false,
      progress: 0,
      isLocked: true,
      isSegera: false,
      prereqText: 'Lulus Express JS'
    },
    {
      id: 'wd-06',
      kode: 'WD-06',
      nama: 'Full Stack Project',
      level: 'Advanced',
      deskripsi: 'Membangun aplikasi full-stack berskala produksi dengan studi kasus dunia nyata.',
      jumlahPertemuan: 0,
      siswa: 0,
      warna: 'Rp 799.000',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
      pengajar: 'Dr. Ahmad Subarjo',
      isRegistered: false,
      progress: 0,
      isLocked: true,
      isSegera: true,
      prereqText: 'Syarat: Lulus semua WD-01 + WD-02 + WD-03 + WD-04'
    }
  ];

  const getCustomBadgeInfo = (level: string) => {
    const lvl = (level || '').toLowerCase();
    if (lvl === 'beginner') {
      return { 
        bg: 'bg-[#bce0ff]', 
        text: 'text-[#1d6bba]', 
        dot: 'bg-[#2978c7]'
      };
    }
    if (lvl === 'intermediate') {
      return { 
        bg: 'bg-[#ffe4c2]', 
        text: 'text-[#cc7c1b]', 
        dot: 'bg-[#de871d]'
      };
    }
    return { // Advanced
      bg: 'bg-[#ffcdd2]', 
      text: 'text-[#b71c1c]', 
      dot: 'bg-[#c62828]'
    };
  };

  const renderCourseCard = (course: any) => {
    const badgeStyle = getCustomBadgeInfo(course.level);

    let priceColor = 'text-[#1b5bd1]'; // default blue
    if (course.warna === 'Gratis') priceColor = 'text-[#1AB15F]'; // green
    if (course.level.toLowerCase() === 'intermediate' || course.level.toLowerCase() === 'advanced') {
      priceColor = 'text-[#e53e3e]'; // red
    }

    return (
      <Card 
        key={course.id}
        className={`rounded-xl border border-gray-200 bg-white overflow-hidden flex flex-col relative w-full ${course.isLocked ? 'bg-gray-50' : ''} cursor-pointer hover:shadow-md transition`}
        onClick={() => {
          if (!course.isLocked) {
            if (!course.isRegistered && course.warna !== 'Gratis') {
              setEnrollModalItem({ title: course.nama, price: course.warna });
            } else {
              navigate(`/user/detail-kursus?title=${encodeURIComponent(course.nama)}`);
            }
          }
        }}
      >
        {/* Top Image Cover */}
        <div className="h-[180px] relative overflow-hidden shrink-0">
          <img 
            src={course.image}
            alt={course.nama}
            className={`w-full h-full object-cover ${course.isSegera ? 'opacity-40 grayscale-[20%]' : ''}`}
          />
          
          {/* Top Left Badges */}
          <div className="absolute top-3 left-3 flex gap-1.5 items-center">
            <Badge className={`${badgeStyle.bg} ${badgeStyle.text} hover:${badgeStyle.bg} border-none font-bold text-[11px] px-2.5 py-0.5 rounded-full shadow-sm`}>
              <span className={`w-1.5 h-1.5 rounded-full ${badgeStyle.dot} inline-block mr-1.5`}></span>
              {course.level}
            </Badge>
            <Badge className="bg-gray-400/80 hover:bg-gray-400/80 text-white border-none font-medium text-[11px] px-2.5 py-0.5 rounded-full shadow-sm">
              {course.kode}
            </Badge>
          </div>

          {/* Special status top right */}
          {course.isSegera && (
            <Badge className="absolute top-3 right-3 bg-white/40 hover:bg-white/40 text-gray-100 font-medium text-[11px] px-3 py-0.5 rounded-full backdrop-blur-sm border border-white/20">
              Segera
            </Badge>
          )}

          {/* Date / Status overlay at bottom left */}
          {course.isSegera ? (
            <div className="absolute bottom-3 left-3 text-white text-[11px] font-medium px-1 rounded flex items-center shadow-black drop-shadow-md">
              Segera Di Buka
            </div>
          ) : (
            <div className="absolute bottom-3 left-3 text-white text-[11px] font-medium px-1 rounded flex items-center gap-1 shadow-black drop-shadow-md">
              <HiOutlineClock className="w-3.5 h-3.5" />
              1 Feb - 28 Feb 2025
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-snug mb-1">
              {course.nama}
            </h3>
            <p className="text-[13px] font-medium text-gray-500 leading-relaxed mb-3 line-clamp-2">
              {course.deskripsi}
            </p>
          </div>

          <div className="space-y-3">
            {/* Sesi & Peserta details */}
            <div className="flex justify-between items-center text-[12px] font-medium text-gray-400 mb-2">
              <div className="flex gap-3">
                <div className="flex items-center gap-1">
                  <HiOutlineBookOpen className="text-sm shrink-0" />
                  <span>{course.jumlahPertemuan} Modul</span>
                </div>
                <div className="flex items-center gap-1">
                  <HiOutlineUsers className="text-sm shrink-0 opacity-80" />
                  <span>{course.siswa} Siswa</span>
                </div>
              </div>
              {course.isRegistered && (
                <span className="text-[11px] font-bold text-[#1AB15F]">
                  Active
                </span>
              )}
            </div>

            {/* Registered Progress Bar */}
            {course.isRegistered && course.progress > 0 && (
              <div className="pt-1">
                <div className="flex justify-between items-center text-[11px] font-semibold text-gray-500 mb-1">
                  <span>Progres belajar</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1AB15F] rounded-full transition-all duration-500" style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>
            )}

            {/* Prerequisites Hint Banner */}
            {!course.isRegistered && course.prereqText && (
              <div className="bg-[#e9ecef] rounded-lg px-3 py-2 flex items-center gap-2 text-[11px] font-medium text-gray-600 mt-2">
                <span className="text-yellow-500 opacity-80 text-xs">💡</span>
                <span>{course.prereqText}</span>
              </div>
            )}

            <hr className="border-gray-200 my-3" />

            {/* Card Footer Actions */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#165593] flex items-center justify-center font-bold text-white text-xs shrink-0">
                  {((course.pengajar).split(' ').map((n: string) => n[0]).join('').substring(0, 2))}
                </div>
                <div>
                  <p className="text-[12px] font-bold text-gray-900 leading-none mb-0.5">{course.pengajar}</p>
                  <p className="text-[10px] font-semibold text-gray-500 leading-none">Pengajar</p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                {/* Price Display */}
                <span className={`text-[12px] font-black font-mono leading-none ${priceColor}`}>
                  {course.warna}
                </span>

                {course.isRegistered ? (
                   <Button 
                   onClick={(e) => {
                     e.stopPropagation();
                     navigate(`/user/detail-kursus?title=${encodeURIComponent(course.nama)}`);
                   }}
                   className="bg-[#165697] hover:bg-blue-800 text-white font-semibold rounded-[8px] text-[12px] h-7 px-4 shadow-sm flex items-center gap-1"
                 >
                   Lanjut <HiOutlineArrowRight className="w-3 h-3 ml-0.5" />
                 </Button>
                ) : course.isLocked ? (
                  <Button 
                    disabled
                    className="bg-[#c4c4c4] text-white font-bold rounded-[8px] text-[11px] h-7 px-4 border-none shadow-none cursor-not-allowed"
                  >
                    Terkunci
                  </Button>
                ) : (
                  <Button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (course.warna !== 'Gratis') {
                        setEnrollModalItem({ title: course.nama, price: course.warna });
                      } else {
                        navigate(`/user/detail-kursus?title=${encodeURIComponent(course.nama)}`);
                      }
                    }}
                    className="bg-[#165697] hover:bg-blue-800 text-white font-semibold rounded-[8px] text-[12px] h-7 px-4 shadow-sm flex items-center gap-1"
                  >
                    Enroll <HiOutlineArrowRight className="w-3 h-3 ml-0.5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  const renderLevelHeader = (level: string) => {
    if (level === 'Beginner') {
      return (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">🌱</span>
          <h2 className="text-[15px] font-black uppercase tracking-widest text-[#1e293b]">
            LEVEL 1 — BEGINNER
          </h2>
          <div className="h-px bg-gray-300 flex-1 ml-2"></div>
        </div>
      );
    }
    if (level === 'Intermediate') {
      return (
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-[15px] font-black uppercase tracking-widest text-[#6B5C35]">
            LEVEL 2 — INTERMEDIATE
          </h2>
          <div className="h-px bg-[#8f7e4f] flex-1 ml-2"></div>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">🏆</span>
        <h2 className="text-[15px] font-black uppercase tracking-widest text-[#631313]">
          LEVEL 3 — ADVANCED
        </h2>
        <div className="h-px bg-[#c2a3a3] flex-1 ml-2"></div>
      </div>
    );
  };

  const renderLevelSection = (levelTitle: string, courses: any[]) => {
    if (courses.length === 0) return null;
    return (
      <div className="mb-12 text-left max-w-5xl mx-auto w-full">
        {renderLevelHeader(levelTitle)}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map(course => renderCourseCard(course))}
        </div>
      </div>
    );
  };

  const renderTimelineCard = (course: any) => {
    const badgeStyle = getCustomBadgeInfo(course.level);
    let priceColor = 'text-[#1b5bd1]';
    if (course.warna === 'Gratis') priceColor = 'text-[#10b981]';
    if (course.level.toLowerCase() === 'intermediate' || course.level.toLowerCase() === 'advanced') {
      priceColor = 'text-[#e53e3e]';
    }

    return (
      <Card className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm w-[280px] flex flex-col justify-between cursor-pointer hover:shadow-md transition-all duration-300">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[11px] font-bold text-gray-500">{course.kode}</span>
          <span className={`${badgeStyle.bg} ${badgeStyle.text} text-[10px] font-bold px-2.5 py-0.5 rounded-full`}>
            {course.level}
          </span>
        </div>
        <div className="mb-3 text-left">
          <h4 className="text-[15px] font-bold text-gray-900 leading-snug">{course.nama}</h4>
          <span className="text-[11px] font-medium text-gray-400">
            {course.kode === 'WD-03' ? '12 modul' : '14 modul'} {course.kode === 'WD-04' || course.kode === 'WD-05' || course.kode === 'WD-06' ? '0 siswa' : '248 siswa'}
          </span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-gray-100 mt-auto">
          <span className={`text-[11px] font-bold ${priceColor}`}>
            {course.warna}
          </span>
          {course.isRegistered ? (
            <span className="bg-[#d1fae5] text-[#10b981] text-[10px] font-bold px-3 py-1 rounded-full">
              Active
            </span>
          ) : course.isLocked ? (
            <span className="bg-[#e5e7eb] text-gray-500 text-[10px] font-bold px-3 py-1 rounded-full">
              Terkunci
            </span>
          ) : (
            <span className="bg-[#dbeafe] text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full">
              Enroll
            </span>
          )}
        </div>
      </Card>
    );
  };

  const renderRoadmapTimeline = () => {
    const alignments = ['left', 'right', 'left', 'right', 'right', 'left'];
    
    let packageData: any = null;
    let roadmapCourses: any[] = [];
    
    if (courseMapMode === 'Paket Learn') {
      if (selectedRoadmapPackage === 'Web Dev Full Path') {
        packageData = {
          title: 'Web Dev Full Path',
          subtitle: 'Paket Learn • 5 kursus lengkap',
          pills: ['HTML', 'CSS', 'JavaScript', 'React', 'Nodejs'],
          features: ['Akses selamanya', 'Sertifikat resmi', 'Komunitas eksklusif', '1-on-1 mentoring'],
          price: 'Rp 999.000',
          oldPrice: 'Rp 1.299.000',
          populer: true,
          bg: 'bg-[#0f4d8a] border-[#2978c7]' 
        };
        roadmapCourses = staticCourses.filter(c => ['WD-01', 'WD-02', 'WD-03', 'WD-04', 'WD-06'].includes(c.kode) && c.id !== 'wd-04b');
      } else if (selectedRoadmapPackage === 'Front-End-Specialist') {
        packageData = {
          title: 'Front-End-Specialist',
          subtitle: 'Paket Learn • 4 kursus lengkap',
          pills: ['HTML', 'CSS', 'JavaScript', 'React'],
          features: ['Akses selamanya', 'Sertifikat resmi', 'Project Portofolio', 'Code Review'],
          price: 'Rp 699.000',
          oldPrice: 'Rp 899.000',
          populer: false,
          bg: 'bg-[#153e63] border-[#294d6e]'
        };
        roadmapCourses = staticCourses.filter(c => ['wd-01', 'wd-02', 'wd-03', 'wd-04b'].includes(c.id));
      } else {
        packageData = {
          title: 'Back-End-Engineer',
          subtitle: 'Paket Learn • 4 kursus lengkap',
          pills: ['Node JS', 'Express', 'Mongodb'],
          features: ['Akses selamanya', 'Sertifikat resmi', 'API development', 'Database design'],
          price: 'Rp 599.000',
          oldPrice: 'Rp 899.000',
          populer: false,
          bg: 'bg-[#153e63] border-[#294d6e]'
        };
        roadmapCourses = staticCourses.filter(c => ['WD-02', 'WD-05', 'WD-06'].includes(c.kode));
      }
    } else {
      // Individual learn
      roadmapCourses = staticCourses.filter(c => ['WD-01', 'WD-02', 'WD-03', 'WD-04', 'WD-05', 'WD-06'].includes(c.kode) && c.id !== 'wd-04b' && c.id !== 'wd-07' && c.id !== 'wd-08');
    }

    return (
      <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full">
        {/* Package Banner Header (Only in Paket Learn mode) */}
        {packageData && (
          <div className={`${packageData.bg} border-2 rounded-xl p-6 relative flex flex-col shadow-sm w-full`}>
             {packageData.populer && (
               <div className="absolute top-4 left-6 bg-[#c6e5ff] text-[#0d345e] px-4 py-0.5 rounded-full text-[11px] font-bold">
                 Paling Populer
               </div>
             )}
             <h3 className={`text-white text-2xl font-bold mb-1 ${packageData.populer ? 'mt-6' : ''}`}>{packageData.title}</h3>
             <p className="text-blue-200 text-[13px] mb-4">{packageData.subtitle}</p>
             
             <div className="flex flex-wrap gap-2 mb-6">
               {packageData.pills.map((p: string, i: number) => (
                 <span key={i} className="bg-white/20 text-white px-4 py-1.5 rounded-full text-[12px] font-medium">{p}</span>
               ))}
             </div>
             
             <div className="flex items-end gap-3 mb-4">
               <span className="text-white text-[28px] font-bold leading-none">{packageData.price}</span>
               {packageData.oldPrice && (
                 <span className="text-gray-400 line-through text-sm mb-1">{packageData.oldPrice}</span>
               )}
             </div>
  
             <div className="flex flex-wrap items-center gap-4 text-white text-[13px] font-medium mt-2">
               {packageData.features.map((f: string, i: number) => (
                 <div key={i} className="flex items-center gap-1.5">
                   <span className="text-white">✓</span>
                   <span>{f}</span>
                 </div>
               ))}
             </div>
          </div>
        )}

        {/* Roadmap Timeline */}
        <div className="bg-white p-10 rounded-[1.5rem] shadow-sm border border-gray-200">
          <div className="mb-12 text-left">
            <h2 className="text-[20px] font-bold text-gray-900 mb-1">Learning Roadmap</h2>
            <p className="text-[14px] text-gray-500 font-medium">
              Jalur belajar terstruktur dari fundamental hingga full-stack developer profesional.
            </p>
          </div>

          <div className="relative flex flex-col items-center">
            {/* Central vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[1px] bg-gray-200"></div>

            <div className="space-y-12 w-full max-w-[700px] relative">
              {roadmapCourses.map((course, idx) => {
                const align = alignments[idx % alignments.length];
                const isLeft = align === 'left';

                const lvl = (course.level || '').toLowerCase();
                let dotColor = 'bg-[#10b981]'; // Green for active
                if (course.isLocked) dotColor = 'bg-[#e5e7eb]'; // Gray for locked
                if (course.warna === 'Gratis') dotColor = 'bg-[#10b981]'; 

                return (
                  <div key={course.id} className="relative flex items-center w-full justify-between">
                    <div className={`w-[45%] flex justify-end ${isLeft ? '' : 'invisible pointer-events-none'}`}>
                      {renderTimelineCard(course)}
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 z-10">
                      <div className={`w-2 h-2 rounded-full ${dotColor}`}></div>
                    </div>

                    <div className={`w-[45%] flex justify-start ${!isLeft ? '' : 'invisible pointer-events-none'}`}>
                      {renderTimelineCard(course)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 flex items-center gap-6 justify-start text-[13px] font-bold border-t border-gray-100 pt-6">
            <span className="text-black">Keterangan:</span>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#10b981]"></span>
              <span className="text-gray-800 font-normal">Kursus aktif</span>
            </div>
            {courseMapMode === 'Individual learn' && (
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#e5e7eb]"></span>
                <span className="text-gray-800 font-normal">Segera tersedia</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#e5e7eb]"></span>
              <span className="text-gray-800 font-normal">Terkunci</span>
            </div>
            {courseMapMode === 'Individual learn' && (
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#10b981]"></span>
                <span className="text-gray-800 font-normal">Gratis</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderReferralSection = () => {
    return (
      <div className="max-w-6xl mx-auto w-full mb-14">
        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-gray-700 font-bold text-[13px] uppercase tracking-wider">
            SISTEM RUJUKAN & TRANSAKSI
          </h2>
          <div className="flex bg-white rounded-full p-1 shadow-sm border border-gray-100">
            <button 
              onClick={() => setActiveReferralTab('Riwayat Referral')}
              className={`px-5 py-2 rounded-full text-[11px] font-black transition-all uppercase tracking-wider ${
                activeReferralTab === 'Riwayat Referral' 
                  ? 'bg-[#1b5bd1] text-white shadow-md' 
                  : 'bg-white text-gray-500 hover:text-[#1b5bd1]'
              }`}
            >
              Riwayat Referral
            </button>
            <button 
              onClick={() => setActiveReferralTab('Riwayat Pembayaran')}
              className={`px-5 py-2 rounded-full text-[11px] font-black transition-all uppercase tracking-wider ${
                activeReferralTab === 'Riwayat Pembayaran' 
                  ? 'bg-[#1b5bd1] text-white shadow-md' 
                  : 'bg-white text-gray-500 hover:text-[#1b5bd1]'
              }`}
            >
              Riwayat Pembayaran
            </button>
          </div>
        </div>

        {/* 3 Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-gray-400 font-bold text-[11px] mb-3 tracking-widest uppercase">Kode Referral Anda</p>
              <div className="flex items-center gap-3 mb-8">
                <span className="bg-[#f0f7ff] text-[#1b6cc5] font-mono font-bold text-[13px] px-4 py-2.5 rounded-xl">
                  LMS-RIZKYMAH-2026
                </span>
                <button className="text-blue-500 hover:text-blue-700 transition">
                  <HiOutlineClipboardDocumentList className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className="text-gray-900 font-black text-[10px] uppercase tracking-widest relative z-10">
              BAGIKAN KE TEMAN UNTUK DISKON PAKET/KURSUS 10%
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <p className="text-gray-400 font-bold text-[11px] mb-2 tracking-widest uppercase">Total Komisi Terkumpul</p>
              <h3 className="text-[#1b6cc5] font-black text-3xl mb-8">Rp 700.000</h3>
            </div>
            <p className="text-gray-900 font-black text-[10px] uppercase tracking-widest">
              DIPEROLEH DARI 2 REFERRAL SUKSES
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <p className="text-gray-400 font-bold text-[11px] mb-3 tracking-widest uppercase">Pencairan Dana</p>
              <div className="flex items-center gap-2 mb-8 text-[#1b6cc5] font-bold text-[13px]">
                <HiOutlineInformationCircle className="w-5 h-5 text-[#1b6cc5]" /> 
                <span className="text-gray-900">Bank Transfer (Aktif)</span>
              </div>
            </div>
            <p className="text-gray-900 font-black text-[10px] uppercase tracking-widest">
              PENCAIRAN DIPROSES SETIAP TANGGAL 25
            </p>
          </div>
        </div>

        {/* Lists Header */}
        <div className="flex justify-between items-center mb-4 px-2">
          <div className="text-gray-900 font-black text-[13px] uppercase tracking-widest">
            {activeReferralTab} <span className="text-gray-400 font-bold ml-2 lowercase text-[11px] tracking-normal">{activeReferralTab === 'Riwayat Referral' ? '2 entri' : '3 transaksi'}</span>
          </div>
          <button className="flex items-center gap-1.5 text-gray-400 hover:text-red-500 text-[11px] font-black transition uppercase tracking-widest">
            <HiOutlineTrash className="w-4 h-4" />
            Hapus semua
          </button>
        </div>
        
        {/* Lists */}
        <div className="flex flex-col gap-4">
          {activeReferralTab === 'Riwayat Referral' ? (
            <>
              {/* Entri 1 */}
              <div className="bg-white rounded-[1.25rem] p-5 flex items-center justify-between shadow-sm border border-gray-100">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#f0f7ff] flex items-center justify-center text-[#1b6cc5] shrink-0 border border-blue-50">
                    <HiOutlineTag className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-0.5">HTML & CSS Dasar</h4>
                    <p className="text-[11px] text-gray-900 font-bold mb-1">Tanpa kode referral</p>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 font-bold uppercase tracking-wider">
                      <HiOutlineClock className="w-3.5 h-3.5" />
                      <span>25 JUNI 2026 &middot; 22.04.35</span>
                    </div>
                  </div>
                </div>
                <div className="text-[#1b6cc5] font-black text-[15px] pr-4">
                  Rp 350.000
                </div>
              </div>

              {/* Entri 2 */}
              <div className="bg-white rounded-[1.25rem] p-5 flex items-center justify-between shadow-sm border border-gray-100">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#f0f7ff] flex items-center justify-center text-[#1b6cc5] shrink-0 border border-blue-50">
                    <HiOutlineTag className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-0.5">HTML & CSS Dasar</h4>
                    <p className="text-[11px] text-gray-900 font-bold mb-1">REF-HTMLCSS-2026</p>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 font-bold uppercase tracking-wider">
                      <HiOutlineClock className="w-3.5 h-3.5" />
                      <span>25 JUNI 2026 &middot; 21.29.49</span>
                    </div>
                  </div>
                </div>
                <div className="text-[#1b6cc5] font-black text-[15px] pr-4">
                  Rp 350.000
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Pembayaran 1 */}
              <div className="bg-white rounded-[1.25rem] p-5 flex items-center justify-between shadow-sm border border-gray-100">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#f0f7ff] flex items-center justify-center text-[#1b6cc5] shrink-0 border border-blue-50">
                    <HiOutlineBookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">INV/20260625/MK/8828</span>
                      <span className="bg-[#e2fae8] text-[#12a150] text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest">LUNAS</span>
                    </div>
                    <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-0.5">HTML & CSS Dasar</h4>
                    <p className="text-[11px] text-gray-900 font-bold mb-1.5">Metode: Virtual Account Mandiri</p>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 font-bold uppercase tracking-wider">
                      <HiOutlineClock className="w-3.5 h-3.5" />
                      <span>25 JUNI 2026 - 21.29.49</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-5 pr-4 shrink-0">
                  <span className="text-gray-900 font-black text-[15px]">Rp 350.000</span>
                  <button className="px-5 py-2 rounded-full border border-gray-200 text-[10px] font-black text-gray-800 hover:bg-gray-50 transition uppercase tracking-widest">
                    KUITANSI
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  // Rendering the special Pricing/Bundling Section matching Image 2
  const renderPackagesSection = () => {
    return (
      <div className="max-w-6xl mx-auto w-full mb-14 bg-gradient-to-r from-[#003b8e] to-[#000428] p-8 md:p-10 relative">
        <div className="flex items-center gap-3 text-white mb-8">
           <HiOutlineInformationCircle className="text-xl shrink-0" />
           <p className="text-[15px] font-medium">Beli paket lebih hemat dibanding beli kursus satuan. Paket sudah termasuk semua kursus dalam bundle.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Package 1 */}
            <div className="rounded-[8px] bg-[#1e4d7b] border border-[#377cc6] w-full p-6 relative flex flex-col shadow-[0_0_15px_rgba(55,124,198,0.5)]">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#c6e5ff] text-[#0d345e] px-4 py-0.5 rounded-full text-[10px] font-bold">
                 Paling Populer
               </div>
               <h3 className="text-white text-xl font-bold mb-0.5 mt-2">Web Dev Full Path</h3>
               <p className="text-blue-200 text-sm mb-5">5 kursus lengkap</p>
               
               <div className="flex flex-wrap gap-2 mb-5">
                 <span className="bg-white/20 text-white px-3 py-1 rounded-full text-[10px] font-medium">HTML</span>
                 <span className="bg-white/20 text-white px-3 py-1 rounded-full text-[10px] font-medium">CSS</span>
                 <span className="bg-white/20 text-white px-3 py-1 rounded-full text-[10px] font-medium">Java Script</span>
                 <span className="bg-white/20 text-white px-3 py-1 rounded-full text-[10px] font-medium">React</span>
                 <span className="bg-white/20 text-white px-3 py-1 rounded-full text-[10px] font-medium">Node JS</span>
               </div>
               
               <ul className="text-white space-y-2 mb-8 text-[12px] font-medium">
                 <li className="flex items-center gap-2 text-blue-400">✓ <span className="text-white">Akses selamanya ke semua kursus</span></li>
                 <li className="flex items-center gap-2 text-blue-400">✓ <span className="text-white">Sertifikat resmi per kursus</span></li>
                 <li className="flex items-center gap-2 text-blue-400">✓ <span className="text-white">Komunitas eksklusif</span></li>
                 <li className="flex items-center gap-2 text-blue-400">✓ <span className="text-white">1-on-1 mentoring session</span></li>
               </ul>
               
               <div className="border-t border-white/10 pt-5 mt-auto">
                 <div className="flex items-end gap-2 mb-4">
                   <span className="text-white text-xl font-bold">Rp 999.000</span>
                   <span className="text-gray-400 line-through text-sm">Rp 1.299.000</span>
                 </div>
                 <button 
                   onClick={() => setEnrollModalItem({ title: 'Web Dev Full Path', price: 'Rp 999.000' })}
                   className="w-full text-white font-bold py-2.5 rounded text-sm shadow-md transition"
                   style={{ background: 'linear-gradient(180deg, #3b82f6 0%, #1e3a8a 100%)' }}
                 >
                   Beli Paket
                 </button>
               </div>
            </div>

            {/* Package 2 */}
            <div className="rounded-[8px] bg-[#1b3d5c] border border-[#294d6e] w-full p-6 flex flex-col relative">
               <h3 className="text-white text-xl font-bold mb-0.5 mt-2">Front-End Specialist</h3>
               <p className="text-blue-200 text-sm mb-5">4 kursus lengkap</p>
               
               <div className="flex flex-wrap gap-2 mb-5">
                 <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-medium">HTML</span>
                 <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-medium">CSS</span>
                 <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-medium">Java Script</span>
                 <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-medium">React</span>
               </div>
               
               <ul className="text-white space-y-2 mb-8 text-[12px] font-medium">
                 <li className="flex items-center gap-2 text-[#8a5ae0]">✓ <span className="text-white">Akses selamanya ke semua kursus</span></li>
                 <li className="flex items-center gap-2 text-[#8a5ae0]">✓ <span className="text-white">Sertifikat resmi per kursus</span></li>
                 <li className="flex items-center gap-2 text-[#8a5ae0]">✓ <span className="text-white">Project portfolio</span></li>
                 <li className="flex items-center gap-2 text-[#8a5ae0]">✓ <span className="text-white">Code review</span></li>
               </ul>
               
               <div className="border-t border-white/10 pt-5 mt-auto">
                 <div className="flex items-end gap-2 mb-4">
                   <span className="text-white text-xl font-bold">Rp 699.000</span>
                   <span className="text-gray-400 line-through text-sm">Rp 899.000</span>
                 </div>
                 <button className="w-full bg-[#7a7a7a] text-white font-bold py-2.5 rounded text-sm transition cursor-not-allowed">
                   Beli Paket
                 </button>
               </div>
            </div>

            {/* Package 3 */}
            <div className="rounded-[8px] bg-[#1b3d5c] border border-[#294d6e] w-full p-6 flex flex-col relative">
               <h3 className="text-white text-xl font-bold mb-0.5 mt-2">Back-End Engineer</h3>
               <p className="text-blue-200 text-sm mb-5">3 kursus lengkap</p>
               
               <div className="flex flex-wrap gap-2 mb-5">
                 <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-medium">Node js</span>
                 <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-medium">Express</span>
                 <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[10px] font-medium">Mongo DB</span>
               </div>
               
               <ul className="text-white space-y-2 mb-8 text-[12px] font-medium">
                 <li className="flex items-center gap-2 text-[#10b981]">✓ <span className="text-white">Akses selamanya ke semua kursus</span></li>
                 <li className="flex items-center gap-2 text-[#10b981]">✓ <span className="text-white">Sertifikat resmi per kursus</span></li>
                 <li className="flex items-center gap-2 text-[#10b981]">✓ <span className="text-white">API development</span></li>
                 <li className="flex items-center gap-2 text-[#10b981]">✓ <span className="text-white">Database design</span></li>
               </ul>
               
               <div className="border-t border-white/10 pt-5 mt-auto">
                 <div className="flex items-end gap-2 mb-4">
                   <span className="text-white text-xl font-bold">Rp 599.000</span>
                 </div>
                 <button className="w-full bg-[#7a7a7a] text-white font-bold py-2.5 rounded text-sm transition cursor-not-allowed">
                   Beli Paket
                 </button>
               </div>
            </div>
        </div>
      </div>
    );
  };

  const pathSteps = [
    { name: 'HTML & CSS', trophy: false },
    { name: 'JavaScript', trophy: false },
    { name: 'React JS', trophy: false },
    { name: 'Node.js & API', trophy: false },
    { name: 'Full Stack Project', trophy: true }
  ];

  const filteredCourses = staticCourses.filter(course => {
    if (activeFilter === 'Semua' || activeFilter === 'Paket' || activeFilter === 'Referall') return true;
    if (activeFilter === 'Free') return course.warna === 'Gratis';
    if (activeFilter === 'Berbayar') return course.warna !== 'Gratis';
    return true; // fallback
  });

  const beginnerCourses = filteredCourses.filter(c => c.level === 'Beginner');
  const intermediateCourses = filteredCourses.filter(c => c.level === 'Intermediate');
  const advancedCourses = filteredCourses.filter(c => c.level === 'Advanced');

  return (
    <div className="p-8 bg-[#e3e5e8] min-h-screen pb-20">
      {/* Title Header */}
      <div className="mb-4 text-left max-w-6xl mx-auto w-full">
        <span className="text-sm text-[#165697] font-medium tracking-wide block mb-1">
          {activePath} Path
        </span>
        <h1 className="text-[28px] font-bold text-[#333] leading-none">Kursus Tersedia</h1>
      </div>

      {/* Top Navy Blue Path Progress Container */}
      <div className="bg-[#113a5d] px-5 py-4 rounded-lg flex flex-wrap items-center gap-4 mb-6 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2 mr-2">
          <span className="text-sm font-bold text-white tracking-wider">{activePath}:</span>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          {pathSteps.map((step, idx) => {
            return (
              <div 
                key={idx}
                className="bg-[#d2dae5] text-[#000] px-3 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-bold shadow-sm"
              >
                {step.trophy ? <span className="text-yellow-600 text-sm">🏆</span> : <span className="text-green-600 text-sm">🚀</span>}
                <span>{step.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap gap-3 mb-10 max-w-6xl mx-auto w-full items-center">
        {(['Semua', 'Free', 'Berbayar', 'Course map', 'Referall'] as const).map((filterName) => (
          <button
            key={filterName}
            onClick={() => setActiveFilter(filterName)}
            className={`px-5 py-1.5 rounded-lg text-sm font-bold transition-all border shadow-sm ${
              activeFilter === filterName
                ? 'bg-[#0f0f0f] text-white border-black'
                : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {filterName}
          </button>
        ))}

        {/* Dropdowns only visible when Course map is active */}
        {activeFilter === 'Course map' && (
          <div className="flex items-center gap-2 ml-1">
            <select 
              className="px-4 py-1.5 rounded-lg text-sm font-bold text-gray-400 bg-white border border-gray-300 shadow-sm appearance-none outline-none focus:border-[#1b5bd1] focus:text-gray-800 cursor-pointer pr-8 bg-no-repeat bg-[right_10px_center]"
              style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239ca3af%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")' }}
              value={courseMapMode}
              onChange={(e) => setCourseMapMode(e.target.value as any)}
            >
              <option value="Individual learn">Individual learn</option>
              <option value="Paket Learn">Paket Learn</option>
            </select>
            
            {courseMapMode === 'Paket Learn' && (
              <select 
                className="px-4 py-1.5 rounded-lg text-sm font-bold text-gray-400 bg-white border border-gray-300 shadow-sm appearance-none outline-none focus:border-[#1b5bd1] focus:text-gray-800 cursor-pointer pr-8 bg-no-repeat bg-[right_10px_center]"
                style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239ca3af%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")' }}
                value={selectedRoadmapPackage}
                onChange={(e) => setSelectedRoadmapPackage(e.target.value)}
              >
                <option value="Web Dev Full Path">Web Dev Full Path</option>
                <option value="Front-End-Specialist">Front-End-Specialist</option>
                <option value="Back-End-Engineer">Back-End-Engineer</option>
              </select>
            )}
          </div>
        )}
      </div>

      {/* Grouped Course Lists / Packages in specific order */}
      {activeFilter === 'Course map' ? (
        renderRoadmapTimeline()
      ) : activeFilter === 'Referall' ? (
        renderReferralSection()
      ) : activeFilter === 'Paket' ? (
        renderPackagesSection()
      ) : activeFilter === 'Semua' || activeFilter === 'Berbayar' ? (
        <div className="flex flex-col gap-8">
          {renderLevelSection('Beginner', beginnerCourses)}
          {(activeFilter === 'Semua') && renderPackagesSection()}
          {renderLevelSection('Intermediate', intermediateCourses)}
          {renderLevelSection('Advanced', advancedCourses)}
        </div>
      ) : (
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map(course => renderCourseCard(course))}
        </div>
      )}
      
      {activeFilter !== 'Course map' && activeFilter !== 'Paket' && filteredCourses.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-gray-200 max-w-xl mx-auto shadow-sm">
          <HiOutlineBookOpen className="text-5xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">Tidak Ada Kursus</h3>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">
            Tidak ada kelas aktif yang sesuai dengan kriteria penyaringan filter saat ini.
          </p>
        </div>
      )}

      {/* Enroll / Pembelian Modal */}
      {enrollModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-[400px] overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="bg-[#1b6cc5] p-5">
              <h2 className="text-white text-[22px] font-bold mb-0.5">Enroll Kursus</h2>
              <p className="text-blue-100/90 text-[15px]">{enrollModalItem.title}</p>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Price Details */}
              <div className="bg-[#f7f7f7] rounded-xl border border-gray-200 p-4 mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-700 font-medium text-[15px]">Harga kursus</span>
                  <span className="text-gray-900 font-medium text-[15px]">{enrollModalItem.price}</span>
                </div>
                <div className="h-[1px] bg-gray-200 w-full mb-3"></div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium text-[15px]">Total bayar</span>
                  <span className="text-[#e53e3e] font-medium text-[15px]">{enrollModalItem.price}</span>
                </div>
              </div>

              {/* Referral Code */}
              <div className="mb-6">
                <label className="flex items-center gap-2 text-gray-800 font-medium mb-2 text-[15px]">
                  <HiOutlineTag className="w-[18px] h-[18px] text-gray-600" /> Kode Referral
                </label>
                <input 
                  type="text" 
                  className="w-full bg-[#f7f7f7] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#1b6cc5] focus:bg-white transition"
                />
                <div className="flex items-center gap-1.5 mt-2.5 text-gray-400 text-[12px] font-medium">
                  <HiOutlineClock className="w-3.5 h-3.5" />
                  <span>Waktu pendaftaran akan dicatat: 25 Jun 2026, 21.30.16</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button 
                  onClick={() => setEnrollModalItem(null)}
                  className="flex-1 bg-[#f0f0f0] hover:bg-[#e5e5e5] text-gray-700 font-bold py-3 rounded-lg transition text-[14px] border border-gray-200"
                >
                  Lewati
                </button>
                <button 
                  onClick={() => {
                    setEnrollModalItem(null);
                    navigate(`/user/detail-kursus?title=${encodeURIComponent(enrollModalItem.title)}`);
                  }}
                  className="flex-[1.5] bg-[#1b6cc5] hover:bg-[#1556a0] text-white font-bold py-3 rounded-lg transition text-[14px] shadow-sm"
                >
                  Konfirmasi Enroll
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KursusTersedia;