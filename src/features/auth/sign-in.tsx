import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/auth-provider";
import { PrimaryButton } from "../../shared/primaty-button";
import { OutlineButton } from "../../shared/outline-button";
import { AppleGlyph, GoogleGlyph } from "../../shared/icons";

export function SignIn() {
  const { signIn } = useAuth();
  const nav = useNavigate();

  const go = async (p: "apple" | "google") => {
    await signIn(p);
    nav("/home", { replace: true });
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-ink">
      {/* content */}
      <div className="relative z-10 flex flex-col min-h-screen px-7 pt-14 pb-8">
        {/* wordmark */}
        <div>
          <div
            className="font-brand whitespace-nowrap"
            style={{ fontSize: 64, lineHeight: 0.92, letterSpacing: 1 }}
          >
            PUSHUP<span className="text-accent">!</span>
          </div>
          <div className="text-[13px] text-muted mt-1.5">
            A counter for the stubborn
          </div>
        </div>

        <div className="flex-1" />

        {/* sign-in label */}
        <div className="text-[12px] font-bold tracking-[1.4px] uppercase text-muted mb-3">
          Sign in to start
        </div>

        <div className="flex flex-col gap-2.5">
          <PrimaryButton onClick={() => go("apple")}>
            <span className="inline-flex items-center gap-2 justify-center">
              <AppleGlyph />
              Continue with Apple
            </span>
          </PrimaryButton>
          <OutlineButton onClick={() => go("google")}>
            <span className="inline-flex items-center gap-2 justify-center">
              <GoogleGlyph />
              Continue with Google
            </span>
          </OutlineButton>
        </div>

        <div className="mt-3.5 text-[11px] text-muted2 text-center">
          By continuing you agree to the terms.
        </div>
      </div>
    </div>
  );
}
