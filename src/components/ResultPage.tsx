import { calculateResult } from '../scoring';
import { images, dimensionInfo, dimensionDescriptions } from '../data';

export default function ResultPage({ result, onRestart }: { result: ReturnType<typeof calculateResult>, onRestart: () => void }) {
  const { finalType, modeKicker, badge, sub, special, levels, rawScores } = result;
  
  const imageUrl = images[finalType.code as keyof typeof images] || "https://sbti.world/og-image.png";

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8 min-h-screen flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <button onClick={onRestart} className="font-bold text-lg hover:opacity-70">
          ← 重新测试
        </button>
        <span className="text-sm font-bold px-3 py-1 bg-black text-white rounded-full">
          SBTI 结果报告
        </span>
      </div>

      <div className="bg-white w-full rounded-[2rem] p-6 md:p-10 shadow-xl border border-gray-100 flex flex-col items-center text-center animate-slide-up mb-8">
        
        <div className="mb-4">
          <span className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-800 font-bold text-sm rounded-full">
            {modeKicker}
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black mb-2 tracking-tighter">
          {finalType.code}
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-400 mb-8">
          {finalType.cn}
        </h2>

        <div className="w-full max-w-sm aspect-square rounded-3xl overflow-hidden mb-8 shadow-inner bg-gray-50">
          <img 
            src={imageUrl} 
            alt={finalType.code} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="w-full bg-gray-50 rounded-2xl p-6 mb-8 text-left">
          <h3 className="text-xl font-bold mb-2">"{finalType.intro}"</h3>
          <p className="text-gray-600 leading-relaxed">
            {finalType.desc}
          </p>
        </div>

        <div className="w-full flex flex-col gap-2 text-left">
          <div className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">匹配详情</div>
          <div className="bg-blue-50 text-blue-800 px-4 py-3 rounded-xl font-medium">
            {badge}
          </div>
          <div className="bg-gray-50 text-gray-600 px-4 py-3 rounded-xl text-sm">
            {sub}
          </div>
        </div>
      </div>

      {!special && (
        <div className="bg-white w-full rounded-[2rem] p-6 md:p-10 shadow-xl border border-gray-100 flex flex-col text-left animate-slide-up mb-8" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
          <h3 className="text-xl font-bold mb-8 text-[#b45309]">十五维度评分</h3>
          <div className="flex flex-col gap-8">
            {Object.entries(levels).map(([dim, level]) => {
              const info = dimensionInfo[dim as keyof typeof dimensionInfo];
              const desc = dimensionDescriptions[dim as keyof typeof dimensionDescriptions][level as 'L' | 'M' | 'H'];
              const score = rawScores[dim];
              const percent = Math.min(100, Math.max(0, (score / 6) * 100));
              
              return (
                <div key={dim} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900">{info.name}</span>
                    <span className="font-bold text-[#b45309]">{level} · {score}分</span>
                  </div>
                  
                  <div className="w-full h-2 bg-yellow-50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#b45309] rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  
                  <p className="text-gray-500 text-sm mt-1">
                    {desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-white w-full rounded-[2rem] p-6 md:p-8 shadow-xl border border-gray-100 flex flex-col text-left animate-slide-up mb-8" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
        <h3 className="text-lg font-bold mb-4">友情提示</h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          本测试仅供娱乐，别拿它当诊断、面试、相亲、分手、招魂、算命或人生判决书。你可以笑，但别太当真。
        </p>
      </div>

      <div className="bg-white w-full rounded-[2rem] p-6 md:p-8 shadow-xl border border-gray-100 flex flex-col text-left animate-slide-up mb-8" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">作者的话</h3>
          <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded">收起</span>
        </div>
        <div className="text-gray-600 text-sm leading-relaxed space-y-4">
          <p>本测试首发于b站up主蛆肉儿串儿（UID417038183），初衷是劝诫一位爱喝酒的朋友戒酒。</p>
          <p>由于作者的人格是SHIT愤世者，所以平等的攻击了各位，在此抱歉！！不过我是一个绝世大美女，你们一定会原谅我，有B站的朋友们也可以关注我。</p>
          <p>关于这个测试，我没法很好的平衡娱乐和专业性，因此对于一些人格的阐释较为模糊或完全不准（如屌丝可能并非真的屌丝），如有冒犯非常抱歉！！</p>
          <p>再鉴于时间精力有限，就随便搞了一个先这样玩玩，后续会慢慢完善修改的，总之好玩为主，还请不要用于盈利呀。</p>
        </div>
      </div>

      <div className="mb-8 w-full flex gap-4">
        <button 
          onClick={onRestart}
          className="flex-1 bg-white border-2 border-gray-200 text-gray-800 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-colors"
        >
          重新测试
        </button>
        <button 
          onClick={onRestart}
          className="flex-1 bg-[#5b7a61] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#4a634f] transition-colors shadow-lg"
        >
          回到首页
        </button>
      </div>
    </div>
  );
}
