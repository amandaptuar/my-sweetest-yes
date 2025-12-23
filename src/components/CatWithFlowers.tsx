const CatWithFlowers = () => {
  return (
    <div className="relative animate-bounce-soft">
      <div className="text-8xl md:text-9xl filter drop-shadow-lg">
        🐱
      </div>
      {/* Flowers around the cat */}
      <div className="absolute -top-2 -left-4 text-3xl animate-wiggle">🌸</div>
      <div className="absolute -top-4 right-0 text-2xl animate-wiggle" style={{ animationDelay: "0.2s" }}>🌷</div>
      <div className="absolute top-1/2 -left-6 text-2xl animate-wiggle" style={{ animationDelay: "0.4s" }}>💐</div>
      <div className="absolute top-1/2 -right-4 text-3xl animate-wiggle" style={{ animationDelay: "0.3s" }}>🌺</div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-2xl">💝</div>
    </div>
  );
};

export default CatWithFlowers;
