import './style.css';
import { SignedIn, SignedOut, SignInButton, SignOutButton } from '@asgardeo/react'

export function Home() {
	return (
    <>
     <SignedIn>
        <SignOutButton />
      </SignedIn>
      <SignedOut>
        <SignInButton />
      </SignedOut>
    </>
	);
}
