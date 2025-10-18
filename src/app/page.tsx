import { Button } from "@/components/ui/button";

const page = () => {  
  return (
  <div className="text-red-500 flex justify-center items-center h-screen text-2xl font-extrabold ">
    <Button size={"lg"} variant={"destructive"}>
      Test Button
    </Button>
  </div>
  )
};

export default page;