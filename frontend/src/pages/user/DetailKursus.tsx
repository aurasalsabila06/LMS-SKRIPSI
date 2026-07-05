import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Play, Video, FileText, CheckCircle, XCircle, ArrowLeft, ArrowRight, Download, Edit, Check
} from 'lucide-react';

const TabZoomRekaman = ({ pertemuan }: { pertemuan: number }) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-gray-200">
      <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
        <Video className="text-gray-600" /> Online Meeting (Zoom/Meet)
      </h2>

      <div className="bg-[#e8f1f8] border border-[#c6e5ff] rounded-xl p-4 flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#2d8cff] rounded-xl flex items-center justify-center text-white">
            <Video size={24} />
          </div>
          <div>
            <h3 className="font-bold text-black">Kelas sudah selesai</h3>
            <p className="text-xs text-gray-600">Rabu, 5 Feb 2025 · 09:00-11:00 WIB</p>
          </div>
        </div>
        <div className="bg-[#a3cfbb] text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm">
          <Check size={16} /> Selesai
        </div>
      </div>

      <h3 className="font-bold mb-3 flex items-center gap-2">
        <Video className="text-gray-600" size={18} /> Rekaman Zoom (Video 1)
      </h3>
      <div className="bg-[#0f172a] rounded-xl aspect-video mb-6 relative overflow-hidden flex items-center justify-center group cursor-pointer">
        <div className="w-16 h-16 rounded-full border-4 border-white/30 flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition">
          <Play size={32} fill="white" className="text-white ml-1" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 flex justify-between text-xs text-white">
          <span>rekaman_intro_web_dev_sesi1.mp4</span>
          <span>0:00 / 1:45:30</span>
        </div>
      </div>

      <h3 className="font-bold mb-3 flex items-center gap-2">
        <Video className="text-gray-600" size={18} /> Rekaman Zoom (Video 2 — Q&A Session)
      </h3>
      <div className="bg-[#0f172a] rounded-xl aspect-video relative overflow-hidden flex items-center justify-center group cursor-pointer">
        <div className="w-16 h-16 rounded-full border-4 border-white/30 flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition">
          <Play size={32} fill="white" className="text-white ml-1" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 flex justify-between text-xs text-white">
          <span>rekaman_intro_web_dev_sesi2_QnA.mp4</span>
          <span>0:00 / 1:45:30</span>
        </div>
      </div>
    </div>

    <div className="lg:col-span-4 space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-bold mb-6">Status P{pertemuan}</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Link Zoom</span>
            <span className="bg-[#d1e7dd] text-[#198754] px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1"><Check size={12} /> Hadir</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Rekaman Video 1</span>
            <span className="bg-[#d1e7dd] text-[#198754] px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1"><Check size={12} /> Selesai</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Rekaman Video 2</span>
            <span className="bg-[#fcf3d1] text-[#b8860b] px-3 py-1 rounded-full text-[10px] font-bold">60% ditonton</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Latihan Test Formatif</span>
            <span className="bg-[#d1e7dd] text-[#198754] px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1"><Check size={12} /> 9/10</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Upload In-Text Activity</span>
            <span className="bg-[#d1e7dd] text-[#198754] px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1"><Check size={12} /> Submitted</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Latihan</span>
            <span className="bg-[#d1e7dd] text-[#198754] px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1"><Check size={12} /> Nilai: 80</span>
          </div>
        </div>
      </div>

      <div className="bg-[#d1e7dd] border border-[#a3cfbb] rounded-xl p-6 text-center shadow-sm">
        <div className="text-4xl mb-2 flex justify-center">
          📝🎯
        </div>
        <h3 className="font-bold text-lg text-black mb-1">Pertemuan {pertemuan} Selesai</h3>
        <p className="text-sm text-gray-700">Semua tugas sudah dikumpulkan</p>
      </div>
    </div>
  </div>
);

