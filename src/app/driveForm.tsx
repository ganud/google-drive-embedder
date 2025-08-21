"use client";
import { useState } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { getDriveId } from "@/lib/gEmbed";

const formSchema = z.object({
  link: z.string().min(1),
});

export default function DriveForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      link: "",
    },
  });

  const driveLink = form.watch("link"); // Raw gDrive link
  const driveId = getDriveId(driveLink);
  const lh3Output = driveId
    ? `https://lh3.googleusercontent.com/d/${driveId}=s1000?authuser=0`
    : ""; // Source Link
  const embed = driveId ? `![Alt text](${lh3Output})` : "";

  return (
    <Form {...form}>
      <form className="space-y-8 max-w-3xl mx-auto py-10">
        <FormField
          control={form.control}
          name="link"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Google Drive Link</FormLabel>
              <FormControl>
                <Input placeholder="shadcn" type="text" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={() => {
              toast.success("Embed copied.");
              navigator.clipboard.writeText(embed);
            }}
          >
            Copy Embed
          </Button>
          <Button
            type="button"
            onClick={() => {
              toast.success("Source copied.");
              navigator.clipboard.writeText(lh3Output);
            }}
          >
            Copy Source
          </Button>
        </div>
      </form>
    </Form>
  );
}
