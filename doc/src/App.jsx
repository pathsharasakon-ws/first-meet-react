import bgImage from "/Users/pathsharasakon/software_project/jsd13/week07/first-meet-react/doc/bg.png";

export default function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 py-10 bg-cream bg-cover bg-center" 
      style={{ backgroundImage: `url(${bgImage})`}}
    >
      <div className="bg-white border border-line rounded-2xl shadow-sm p-6 sm:p-8 md:p-10 w-full max-w-sm md:max-w-2xl flex flex-col md:flex-row md:items-center md:text-left text-center gap-4 md:gap-8">
        <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-moss/20 mx-auto md:mx-0 flex items-center justify-center text-3xl md:text-5xl shrink-0">
          🎓
        </div>
        <div>
          <h1 className="font-heading font-semibold text-xl md:text-3xl">
            Pathsharasakon Po
          </h1>
          <p className="text-gray-600 text-sm md:text-base mt-1">
            Learning React on my journey to becoming a software developer.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
            {["React", "Tailwind CSS", "JavaScript", "SQL", "MongoDB", "HTML", "CSS", "Git"].map((skill) => (
              <span
                key={skill}
                className="text-xs md:text-sm font-medium bg-moss/10 text-moss px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
          <a
            href="mailto:example@email.com"
            className="inline-block mt-6 font-heading font-medium text-sm md:text-base bg-ink text-cream px-5 py-2.5 rounded-full hover:bg-moss transition-colors"
          >
            github.com/pathsharasakon-ws
          </a>
        </div>
      </div>
    </div>
  );
}