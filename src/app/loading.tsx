import PrevuLoadingIndicator from '@/components/ui/PrevuLoadingIndicator'
import Ribbons from '@/components/animations/Ribbons'

export default function Loading() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-prevu-bg">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-75">
        <Ribbons
          colors={['#238636', '#00d084', '#38bdf8']}
          shape="lens"
          thickness={22}
          pointCount={34}
          spread={18}
          stiffness={0.5}
          bounce={0.45}
          wave={0.2}
          softness={7}
          opacity={0.75}
          fade
          autoAnimate
        />
      </div>

      <div className="pointer-events-none relative z-10 flex flex-col items-center gap-5 bg-transparent px-4 py-4">
        <PrevuLoadingIndicator label="Loading your page" />
        <div className="h-1 w-52 overflow-hidden rounded-full bg-white/10 backdrop-blur-sm">
          <div className="h-full w-1/2 animate-[shimmer_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-emerald-500 via-emerald-300 to-sky-400" />
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  )
}
