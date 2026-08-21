import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { HelpCircle } from "lucide-react";
import { Button } from "./ui/button";

const SupportComponent = () => {
  return (
    <Popover>
      <PopoverTrigger className="border rounded-md p-3">
        <HelpCircle className="cursor-pointer w-4 h-4" />
      </PopoverTrigger>
      <PopoverContent
        className="flex flex-col space-y-2 mt-3 min-w-[400px]"
        align={"end"}
      >
        <div className="flex flex-col gap-3">
          <span className="text-sm">Need help with your Dot Tech workspace?</span>
          <Button variant="secondary" type="button">Contact Dot Tech support</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default SupportComponent;
