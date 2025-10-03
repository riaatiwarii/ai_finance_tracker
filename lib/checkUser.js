
import { currentUser } from "@clerk/nextjs/server";
// import { db } from "./prisma";

export const checkUser = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  try {
    // Temporarily disabled for build
    return {
      id: "temp",
      clerkUserId: user.id,
      name: `${user.firstName} ${user.lastName}`,
      email: user.emailAddresses[0].emailAddress,
    };
  } catch (error) {
    console.log(error.message);
  }
};
