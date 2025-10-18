import prisma from "@/lib/db";

const page = async () => {  
  const users = await prisma.user.findMany();
  return (
  <div className="text-red-500 flex justify-center items-center h-screen text-2xl font-extrabold ">
    {JSON.stringify(users)}
  </div>
  )
};

export default page;