const TabViewMateri = () => (
  <div className="bg-white rounded-xl p-6 border border-gray-200">
    <h2 className="text-xl font-bold mb-6 text-black">Video Materi (2 Video)</h2>

    <h3 className="font-bold mb-3 text-sm text-black">Video 1 — Intro CSS Layout</h3>
    <div className="bg-[#0b1120] rounded-xl mb-2 relative overflow-hidden flex flex-col justify-between max-w-4xl shadow-md border border-gray-800 aspect-[21/9] group">

      <div className="text-center pt-6 font-mono text-blue-400 text-xs tracking-widest opacity-80">
        &larr; main axis &rarr;
      </div>

      <div className="flex-1 flex items-center justify-center px-12 z-0 relative">
        <div className="w-full border border-blue-900/40 rounded-xl p-5 flex justify-between items-center relative">
          <div className="w-[28%] aspect-[2.2/1] bg-[#1d3b7a] rounded-lg shadow-inner flex items-center justify-center font-mono text-blue-200 text-xs border border-blue-800/50">
            item
          </div>
          <div className="text-blue-500/70 font-bold">&rarr;</div>
          <div className="w-[28%] aspect-[2.2/1] bg-[#1d3b7a] rounded-lg shadow-inner flex items-center justify-center font-mono text-blue-200 text-xs border border-blue-800/50">
            item
          </div>
          <div className="text-blue-500/70 font-bold">&rarr;</div>
          <div className="w-[28%] aspect-[2.2/1] bg-[#1d3b7a] rounded-lg shadow-inner flex items-center justify-center font-mono text-blue-200 text-xs border border-blue-800/50">
            item
          </div>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer bg-transparent transition">
        <div className="w-16 h-16 rounded-full border-[3px] border-white/60 flex items-center justify-center bg-white/5 backdrop-blur-sm group-hover:scale-110 transition">
          <Play size={28} fill="white" className="text-white ml-1 opacity-90" />
        </div>
      </div>

      <div className="bg-[#0f172a] px-4 py-3 flex justify-between items-center text-xs border-t border-blue-900/30 z-20">
        <div className="bg-[#1e3a8a] text-blue-100 px-4 py-1.5 rounded text-[11px] font-bold">CSS Flexbox</div>
        <div className="font-mono text-blue-400 opacity-80 text-[11px]">
          justify-content: space-between; align-items: center;
        </div>
      </div>
    </div>
    <div className="h-2 w-full max-w-4xl bg-gray-200 rounded-full mb-8 flex overflow-hidden">
      <div className="h-full bg-[#5928e5] w-[45%] rounded-full"></div>
    </div>

    <h3 className="font-bold mb-3 text-sm text-black">Video 2 — CSS Flexbox (TikTok)</h3>
    <div className="bg-[#d4d4d8] rounded-xl mb-8 relative overflow-hidden flex items-center justify-center cursor-pointer max-w-4xl h-40 shadow-inner border border-gray-300 group transition hover:bg-[#e4e4e7]">
      <div className="flex items-center gap-4 z-10">
        <div className="w-14 h-14 rounded-full border-[3px] border-gray-500 flex items-center justify-center bg-transparent group-hover:scale-105 transition">
          <Play size={28} className="text-gray-600 ml-1" />
        </div>
        <div className="text-black">
          <div className="font-bold text-sm mb-0.5">tiktok.com/flexbox-guide</div>
          <div className="text-gray-600 text-[11px] font-medium">Klik untuk buka di TikTok</div>
        </div>
      </div>
    </div>

    <h3 className="font-bold mb-4 text-sm text-black">Sub Materi</h3>
    <div className="space-y-4 max-w-4xl">
      <div className="border border-gray-300 rounded-xl p-4 flex justify-between items-center hover:bg-gray-50 transition cursor-pointer shadow-sm bg-white">
        <div className="flex items-center gap-3">
          <FileText className="text-gray-300" fill="#e5e7eb" size={20} />
          <span className="font-bold text-black text-sm">Sub Materi 1: Box Model</span>
        </div>
        <button className="bg-[#198754] hover:bg-green-700 text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-2 transition shadow-sm">
          <Download size={14} /> Download PDF
        </button>
      </div>
      <div className="border border-gray-300 rounded-xl p-4 flex justify-between items-center hover:bg-gray-50 transition cursor-pointer shadow-sm bg-white">
        <div className="flex items-center gap-3">
          <FileText className="text-gray-300" fill="#e5e7eb" size={20} />
          <span className="font-bold text-black text-sm">Sub Materi 2: Flexbox</span>
        </div>
        <button className="bg-[#198754] hover:bg-green-700 text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-2 transition shadow-sm">
          <Download size={14} /> Download PDF
        </button>
      </div>
    </div>
  </div>
);

const TabViewPDF = () => (
  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
    <div className="bg-gray-500 text-white p-4 flex justify-between items-center">
      <div className="font-medium text-sm">css_flexbox_material.pdf</div>
      <div className="flex items-center gap-3">
        <button className="bg-white text-gray-700 px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 hover:bg-gray-100 transition shadow-sm">
          <Download size={14} /> Download
        </button>
        <button className="bg-gray-400/50 hover:bg-gray-400 text-white px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 transition">
          - Zoom
        </button>
        <span className="text-sm font-medium bg-gray-400/30 px-3 py-1.5 rounded-md">100%</span>
        <button className="bg-gray-400/50 hover:bg-gray-400 text-white px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 transition">
          + Zoom
        </button>
        <div className="bg-gray-400/50 px-3 py-1.5 rounded-md text-sm font-medium ml-2">
          Hal 2/18
        </div>
      </div>
    </div>

    <div className="bg-gray-100 p-8 flex justify-center">
      <div className="bg-white shadow-xl max-w-4xl w-full min-h-[800px] p-12 relative rounded-sm">
        <h1 className="text-center text-3xl font-bold mb-12 text-gray-800">CSS Flexbox Layout</h1>

        <h2 className="text-xl font-bold mb-4 text-gray-800">1. Pengertian Flexbox</h2>
        <div className="space-y-3 mb-10">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>

        <h2 className="text-xl font-bold mb-4 text-gray-800">2. Flex Container Properties</h2>
        <div className="space-y-3 mb-6">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-11/12"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
        </div>

        <div className="bg-gray-100 rounded-lg p-6 font-mono text-sm text-gray-700 mb-10 h-32 border border-gray-200">
          display: flex;<br />
          flex-direction: row;<br />
          justify-content: center;
        </div>

        <h2 className="text-xl font-bold mb-4 text-gray-800">3. Flex Item Properties</h2>
        <div className="space-y-3 mb-10">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
        </div>

        <div className="absolute right-4 top-12 bottom-12 w-4 flex flex-col justify-between items-center text-gray-400">
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-transparent border-b-gray-400 cursor-pointer hover:border-b-gray-600"></div>
          <div className="w-2 bg-gray-200 flex-1 my-2 rounded-full relative cursor-pointer">
            <div className="absolute top-0 left-0 right-0 h-1/4 bg-gray-400 rounded-full hover:bg-gray-500"></div>
          </div>
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-transparent border-t-gray-400 cursor-pointer hover:border-t-gray-600"></div>
        </div>
      </div>
    </div>
  </div>
);

