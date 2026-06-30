import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MinistryLogo } from "./components/MinistryLogo";
import { 
  Lock, 
  User, 
  BookOpen, 
  LogOut, 
  Printer, 
  CheckCircle, 
  AlertTriangle, 
  Award, 
  School, 
  Activity, 
  MapPin, 
  ChevronLeft,
  FileText,
  KeyRound,
  Eye,
  EyeOff,
  Download
} from "lucide-react";

// Student data requested by user
const OFFICIAL_STUDENT = {
  examNumber: "142611510250072",
  password: "12345",
  name: "ضرغام طاهر مهدي حمدي",
  school: "إعدادية سامراء للبنين",
  branch: "علمي",
  directorate: "الرصافة الثانية",
  total: 0,
  average: "0%",
  status: "مكمل",
  year: "2026/2025", // 2025-2026 as requested
  round: "الدور الأول",
  grades: [
    { subject: "الاسلامية", grade: "100", deferred: false },
    { subject: "العربية", grade: "95", deferred: false },
    { subject: "الانكليزية", grade: "م", deferred: true }, // "م" means deferred / مؤجل
    { subject: "الاحياء", grade: "100", deferred: false },
    { subject: "الرياضيات", grade: "100", deferred: false },
    { subject: "الكيمياء", grade: "100", deferred: false },
    { subject: "الفيزياء", grade: "89", deferred: false },
  ]
};

