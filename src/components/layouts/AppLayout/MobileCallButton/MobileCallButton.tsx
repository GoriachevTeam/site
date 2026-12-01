import { FC } from "react";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

const MobileCallButton: FC = () => {
  return (
    <Button
      asChild
      variant="primaryFilled"
      className="fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 h-14 rounded-full p-0 shadow-lg md:hidden"
    >
      <a
        href="tel:+380667900090"
        aria-label="Зателефонувати"
        className="flex items-center justify-center gap-4 text-white"
      >
        <Phone className="size-4.75 fill-current" />
        <span className="h-5 w-px bg-white/40" />
        <span className="font-medium -mb-0.5">Зателефонувати</span>
      </a>
    </Button>
  );
};

export default MobileCallButton;