const TabTestFormatif = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div className="lg:col-span-8 space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-700">Soal 1 dari 10</h2>
          <span className="bg-[#f8d7da] text-[#dc3545] px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1">
            <XCircle size={16} /> Salah
          </span>
        </div>
        <p className="font-medium text-lg mb-6">
          Bahasa pemrograman yang digunakan untuk membuat website menjadi interaktif adalah...
        </p>

        <div className="space-y-3">
          <div className="border border-gray-300 rounded-lg p-4 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition">
            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
            <span>A. HTML</span>
          </div>
          <div className="border border-gray-300 rounded-lg p-4 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition">
            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
            <span>B. CSS</span>
          </div>
          <div className="border border-transparent bg-[#d1e7dd] rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#198754] flex items-center justify-center"></div>
              <span className="font-bold text-gray-900">C. Java Script</span>
            </div>
            <span className="font-bold text-gray-900 flex items-center gap-1"><ArrowLeft size={16} /> Benar</span>
          </div>
          <div className="border border-[#dc3545] bg-[#f8d7da] rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#dc3545]"></div>
              <span className="font-bold text-[#842029]">D. Java</span>
            </div>
            <span className="font-bold text-[#842029] flex items-center gap-1"><ArrowLeft size={16} /> Kamu</span>
          </div>
        </div>

        <div className="mt-4 bg-[#f8d7da] border border-[#f5c2c7] rounded-lg p-4 flex gap-3 text-sm text-[#842029]">
          <div className="w-2 h-2 rounded-full bg-[#dc3545] mt-1.5 shrink-0"></div>
          <div>
            <strong>AI:</strong> Jawaban salah. Jawaban benar adalah C — Java Script, dibahas di Materi 1 sesi pembukaan.
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-700">Soal 2 dari 10</h2>
          <span className="bg-[#d1e7dd] text-[#198754] px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1">
            <Check size={16} /> Benar
          </span>
        </div>
        <p className="font-medium text-lg mb-6">
          Fungsi utama CSS dalam web development adalah...
        </p>

        <div className="space-y-3">
          <div className="border border-gray-300 rounded-lg p-4 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition">
            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
            <span>A. Mengatur logika program</span>
          </div>
          <div className="border border-gray-300 rounded-lg p-4 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition">
            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
            <span>B. Mengelola database</span>
          </div>
          <div className="border border-transparent bg-[#d1e7dd] rounded-lg p-4 flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-[#198754]"></div>
            <span className="font-bold text-gray-900">C. Mengatur tampilan halaman web</span>
          </div>
          <div className="border border-gray-300 rounded-lg p-4 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition">
            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
            <span>D. Menghubungkan server</span>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-[#d1e7dd] to-white border border-[#a3cfbb] rounded-lg p-4 flex gap-3 text-sm text-[#0f5132]">
          <div className="w-2 h-2 rounded-full bg-[#198754] mt-1.5 shrink-0"></div>
          <div>
            <strong>AI :</strong> Jawaban Benar
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-4">
        <button className="bg-white border border-gray-300 text-black font-bold py-3 px-8 rounded-xl flex-1 hover:bg-gray-50 transition shadow-sm">
          Sebelumnya
        </button>
        <button className="bg-white border border-gray-300 text-black font-bold py-3 px-8 rounded-xl flex-1 hover:bg-gray-50 transition shadow-sm">
          Selanjutnya
        </button>
      </div>
    </div>

    <div className="lg:col-span-4 space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-center mb-6">Navigasi Soal</h2>

        <div className="grid grid-cols-5 gap-3 mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <div key={num} className="flex flex-col items-center hover:opacity-80 cursor-pointer transition">
              <div className="w-10 h-10 rounded-t-lg bg-gray-100 flex items-center justify-center font-bold text-lg border border-gray-200 border-b-0">
                {num}
              </div>
              <div className={`w-10 h-5 rounded-b-lg flex items-center justify-center text-white ${num === 1 ? 'bg-[#dc3545]' : 'bg-[#198754]'}`}>
                {num === 1 ? <span className="text-[10px] font-bold">X</span> : <Check size={14} strokeWidth={3} />}
              </div>
            </div>
          ))}
        </div>

        <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 rounded-lg border border-gray-300 transition text-sm">
          Cek Nilai
        </button>
      </div>

      <div className="bg-gradient-to-b from-[#e0cffc] to-white rounded-xl p-8 border border-[#c5a6fc] text-center shadow-sm">
        <div className="text-sm font-medium text-gray-600 mb-2">Nilai Anda</div>
        <div className="text-7xl font-bold text-[#5928e5] mb-2 leading-none">90</div>
        <div className="text-sm text-gray-500 mb-4">dari 100</div>
        <div className="text-[10px] text-gray-400">AI sudah mengoreksi otomatis</div>
      </div>
    </div>
  </div>
);

