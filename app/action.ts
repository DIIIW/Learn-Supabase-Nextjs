"use server";

import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";

// Define the state type
export type RegisterState = {
  success?: boolean;
  message?: string | null;
};

export async function register(
  prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  try {
    const fullname = formData.get("fullname") as string;
    const email = formData.get("email") as string;
    const tel = formData.get("tel") as string;
    const attachment = formData.get("attachment") as File;
    
    if (!attachment) {
      return { success: false, message: "Attachment is required" };
    }
    
    const fileName =
      uuidv4() +
      (attachment?.name
        ? attachment.name.substring(attachment.name.lastIndexOf("."))
        : "");

    console.log("Registering user:", { fullname, email, tel });

    const cookieStore = await cookies();
    const supabase = await createClient();

    console.log("Uploading attachment:", attachment);

    const { error } = await supabase.storage
      .from("attachments")
      .upload(fileName, attachment);

    if (error) {
      console.log("Error uploading file:", error);
      return { success: false, message: "Error uploading file" };
    }

    const publicAttachmentUrl = supabase.storage
      .from("attachments")
      .getPublicUrl(fileName);

    console.log("File uploaded successfully:", publicAttachmentUrl);

    const { data, error: insertError } = await supabase.from("users").insert([
      {
        fullname,
        email,
        tel,
        attachments: publicAttachmentUrl.data.publicUrl,
      },
    ]);

    if (insertError) {
      console.log("Error inserting user:", insertError);
      return { success: false, message: "Register failed" };
    }
    
    console.log("User registered successfully:", data);
    return { success: true, message: "Registration successful!" };
    
  } catch (error) {
    console.error("Unexpected error during registration:", error);
    return { success: false, message: "An unexpected error occurred" };
  }
}