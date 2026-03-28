import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center h-full bg-black">
      <SignIn />
    </div>
  );
}
