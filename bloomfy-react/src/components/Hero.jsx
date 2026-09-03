export const Hero = () => {
  return (
    <div
      id="home"
      className="flex flex-col bg-linear-65 from-primary to-teal-500 min-h-[calc(100dvh-4rem)] w-full p-3 rounded-2xl justify-center items-center text-white text-center space-y-4"
    >
      <h2 className="text-5xl font-bold">Where Money Grows</h2>
      <p className="text-md text-shadow-fuchsia-50 md:max-w-3xl">
        A programmable, utility‑driven stable token designed for native value
        accrual and seamless integration into DeFi. Lorem ipsum dolor sit, amet
        consectetur adipisicing elit. Quos nam nesciunt, assumenda vel repellat
        laboriosam aspernatur fugit sapiente ea vero culpa quis, natus vitae
        suscipit iusto tempora laborum doloremque. Possimus.
      </p>
      <button
        className="bg-primary text-white text-sm py-2 px-4 rounded-full 
        cursor-pointer border border-transparent hover:border-primary 
        hover:bg-white hover:text-primary transition-colors"
      >
        Try it now
      </button>
    </div>
  );
};
