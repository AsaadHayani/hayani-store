import Link from "next/link";

interface LayoutSignProps {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
  isLogin?: boolean;
}

const LayoutSign = ({
  handleSubmit,
  children,
  isLogin = true,
}: LayoutSignProps) => (
  <section className="min-h-screen flex items-center justify-center bg-purple-100 dark:bg-slate-900">
    <div className="border-gradient rounded-lg text-center space-y-4 p-6">
      <h2 className="tracking-wider text-3xl font-bold text-gradient">
        {isLogin ? "Login" : "Create Account"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {children}
        {isLogin ? (
          <p>
            Don't have an account?
            <Link href="/register" className="ms-2 font-bold">
              Register
            </Link>
          </p>
        ) : (
          <p>
            Already have an account?
            <Link href="/login" className="ms-2 font-bold">
              Login
            </Link>
          </p>
        )}
      </form>
    </div>
  </section>
);

export default LayoutSign;