const TabInTextActivity = ({ pertemuan }: { pertemuan: number }) => (
  <div className="space-y-6">
    <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
      <h2 className="text-2xl font-bold mb-2 text-black">In-Text Activity P{pertemuan}</h2>
      <p className="text-sm text-gray-600 mb-8">Buat layout CSS sederhana dan upload screenshot hasilnya + file zip project</p>

      <h3 className="text-xl font-medium mb-4 text-gray-800">Submission status</h3>

      <div className="border border-gray-200 rounded-lg overflow-hidden text-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
          <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Submission status</div>
          <div className="bg-[#d1e7dd] p-4 md:col-span-3 text-gray-700">Submitted for grading</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
          <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Grading status</div>
          <div className="p-4 md:col-span-3 text-gray-700">Not graded</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
          <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Due date</div>
          <div className="p-4 md:col-span-3 text-gray-700">Sunday, 19 Maret 2026, 12:00 AM</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
          <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Time remaining</div>
          <div className="bg-[#d1e7dd] p-4 md:col-span-3 text-gray-700">Assignment was submitted 2 hours 27 mins early</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
          <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Last modified</div>
          <div className="p-4 md:col-span-3 text-gray-700">Monday, 8 December 2025, 9:32 PM</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">File submissions</div>
          <div className="p-4 md:col-span-3 text-gray-700 space-y-2">
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-gray-500" /> <span className="text-blue-600 hover:underline cursor-pointer">screenshot_1.png</span> <span className="text-xs text-gray-500">Monday, 8 December 2025, 9:32 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-gray-500" /> <span className="text-blue-600 hover:underline cursor-pointer">program_html.zip</span> <span className="text-xs text-gray-500">Monday, 8 December 2025, 9:32 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg text-sm flex items-center gap-2 transition border border-gray-300 shadow-sm">
          <Edit size={16} /> Edit Upload
        </button>
      </div>
    </div>

    <div className="bg-[#d1e7dd] border border-[#a3cfbb] rounded-xl p-6 flex items-center gap-3 text-lg text-gray-800 shadow-sm">
      <div className="w-6 h-6 rounded-full bg-[#198754] flex-shrink-0"></div>
      Upload sudah berhasil dikirim · Menunggu penilaian Asisten
    </div>
  </div>
);

const TabLatihan = ({ pertemuan }: { pertemuan: number }) => (
  <div className="bg-[#d1e7dd] border border-[#a3cfbb] rounded-xl p-6 shadow-sm max-w-5xl">
    <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-black">
      <div className="w-5 h-5 rounded-full bg-[#198754]"></div>
      Latihan Pertemuan {pertemuan}
    </h2>
    <p className="text-gray-800 mb-6 font-medium">
      "Apa yang kamu pelajari dari pertemuan {pertemuan === 1 ? 'pertama' : pertemuan === 2 ? 'kedua' : pertemuan === 3 ? 'ketiga' : 'ini'} ini tentang Web Development?"
    </p>

    <div className="bg-[#e9ecef] border border-gray-300 rounded-lg p-5 mb-6 text-gray-800 text-sm leading-relaxed">
      Dari pertemuan {pertemuan === 1 ? 'pertama' : pertemuan === 2 ? 'kedua' : pertemuan === 3 ? 'ketiga' : 'ini'}, saya belajar bahwa web development mencakup frontend dan backend. Frontend
      mengurusi tampilan seperti HTML, CSS, dan JavaScript, sementara backend mengurusi logika server dan
      database...
    </div>

    <div className="border border-[#a3cfbb] rounded-lg p-4 flex items-center gap-3 text-sm text-gray-900">
      <div className="w-5 h-5 rounded-full bg-[#198754] flex-shrink-0"></div>
      Sudah submit · AI Skor Referensi: 82 · Nilai Final Asisten: 80
    </div>
  </div>
);

