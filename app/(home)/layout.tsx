import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import React from "react";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const user = await currentUser();
  if (!user) {
    return null;
  }

  const loggedInUser = await prisma.user.findUnique({
    where: {
      clerkuserId: user.id,
    },
  });

  if (!loggedInUser) {
    await prisma.user.create({
      data: {
        name: user.fullName as string,
        clerkuserId: user.id,
        email: user.emailAddresses[0].emailAddress,
        imageUrl: user.imageUrl,
      },
    });
  }
  return <div>{children}</div>;
};

export default Layout;
