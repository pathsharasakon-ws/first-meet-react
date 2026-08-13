export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center px-5">
      <div className="bg-white border border-line rounded-2xl shadow-sm p-8 max-w-sm w-full text-center">
        <div className="w-20 h-20 rounded-full bg-moss/20 mx-auto mb-4 flex items-center justify-center text-3xl">
          🎓
        </div>

        <h1 className="font-heading font-semibold text-xl">ชื่อของฉัน</h1>
        <p className="text-ink/60 text-sm mt-1">นักเรียนที่กำลังฝึกทำเว็บด้วย React</p>

        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {["React", "Tailwind CSS", "JavaScript"].map((skill) => (
            <span
              key={skill}
              className="text-xs font-medium bg-moss/10 text-moss px-3 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        <a
          href="mailto:example@email.com"
          className="inline-block mt-6 font-heading font-medium text-sm bg-ink text-base px-5 py-2.5 rounded-full hover:bg-moss transition-colors"
        >
          ติดต่อฉัน
        </a>
      </div>
    </div>
  );
}