const TabZoomRekamanBerjalan = ({ pertemuan }: { pertemuan: number }) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-gray-200">
      <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
        <Video className="text-gray-600" /> Online Meeting (Zoom/Meet)
      </h2>

      <div className="bg-[#e8f1f8] border border-[#c6e5ff] rounded-xl p-4 flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#2d8cff] rounded-xl flex items-center justify-center text-white">
            <Video size={24} />
          </div>
          <div>
            <h3 className="font-bold text-black">Masuk Kelas Zoom</h3>
            <p className="text-xs text-gray-500">zoom.us/j/123456789 · Rabu 09:00 WIB</p>
          </div>
        </div>
        <button className="bg-[#a3cfbb] text-white px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-sm hover:bg-[#8bbfa5] transition">
          Buka Link
        </button>
      </div>

      <h3 className="font-bold mb-3 flex items-center gap-2">
        <Video className="text-gray-600" size={18} /> Rekaman Zoom (Upload Setelah Live)
      </h3>
      <div className="bg-[#8f9bb3] rounded-xl aspect-video relative overflow-hidden flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-4 border-gray-600 flex items-center justify-center bg-gray-500/50">
          <Play size={32} fill="gray" className="text-gray-600 ml-1" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-3 flex justify-between text-xs text-white">
          <span>rekaman_p3_CSS Layout & Flexbox.mp4</span>
          <span>0:00 / 1:45:30</span>
        </div>
      </div>
    </div>

    <div className="lg:col-span-4 space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h2 className="text-lg font-bold mb-6">Status P{pertemuan}</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Link Zoom</span>
            <span className="bg-[#d1e7dd] text-[#198754] px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1"><Check size={12} /> Hadir</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Rekaman Video 1</span>
            <span className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold">Belum Upload</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Test Formatif</span>
            <span className="bg-[#fcf3d1] text-[#b8860b] px-3 py-1 rounded-full text-[10px] font-bold">Belum Di kerjakan</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">In-Text Activity</span>
            <span className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold">Belum Submit</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Latihan</span>
            <span className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold">Belum Dikerjakan</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const TabLatihanPG = ({ pertemuan }: { pertemuan: number }) => {
  const [started, setStarted] = useState(false);

  if (!started) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 max-w-5xl">
        <h2 className="text-xl font-bold text-black mb-1">Test Formatif P{pertemuan} — CSS Layout</h2>
        <p className="text-sm text-gray-500 mb-6">10 soal · AI Auto Koreksi setelah submit</p>

        <div className="bg-[#e8f4fa] border border-[#b8daff] text-[#0c5460] rounded-lg p-4 mb-6 flex items-center gap-2 text-sm">
          <div className="w-3 h-3 rounded-full bg-[#2d8cff] shrink-0"></div>
          Kamu belum mengerjakan latihan ini. Tonton video materi dulu sebelum mengerjakan latihan.
        </div>

        <button onClick={() => setStarted(true)} className="w-full bg-[#198754] hover:bg-[#157347] text-white font-bold py-3 rounded-lg flex justify-center items-center gap-2 transition shadow-sm">
          Mulai Test Formatif <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 space-y-6">
        <div className="mb-4">
          <button onClick={() => setStarted(false)} className="text-gray-600 hover:text-black flex items-center gap-1 text-sm font-medium transition">
            <ArrowLeft size={14} /> Kembali ke P{pertemuan} › <span className="text-blue-500">Test Formatif P{pertemuan}</span>
          </button>
          <h1 className="text-2xl font-bold mt-4">Test Formatif — P{pertemuan} CSS Layout (10 Soal)</h1>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-700">Soal 1 dari 10</h2>
            <span className="bg-[#d1e7dd] text-[#198754] px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              Dijawab <Check size={14} />
            </span>
          </div>
          <p className="font-medium text-sm mb-6">
            Bahasa pemrograman yang digunakan untuk membuat website menjadi interaktif adalah...
          </p>

          <div className="space-y-3 text-sm">
            <div className="border border-gray-300 rounded-lg p-3 flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gray-200"></div>
              <span>A. HTML</span>
            </div>
            <div className="border border-gray-300 rounded-lg p-3 flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gray-200"></div>
              <span>B. CSS</span>
            </div>
            <div className="border border-transparent bg-[#d1e7dd] rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#198754] flex items-center justify-center"></div>
                <span className="font-bold text-gray-900">C. Java Script</span>
              </div>
              <span className="font-bold text-gray-900 flex items-center gap-1"><ArrowLeft size={14} /> Benar</span>
            </div>
            <div className="border border-[#dc3545] bg-[#f8d7da] rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#dc3545]"></div>
                <span className="font-bold text-[#842029]">D. Java</span>
              </div>
              <span className="font-bold text-[#842029] flex items-center gap-1"><ArrowLeft size={14} /> Kamu</span>
            </div>
          </div>

          <div className="mt-4 bg-[#f8d7da] border border-[#f5c2c7] rounded-lg p-3 flex gap-2 text-xs text-[#842029]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#dc3545] mt-1 shrink-0"></div>
            <div>
              <strong>AI:</strong> Jawaban salah. Jawaban benar adalah C — Java Script, dibahas di Materi 1 sesi pembukaan.
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-700">Soal 2 dari 10</h2>
            <span className="bg-[#fcf3d1] text-[#b8860b] px-4 py-1 rounded-full text-xs font-bold">
              Dikerjakan
            </span>
          </div>
          <p className="font-medium text-sm mb-6">
            Fungsi utama CSS dalam web development adalah...
          </p>

          <div className="space-y-3 text-sm">
            <div className="border border-gray-300 rounded-lg p-3 flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gray-200"></div>
              <span>A. Mengatur logika program</span>
            </div>
            <div className="border border-gray-300 rounded-lg p-3 flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gray-200"></div>
              <span>B. Mengelola database</span>
            </div>
            <div className="border border-[#c5a6fc] bg-[#e0cffc] rounded-lg p-3 flex items-center gap-3 shadow-sm">
              <div className="w-5 h-5 rounded-full bg-[#5928e5]"></div>
              <span className="font-bold text-gray-900">C. Mengatur tampilan halaman web</span>
            </div>
            <div className="border border-gray-300 rounded-lg p-3 flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gray-200"></div>
              <span>D. Menghubungkan server</span>
            </div>
          </div>

          <div className="mt-4 bg-[#e0cffc] border border-[#c5a6fc] rounded-lg p-3 flex gap-2 text-xs text-[#5928e5]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#5928e5] mt-1 shrink-0"></div>
            <div>AI akan menilai otomatis setelah kamu submit jawaban ini</div>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <button className="bg-white border border-gray-300 text-black font-bold py-2.5 px-6 rounded-xl hover:bg-gray-50 transition shadow-sm text-sm">
            Sebelumnya
          </button>
          <button className="bg-white border border-gray-300 text-black font-bold py-2.5 px-6 rounded-xl hover:bg-gray-50 transition shadow-sm text-sm">
            Selanjutnya
          </button>
          <button className="bg-[#20c997] hover:bg-[#1ba87e] text-white font-bold py-2.5 px-6 rounded-xl transition shadow-sm text-sm ml-auto">
            Submit Semua
          </button>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mt-[80px]">
          <h2 className="text-sm font-bold text-center mb-6">Navigasi Soal</h2>

          <div className="grid grid-cols-5 gap-2 mb-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
              <div key={num} className="flex flex-col items-center">
                <div className={`w-10 h-8 flex items-center justify-center font-bold text-sm border ${num === 1 ? 'border-[#198754] bg-[#d1e7dd]' : num === 2 ? 'border-[#5928e5] bg-[#e0cffc]' : 'border-gray-300 bg-gray-200'} border-b-0 rounded-t-sm`}>
                  {num}
                </div>
                <div className={`w-10 h-3 rounded-b-sm flex items-center justify-center text-white ${num === 1 ? 'bg-[#198754]' : num === 2 ? 'bg-[#5928e5]' : 'bg-gray-400'}`}>
                  {num === 1 && <Check size={10} strokeWidth={4} />}
                </div>
              </div>
            ))}
          </div>

          <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 rounded border border-gray-300 transition text-xs font-bold">
            Selesaikan Latihan
          </button>
        </div>
      </div>
    </div>
  );
};

