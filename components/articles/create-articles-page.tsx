"use client";
import React, { FormEvent, startTransition, useActionState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import dynamic from "next/dynamic";
import { Button } from "../ui/button";

import 'react-quill-new/dist/quill.snow.css';
import { createArticle } from "@/actions/create-acticle";

type CreateArticlesFormstate = {
  errors: {
    title?: string[];
    category?: string[];
    featuredImage?: string[];
    content?: string[];
    formErrors?: string[];
  };
};

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const CreateArticlesPage = () => {
  const [content, setContent] = React.useState("");
  const [formState, setFormState] = React.useState<CreateArticlesFormstate>({ errors: {} });
  const [isPending, setIsPending] = React.useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submission started");
    
    const formData = new FormData(e.currentTarget);
    formData.append("content", content);

    // Validate content before submission
    if (!content || content.trim() === "" || content === "<p><br></p>") {
      console.log("Content validation failed");
      setFormState({
        errors: {
          content: ["Content cannot be empty"],
        },
      });
      return;
    }

    setIsPending(true);
    try {
      console.log("Calling server action...");
      const result = await createArticle(formState, formData);
      console.log("Server action result:", result);
      
      if (result.errors && Object.keys(result.errors).length > 0) {
        setFormState(result);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormState({
        errors: {
          formErrors: ["Failed to submit form"],
        },
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Create New Article</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                type="text"
                name="title"
                placeholder="Enter article title"
                required
              />
              {formState.errors.title && (
                <span className="text-red-600 text-sm">{formState.errors.title[0]}</span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                className="flex h-10 w-full rounded-md dark:text-white dark:bg-black"
                name="category"
                required
              >
                <option value="">Select Category</option>
                <option value="technology">Technology</option>
                <option value="programming">Programming</option>
                <option value="web-development">Web Development</option>
              </select>
              {formState.errors.category && (
                <span className="text-red-600 text-sm">{formState.errors.category[0]}</span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="featuredImage">Featured Image</Label>
              <Input
                id="featuredImage"
                type="file"
                name="featuredImage"
                accept="image/*"
                required
              />
              {formState.errors.featuredImage && (
                <span className="text-red-600 text-sm">{formState.errors.featuredImage[0]}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <ReactQuill theme="snow" value={content} onChange={setContent} />
              {formState.errors.content && (
                <span className="text-red-600 text-sm">{formState.errors.content[0]}</span>
              )}
            </div>

            {formState.errors.formErrors && (
              <div className="text-red-600 text-sm">
                {formState.errors.formErrors[0]}
              </div>
            )}

            <div className="flex justify-end gap-4">
              <Button variant="outline" type="button">Cancel</Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Creating..." : "Publish Article"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateArticlesPage;