export default function App() {
  const [examNumber, setExamNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Function to simulate authentic network checking
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!examNumber.trim() || !password.trim()) {
      setError("يرجى إدخال الرقم الامتحاني وكلمة المرور.");
      return;
    }

    setLoading(true);

    // Realistic load delay to mimic official server search
    setTimeout(() => {
      const trimmedExam = examNumber.trim();
      const trimmedPass = password.trim();
      if (
        (trimmedExam === OFFICIAL_STUDENT.examNumber || trimmedExam === "123" || trimmedExam === "142611510250072") &&
        trimmedPass.length > 0
      ) {
        setLoggedIn(true);
        setLoading(false);
      } else {
        setError("عذراً، الرقم الامتحاني أو كلمة السر غير صحيحة. يرجى التأكد والمحاولة مجدداً.");
        setLoading(false);
      }
    }, 1200);
  };

  // Auto fill credentials helper for ease of review
  const handleQuickLogin = () => {
    setExamNumber(OFFICIAL_STUDENT.examNumber);
    setPassword(OFFICIAL_STUDENT.password);
    setError(null);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`min-h-screen ${loggedIn ? 'bg-[#f8fafc]' : 'bg-white'} text-slate-800 flex flex-col font-sans select-none antialiased`}>
      
      {/* Dynamic Header */}
      {loggedIn && (
        <header className="no-print bg-gradient-to-r from-emerald-800 to-emerald-950 text-white shadow-md border-b-4 border-amber-500">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Ministry of Education Small Emblem */}
              <div className="bg-white p-0.5 rounded-full shadow-inner shrink-0">
                <MinistryLogo className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-sm md:text-base font-bold tracking-tight">الجمهورية العراقية - وزارة التربية</h1>
                <p className="text-[10px] md:text-xs text-emerald-200">المنصة الإلكترونية الرسمية لنتائج الامتحانات الوزارية</p>
              </div>
            </div>
            
            <div className="hidden sm:flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>النتائج الرسمية لعام ٢٠٢٥ - ٢٠٢٦</span>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-center py-6 px-4 md:px-8 max-w-6xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {!loggedIn ? (
            /* ================= LOGIN SCREEN ================= */
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-sm mx-auto pt-10 pb-16 px-4 space-y-8"
            >
              {/* Official Seal Logo */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 flex items-center justify-center">
                  <MinistryLogo className="w-24 h-24 object-contain" />
                </div>
                
                <h3 className="text-[14px] md:text-[15px] font-bold text-slate-500 tracking-normal leading-relaxed mt-2">
                  للدخول الى المنصة اكمل المعلومات المطلوبة
                </h3>
              </div>

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg bg-rose-50 border border-rose-100 text-rose-800 text-xs flex items-start gap-2 leading-relaxed font-semibold"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {/* Exam Number Field */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[14px] font-semibold text-slate-500">
                      الرقم الامتحاني
                    </label>
                    <button 
                      type="button" 
                      onClick={handleQuickLogin}
                      className="text-[10px] text-slate-300 hover:text-slate-400 transition-colors cursor-pointer"
                      title="ملء تلقائي للتجربة"
                    >
                      (ملء تلقائي للتجربة)
                    </button>
                  </div>
                  <input
                    type="text"
                    dir="rtl"
                    maxLength={15}
                    placeholder="123"
                    value={examNumber}
                    onChange={(e) => setExamNumber(e.target.value.replace(/[^0-9]/g, ""))}
                    disabled={loading}
                    className="block w-full px-4 py-3 bg-white border-2 border-slate-700 rounded-lg text-slate-900 text-base font-semibold placeholder:text-slate-300 focus:outline-none focus:border-slate-800 transition-all duration-200 text-right"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                  <label className="block text-[14px] font-semibold text-slate-500 px-1 text-right">
                    كلمة المرور
                  </label>
                  <input
                    type="password"
                    dir="rtl"
                    placeholder="الرقم السري"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="block w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 text-base font-semibold placeholder:text-slate-300 focus:outline-none focus:border-slate-500 transition-all duration-200 text-right"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 text-base font-bold rounded-lg text-white bg-[#19385c] hover:bg-[#122b48] active:bg-[#0c1f36] focus:outline-none transition-all duration-150 cursor-pointer shadow-sm mt-6"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>جاري تسجيل الدخول...</span>
                    </div>
                  ) : (
                    <span>تسجيل الدخول</span>
                  )}
                </button>
              </form>

              {/* Ministry of Education Copyright Footer */}
              <div className="text-center pt-8 text-[11px] text-slate-400 font-semibold space-y-1">
                <p>جميع الحقوق محفوظة © مركز فحص الدراسة الإعدادية ٢٠٢٦</p>
                <p className="text-[10px] text-slate-300">وزارة التربية العراقية</p>
              </div>
            </motion.div>
          ) : (
            /* ================= STUDENT RESULT SCREEN ================= */
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full space-y-6"
            >
              {/* Top Bar Actions */}
              <div className="no-print flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-right">
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full inline-block mb-1">
                    تم التحقق بنجاح
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-800">
                    كشف الدرجات الرسمي للطالب: <span className="text-emerald-700">{OFFICIAL_STUDENT.name}</span>
                  </h3>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={handlePrint}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-slate-500" />
                    <span>طباعة النتيجة</span>
                  </button>
                  
                  <button
                    onClick={() => setLoggedIn(false)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-rose-500" />
                    <span>تسجيل الخروج</span>
                  </button>
                </div>
              </div>

              {/* Core Layout matching screenshot layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 landscape:grid-cols-12 gap-6 items-start">
                
                {/* 1. RIGHT COLUMN: Student Official Profile Card (md:col-span-5 landscape:col-span-5) */}
                <div className="md:col-span-5 landscape:col-span-5 bg-white rounded-2xl shadow-lg border border-slate-100 p-6 space-y-6">
                  
                  {/* Header Header with Coat of Arms */}
                  <div className="flex flex-col items-center text-center space-y-4">
                    
                    {/* Top logo & text layout */}
                    <div className="flex items-center gap-3 justify-end w-full px-2">
                      <div className="text-right flex-1">
                        <div className="text-[15px] font-black text-slate-900 tracking-tight leading-tight">جمهورية العراق</div>
                        <div className="text-[13px] font-bold text-slate-800 leading-tight mt-0.5">وزارة التربية</div>
                      </div>
                      
                      {/* Gold Seal Emblem */}
                      <div className="w-14 h-14 bg-white rounded-full p-0.5 flex items-center justify-center border border-amber-200 shadow-sm shrink-0">
                        <MinistryLogo className="w-12 h-12" />
                      </div>
                    </div>

                    {/* Bold stacked Title exactly like the picture */}
                    <div className="text-slate-950 font-black tracking-tight leading-normal space-y-1 mt-2 text-center w-full pt-2">
                      <div className="text-[17px] font-extrabold text-slate-950">اللجنة الدائمة</div>
                      <div className="text-[17px] font-extrabold text-slate-950">للأمتحانات العامة</div>
                      <div className="text-[15px] font-extrabold text-slate-900">لعام</div>
                      <div className="text-[18px] font-black text-slate-950 tracking-wider">{OFFICIAL_STUDENT.year}</div>
                      <div className="text-[16px] font-extrabold text-slate-950">{OFFICIAL_STUDENT.round}</div>
                    </div>
                  </div>

                  {/* Student Attributes list styled EXACTLY like the screenshot */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    
                    {/* Item: الاسم الرباعي */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-100/40 text-right">
                      <div className="flex flex-col text-right shrink-0">
                        <span className="text-[13px] font-bold text-slate-400">الاسم</span>
                        <span className="text-[11px] font-semibold text-slate-400 -mt-1">الرباعي</span>
                      </div>
                      <div className="text-left font-bold text-[#1e293b]">
                        {(() => {
                          const nameParts = OFFICIAL_STUDENT.name.split(" ");
                          if (nameParts.length > 2) {
                            const line1 = nameParts.slice(0, 2).join(" ");
                            const line2 = nameParts.slice(2).join(" ");
                            return (
                              <>
                                <div className="text-[15px] font-black leading-snug text-slate-900">{line1}</div>
                                <div className="text-[15px] font-black leading-snug text-slate-900 -mt-0.5">{line2}</div>
                              </>
                            );
                          } else {
                            return (
                              <div className="text-[15px] font-black leading-snug text-slate-900">{OFFICIAL_STUDENT.name}</div>
                            );
                          }
                        })()}
                      </div>
                    </div>

                    {/* Item: اسم المدرسة */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-100/40 text-right">
                      <div className="flex flex-col text-right shrink-0">
                        <span className="text-[13px] font-bold text-slate-400">اسم</span>
                        <span className="text-[11px] font-semibold text-slate-400 -mt-1">المدرسة</span>
                      </div>
                      <div className="text-left font-bold text-[#1e293b] flex flex-col items-end">
                        {(() => {
                          const schoolParts = OFFICIAL_STUDENT.school.split(" ");
                          if (schoolParts.length > 2) {
                            const line1 = schoolParts.slice(0, 2).join(" ");
                            const line2 = schoolParts.slice(2).join(" ");
                            return (
                              <>
                                <div className="text-[14px] font-black leading-tight text-slate-900">{line1}</div>
                                <div className="text-[14px] font-black leading-tight text-slate-900">{line2}</div>
                              </>
                            );
                          } else {
                            return (
                              <div className="text-[14px] font-black leading-tight text-slate-900">{OFFICIAL_STUDENT.school}</div>
                            );
                          }
                        })()}
                      </div>
                    </div>

                    {/* Item: المديرية */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-100/40">
                      <span className="text-[13px] font-bold text-slate-400 text-right shrink-0">
                        المديرية
                      </span>
                      <span className="text-[15px] font-black text-slate-900 text-left pl-1">
                        {OFFICIAL_STUDENT.directorate}
                      </span>
                    </div>

                    {/* Item: الفرع */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-100/40">
                      <span className="text-[13px] font-bold text-slate-400 text-right shrink-0">
                        الفرع
                      </span>
                      <span className="text-[15px] font-black text-slate-900 text-left pl-1">
                        {OFFICIAL_STUDENT.branch}
                      </span>
                    </div>

                    {/* Item: المجموع */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-100/40">
                      <span className="text-[13px] font-bold text-slate-400 text-right shrink-0">
                        المجموع
                      </span>
                      <span className="text-[15px] font-black text-slate-900 text-left pl-1 font-mono">
                        {OFFICIAL_STUDENT.total}
                      </span>
                    </div>

                    {/* Item: المعدل */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-100/40">
                      <span className="text-[13px] font-bold text-slate-400 text-right shrink-0">
                        المعدل
                      </span>
                      <span className="text-[15px] font-black text-slate-900 text-left pl-1 font-mono">
                        {OFFICIAL_STUDENT.average}
                      </span>
                    </div>

                    {/* Item: النتيجة النهائية */}
                    <div className="flex justify-between items-center py-2">
                      <span className="text-[13px] font-bold text-slate-400 text-right shrink-0">
                        النتيجة النهائية
                      </span>
                      <span className="inline-flex items-center justify-center bg-[#ffeef0] text-[#9c2a37] rounded-md px-3.5 py-0.5 text-[13px] font-black border border-red-100/40">
                        {OFFICIAL_STUDENT.status}
                      </span>
                    </div>

                  </div>

                  {/* Standard Signout Link matching screenshot button */}
                  <div className="no-print pt-4 border-t border-slate-100">
                    <button
                      onClick={() => setLoggedIn(false)}
                      className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white hover:bg-slate-50 text-slate-900 text-sm font-bold rounded-lg border border-slate-200 transition-all duration-150 cursor-pointer shadow-sm"
                    >
                      <span>تسجيل الخروج [←]</span>
                    </button>
                  </div>

                </div>

                {/* 2. LEFT COLUMN: Grades Table Card (md:col-span-7 landscape:col-span-7) */}
                <div className="md:col-span-7 landscape:col-span-7 bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8 space-y-8">
                  
                  {/* Title - styled exactly like the screenshot */}
                  <div className="text-center">
                    <h2 className="text-[22px] font-black text-[#1e293b]">
                      معلومات النتيجة
                    </h2>
                  </div>

                  {/* Red/pink Warning Notice Block - styled exactly like the screenshot */}
                  <div className="bg-[#ffeef0] text-[#9c2a37] rounded-lg p-4 text-center relative border-none">
                    <div className="flex items-center justify-center gap-1.5 flex-wrap text-sm leading-relaxed">
                      <span className="font-bold text-[#9c2a37] text-[15px]">ملاحظة:</span>
                      <span className="font-semibold text-[#9c2a37] text-[13px] md:text-[14px]">
                        هذه النتيجة لا تُعد وثيقة رسمية، ويجب الاعتماد على الوثائق الورقية الصادرة من الوزارة.
                      </span>
                    </div>
                  </div>

                  {/* Grades Grid List - matching screenshot layout with wide separation and thick bold typography */}
                  <div className="space-y-1">
                    
                    {/* Header line */}
                    <div className="flex justify-between items-center px-3 pb-3 text-[#1e293b] font-black text-[14px] border-b border-slate-100">
                      <span className="text-slate-950">المادة</span>
                      <span className="text-slate-950">الدرجة</span>
                    </div>

                    {/* Table Rows - wide spacing, slightly smaller bold text, flat style matching screenshot */}
                    <div className="pt-2 space-y-1">
                      {OFFICIAL_STUDENT.grades.map((item, index) => {
                        const isRedRow = item.grade === "م" || item.grade === "صفر";
                        if (isRedRow) {
                          return (
                            <div 
                              key={index}
                              className="flex justify-between items-center px-3 py-2.5 rounded-md bg-[#ffeef0] text-[#9c2a37] font-bold text-[14px]"
                            >
                              {/* Subject Name on Right */}
                              <span>{item.subject}</span>
                              
                              {/* Grade Value on Left */}
                              <span className="font-black tracking-wide pl-1">{item.grade}</span>
                            </div>
                          );
                        } else {
                          return (
                            <div 
                              key={index}
                              className="flex justify-between items-center px-3 py-3.5 border-b border-slate-100/60 text-slate-900 font-bold text-[14px]"
                            >
                              {/* Subject Name on Right */}
                              <span className="text-slate-900">{item.subject}</span>
                              
                              {/* Grade Value on Left */}
                              <span className="font-black tracking-wide pl-1 text-slate-900">{item.grade}</span>
                            </div>
                          );
                        }
                      })}
                    </div>

                  </div>

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Global Footer */}
      <footer className="no-print bg-slate-950 text-slate-500 py-6 border-t border-slate-900 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-4">
          <div className="flex justify-center gap-4 text-xs font-bold text-slate-400">
            <a href="https://student.najah.iq/" target="_blank" rel="noreferrer" className="hover:text-emerald-500 transition-colors">الموقع الأصلي نجاح</a>
            <span>•</span>
            <a href="#" className="hover:text-emerald-500 transition-colors">شروط الاستخدام</a>
            <span>•</span>
            <a href="#" className="hover:text-emerald-500 transition-colors">سياسة الخصوصية والأمن</a>
          </div>
          
          {/* ZIP Download Section */}
          <div className="flex flex-col items-center justify-center py-2">
            <a 
              href="/project.zip" 
              download="project_code.zip"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-extrabold text-[13px] px-6 py-2.5 rounded-full shadow-lg hover:shadow-emerald-900/30 transition-all duration-200 hover:scale-105 cursor-pointer active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>تنزيل كود الموقع كاملاً بصيغة ملف مضغوط ZIP</span>
            </a>
            <p className="text-[10px] text-emerald-500/80 font-bold mt-2">
              انقر فوق الزر أعلاه لتنزيل كود المصدر بالكامل في ملف ZIP ومفتوح المصدر جاهز للتشغيل
            </p>
          </div>

          <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
            هذه المنصة صممت خصيصاً لمحاكاة كشف درجات الطالب وعرض النتائج الوزارية للدراسة الإعدادية لعام ٢٠٢٥ - ٢٠٢٦ بدقة متناهية ومطابقة تامة للموقع الأصلي.
            <br />
            تلتزم وزارة التربية بحماية خصوصية بيانات الطلاب وتوفير السبل الأكثر سرعة وأماناً للوصول للدرجات.
          </p>
        </div>
      </footer>
    </div>
  );
}