const TabLatihanUploadBerjalan = ({ pertemuan }: { pertemuan: number }) => (
  <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm max-w-5xl">
    <h2 className="text-2xl font-bold mb-2 text-black">In-Text Activity P{pertemuan}</h2>
    <p className="text-sm text-gray-800 mb-8">Buat layout CSS dengan Flexbox dan upload screenshot + file zip project</p>

    <h3 className="text-xl font-medium mb-4 text-gray-800">Submission status</h3>

    <div className="border border-gray-200 rounded-lg overflow-hidden text-sm mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
        <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Submission status</div>
        <div className="p-4 md:col-span-3 text-gray-400">Nothing has been submitted for this assignment</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
        <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Grading status</div>
        <div className="p-4 md:col-span-3 text-gray-800">Not graded</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
        <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Due date</div>
        <div className="p-4 md:col-span-3 text-gray-800">Sunday, 2 April 2026, 12:00 AM</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
        <div className="bg-gray-50 font-bold p-4 text-gray-800 md:border-r border-gray-200">Time remaining</div>
        <div className="p-4 md:col-span-3 text-[#dc3545]">13 days 5 hours (Deadline belum lewat)</div>
      </div>

      <div className="p-8 flex justify-center">
        <div className="border-2 border-dashed border-gray-300 rounded-xl w-full max-w-3xl py-12 flex flex-col items-center justify-center bg-white">
          <div className="text-yellow-400 mb-4">
            <FileText size={48} className="text-[#facc15]" fill="#facc15" />
          </div>
          <p className="text-gray-800 font-medium mb-1">Belum ada file yang diupload</p>
          <p className="text-gray-400 text-xs">Klik untuk upload Screenshot (.png/.jpg) dan File Program (.zip)</p>
        </div>
      </div>
    </div>

    <button className="bg-[#1967d2] hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg text-sm transition">
      Upload File
    </button>
  </div>
);

const TabRefleksiBerjalan = ({ pertemuan }: { pertemuan: number }) => (
  <div className="bg-[#d1e7dd] border border-[#a3cfbb] rounded-xl p-6 shadow-sm max-w-5xl">
    <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-black">
      <div className="w-5 h-5 rounded-full bg-[#198754]"></div>
      Latihan Pertemuan {pertemuan}
    </h2>
    <p className="text-gray-800 mb-6 font-medium">
      "Jelaskan apa yang kamu pelajari tentang CSS Flexbox dan bagaimana penerapannya dalam membuat layout web yang responsif?"
    </p>

    <textarea
      className="w-full bg-[#e9ecef] border border-gray-300 rounded-lg p-5 mb-6 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#a3cfbb] min-h-[120px] resize-none"
      placeholder="Tuliskan Jawabanmu....."
    ></textarea>

    <div className="bg-[#a8c6db] border border-[#85a9c5] rounded-lg p-4 flex items-center gap-3 text-sm text-gray-800 mb-6">
      <div className="w-3 h-3 rounded-full bg-[#1967d2] flex-shrink-0"></div>
      AI akan beri skor referensi · Nilai final ditentukan Asisten · Jawaban di-input sendiri oleh kamu
    </div>

    <div className="flex justify-center">
      <button className="bg-[#198754] hover:bg-[#157347] text-white font-bold py-3 px-12 rounded-lg transition text-sm shadow-sm">
        Submit Latihan
      </button>
    </div>
  </div>
);

const pertemuanData: Record<number, { title: string; date: string; status: 'selesai' | 'berjalan' | 'belum' }> = {
  1: { title: 'Intro Web Dev', date: '5 Mar 2025', status: 'selesai' },
  2: { title: 'HTML Dasar', date: '12 Mar 2025', status: 'selesai' },
  3: { title: 'CSS Layout', date: '19 Mar 2025', status: 'berjalan' },
  4: { title: 'CSS Flexbox', date: '26 Mar 2025', status: 'belum' },
  5: { title: 'JavaScript Intro', date: '2 Apr 2025', status: 'belum' },
};

