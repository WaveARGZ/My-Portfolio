import React from "react";
import { FaGithub, FaXTwitter, FaGlobe, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { SiUnrealengine, SiUnity, SiGo, SiReact, SiPython, SiCplusplus } from "react-icons/si";

/**
 * LAPRAS風ポートフォリオ（スキルバー＋プロジェクトセクション）
 * ヘッダーでスキルバーを表示し、下部にプロジェクト紹介カードを配置
 */

const data = {
  profile: {
    handle: "@Wave",
    name: "Kousuke Ajimoto",
    title: "Student Engineer / VR Team Tech Lead",
    company: "Yamato University",
    photoUrl:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=240&h=240&fit=crop&crop=faces",
    links: {
      github: "https://github.com/WaveARGZ/AWS-amplify-app",
      portfolio: "https://tatecae.com/",
      x: "https://x.com/WaveARGZ",
      linkedin: "https://linkedin.com/in/WaveARGZ",
      youtube: "https://www.youtube.com/",
    },
  },
  skills: [
    { name: "Unreal Engine 5", years: 3, percent: 45, icon: SiUnrealengine },
    { name: "Unity", years: 1, percent: 15, icon: SiUnity },
    { name: "Go", years: 1, percent: 15, icon: SiGo },
    { name: "React", years: 2, percent: 30, icon: SiReact },
    { name: "Python", years: 2, percent: 30, icon: SiPython },
    { name: "C++", years: 1, percent: 15, icon: SiCplusplus },
  ],

  timeline: [
    { year: " 2023", event: "大和大学入学" },
    { year: " 2023", event: "VRチーム設立" },
    { year: " 2024", event: "VRとFPSでホラーゲームを開発" },
    { year: " 2025", event: "tatecae.comの開発" }
  ],
  sections: [
    {
      title: "🎮 VR・Unity開発",
      desc: "Unreal Engine 5 や Unity を用いた展示・学内VR体験を開発。Meta Quest 3 対応アプリを開発中で、体験設計と実装を主導。",
      link: "https://tatecae.com/vr-project",
    },
    {
      title: "🌐 Web開発",
      desc: "React + Go + Firebase で Webアプリ『立て替えチェック』『Tatecae.com』を開発。",
      link: "https://tatecae.com/web-project",
    },
    {
      title: "🤖 AI・データ分析",
      desc: "研究中のため準備中。",
      link: "https://tatecae.com/ai-project",
    },
  ],
};

export default function LaprasFullPortfolio() {
  const { profile, skills, sections, timeline } = data;

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-500 to-sky-400"></div>
      <div className="absolute inset-y-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-blue-200/40 to-transparent pointer-events-none"></div>

      {/* --- Header Section --- */}
      <section className="relative max-w-6xl mx-auto px-8 py-10 grid md:grid-cols-2 gap-10 items-center">
        <div className="flex items-start gap-8">
          <img
            src={profile.photoUrl}
            alt="avatar"
            className="w-32 h-32 rounded-full object-cover shadow-sm"
          />
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">{profile.handle}</h2>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight">{profile.name}</h1>
            <p className="text-gray-700 font-medium">{profile.company}</p>
            <p className="text-gray-600 text-sm mb-4">{profile.title}</p>

            <div className="flex flex-wrap gap-4 mt-4 text-gray-600 text-lg">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 hover:text-blue-600 transition-transform"
              >
                <FaGithub />
              </a>
              <a
                href={profile.links.x}
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 hover:text-blue-500 transition-transform"
              >
                <FaXTwitter />
              </a>
              <a
                href={profile.links.portfolio}
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 hover:text-blue-400 transition-transform"
              >
                <FaGlobe />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 hover:text-blue-700 transition-transform"
              >
                <FaLinkedin />
              </a>
              <a
                href={profile.links.youtube}
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 hover:text-red-500 transition-transform"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-gray-600 mb-3">TECHNICAL SKILLS</h2>
          <div className="space-y-4">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="flex items-center gap-2">
                      {Icon ? <Icon className="h-5 w-5 text-blue-600" aria-hidden /> : null}
                      {skill.name}
                    </span>
                    <span className="text-gray-500">{skill.years}年</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-2 bg-blue-600 rounded-full transition-all duration-700"
                      style={{ width: `${skill.percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* --- Engineer Portfolio Section --- */}
      <section className="relative bg-white py-24 border-t border-blue-100">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-300 via-sky-400 to-blue-300"></div>
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-2xl font-bold mb-4 text-blue-900">Engineer Portfolio</h2>
          <p className="text-blue-700 mb-12 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            開発から運用まで一貫して行うフルスタックエンジニア。<br />
            React / Go / Firebase を中心に、VR領域では Unity・UE5 による没入体験開発をリードしています。
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
            {sections.map((section, index) => (
              <div
                key={index}
                className="bg-white shadow-md p-6 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-lg font-semibold mb-2 text-blue-900">{section.title}</h3>
                <p className="text-blue-800 text-sm leading-relaxed mb-4">{section.desc}</p>
                <a
                  href={section.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                >
                  開く →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Timeline Section --- */}
      <section className="bg-white py-16 border-t border-blue-100">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-xl font-bold text-blue-900 mb-8 text-center">Timeline</h2>
          <div className="relative border-l border-blue-200 pl-8">
            {timeline.map((item, index) => (
              <div key={index} className="mb-8 relative">
                <div className="absolute -left-[10px] top-1 w-3 h-3 bg-blue-500 rounded-full border border-white"></div>
                <p className="text-gray-800 font-semibold text-sm">{item.year}</p>
                <p className="text-gray-600 text-sm ml-1">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <div className="mt-20 flex justify-center px-6">
        <div className="h-[1px] w-full md:w-1/2 bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
      </div>
      <p className="text-blue-500 mt-10 text-sm tracking-wide text-center mb-10">
        © 2025 Kousuke Ajimoto | Engineer Portfolio 
      </p>
    </div>
  );
}
