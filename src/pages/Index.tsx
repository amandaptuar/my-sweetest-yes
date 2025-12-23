import { useState, useCallback } from "react";
import FloatingHearts from "@/components/FloatingHearts";
import PageTransition from "@/components/PageTransition";
import ProposalButton from "@/components/ProposalButton";
import CatWithFlowers from "@/components/CatWithFlowers";
import CountdownTimer from "@/components/CountdownTimer";
import GiftBox from "@/components/GiftBox";
import HeartBurst from "@/components/HeartBurst";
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
  const [showBurst, setShowBurst] = useState(false);
  const [wishSubmitted, setWishSubmitted] = useState(false);

  const handleNoHover = useCallback(() => {
    setYesScale((prev) => Math.min(prev + 0.1, 2));
  }, []);

  const goToPage = (page: PageType) => {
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
      setShowBurst(true);
      setTimeout(() => {
        setWishSubmitted(true);
      }, 800);
    }
  };

  return (
    <div className="min-h-screen gradient-romantic flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <FloatingHearts />

      {/* Page 1 - Proposal Start */}
      <PageTransition isVisible={currentPage === 1} className="w-full max-w-lg mx-auto text-center">
        <div className="flex flex-col items-center gap-8">
          <h1 className="text-4xl md:text-6xl font-display text-foreground animate-fade-in-up leading-tight">
            Can you be my <br />
            <span className="text-primary">Madam Ji?</span>
            <span className="inline-block ml-2 animate-pulse-heart">🥺💖</span>
          </h1>

          <div className="animate-fade-in-up stagger-2">
            <CatWithFlowers />
          </div>

          <div 
            className="flex flex-col sm:flex-row gap-4 mt-4 animate-fade-in-up stagger-3"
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
      <PageTransition isVisible={currentPage === 2} className="w-full max-w-lg mx-auto text-center">
        <div className="flex flex-col items-center gap-8">
          <div className="text-6xl animate-bounce-soft">💍</div>
          
          <h1 className="text-4xl md:text-5xl font-display text-foreground animate-fade-in-up leading-tight">
            Will you be mine <br />
            <span className="text-primary">forever?</span>
            <span className="inline-block ml-2">💞</span>
          </h1>

          <div className="flex flex-wrap gap-4 mt-4 justify-center animate-fade-in-up stagger-2">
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
      <PageTransition isVisible={currentPage === 3} className="w-full max-w-lg mx-auto text-center">
        <div className="flex flex-col items-center gap-8">
          <div className="text-6xl animate-bounce-soft">🌸💕</div>
          
          <h1 className="text-4xl md:text-5xl font-display text-foreground animate-fade-in-up leading-tight">
            Let's go on a <span className="text-primary">date</span>
          </h1>

          <div className="animate-fade-in-up stagger-2 w-full max-w-xs">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-medium text-lg py-6 rounded-2xl border-2 border-primary/30 bg-card shadow-card hover:shadow-soft hover:border-primary/50 transition-all",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-3 h-5 w-5 text-primary" />
                  {selectedDate ? format(selectedDate, "PPP") : <span>Pick our special day 📅</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 rounded-2xl shadow-card border-primary/20" align="center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  initialFocus
                  disabled={(date) => date < new Date()}
                  className="pointer-events-auto rounded-2xl"
                />
              </PopoverContent>
            </Popover>
          </div>

          <button
            onClick={handleDateConfirm}
            disabled={!selectedDate}
            className={cn(
              "px-8 py-4 rounded-2xl font-bold text-xl animate-fade-in-up stagger-3",
              "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground",
              "shadow-soft hover:shadow-glow transition-all duration-300",
              "hover:scale-105 active:scale-95",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            )}
          >
            Confirm Date 💖
          </button>
        </div>
      </PageTransition>

      {/* Page 4 - Countdown */}
      <PageTransition isVisible={currentPage === 4} className="w-full max-w-2xl mx-auto text-center">
        <div className="flex flex-col items-center gap-8">
          <div className="text-6xl animate-bounce-soft">🥹💖</div>
          
          <h1 className="text-3xl md:text-5xl font-display text-foreground animate-fade-in-up leading-tight">
            I can't wait for our <span className="text-primary">special day</span>
          </h1>

          {selectedDate && (
            <div className="animate-fade-in-up stagger-2">
              <CountdownTimer targetDate={selectedDate} />
            </div>
          )}

          <button
            onClick={() => goToPage(5)}
            className={cn(
              "px-8 py-4 rounded-2xl font-bold text-lg mt-4 animate-fade-in-up stagger-3",
              "bg-secondary text-secondary-foreground",
              "shadow-card hover:shadow-soft transition-all duration-300",
              "hover:scale-105 active:scale-95"
            )}
          >
            One more thing... ✨
          </button>
        </div>
      </PageTransition>

      {/* Page 5 - Gift & Wish */}
      <PageTransition isVisible={currentPage === 5} className="w-full max-w-lg mx-auto text-center">
        <div className="flex flex-col items-center gap-8">
          {!wishSubmitted ? (
            <>
              <h1 className="text-3xl md:text-4xl font-display text-foreground animate-fade-in-up leading-tight">
                Before our date... <span className="text-primary">make a wish</span> ✨
              </h1>

              <div className="animate-fade-in-up stagger-2">
                <GiftBox onOpen={() => setIsGiftOpen(true)} isOpen={isGiftOpen} />
              </div>

              {isGiftOpen && (
                <div className="w-full max-w-xs animate-fade-in-up space-y-4">
                  <textarea
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="What do you wish for? 💭"
                    className={cn(
                      "w-full p-4 rounded-2xl border-2 border-primary/30 bg-card",
                      "text-foreground placeholder:text-muted-foreground",
                      "focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20",
                      "resize-none h-32 font-medium shadow-card transition-all"
                    )}
                  />
                  
                  <button
                    onClick={handleWishSubmit}
                    disabled={!wish.trim()}
                    className={cn(
                      "w-full px-8 py-4 rounded-2xl font-bold text-xl",
                      "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground",
                      "shadow-soft hover:shadow-glow transition-all duration-300",
                      "hover:scale-105 active:scale-95",
                      "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    )}
                  >
                    Send My Wish 💝
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="animate-scale-in text-center">
              <div className="text-7xl mb-6 animate-pulse-heart">💖</div>
              <h1 className="text-3xl md:text-4xl font-display text-foreground leading-tight mb-4">
                Your wish is safely stored
              </h1>
              <p className="text-xl text-primary font-display">in my heart 💝</p>
              
              <div className="mt-8 p-6 bg-card rounded-2xl shadow-card max-w-sm mx-auto">
                <p className="text-muted-foreground text-sm mb-2">Your wish:</p>
                <p className="text-foreground font-medium italic">"{wish}"</p>
              </div>

              <p className="mt-8 text-muted-foreground animate-fade-in-up stagger-2">
                See you on our special day! 🌸✨
              </p>
            </div>
          )}
        </div>
      </PageTransition>

      <HeartBurst trigger={showBurst} onComplete={() => setShowBurst(false)} />

      {/* Page indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {[1, 2, 3, 4, 5].map((page) => (
          <div
            key={page}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              currentPage === page 
                ? "bg-primary w-6" 
                : "bg-primary/30"
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;