const DetailKursus: React.FC = () => {
  const [searchParams] = useSearchParams();
  const courseTitle = searchParams.get('title') || 'Web Dev Bootcamp — Beginner';

  const [selectedPertemuan, setSelectedPertemuan] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<string>('Zoom Rekaman');

  if (selectedPertemuan !== null) {
    const pData = pertemuanData[selectedPertemuan] || { title: 'Detail Pertemuan', date: 'TBD' };

    return (
      <div className="p-8 bg-[#e8e9eb] min-h-screen pb-20">
        <div className="max-w-[1400px] mx-auto w-full mb-4">
          <button onClick={() => setSelectedPertemuan(null)} className="flex items-center text-gray-700 hover:text-black font-medium transition">
            <ArrowLeft size={16} className="mr-2" /> List Pertemuan <span className="mx-2 font-light">›</span> P{selectedPertemuan} — {pData.title}
          </button>
        </div>

        <div className="max-w-[1400px] mx-auto w-full mb-6">
          <div className="bg-gradient-to-r from-[#1e4d7b] to-[#2d6fae] rounded-xl p-4 text-white shadow-md flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-white/20 to-transparent"></div>
            <div className="relative z-10">
              <h1 className="text-2xl font-bold mb-1">P{selectedPertemuan}— {pData.title}</h1>
              <p className="text-xs text-blue-100">Web Dev Bootcamp - Micro Learning - {pData.date}</p>
            </div>
            <div className="relative z-10 flex items-center gap-4">
              <span className="bg-[#d1e7dd] text-[#198754] px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 border border-[#a3cfbb]">
                <Check size={14} /> Selesai
              </span>
              <button className="bg-[#153a5e] hover:bg-[#0f2c48] border border-white/20 text-white font-bold text-sm px-5 py-2.5 rounded-lg flex items-center gap-2 transition shadow-sm">
                P{selectedPertemuan + 1} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto w-full mb-6 flex flex-wrap gap-3 pb-2">
          <button
            onClick={() => setSelectedPertemuan(null)}
            className="whitespace-nowrap flex items-center gap-2 bg-white px-5 py-2.5 rounded-xl text-sm font-bold border border-gray-300 text-gray-700 hover:bg-gray-50 transition shadow-sm"
          >
            <ArrowLeft size={16} /> Kembali
          </button>

          {['Zoom Rekaman', 'View Materi', 'View PDF', 'Test Formatif', 'In-Text Activity', 'Latihan'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-sm font-bold border flex items-center gap-2 transition shadow-sm ${activeTab === tab
                  ? 'bg-white border-gray-300 text-black'
                  : 'bg-white/70 border-transparent text-gray-600 hover:bg-white hover:border-gray-300'
                }`}
            >
              {tab === 'Zoom Rekaman' && <Video size={16} className={activeTab === tab ? "text-gray-800" : "text-gray-500"} />}
              {tab === 'View Materi' && <FileText size={16} className={activeTab === tab ? "text-gray-800" : "text-gray-500"} />}
              {tab === 'View PDF' && <FileText size={16} className={activeTab === tab ? "text-gray-800" : "text-gray-500"} />}
              {(tab === 'Test Formatif') && <Edit size={16} className={activeTab === tab ? "text-gray-800" : "text-gray-500"} />}
              {(tab === 'In-Text Activity' || tab === 'Latihan') && <Edit size={16} className={activeTab === tab ? "text-gray-800" : "text-gray-500"} />}
              {tab}
            </button>
          ))}
        </div>

        <div className="max-w-[1400px] mx-auto w-full">
          {activeTab === 'Zoom Rekaman' && (pData.status === 'selesai' ? <TabZoomRekaman pertemuan={selectedPertemuan} /> : <TabZoomRekamanBerjalan pertemuan={selectedPertemuan} />)}
          {activeTab === 'View Materi' && <TabViewMateri />}
          {activeTab === 'View PDF' && <TabViewPDF />}

          {activeTab === 'Test Formatif' && (pData.status === 'selesai' ? <TabTestFormatif /> : <TabLatihanPG pertemuan={selectedPertemuan} />)}

          {activeTab === 'In-Text Activity' && (pData.status === 'selesai' ? <TabInTextActivity pertemuan={selectedPertemuan} /> : <TabLatihanUploadBerjalan pertemuan={selectedPertemuan} />)}

          {activeTab === 'Latihan' && (pData.status === 'selesai' ? <TabLatihan pertemuan={selectedPertemuan} /> : <TabRefleksiBerjalan pertemuan={selectedPertemuan} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-[#e8e9eb] min-h-screen pb-20">
      <div className="max-w-[1400px] mx-auto w-full mb-8">
        <div className="bg-[#1e4d7b] rounded-xl p-6 text-white shadow-md flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold mb-2">{courseTitle}</h1>
            <div className="flex items-center gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white">Berlangsung</span>
              <span className="text-sm text-blue-200">5 Mar - 30 Jun 2026</span>
            </div>
          </div>
          <div className="w-[200px] flex items-center gap-3">
            <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden flex">
              <div className="h-full bg-blue-500 w-[21%]"></div>
              <div className="h-full bg-white w-[79%]"></div>
            </div>
            <span className="text-xs font-bold text-blue-200">3/14</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-black mb-1">List 14 Pertemuan</h2>
            <p className="text-xs text-black">Klik pertemuan untuk lihat materi - Selesaikan berurutan untuk unlock pertemuan berikutnya</p>
          </div>

          <div className="space-y-4">
            <div onClick={() => setSelectedPertemuan(1)} className="bg-[#d1e7dd] border border-[#a3cfbb] rounded-xl p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#198754] text-white flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <div>
                  <h3 className="text-black font-bold text-lg leading-tight">Pertemuan 1 — Intro Web Dev</h3>
                  <p className="text-gray-500 text-xs mt-1">Zoom • 2 video • Ada refleksi • 5 Mar</p>
                </div>
              </div>
              <div className="text-[#198754] text-sm font-medium flex items-center gap-1">
                Selesai <span className="text-xs">✓</span>
              </div>
            </div>

            <div onClick={() => setSelectedPertemuan(2)} className="bg-[#d1e7dd] border border-[#a3cfbb] rounded-xl p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#198754] text-white flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <div>
                  <h3 className="text-black font-bold text-lg leading-tight">Pertemuan 2 — HTML Dasar</h3>
                  <p className="text-gray-500 text-xs mt-1">Zoom + Upload • 3 video • Ada latihan • 12 Mar</p>
                </div>
              </div>
              <div className="text-[#198754] text-sm font-medium flex items-center gap-1">
                Selesai <span className="text-xs">✓</span>
              </div>
            </div>

            <div onClick={() => setSelectedPertemuan(3)} className="bg-[#e0cffc] border border-[#c5a6fc] rounded-xl p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#5928e5] text-white flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <div>
                  <h3 className="text-black font-bold text-lg leading-tight">Pertemuan 3 — CSS Layout <span className="text-black ml-1 text-base">← Aktif</span></h3>
                  <p className="text-gray-500 text-xs mt-1">Micro • 2 video TikTok • Ada refleksi & latihan • 19 Mar</p>
                </div>
              </div>
              <div className="bg-[#fcf3d1] text-[#b8860b] px-3 py-1 rounded-full text-[10px] font-bold">
                Sedang Berjalan
              </div>
            </div>

            <div className="bg-white border border-gray-300 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gray-200 text-gray-400 flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <div>
                  <h3 className="text-black font-bold text-lg leading-tight">Pertemuan 4 — CSS Flexbox</h3>
                  <p className="text-gray-400 text-xs mt-1">DF • 26 Mar • Tersedia setelah P3 selesai</p>
                </div>
              </div>
              <div className="bg-gray-200 text-gray-500 px-4 py-1 rounded-full text-[11px] font-bold">
                Belum
              </div>
            </div>

            <div className="bg-white border border-gray-300 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gray-200 text-gray-400 flex items-center justify-center font-bold text-xl">
                  5
                </div>
                <div>
                  <h3 className="text-gray-400 font-bold text-lg leading-tight flex items-center gap-2">
                    Pertemuan 5 — JavaScript Intro
                    <span className="text-gray-400 text-sm">🔒</span>
                  </h3>
                  <p className="text-gray-400 text-xs mt-1">Belum terbuka</p>
                </div>
              </div>
              <div className="bg-gray-200 text-gray-500 px-3 py-1 rounded-full text-[11px] font-bold">
                Terkunci
              </div>
            </div>

            <div className="bg-white border border-gray-300 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-10 rounded-lg bg-gray-200 text-gray-400 flex items-center justify-center font-bold text-base">
                  6-14
                </div>
                <div>
                  <h3 className="text-gray-400 font-bold text-lg leading-tight flex items-center gap-2">
                    Pertemuan 6-14 — Lanjutan
                    <span className="text-gray-400 text-sm">🔒</span>
                  </h3>
                  <p className="text-gray-400 text-xs mt-1">DF • 26 Mar • Tersedia setelah P3 selesai</p>
                </div>
              </div>
              <div className="bg-gray-200 text-gray-500 px-3 py-1 rounded-full text-[11px] font-bold">
                Terkunci
              </div>
            </div>

          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-black mb-6">Progress Kursus</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-black mb-2">
                  <span>Pertemuan Selesai</span>
                  <span className="text-[#198754]">3/14</span>
                </div>
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#198754] w-[21%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-black mb-2">
                  <span>Refleksi Submit</span>
                  <span className="text-[#5928e5]">2/14</span>
                </div>
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#5928e5] w-[14%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-black mb-2">
                  <span>Latihan Selesai</span>
                  <span className="text-[#b8860b]">2/14</span>
                </div>
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#b8860b] w-[14%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-black mb-4">Status Nilai</h2>
            <div className="divide-y divide-gray-100">
              <div className="py-3 flex justify-between items-center">
                <span className="text-sm font-medium text-black">Rata Test Formatif</span>
                <span className="text-base font-bold text-[#198754]">85</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-sm font-medium text-black">Rata Latihan</span>
                <span className="text-base font-bold text-[#5928e5]">78</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-sm font-medium text-black">Ujian AI</span>
                <span className="text-base font-medium text-gray-400">Belum</span>
              </div>
            </div>
          </div>

          <div className="bg-[#c6e5ff] border border-blue-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#0d345e] mb-1">Ujian AI</h2>
            <p className="text-[#0d345e] text-xs mb-4">Tersedia setelah semua 14 pertemuan selesai</p>
            <button disabled className="w-full bg-gray-400 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 opacity-80 cursor-not-allowed">
              <span>🔒</span> Selesaikan semua pertemuan dulu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailKursus;

