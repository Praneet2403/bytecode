"use server";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { z } from "zod";

import { v2 as cloudinary, UploadApiResponse, UploadStream } from "cloudinary";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

console.log(process.env.CLOUDINARY_CLOUD_NAME, process.env.CLOUDINARY_API_KEY, process.env.CLOUDINARY_API_SECRET);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const createArticleSchema = z.object({
  title: z.string().min(3).max(100),
  category: z.string().min(3).max(50),
  content: z.string().min(10).max(10000),
});

type CreateArticlesFormstate = {
  errors: {
    title?: string[];
    category?: string[];
    featuredImage?: string[];
    content?: string[];
    formErrors?: string[];
  };
};

export const createArticle = async (
  state: CreateArticlesFormstate,
  formData: FormData
): Promise<CreateArticlesFormstate> => {
  try {
    console.log("Starting article creation...");
    
    const result = createArticleSchema.safeParse({
      title: formData.get("title"),
      category: formData.get("category"),
      content: formData.get("content"),
    });

    if (!result.success) {
      console.log("Validation errors:", result.error.flatten().fieldErrors);
      return {
        errors: result.error.flatten().fieldErrors,
      };
    }

    const { userId } = await auth();
    if (!userId) {
      console.log("No user ID found");
      return {
        errors: {
          formErrors: ["You must be logged in to create an article"],
        },
      };
    }

    console.log("User authenticated:", userId);

    const existingUser = await prisma.user.findUnique({
      where: {
        clerkuserId: userId,
      },
    });

    if (!existingUser) {
      console.log("User not found in database");
      return {
        errors: {
          formErrors: ["User not found"],
        },
      };
    }

    console.log("User found:", existingUser.id);

    //start creating article
    const imageFile = formData.get("featuredImage") as File | null;
    if (!imageFile || imageFile.name === "undefined") {
      console.log("No image file provided");
      return {
        errors: {
          featuredImage: ["You must upload a featured image"],
        },
      };
    }

    console.log("Processing image upload...");
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResponse: UploadApiResponse | undefined = await new Promise(
      (resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { resource_type: "auto" },
          (error, result) => {
            if (error) {
              console.error("Cloudinary upload error:", error);
              reject(error);
            } else {
              console.log("Image uploaded successfully");
              resolve(result);
            }
          }
        );
        uploadStream.end(buffer);
      }
    );

    if (!uploadResponse || !uploadResponse.secure_url) {
      console.log("Failed to get image URL from Cloudinary");
      return {
        errors: {
          featuredImage: ["Failed to upload image"],
        },
      };
    }
    const imageUrl = uploadResponse.secure_url;
    console.log("Image URL:", imageUrl);

    console.log("Creating article in database...");
    await prisma.articles.create({
      data: {
        title: result.data.title,
        category: result.data.category,
        content: result.data.content,
        featuredImage: imageUrl,
        authorId: existingUser.id,
      },
    });

    console.log("Article created successfully");
    revalidatePath("/dashboard");
    redirect("/dashboard");
  } catch (error: unknown) {
    console.error("Error in createArticle:", error);
    if (error instanceof Error) {
      return {
        errors: {
          formErrors: [error.message],
        },
      };
    } else {
      return {
        errors: {
          formErrors: ["Failed to create article"],
        },
      };
    }
  }
};
