import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  HiOutlineBookOpen, 
  HiOutlineCheckCircle, 
  HiOutlineSparkles, 
  HiOutlineArrowRight, 
  HiOutlinePlay,
  HiOutlineClock,
  HiOutlineUsers
} from 'react-icons/hi2';
import { usePendaftaranStore } from '../../store/usePendaftaranStore';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import api from '../../lib/api';

const KursusSaya: React.FC = () => {
  const navigate = useNavigate();
  const { pendaftaranList, fetchMyPendaftaran, isLoading: pendaftaranLoading } = usePendaftaranStore();
  const [progressData, setProgressData] = useState<any[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(true);

  useEffect(() => {
    fetchMyPendaftaran();
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await api.get('/student/status/progres');
      setProgressData(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch student progress', error);
    } finally {
      setLoadingProgress(false);
    }
  };

  const getCourseProgress = (mk: any) => {
    // Filter progress items that belong to meetings of this course and are completed
    const completedSessions = progressData.filter(
      (prog) => prog.pertemuan?.mataKuliahId === mk.id && prog.isCompleted
    ).length;

    // A course has custom sessions count
    const totalSessions = mk.jumlahPertemuan || 14;
    const percentage = totalSessions > 0 ? Math.min(Math.round((completedSessions / totalSessions) * 100), 100) : 0;

    return {
      completed: completedSessions,
      total: totalSessions,
      percentage
    };
  };

  const loading = pendaftaranLoading || loadingProgress;

  if (loading) {
    return (
      <div className="p-10 bg-[#F3F4F6] min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest animate-pulse">Memuat Kursus Anda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-10 bg-[#F3F4F6] min-h-screen pb-20">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="text-4xl font-black text-gray-900 leading-tight">Kursus Saya</h1>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mt-2">Kelola dan Lanjutkan Pembelajaran Anda</p>
          </div>
          <Badge className="bg-indigo-600 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest border-none">
            {pendaftaranList.length} Kursus Diikuti
          </Badge>
        </div>

        {pendaftaranList.length === 0 ? (
          <Card className="rounded-[2.5rem] border-none shadow-sm bg-white p-12 text-center max-w-2xl mx-auto space-y-6">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600">
              <HiOutlineBookOpen className="text-4xl" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-gray-900">Belum Ada Kursus</h3>
              <p className="text-sm text-gray-500 font-medium max-w-md mx-auto">
                Anda belum terdaftar di kelas manapun. Silakan jelajahi daftar kursus yang tersedia untuk mulai belajar.
              </p>
            </div>
            <Button 
              onClick={() => navigate('/user/dashboard')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs px-8 py-6 uppercase tracking-wider shadow-lg shadow-indigo-100"
            >
              Cari Kursus
            </Button>
          </Card>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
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
              progress: 65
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
              progress: 0
            }
          ].map((course) => {
            return (
              <Card 
                key={course.id}
                className="rounded-xl border border-gray-200 bg-white overflow-hidden flex flex-col relative w-full cursor-pointer hover:shadow-md transition-all duration-300"
                onClick={() => navigate(`/user/detail-kursus?title=${encodeURIComponent(course.nama)}`)}
              >
                {/* Top Image Cover */}
                <div className="h-[180px] relative overflow-hidden shrink-0">
                  <img 
                    src={course.image}
                    alt={course.nama}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Top Left Badges */}
                  <div className="absolute top-3 left-3 flex gap-1.5 items-center">
                    <Badge className="bg-[#e0f2fe] text-[#0284c7] hover:bg-[#e0f2fe] border-none font-bold text-[11px] px-2.5 py-0.5 rounded-full shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] inline-block mr-1.5"></span>
                      {course.level}
                    </Badge>
                    <Badge className="bg-gray-400/80 hover:bg-gray-400/80 text-white border-none font-medium text-[11px] px-2.5 py-0.5 rounded-full shadow-sm">
                      {course.kode}
                    </Badge>
                  </div>

                  {/* Date / Status overlay at bottom left */}
                  <div className="absolute bottom-3 left-3 text-white text-[11px] font-medium px-1 rounded flex items-center gap-1 shadow-black drop-shadow-md">
                    <HiOutlineClock className="w-3.5 h-3.5" />
                    1 Feb - 28 Feb 2025
                  </div>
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
                      <span className="text-[11px] font-bold text-[#1AB15F]">
                        Active
                      </span>
                    </div>

                    {/* Registered Progress Bar */}
                    {course.progress > 0 && (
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
                        <span className={`text-[12px] font-black font-mono leading-none ${course.warna === 'Gratis' ? 'text-[#1AB15F]' : 'text-[#1b5bd1]'}`}>
                          {course.warna}
                        </span>

                        <Button 
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/user/detail-kursus?title=${encodeURIComponent(course.nama)}`);
                          }}
                          className="bg-[#165697] hover:bg-blue-800 text-white font-semibold rounded-[8px] text-[12px] h-7 px-4 shadow-sm flex items-center gap-1"
                        >
                          Enroll <HiOutlineArrowRight className="w-3 h-3 ml-0.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
      </div>
    </div>
  );
};

export default KursusSaya;
