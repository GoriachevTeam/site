import { FC } from "react";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

const MobileCallButton: FC = () => {
  return (
    // <Button
    //   asChild
    //   variant="primaryFilled"
    //   className="fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 h-14 rounded-full p-0 shadow-lg md:hidden"
    // >
    //   <a
    //     href="tel:+380667900090"
    //     aria-label="Зателефонувати"
    //     className="flex items-center justify-center gap-4 text-white"
    //   >
    //     <Phone className="size-4.75 fill-current" />
    //     <span className="h-5 w-px bg-white/40" />
    //     <span className="font-medium -mb-0.5">Зателефонувати</span>
    //   </a>
    // </Button>
    <Button
      asChild
      variant="primaryFilled"
      className="fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 h-14 rounded-full p-0 shadow-lg md:hidden"
    >
      <div className="flex items-center justify-center gap-4 text-white">
        <Phone
          className="pointer-events-none size-4.75 fill-current"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none h-5 w-px bg-white/40"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none font-medium -mb-0.5"
          aria-hidden="true"
        >
          Зателефонувати
        </span>
        <a
          href="tel:+380667900090"
          aria-label="Зателефонувати"
          suppressHydrationWarning
          className="absolute inset-0 overflow-hidden rounded-full text-[0px] leading-[0] text-transparent focus-visible:outline-2 focus-visible:outline-offset-2"
        />
      </div>
    </Button>
  );
};

export default MobileCallButton;
