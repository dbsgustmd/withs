import React, { useState, useRef } from "react";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Home,
  GraduationCap,
  User,
  Settings,
  MessageCircle,
  Calendar,
  ClipboardList,
  BarChart3,
  Send,
  Play,
  ExternalLink,
  Video,
  Newspaper,
} from "lucide-react";

// 하드코딩된 데이터
const weeklyStudyData = [
  { day: "월", hours: 0 },
  { day: "화", hours: 4 },
  { day: "수", hours: 0 },
  { day: "목", hours: 0 },
  { day: "금", hours: 0 },
  { day: "토", hours: 4 },
  { day: "일", hours: 0 },
];

const subjectData = [
  { name: "국어", minutes: 1, color: "#EF4444", percent: 2 },
  { name: "수학", minutes: 40, color: "#3B82F6", percent: 67 },
  { name: "영어", minutes: 5, color: "#10B981", percent: 8 },
  { name: "탐구1", minutes: 10, color: "#F59E0B", percent: 17 },
  { name: "탐구2", minutes: 4, color: "#8B5CF6", percent: 6 },
];

const dailyPlanner = [
  { time: "09:00 - 10:00", subject: "수학", content: "미적분 연습문제 풀이" },
  { time: "10:00 - 11:00", subject: "국어", content: "문학 작품 분석" },
  { time: "14:00 - 15:00", subject: "영어", content: "독해 연습" },
  { time: "15:00 - 16:00", subject: "탐구1", content: "물리 개념 정리" },
];

const teachingFeedback = {
  수학: "이번 주 미적분 학습에서 좋은 진전을 보였습니다. 특히 극한 개념 이해도가 향상되었으며, 문제 풀이 속도도 빨라졌습니다. 다음 주에는 적분 파트를 집중적으로 다룰 예정입니다.",
  국어: "문학 작품 분석 능력이 눈에 띄게 성장했습니다. 작품의 주제의식을 파악하는 능력이 우수합니다.",
  영어: "독해 실력이 꾸준히 향상되고 있습니다. 어휘력 강화를 위한 추가 학습을 권장합니다.",
};

const parentMessage =
  "이번 주 학생의 학습 태도가 매우 긍정적이었습니다. 특히 수학 과목에서 자기주도 학습 능력이 두드러졌으며, 질문도 적극적으로 하는 모습을 보였습니다. 전반적인 학습 계획을 잘 따라가고 있으며, 다음 주에도 현재의 페이스를 유지한다면 좋은 성과가 있을 것으로 예상됩니다.";

const currentStudyStatus = [
  { subject: "국어", time: "1분", status: "active" },
  { subject: "수학", time: "40분", status: "active" },
  { subject: "영어", time: "5분", status: "active" },
  { subject: "탐구1", time: "10분", status: "active" },
  { subject: "탐구2", time: "4분", status: "active" },
];

// 입시 칼럼 데이터
const todayColumn = {
  title: "2026학년도 정시 지원 전략, 이것만은 꼭!",
  author: "김입시 컨설턴트",
  date: "2024.12.27",
  preview:
    "올해 정시에서는 수능 성적 반영 비율이 변경되면서 지원 전략이 크게 달라질 전망입니다. 특히 자연계열의 경우...",
  tag: "정시",
};

// 입시 뉴스 데이터
const admissionNews = [
  {
    title: "2026학년도 수시모집, 학생부종합전형 비중 확대",
    source: "교육신문",
    date: "2시간 전",
    thumbnail: "📰",
    terms: ["학생부종합전형", "수시모집"],
  },
  {
    title: "서울대, 정시 수능 반영 비율 조정 발표",
    source: "입시뉴스",
    date: "5시간 전",
    thumbnail: "📰",
    terms: ["정시", "수능"],
  },
  {
    title: "의대 증원, 2026학년도 입시에 미치는 영향은?",
    source: "대학저널",
    date: "1일 전",
    thumbnail: "📰",
    terms: ["의대", "정원"],
  },
];

// 유튜브 컨텐츠 데이터
const youtubeContent = [
  {
    title: "2026 수시 vs 정시, 어디에 올인해야 할까?",
    channel: "입시의 신",
    views: "15만",
    duration: "12:34",
    thumbnail: "🎥",
  },
  {
    title: "학생부 관리 꿀팁 BEST 5",
    channel: "대입전략연구소",
    views: "8.2만",
    duration: "8:45",
    thumbnail: "🎥",
  },
  {
    title: "내신 3등급으로 SKY 가는 법",
    channel: "입시코치",
    views: "23만",
    duration: "15:20",
    thumbnail: "🎥",
  },
];

