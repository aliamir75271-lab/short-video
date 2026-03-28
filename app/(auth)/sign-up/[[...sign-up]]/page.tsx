import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center h-full bg-black">
      <SignUp />
    </div>
  );
}
