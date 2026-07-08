import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link } from "react-router-dom";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/ui/form";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { useLogin } from "../hooks/queries/auth/useLogin";

const formSchema = z.object({
  email: z.string().min(6),
  password: z.string().min(6),
});

type UserForm = z.infer<typeof formSchema>;

function Login() {
  const { login, error, loading } = useLogin();

  const form = useForm<UserForm>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: UserForm) {
    await login(values);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-blue px-6 py-16 text-brand-white">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/50 transition-colors hover:text-brand-yellow"
        >
          ← Back Home
        </Link>

        <div className="rounded-2xl border border-brand-white/10 p-8 sm:p-10">
          <span className="mb-3 block text-xs font-medium uppercase tracking-[0.25em] text-brand-yellow/80">
            Admin Access
          </span>
          <h1 className="text-4xl font-black uppercase tracking-tight">
            Sign In
          </h1>
          <p className="mt-2 text-sm text-brand-white/50">
            Enter your credentials to continue.
          </p>

          <div className="my-8 h-px w-full bg-brand-white/10"></div>

          {error?.message && (
            <Alert
              variant="destructive"
              className="mb-6 flex items-start gap-2 rounded-xl border-red-500/30 bg-red-500/10 text-red-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <AlertTitle className="font-semibold">Error</AlertTitle>
                <AlertDescription className="text-red-200/80">
                  {error?.message}
                </AlertDescription>
              </div>
            </Alert>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="you@example.com"
                        className="rounded-lg border-brand-white/15 bg-transparent text-brand-white placeholder:text-brand-white/30 focus-visible:ring-1 focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage>{error?.validation?.username}</FormMessage>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50">
                      Password
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="••••••••"
                        type="password"
                        className="rounded-lg border-brand-white/15 bg-transparent text-brand-white placeholder:text-brand-white/30 focus-visible:ring-1 focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage>{error?.validation?.password}</FormMessage>
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                disabled={loading}
                className="mt-2 block w-full rounded-full bg-brand-yellow h-12 font-semibold text-brand-blue transition-opacity hover:bg-brand-yellow hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </main>
  );
}

export default Login;
