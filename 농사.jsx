import React, { useState } from 'react';
import {
    Home, Map, Calendar, Users, Briefcase, Package, Settings,
    Search, Filter, Plus, ChevronLeft, ChevronRight, Bell,
    Cloud, CloudRain, Sun, MapPin, CheckCircle2, Clock,
    Map as MapIcon, PenSquare, CornerUpRight, FileText,
    MoreVertical, ChevronDown, Leaf
} from 'lucide-react';

// --- Mock Data ---
const MOCK_FIELDS = [
    { id: '1234-567', name: 'A논', area: '1,234m²', status: '친환경', statusColor: 'green' },
    { id: '1234-568', name: 'B논', area: '2,045m²', status: '작업예정', statusColor: 'orange' },
    { id: '1234-569', name: 'C논', area: '1,890m²', status: '작업완료', statusColor: 'green' },
    { id: '1234-570', name: 'D논', area: '987m²', status: '미작업', statusColor: 'gray' },
    { id: '1234-571', name: 'E논', area: '1,543m²', status: '친환경', statusColor: 'green' },
    { id: '1234-572', name: 'F논', area: '2,200m²', status: '작업예정', statusColor: 'orange' },
    { id: '1234-573', name: 'G논', area: '1,120m²', status: '미작업', statusColor: 'gray' },
];

const MOCK_TODAY_TASKS = [
    { id: 1, field: 'A논', task: '모내기 작업', people: 5, time: '09:00 - 15:00', status: '진행중', statusColor: 'blue' },
    { id: 2, field: 'B논', task: '비료 살포', people: 2, time: '10:00 - 12:00', status: '예정', statusColor: 'orange' },
    { id: 3, field: 'C논', task: '물관리 점검', people: 1, time: '14:00 - 15:00', status: '예정', statusColor: 'orange' },
];

const MOCK_EXPECTED_TASKS = [
    { id: 1, date: '05.21 (수)', field: 'D논', task: '제초 작업', status: '예정' },
    { id: 2, date: '05.22 (목)', field: 'E논', task: '웃거름 살포', status: '예정' },
    { id: 3, date: '05.23 (금)', field: 'F논', task: '물관리', status: '예정' },
];

