export default function StartPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-2xl mx-auto text-center">
      <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-gray-900">
        SBTI 人格测试
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-10 font-medium">
        MBTI已经过时，SBTI来了。<br className="hidden md:block" />
        31道题，15个维度，27种人格。找到属于你的那个精准人格画像。
      </p>
      
      <button
        onClick={onStart}
        className="bg-black text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all shadow-lg"
      >
        开始测试
      </button>

      <div className="mt-16 text-sm text-gray-400 max-w-md">
        <p className="mb-2 font-bold">友情提示</p>
        <p>本测试仅供娱乐，别拿它当诊断、面试、相亲、分手、招魂、算命或人生判决书。</p>
      </div>
    </div>
  );
}
