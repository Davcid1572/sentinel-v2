import React from "react";
import ThemeToggler from "../components/HelperComponent/ThemeToggler";
import { Button } from "../components/ui/button";

const page = () => {
  return (
    <div className="bg-red-500 dark:bg-amber-500 h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-white dark:text-black">
        Hello World
      </h1>
      <p className="text-white dark:text-black">This is a simple paragraph.</p>
      <div>
        <Button variant={"default"}>Default</Button>
        <Button variant={"secondary"}>Secondary</Button>
      </div>
      <ThemeToggler />
    </div>
  );
};

export default page;