export default function App() {
    const [selectedField, setSelectedField] = useState(MOCK_FIELDS[0]);

    return (
        <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-800 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1e293b] text-slate-300 flex flex-col shadow-xl z-20 flex-shrink-0">
                <div className="h-16 flex items-center px-4 bg-[#0f172a] text-white font-bold text-lg gap-2">
                    <Leaf className="w-6 h-6 text-green-500" fill="currentColor" />
                    벼농사 전산화 시스템
                </div>

                <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
                    <nav className="space-y-1">
                        <SidebarItem icon={<Home size={20} />} label="대시보드" active />

                        <SidebarGroup label="지번 관리" icon={<Map size={20} />}>
                            <SidebarSubItem label="지도 보기" />
                            <SidebarSubItem label="지번 목록" activeSub />
                        </SidebarGroup>

                        <SidebarGroup label="작업 관리" icon={<Calendar size={20} />}>
                            <SidebarSubItem label="작업 캘린더" />
                            <SidebarSubItem label="예상 작업" />
                            <SidebarSubItem label="작업 일지" />
                        </SidebarGroup>

                        <SidebarGroup label="인력 관리" icon={<Users size={20} />}>
                            <SidebarSubItem label="사용자 목록" />
                            <SidebarSubItem label="계차 관리" />
                        </SidebarGroup>

                        <SidebarGroup label="거래처 관리" icon={<Briefcase size={20} />}>
                            <SidebarSubItem label="거래처 목록" />
                        </SidebarGroup>

                        <SidebarGroup label="재고 관리" icon={<Package size={20} />}>
                            <SidebarSubItem label="입고 내역" />
                        </SidebarGroup>

                        <div className="mt-4 mb-2 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            벼농사 프로세스
                        </div>
                        <SidebarSubItem label="종자 입고 현황" />
                        <SidebarSubItem label="탈망 현황" />
                        <SidebarSubItem label="파종 모판 계산" />
                        <SidebarSubItem label="파종 내역" />
                        <SidebarSubItem label="치상 결과" />
                        <SidebarSubItem label="모내기 계산" />
                        <SidebarSubItem label="모내기 내역" />

                        <div className="mt-4 border-t border-slate-700/50 pt-4">
                            <SidebarGroup label="게시판 / 메모" icon={<FileText size={20} />}>
                                <SidebarSubItem label="메모 게시판" />
                            </SidebarGroup>
                            <SidebarGroup label="설정" icon={<Settings size={20} />}>
                                <SidebarSubItem label="코드 관리" />
                                <SidebarSubItem label="시스템 설정" />
                            </SidebarGroup>
                        </div>
                    </nav>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0 z-10">
                    <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2 font-medium text-slate-700">
                            <Calendar size={18} className="text-slate-400" />
                            2025.05.20 (화)
                        </div>
                        <div className="flex items-center gap-4 text-slate-600">
                            <span className="flex items-center gap-1"><Cloud size={18} className="text-slate-400" /> 24°C</span>
                            <span className="flex items-center gap-1"><CloudRain size={18} className="text-slate-400" /> 흐림 20%</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex w-64 bg-slate-100 rounded-md px-3 py-1.5 items-center">
                            <input type="text" placeholder="지번, 작업, 사용자 검색..." className="bg-transparent border-none outline-none text-sm w-full" />
                            <Search size={16} className="text-slate-400" />
                        </div>
                        <button className="relative p-2 text-slate-400 hover:text-slate-600">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                        <div className="flex items-center gap-2 pl-4 border-l border-slate-200 cursor-pointer">
                            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
                                <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
                            </div>
                            <div className="text-sm">
                                <span className="font-semibold text-slate-700">홍길동</span>
                                <span className="text-slate-500 ml-1">(사장)</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="flex-1 flex overflow-hidden p-4 gap-4">

                    {/* Left Panel: Field List */}
                    <div className="w-80 flex flex-col bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex-shrink-0">
                        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                            <h2 className="font-bold text-slate-800">지번 목록</h2>
                            <div className="flex gap-1">
                                <button className="p-1.5 text-slate-500 hover:bg-slate-200 rounded"><Filter size={16} /></button>
                                <button className="p-1.5 text-slate-500 hover:bg-slate-200 rounded"><Plus size={16} /></button>
                            </div>
                        </div>

                        <div className="px-4 py-3 border-b border-slate-200">
                            <div className="relative">
                                <input type="text" placeholder="지번명 또는 코드 검색" className="w-full pl-3 pr-8 py-1.5 bg-slate-100 border border-slate-200 rounded text-sm focus:outline-none focus:border-blue-400" />
                                <Search size={16} className="absolute right-2.5 top-2 text-slate-400" />
                            </div>
                            <div className="flex gap-4 mt-3 text-sm font-medium border-b border-slate-200">
                                <button className="text-blue-600 border-b-2 border-blue-600 pb-2 px-1">전체 (128)</button>
                                <button className="text-slate-500 hover:text-slate-800 pb-2 px-1">친환경 (45)</button>
                                <button className="text-slate-500 hover:text-slate-800 pb-2 px-1">관행 (83)</button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                            {MOCK_FIELDS.map((field) => (
                                <div
                                    key={field.id}
                                    onClick={() => setSelectedField(field)}
                                    className={`p-3 rounded-md border cursor-pointer transition-colors ${selectedField.id === field.id ? 'bg-blue-50 border-blue-200' : 'bg-white border-transparent hover:border-slate-200 hover:bg-slate-50'}`}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-xs text-slate-500">{field.id}</span>
                                        <StatusBadge status={field.status} color={field.statusColor} />
                                    </div>
                                    <div className="font-bold text-slate-800">{field.name}</div>
                                    <div className="text-sm text-slate-500 mt-1">{field.area}</div>
                                </div>
                            ))}
                        </div>

                        <div className="p-3 border-t border-slate-200 flex justify-center items-center gap-1">
                            <button className="p-1 text-slate-400 hover:text-slate-600"><ChevronLeft size={16} /></button>
                            {[1, 2, 3, 4, 5].map(num => (
                                <button key={num} className={`w-7 h-7 rounded text-sm flex items-center justify-center ${num === 1 ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                                    {num}
                                </button>
                            ))}
                            <button className="p-1 text-slate-400 hover:text-slate-600"><ChevronRight size={16} /></button>
                        </div>
                    </div>

                    {/* Center Panel: Map & Widgets */}
                    <div className="flex-1 flex flex-col gap-4 min-w-[500px]">
                        {/* Map Section */}
                        <div className="flex-1 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col relative">
                            {/* Map Top Bar */}
                            <div className="h-12 border-b border-slate-200 flex items-center px-4 justify-between bg-white z-10">
                                <div className="flex items-center gap-4 text-xs font-medium">
                                    <div className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-sm"></span>친환경</div>
                                    <div className="flex items-center gap-1"><span className="w-3 h-3 bg-slate-400 rounded-sm"></span>관행</div>
                                    <div className="flex items-center gap-1"><span className="w-3 h-3 bg-orange-400 rounded-sm"></span>작업예정</div>
                                    <div className="flex items-center gap-1"><span className="w-3 h-3 bg-green-700 rounded-sm"></span>작업완료</div>
                                    <div className="flex items-center gap-1"><span className="w-3 h-3 bg-slate-300 rounded-sm"></span>미작업</div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="text-slate-500" />
                                    <button className="text-slate-500 hover:text-slate-800"><ChevronLeft size={16} /></button>
                                    <button className="text-slate-500 hover:text-slate-800"><ChevronRight size={16} /></button>
                                </div>
                            </div>

                            {/* Map Area (Simulated with CSS/SVG) */}
                            <div className="flex-1 relative bg-slate-200 overflow-hidden" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                                <div className="absolute inset-0 bg-black/20"></div> {/* Overlay to darken map slightly */}

                                {/* Simulated Polygons Overlay */}
                                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
                                    {/* 1234-567 A논 (Selected/Eco) */}
                                    <polygon points="350,150 550,100 650,220 500,380 300,280" fill="rgba(34, 197, 94, 0.6)" stroke="white" strokeWidth="2" className="cursor-pointer hover:fill-green-500/80 transition-all" />
                                    <text x="450" y="250" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle" className="drop-shadow-md">1234-567</text>

                                    {/* Pin on selected */}
                                    <g transform="translate(450, 220)">
                                        <path d="M0,0 C-8,-10 -15,-20 -15,-30 A15,15 0 0,1 15,-30 C15,-20 8,-10 0,0 Z" fill="#2563eb" stroke="white" strokeWidth="1.5" />
                                        <circle cx="0" cy="-30" r="5" fill="white" />
                                    </g>

                                    {/* 1234-568 B논 (Planned) */}
                                    <polygon points="550,100 700,50 800,180 650,220" fill="rgba(234, 179, 8, 0.6)" stroke="white" strokeWidth="1" />
                                    <text x="680" y="140" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle" className="drop-shadow-md">1234-568</text>

                                    {/* 1234-569 C논 (Completed) */}
                                    <polygon points="650,220 800,180 750,350 600,340" fill="rgba(21, 128, 61, 0.6)" stroke="white" strokeWidth="1" />
                                    <text x="700" y="270" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle" className="drop-shadow-md">1234-569</text>

                                    {/* 1234-570 D논 (Not Done) */}
                                    <polygon points="300,280 500,380 480,500 250,450 200,350" fill="rgba(148, 163, 184, 0.6)" stroke="white" strokeWidth="1" />
                                    <text x="350" y="380" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle" className="drop-shadow-md">1234-570</text>

                                    {/* 1234-571 E논 (Eco) */}
                                    <polygon points="500,380 600,340 750,350 700,550 550,600 480,500" fill="rgba(34, 197, 94, 0.5)" stroke="white" strokeWidth="1" />
                                    <text x="580" y="450" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle" className="drop-shadow-md">1234-571</text>

                                    {/* 1234-572 F논 (Planned) */}
                                    <polygon points="600,340 750,350 850,250" fill="rgba(234, 179, 8, 0.5)" stroke="white" strokeWidth="1" />
                                </svg>

                                {/* Map Controls */}
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded shadow-sm border border-slate-200 flex overflow-hidden text-sm font-medium">
                                    <div className="px-3 py-1.5 flex items-center gap-2 border-r border-slate-200">
                                        <input type="checkbox" className="rounded" defaultChecked />
                                        지번 경계 표시
                                    </div>
                                </div>

                                <div className="absolute top-4 right-4 flex gap-2">
                                    <div className="bg-white/90 backdrop-blur rounded shadow-sm border border-slate-200 flex overflow-hidden text-sm font-medium">
                                        <button className="px-3 py-1.5 hover:bg-slate-100">지도</button>
                                        <button className="px-3 py-1.5 bg-slate-100 border-l border-slate-200">위성</button>
                                    </div>
                                    <button className="w-8 h-8 bg-white/90 backdrop-blur rounded shadow-sm border border-slate-200 flex items-center justify-center hover:bg-slate-100">
                                        <MapPin size={16} className="text-slate-600" />
                                    </button>
                                </div>

                                <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                                    <button className="w-8 h-8 bg-white/90 backdrop-blur rounded shadow-sm border border-slate-200 flex items-center justify-center hover:bg-slate-100">
                                        <div className="w-3 h-3 bg-slate-600 rounded-full flex items-center justify-center"><div className="w-1.5 h-1.5 bg-white rounded-full"></div></div>
                                    </button>
                                    <div className="bg-white/90 backdrop-blur rounded shadow-sm border border-slate-200 flex flex-col overflow-hidden">
                                        <button className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 border-b border-slate-200"><Plus size={16} className="text-slate-600" /></button>
                                        <button className="w-8 h-8 flex items-center justify-center hover:bg-slate-100"><div className="w-3 h-0.5 bg-slate-600"></div></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Widgets Row */}
                        <div className="grid grid-cols-3 gap-4 h-64 flex-shrink-0">
                            {/* Today's Tasks */}
                            <WidgetCard title="오늘의 작업" action={<Plus size={16} />} footer="전체 일정 보기">
                                <div className="space-y-4 pt-1">
                                    {MOCK_TODAY_TASKS.map(task => (
                                        <div key={task.id} className="flex gap-3">
                                            <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${task.statusColor === 'blue' ? 'bg-blue-500' : 'bg-orange-400'}`}></div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start">
                                                    <div className="font-bold text-slate-800 text-sm">
                                                        <span className="text-slate-600 mr-1">{task.field}</span>
                                                        {task.task}
                                                    </div>
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${task.statusColor === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                                                        {task.status}
                                                    </span>
                                                </div>
                                                <div className="text-xs text-slate-500 mt-1">
                                                    인원: {task.people}명 | {task.time}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </WidgetCard>

                            {/* Expected Tasks */}
                            <WidgetCard title="예상 작업 (이번 주)" footer="캘린더에서 보기">
                                <div className="space-y-3 pt-1">
                                    {MOCK_EXPECTED_TASKS.map(task => (
                                        <div key={task.id} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
                                            <div className="flex gap-3 items-center">
                                                <span className="text-sm font-medium text-slate-700 w-20">{task.date}</span>
                                                <span className="text-sm text-slate-600">{task.field} {task.task}</span>
                                            </div>
                                            <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-orange-50 text-orange-600 border border-orange-100">
                                                {task.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </WidgetCard>

                            {/* Weather Forecast */}
                            <WidgetCard title="날씨 예보 (내 지역)" footer="일주일 예보 보기">
                                <div className="space-y-3 pt-1">
                                    <div className="flex items-center justify-between py-1">
                                        <span className="text-sm font-medium text-slate-700 w-16">오늘 (화)</span>
                                        <div className="flex items-center gap-2"><Cloud className="text-slate-400" size={20} /></div>
                                        <div className="text-sm text-right w-24">
                                            <span className="font-semibold text-slate-800">24°C</span> / <span className="text-slate-500">18°C</span><br />
                                            <span className="text-xs text-slate-500">흐림 20%</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-1">
                                        <span className="text-sm font-medium text-slate-700 w-16">05.21 (수)</span>
                                        <div className="flex items-center gap-2"><CloudRain className="text-blue-400" size={20} /></div>
                                        <div className="text-sm text-right w-24">
                                            <span className="font-semibold text-slate-800">23°C</span> / <span className="text-slate-500">17°C</span><br />
                                            <span className="text-xs text-blue-500">비 60%</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-1">
                                        <span className="text-sm font-medium text-slate-700 w-16">05.22 (목)</span>
                                        <div className="flex items-center gap-2"><Sun className="text-orange-400" size={20} /> <Cloud className="text-slate-400" size={16} style={{ marginLeft: '-10px', marginTop: '10px' }} /></div>
                                        <div className="text-sm text-right w-24">
                                            <span className="font-semibold text-slate-800">26°C</span> / <span className="text-slate-500">16°C</span><br />
                                            <span className="text-xs text-slate-500">구름많음 10%</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-1">
                                        <span className="text-sm font-medium text-slate-700 w-16">05.23 (금)</span>
                                        <div className="flex items-center gap-2"><Sun className="text-orange-400" size={20} /></div>
                                        <div className="text-sm text-right w-24">
                                            <span className="font-semibold text-slate-800">27°C</span> / <span className="text-slate-500">15°C</span><br />
                                            <span className="text-xs text-slate-500">맑음 0%</span>
                                        </div>
                                    </div>
                                </div>
                            </WidgetCard>
                        </div>
                    </div>

                    {/* Right Panel: Details */}
                    <div className="w-96 flex flex-col gap-4 flex-shrink-0 overflow-y-auto custom-scrollbar pb-4 pr-1">
                        {/* Field Detail Card */}
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800 mb-1">{selectedField.name} <span className="text-slate-500 text-lg font-medium">({selectedField.id})</span></h2>
                                </div>
                                <StatusBadge status={selectedField.status} color={selectedField.statusColor} size="md" />
                            </div>

                            <div className="flex gap-4 border-b border-slate-200 mb-4 text-sm font-medium">
                                <button className="text-blue-600 border-b-2 border-blue-600 pb-2 px-1">기본 정보</button>
                                <button className="text-slate-500 hover:text-slate-800 pb-2 px-1">작업 정보</button>
                                <button className="text-slate-500 hover:text-slate-800 pb-2 px-1">농사 로그</button>
                                <button className="text-slate-500 hover:text-slate-800 pb-2 px-1">메모</button>
                            </div>

                            <div className="space-y-3 text-sm">
                                <DetailRow label="지번 코드" value={selectedField.id} />
                                <DetailRow label="지번명" value={`${selectedField.name} (벼논)`} />
                                <DetailRow label="면적" value={`${selectedField.area} (373.59 평)`} />
                                <DetailRow label="농지 구분" value="친환경 논" />
                                <DetailRow label="메모" value={
                                    <div className="text-slate-600">
                                        배수로 정비 필요<br />
                                        2025년 친환경 인증 필지
                                    </div>
                                } />
                                <DetailRow label="생성일" value="2025.03.12" />
                                <DetailRow label="수정일" value="2025.05.10" />
                            </div>

                            <div className="flex gap-2 mt-5">
                                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition-colors">수정</button>
                                <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-md font-medium transition-colors">삭제</button>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4">
                            <h3 className="font-bold text-slate-800 mb-3 text-sm">빠른 작업</h3>
                            <div className="grid grid-cols-4 gap-2">
                                <QuickActionButton icon={<Calendar className="text-green-600" size={24} />} label="작업 추가" />
                                <QuickActionButton icon={<FileText className="text-blue-600" size={24} />} label="농사 로그 추가" />
                                <QuickActionButton icon={<PenSquare className="text-orange-500" size={24} />} label="메모 작성" />
                                <QuickActionButton icon={<CornerUpRight className="text-slate-600" size={24} />} label="길찾기" />
                            </div>
                        </div>

                        {/* Recent Tasks */}
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4">
                            <h3 className="font-bold text-slate-800 mb-3 text-sm">최근 작업</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                                    <span className="font-medium text-slate-700">모내기 작업</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-slate-500">2025.05.18</span>
                                        <span className="text-green-600 font-medium text-xs">완료</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                                    <span className="font-medium text-slate-700">파종 작업</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-slate-500">2025.04.25</span>
                                        <span className="text-green-600 font-medium text-xs">완료</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                                    <span className="font-medium text-slate-700">치상 결과</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-slate-500">2025.04.15</span>
                                        <span className="text-green-600 font-medium text-xs">완료</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-2 text-right">
                                <button className="text-xs text-blue-600 hover:underline flex items-center justify-end w-full">더보기 <ChevronRight size={14} /></button>
                            </div>
                        </div>

                        {/* Memos */}
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4">
                            <h3 className="font-bold text-slate-800 mb-3 text-sm">메모</h3>
                            <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
                                <li>5월 말까지 모내기 완료 목표</li>
                                <li>친환경 인증 관련 서류 준비 필요</li>
                                <li>장마 대비 배수로 정비 계획 수립</li>
                            </ul>
                            <div className="mt-4 pt-3 border-t border-slate-100 text-right">
                                <button className="text-xs text-blue-600 hover:underline">전체 메모 보기 &gt;</button>
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            {/* Global Styles for Custom Scrollbar */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 10px;
        }
        aside .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #475569;
        }
      `}} />
        </div>
    );
}

// --- Sub Components ---

function SidebarItem({ icon, label, active }) {
    return (
        <a href="#" className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md transition-colors ${active ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
            {icon}
            <span className="text-sm">{label}</span>
        </a>
    );
}

function SidebarGroup({ icon, label, children }) {
    return (
        <div className="mt-1">
            <div className="flex items-center justify-between px-4 py-2 mx-2 text-slate-400 cursor-pointer hover:text-slate-200">
                <div className="flex items-center gap-3">
                    {icon}
                    <span className="text-sm">{label}</span>
                </div>
                <ChevronDown size={16} />
            </div>
            <div className="flex flex-col mt-1">
                {children}
            </div>
        </div>
    );
}

function SidebarSubItem({ label, activeSub }) {
    return (
        <a href="#" className={`flex items-center pl-12 pr-4 py-2 text-sm transition-colors ${activeSub ? 'text-blue-400 font-medium bg-slate-800/50 border-l-2 border-blue-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <span className="w-1 h-1 rounded-full bg-slate-600 mr-2"></span>
            {label}
        </a>
    );
}

function StatusBadge({ status, color, size = 'sm' }) {
    const colorMap = {
        green: 'text-green-600 bg-green-50 border-green-200',
        orange: 'text-orange-600 bg-orange-50 border-orange-200',
        gray: 'text-slate-600 bg-slate-100 border-slate-200'
    };
    const sizeClasses = size === 'sm' ? 'text-[11px] px-1.5 py-0.5' : 'text-xs px-2 py-1';

    return (
        <span className={`rounded border font-medium whitespace-nowrap ${colorMap[color] || colorMap.gray} ${sizeClasses}`}>
            {status}
        </span>
    );
}

function DetailRow({ label, value }) {
    return (
        <div className="flex border-b border-slate-100 pb-2 last:border-0 last:pb-0">
            <div className="w-24 text-slate-500 font-medium flex-shrink-0">{label}</div>
            <div className="text-slate-800 font-medium">{value}</div>
        </div>
    );
}

function QuickActionButton({ icon, label }) {
    return (
        <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50 hover:border-blue-100 transition-colors group">
            <div className="bg-white p-2 rounded-md shadow-sm group-hover:shadow border border-slate-100">
                {icon}
            </div>
            <span className="text-[11px] font-medium text-slate-600 whitespace-nowrap">{label}</span>
        </button>
    );
}

function WidgetCard({ title, action, footer, children }) {
    return (
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col h-full">
            <div className="p-3 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
                {action && <button className="p-1 text-slate-400 hover:bg-slate-100 rounded">{action}</button>}
            </div>
            <div className="flex-1 p-3 overflow-y-auto custom-scrollbar">
                {children}
            </div>
            {footer && (
                <div className="p-2 border-t border-slate-100 text-center">
                    <button className="text-xs text-blue-600 hover:underline w-full">{footer}</button>
                </div>
            )}
        </div>
    );
}