// 입시 용어 사전
const admissionTerms = {
  학생부종합전형:
    "학생부(생활기록부)의 내용을 종합적으로 평가하는 전형으로, 교과 성적뿐만 아니라 비교과 활동, 자기소개서, 추천서 등을 종합적으로 고려합니다.",
  수시모집:
    "대학이 정규 모집 시기 이전에 학생을 선발하는 제도로, 주로 9월에 원서를 접수합니다.",
  정시: "수능 성적을 주요 전형 요소로 하는 모집으로, 12월 말~1월 초에 원서를 접수합니다.",
  수능: "대학수학능력시험의 약자로, 대학 입학을 위한 국가 단위 시험입니다.",
  의대: "의과대학의 약자로, 의사 양성을 목적으로 하는 대학입니다.",
  정원: "대학이 선발하는 학생의 수를 의미합니다.",
};

// 도넛 차트 컴포넌트
const DonutChart = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.minutes, 0);
  let currentAngle = -90;

  return (
    <div className="flex justify-center items-center">
      <svg width="200" height="200" viewBox="0 0 200 200">
        <g transform="translate(100, 100)">
          {data.map((item, index) => {
            const percentage = (item.minutes / total) * 100;
            const angle = (percentage / 100) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;

            const innerRadius = 50;
            const outerRadius = 80;
            const startRad = (startAngle * Math.PI) / 180;
            const endRad = (endAngle * Math.PI) / 180;

            const x1 = Math.cos(startRad) * outerRadius;
            const y1 = Math.sin(startRad) * outerRadius;
            const x2 = Math.cos(endRad) * outerRadius;
            const y2 = Math.sin(endRad) * outerRadius;
            const x3 = Math.cos(endRad) * innerRadius;
            const y3 = Math.sin(endRad) * innerRadius;
            const x4 = Math.cos(startRad) * innerRadius;
            const y4 = Math.sin(startRad) * innerRadius;

            const largeArc = angle > 180 ? 1 : 0;

            const pathData = [
              `M ${x1} ${y1}`,
              `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2}`,
              `L ${x3} ${y3}`,
              `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}`,
              "Z",
            ].join(" ");

            currentAngle = endAngle;

            return (
              <path
                key={index}
                d={pathData}
                fill={item.color}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
};

// 막대 차트 컴포넌트
const BarChart = ({ data }) => {
  const maxValue = Math.max(...data.map((d) => d.hours));
  const chartHeight = 200;

  return (
    <div className="w-full">
      <div className="flex items-end justify-around h-52 px-4">
        {data.map((item, index) => {
          const barHeight =
            maxValue > 0 ? (item.hours / maxValue) * chartHeight : 0;
          return (
            <div
              key={index}
              className="flex flex-col items-center gap-2 flex-1"
            >
              <div className="flex flex-col items-center justify-end h-52">
                {item.hours > 0 && (
                  <div className="text-xs text-gray-600 mb-1">
                    {item.hours}시간
                  </div>
                )}
                <div
                  className="w-12 bg-gradient-to-t from-blue-600 to-purple-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${barHeight}px` }}
                ></div>
              </div>
              <div className="text-sm text-gray-600 font-medium">
                {item.day}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 입시 용어 툴팁 컴포넌트
const TermTooltip = ({ term, children }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        className="text-blue-600 font-semibold cursor-help border-b-2 border-blue-300 border-dotted"
        onMouseDown={() => setShowTooltip(true)}
        onMouseUp={() => setTimeout(() => setShowTooltip(false), 3000)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {children}
      </span>
      {showTooltip && (
        <div className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-gray-900 text-white text-sm p-3 rounded-lg shadow-lg">
          <div className="font-semibold mb-1">{term}</div>
          <div className="text-gray-200">{admissionTerms[term]}</div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
            <div className="border-8 border-transparent border-t-gray-900"></div>
          </div>
        </div>
      )}
    </span>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState("home");
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      role: "bot",
      message: "안녕하세요! 입시 컨설턴트 챗봇입니다. 궁금한 점을 물어보세요!",
    },
  ]);

  const weeklyPlannerRef = useRef(null);
  const dailyPlannerRef = useRef(null);

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    setChatHistory([
      ...chatHistory,
      { role: "user", message: chatMessage },
      {
        role: "bot",
        message:
          "죄송합니다. 현재 데모 버전으로 실제 답변은 제공되지 않습니다. 실제 서비스에서는 AI가 상세한 입시 상담을 제공합니다.",
      },
    ]);
    setChatMessage("");
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-blue-100 rounded-2xl mb-4">
              <GraduationCap className="w-12 h-12 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">셰르파</h1>
            <p className="text-gray-600">학습 & 입시 관리 시스템</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(true)}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            로그인
          </button>
        </div>
      </div>
    );
  }

  // 홈 탭
  if (currentTab === "home") {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">홈</h1>
            <Settings className="w-6 h-6" />
          </div>
          <p className="text-blue-100">안녕하세요, 학부모님!</p>
        </div>

        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* 이번주 학습 요약 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              📊 이번주 학습 현황
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                <div className="text-sm text-gray-600 mb-1">총 공부시간</div>
                <div className="text-3xl font-bold text-blue-600">60분</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                <div className="text-sm text-gray-600 mb-1">완료율</div>
                <div className="text-3xl font-bold text-purple-600">8%</div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => setCurrentTab("child")}
                className="text-blue-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
              >
                자세히 보기 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 컨설턴트 챗봇 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-800">
                입시 컨설턴트 챗봇
              </h2>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 h-64 overflow-y-auto mb-4 space-y-3">
              {chatHistory.map((chat, index) => (
                <div
                  key={index}
                  className={`flex ${
                    chat.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-2xl ${
                      chat.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-gray-200 text-gray-800"
                    }`}
                  >
                    {chat.message}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="입시 관련 질문을 입력하세요..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSendMessage}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 오늘의 입시 칼럼 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">
                📰 오늘의 입시 칼럼
              </h2>
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full font-semibold">
                {todayColumn.tag}
              </span>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-gray-800 text-lg">
                {todayColumn.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>{todayColumn.author}</span>
                <span>•</span>
                <span>{todayColumn.date}</span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {todayColumn.preview}
              </p>
              <button className="text-blue-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                전체 읽기 <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-around">
            <button
              onClick={() => setCurrentTab("home")}
              className="flex flex-col items-center gap-1 text-blue-600"
            >
              <Home className="w-6 h-6" />
              <span className="text-xs font-semibold">홈</span>
            </button>
            <button
              onClick={() => setCurrentTab("admission")}
              className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <GraduationCap className="w-6 h-6" />
              <span className="text-xs">입시</span>
            </button>
            <button
              onClick={() => setCurrentTab("child")}
              className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <User className="w-6 h-6" />
              <span className="text-xs">자녀</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 입시 탭
  if (currentTab === "admission") {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-6">
          <h1 className="text-2xl font-bold">입시 정보</h1>
          <p className="text-purple-100 mt-1">
            최신 입시 트렌드와 정보를 확인하세요
          </p>
        </div>

        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* 10분 입시 컨설팅 */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold mb-2">🎯 10분 입시 컨설팅</h2>
                <p className="text-orange-100 mb-4">전문 컨설턴트와 1:1 매칭</p>
                <button className="bg-white text-orange-600 px-6 py-3 rounded-xl font-semibold hover:bg-orange-50 transition-colors">
                  컨설턴트 매칭하기
                </button>
              </div>
              <MessageCircle className="w-16 h-16 opacity-50" />
            </div>
          </div>

          {/* 입시 뉴스 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Newspaper className="w-5 h-5 text-gray-700" />
              <h2 className="text-lg font-bold text-gray-800">입시 뉴스</h2>
            </div>
            <div className="space-y-4">
              {admissionNews.map((news, index) => (
                <div
                  key={index}
                  className="border-b border-gray-100 pb-4 last:border-0"
                >
                  <div className="flex gap-4">
                    <div className="text-4xl">{news.thumbnail}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-2">
                        {news.title
                          .split(new RegExp(`(${news.terms.join("|")})`))
                          .map((part, i) =>
                            news.terms.includes(part) ? (
                              <TermTooltip key={i} term={part}>
                                {part}
                              </TermTooltip>
                            ) : (
                              <span key={i}>{part}</span>
                            )
                          )}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>{news.source}</span>
                        <span>•</span>
                        <span>{news.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 유튜브 추천 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Video className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-bold text-gray-800">추천 영상</h2>
            </div>
            <div className="space-y-4">
              {youtubeContent.map((video, index) => (
                <div
                  key={index}
                  className="flex gap-4 hover:bg-gray-50 p-3 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="relative">
                    <div className="w-32 h-20 bg-gray-200 rounded-lg flex items-center justify-center text-4xl">
                      {video.thumbnail}
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">
                      {video.title}
                    </h3>
                    <div className="text-sm text-gray-600">
                      <div>{video.channel}</div>
                      <div>조회수 {video.views}회</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-around">
            <button
              onClick={() => setCurrentTab("home")}
              className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Home className="w-6 h-6" />
              <span className="text-xs">홈</span>
            </button>
            <button
              onClick={() => setCurrentTab("admission")}
              className="flex flex-col items-center gap-1 text-purple-600"
            >
              <GraduationCap className="w-6 h-6" />
              <span className="text-xs font-semibold">입시</span>
            </button>
            <button
              onClick={() => setCurrentTab("child")}
              className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <User className="w-6 h-6" />
              <span className="text-xs">자녀</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 자녀 탭 (기존 리포트 페이지)
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-6">
        <h1 className="text-2xl font-bold">자녀 학습 리포트</h1>
        <p className="text-green-100 mt-1">12월 4주차 (12/22 ~ 12/28)</p>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Study Time Card */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-90 mb-2 flex items-center gap-1">
                <Clock className="w-4 h-4" />
                이번주 총 공부시간
              </div>
              <div className="text-5xl font-bold">60분</div>
            </div>
            <div className="p-4 bg-white bg-opacity-20 rounded-full">
              <Clock className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Completion Rate */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              ⭐ 완료 현황
            </h2>
            <span className="text-2xl font-bold text-red-500">8%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div
              className="bg-red-500 h-3 rounded-full transition-all duration-500"
              style={{ width: "8%" }}
            ></div>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>완료: 1개</span>
            <span>전체: 12개</span>
          </div>
        </div>

        {/* Subject Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
            📚 과목별 공부 시간
          </h2>
          <DonutChart data={subjectData} />
          <div className="space-y-3 mt-6">
            {subjectData.map((subject, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: subject.color }}
                  ></div>
                  <span className="text-gray-700">{subject.name}</span>
                </div>
                <span className="text-gray-600">
                  {subject.minutes}분 ({subject.percent}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Study Time */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            📊 일별 공부 시간
          </h2>
          <BarChart data={weeklyStudyData} />
        </div>

        {/* Study Details */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            📖 과목별 상세
          </h2>
          <div className="space-y-3">
            {currentStudyStatus.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-semibold">
                    {index + 1}
                  </span>
                  <span className="font-medium text-gray-700">
                    {item.subject}
                  </span>
                </div>
                <span className="text-blue-600 font-semibold">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Planner */}
        <div
          ref={weeklyPlannerRef}
          className="bg-white rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            📅 위클리 플래너
          </h2>
          <div className="space-y-6">
            {Object.entries({
              수학: [
                { day: "월", task: "미적분 1단원", status: "completed" },
                { day: "화", task: "미적분 2단원", status: "completed" },
                { day: "토", task: "종합 문제 풀이", status: "completed" },
              ],
              국어: [
                { day: "월", task: "현대시 분석", status: "completed" },
                { day: "수", task: "고전 문학", status: "pending" },
              ],
            }).map(([subject, tasks], idx) => (
              <div key={idx}>
                <div className="font-semibold text-gray-800 mb-3">
                  {subject}
                </div>
                <div className="space-y-2">
                  {tasks.map((task, taskIdx) => (
                    <div
                      key={taskIdx}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        task.status === "completed"
                          ? "bg-green-50 border border-green-200"
                          : "bg-gray-50 border border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-600">
                          {task.day}
                        </span>
                        <span className="text-gray-700">{task.task}</span>
                      </div>
                      {task.status === "completed" && (
                        <span className="text-green-600 text-sm">✓ 완료</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Planner */}
        <div
          ref={dailyPlannerRef}
          className="bg-white rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            📅 데일리 플래너
          </h2>
          <div className="space-y-3">
            {dailyPlanner.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-blue-500 pl-4 py-3 hover:bg-blue-50 transition-colors rounded-r-lg"
              >
                <div className="text-sm text-gray-500">{item.time}</div>
                <div className="font-semibold text-gray-800 mt-1">
                  {item.subject}
                </div>
                <div className="text-gray-600 text-sm mt-1">{item.content}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Teaching Feedback */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            💬 과목별 티칭 피드백
          </h2>
          <div className="space-y-4">
            {Object.entries(teachingFeedback).map(
              ([subject, feedback], index) => (
                <div
                  key={index}
                  className="bg-blue-50 rounded-xl p-4 border border-blue-100"
                >
                  <div className="font-semibold text-blue-900 mb-2">
                    {subject}
                  </div>
                  <div className="text-gray-700 leading-relaxed text-sm">
                    {feedback}
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Parent Message */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-200 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            👨‍👩‍👧 학부모님께 드리는 말씀
          </h2>
          <div className="text-gray-700 leading-relaxed">{parentMessage}</div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-around">
          <button
            onClick={() => setCurrentTab("home")}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">홈</span>
          </button>
          <button
            onClick={() => setCurrentTab("admission")}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <GraduationCap className="w-6 h-6" />
            <span className="text-xs">입시</span>
          </button>
          <button
            onClick={() => setCurrentTab("child")}
            className="flex flex-col items-center gap-1 text-green-600"
          >
            <User className="w-6 h-6" />
            <span className="text-xs font-semibold">자녀</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
