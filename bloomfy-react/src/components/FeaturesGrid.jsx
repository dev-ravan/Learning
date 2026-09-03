export const FeaturesGrid = () => {
  return (
        <div id="features" className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
      <div className="grid-card md:col-span-2">
        <h2  className="text-2xl font-bold text-primary">Capital that grows</h2>
        <p>
          Earn passive income as your stablecoins are deployed into
          high‑performing DeFi protocols.
        </p>
      </div>
      <div className="grid-card">
        <h2 className="text-2xl font-bold text-primary">Always liquid, always stable</h2>

        <p>
          Stay fully dollar‑pegged with instant access to your funds — no
          lockups or delays.
        </p>
      </div>
      <div className="grid-card">
        <h2 className="text-2xl font-bold text-primary">Capital that grows</h2>
        <p>
          Earn passive income as your stablecoins are deployed into
          high‑performing DeFi protocols.
        </p>
      </div>
    </div>
  )
}
