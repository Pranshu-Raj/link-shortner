import React, { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const [longUrl, setLongUrl] = useState("");
  const navigate = useNavigate();

  const handleShorten = (e)=>{
    e.preventDefault();
    if (longUrl) navigate(`/auth?createNew=${longUrl}`)
  }
  return (
    <div className="flex flex-col items-center">
      <h2 className="my-10 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold">
        Transform Long Links into <br /> Trackable Clicks. 👇
      </h2>

      <form onSubmit={handleShorten} className="sm:h-14 flex flex-col sm:flex-row w-full md:w-2/4 gap-2">
        <Input
          type="url"
          value={longUrl}
          placeholder="Enter your looong URL"
          onChange={(e)=>setLongUrl(e.target.value)}
          className="h-full flex-1 py-4 px-4"
        />
        <Button className="h-full" type="submit" variant="destructive">
          Shorty!
        </Button>
      </form>
      <img src="./banner.jpeg" alt="banner" className="w-full my-11 md:px-11" />

      <Accordion type="multiple" collapsible className="w-full md:px-11">
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it safe to use your shortened links? How do I know they won't lead to spam or broken pages?</AccordionTrigger>
          <AccordionContent>
          Security features (e.g., HTTPS), reliability (link won't expire), and the option for branded links that increase user trust.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger>What is the difference between a free link and a paid/pro link?</AccordionTrigger>
          <AccordionContent>
          Clearly distinguish the free tier (basic shortening) from paid tiers (advanced features like custom domains/branding, detailed analytics/tracking, and link management tools like redirection).
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3">
          <AccordionTrigger>Can I change the destination URL after I've already shared the short link?</AccordionTrigger>
          <AccordionContent>
          Highlight the "dynamic" nature of your links and the ability to update the target destination in real-time. This is a powerful feature for marketers running time-sensitive campaigns.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default LandingPage;
