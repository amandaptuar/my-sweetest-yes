import { useState, useCallback } from "react";
import MagicSparkles from "@/components/MagicSparkles";
import PageTransition from "@/components/PageTransition";
import ProposalButton from "@/components/ProposalButton";
import CuteCharacter from "@/components/CuteCharacter";
import CountdownTimer from "@/components/CountdownTimer";
import GiftBox from "@/components/GiftBox";
import ConfettiExplosion from "@/components/ConfettiExplosion";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type PageType = 1 | 2 | 3 | 4 | 5;

const Index = () => {
  const [currentPage, setCurrentPage] = useState<PageType>(1);
  const [yesScale, setYesScale] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [wish, setWish] = useState("");
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [wishSubmitted, setWishSubmitted] = useState(false);

  const handleNoHover = useCallback(() => {
    setYesScale((prev) => Math.min(prev + 0.12, 2.2));
  }, []);

  const goToPage = (page: PageType) => {
    if (page === 2) {
      setShowConfetti(true);
    }
    setCurrentPage(page);
    setYesScale(1);
  };

  const handleDateConfirm = () => {
    if (selectedDate) {
      goToPage(4);
    }
  };

  const handleWishSubmit = () => {
    if (wish.trim()) {
      setShowConfetti(true);
      setTimeout(() => {
        setWishSubmitted(true);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen gradient-dreamy flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <MagicSparkles />
      <ConfettiExplosion trigger={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Page 1 - Proposal Start */}
      <PageTransition isVisible={currentPage === 1} className="w-full max-w-xl mx-auto text-center">
        <div className="flex flex-col items-center gap-10">
          <div className="space-y-4 animate-slide-up-fade">
            <h1 className="text-5xl md:text-7xl font-display text-foreground leading-tight tracking-tight">
              Hey Beautiful
              <span className="inline-block ml-3 animate-heartbeat">💕</span>
            </h1>
            <p className="text-2xl md:text-3xl font-display text-primary">
              Can you be my <span className="font-bold">Madam Ji?</span>
            </p>
          </div>

          <div className="animate-slide-up-fade stagger-2">
            <CuteCharacter />
          </div>

          <div 
            className="flex flex-col sm:flex-row gap-5 mt-2 animate-slide-up-fade stagger-3"
            onMouseEnter={handleNoHover}
          >
            <ProposalButton 
              variant="yes" 
              onClick={() => goToPage(2)} 
              yesScale={yesScale}
            />
            <ProposalButton 
              variant="no" 
              onClick={() => {}} 
            />
          </div>
        </div>
      </PageTransition>

      {/* Page 2 - Forever Question */}
      <PageTransition isVisible={currentPage === 2} className="w-full max-w-xl mx-auto text-center">
        <div className="flex flex-col items-center gap-10">
          <div className="text-7xl animate-gentle-float">💍</div>
          
          <div className="space-y-4 animate-slide-up-fade">
            <h1 className="text-4xl md:text-6xl font-display text-foreground leading-tight">
              You said YES!
            </h1>
            <p className="text-2xl md:text-3xl font-display text-primary">
              Will you be mine <span className="font-bold">forever?</span> 
              <span className="inline-block ml-2">✨</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-5 justify-center animate-slide-up-fade stagger-2">
            <ProposalButton 
              variant="yes" 
              onClick={() => goToPage(3)} 
              yesScale={yesScale}
            />
            <div onMouseEnter={handleNoHover}>
              <ProposalButton 
                variant="no" 
                onClick={() => {}} 
              />
            </div>
          </div>
        </div>
      </PageTransition>

      {/* Page 3 - Date Selection */}
      <PageTransition isVisible={currentPage === 3} className="w-full max-w-xl mx-auto text-center">
        <div className="flex flex-col items-center gap-10">
          <div className="text-7xl animate-gentle-float">🌙✨</div>
          
          <div className="space-y-4 animate-slide-up-fade">
            <h1 className="text-4xl md:text-6xl font-display text-foreground leading-tight">
              Perfect!
            </h1>
            <p className="text-xl md:text-2xl font-display text-primary">
              Now pick our <span className="font-bold">magical date</span> 📅
            </p>
          </div>

          <div className="animate-slide-up-fade stagger-2 w-full max-w-sm">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-semibold text-lg py-7 rounded-2xl",
                    "border-2 border-primary/30 bg-card/80 backdrop-blur-sm",
                    "shadow-card hover:shadow-soft hover:border-primary/50 transition-all",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-4 h-6 w-6 text-primary" />
                  {selectedDate ? format(selectedDate, "EEEE, MMMM do, yyyy") : <span>Choose our special day ✨</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 rounded-3xl shadow-float border-primary/20" align="center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  initialFocus
                  disabled={(date) => date < new Date()}
                  className="pointer-events-auto rounded-3xl"
                />
              </PopoverContent>
            </Popover>
          </div>

          <button
            onClick={handleDateConfirm}
            disabled={!selectedDate}
            className={cn(
              "px-10 py-5 rounded-full font-bold text-xl animate-slide-up-fade stagger-3",
              "bg-gradient-to-r from-primary via-rose-400 to-secondary text-primary-foreground",
              "shadow-soft hover:shadow-glow transition-all duration-400",
              "hover:scale-105 active:scale-95",
              "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            )}
          >
            Lock It In 🔐
          </button>
        </div>
      </PageTransition>

      {/* Page 4 - Countdown */}
      <PageTransition isVisible={currentPage === 4} className="w-full max-w-3xl mx-auto text-center">
        <div className="flex flex-col items-center gap-10">
          <div className="text-6xl animate-heartbeat">🥰</div>
          
          <div className="space-y-4 animate-slide-up-fade">
            <h1 className="text-3xl md:text-5xl font-display text-foreground leading-tight">
              I'm already excited!
            </h1>
            <p className="text-xl md:text-2xl font-display text-primary">
              Counting every moment until then ⏳
            </p>
          </div>

          {selectedDate && (
            <div className="animate-slide-up-fade stagger-2">
              <CountdownTimer targetDate={selectedDate} />
            </div>
          )}

          <button
            onClick={() => goToPage(5)}
            className={cn(
              "px-10 py-5 rounded-full font-bold text-lg mt-4 animate-slide-up-fade stagger-3",
              "bg-secondary/80 text-secondary-foreground backdrop-blur-sm",
              "shadow-card hover:shadow-soft transition-all duration-400",
              "hover:scale-105 active:scale-95 border-2 border-secondary"
            )}
          >
            One more surprise... 🎁
          </button>
        </div>
      </PageTransition>

      {/* Page 5 - Gift & Wish */}
      <PageTransition isVisible={currentPage === 5} className="w-full max-w-xl mx-auto text-center">
        <div className="flex flex-col items-center gap-10">
          {!wishSubmitted ? (
            <>
              <div className="space-y-4 animate-slide-up-fade">
                <h1 className="text-3xl md:text-5xl font-display text-foreground leading-tight">
                  One last thing...
                </h1>
                <p className="text-xl md:text-2xl font-display text-primary">
                  Make a <span className="font-bold">secret wish</span> 🌟
                </p>
              </div>

              <div className="animate-slide-up-fade stagger-2">
                <GiftBox onOpen={() => setIsGiftOpen(true)} isOpen={isGiftOpen} />
              </div>

              {isGiftOpen && (
                <div className="w-full max-w-sm animate-bounce-in space-y-5">
                  <textarea
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="Type your deepest wish... ✨"
                    className={cn(
                      "w-full p-5 rounded-3xl border-2 border-primary/30",
                      "bg-card/80 backdrop-blur-sm",
                      "text-foreground placeholder:text-muted-foreground",
                      "focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20",
                      "resize-none h-36 font-medium shadow-card transition-all text-lg"
                    )}
                  />
                  
                  <button
                    onClick={handleWishSubmit}
                    disabled={!wish.trim()}
                    className={cn(
                      "w-full px-10 py-5 rounded-full font-bold text-xl",
                      "bg-gradient-to-r from-primary via-rose-400 to-accent text-primary-foreground",
                      "shadow-soft hover:shadow-glow transition-all duration-400",
                      "hover:scale-105 active:scale-95",
                      "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                    )}
                  >
                    Send to the Stars 🚀
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="animate-bounce-in text-center space-y-6">
              <div className="text-8xl animate-heartbeat">💝</div>
              
              <div className="space-y-3">
                <h1 className="text-3xl md:text-5xl font-display text-foreground leading-tight">
                  Wish Captured!
                </h1>
                <p className="text-xl md:text-2xl font-display text-primary">
                  Safely stored in my heart forever 💕
                </p>
              </div>
              
              <div className="glass-card rounded-3xl p-6 max-w-md mx-auto shadow-float">
                <p className="text-muted-foreground text-sm mb-3 uppercase tracking-wide font-semibold">Your Secret Wish</p>
                <p className="text-foreground font-medium italic text-lg">"{wish}"</p>
              </div>

              <div className="pt-4 animate-slide-up-fade stagger-2">
                <p className="text-xl text-primary font-display">
                  See you on our magical day! ✨🌙
                </p>
                <div className="flex justify-center gap-4 mt-4 text-4xl">
                  <span className="animate-gentle-float" style={{ animationDelay: "0s" }}>💫</span>
                  <span className="animate-gentle-float" style={{ animationDelay: "0.2s" }}>🌟</span>
                  <span className="animate-gentle-float" style={{ animationDelay: "0.4s" }}>💖</span>
                  <span className="animate-gentle-float" style={{ animationDelay: "0.6s" }}>🌙</span>
                  <span className="animate-gentle-float" style={{ animationDelay: "0.8s" }}>✨</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </PageTransition>

      {/* Page indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {[1, 2, 3, 4, 5].map((page) => (
          <div
            key={page}
            className={cn(
              "h-3 rounded-full transition-all duration-500",
              currentPage === page 
                ? "bg-gradient-to-r from-primary to-secondary w-8 shadow-glow" 
                : "bg-primary/25 w-3 hover:bg-primary/40"
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;
