"use client";

import { Suspense } from "react";
import { useFormState } from "react-dom";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// import { register } from "./action";
import { register, type RegisterState } from "./action";

const initialState: RegisterState = {
  success: false,
  message: null,
};

// Content component that uses cookies
async function HomeContent() {
  const [state, formAction] = useFormState(register, initialState);

  return (
    <main className="min-h-screen flex flex-col items-center">
      <div className="flex-1 w-full flex flex-col gap-20 items-center">

        <div className="animate-fade-in flex-1 flex flex-col gap-20 max-w-5xl p-5">
          
          <main className="flex flex-col mt-4 gap-4 mb-2">
            <h1>Register Form</h1>
            <form action={formAction}>
                
                <div className="flex gap-2 items-center mb-2 w-full">
                  <Label className="text-md" htmlFor="fullname">
                    Fullname
                  </Label>
                    <Input
                      name="fullname"
                      placeholder="your full name"
                      required
                    />
                </div>
                
                <div className="flex gap-2 items-center mb-2 w-full">
                  <Label className="text-md" htmlFor="email">
                    Email
                  </Label>
                    <Input
                      name="email"
                      placeholder="m@example.com"
                      required
                    />
                </div>
                
                <div className="flex gap-2 items-center mb-2 w-full">
                  <Label className="text-md" htmlFor="tel">
                    Tel
                  </Label>
                    <Input
                      name="tel"
                      placeholder="0-XXX-XXX-XXXX"
                      required
                    />
                </div>
                
                <div className="flex gap-2 items-center mb-2 w-full">
                  <Label className="text-md" htmlFor="tel">
                    attachment
                  </Label>
                    <Input
                      type="file"
                      name="attachment"
                      required
                    />
                </div>
              
              <button className="bg-green-500 rounded-md px-4 py-2 text-foreground mb-2 w-full">
                Register
              </button>

              {state.message && !state.success && (
                <div className="bg-red-500 text-white p-4 rounded">
                  Error: {state.message}
                </div>
              )}
              {state.success && (
                <div className="bg-green-100 p-4 rounded-md">Register Successful !</div>
              )}

            </form>
          </main>
        </div>

        <footer className="w-full flex items-center justify-center border-t mx-auto text-center text-xs gap-8 py-16">
          <p>
            Powered by{" "}
            <a
              href="https://supabase.com/?utm_source=create-next-app&utm_medium=template&utm_term=nextjs"
              target="_blank"
              className="font-bold hover:underline"
              rel="noreferrer"
            >
              Supabase
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}

// Main page component
export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}