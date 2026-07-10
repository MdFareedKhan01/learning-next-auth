"use client"

import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  return (
    <SessionProvider>
      <ActualHome></ActualHome>
    </SessionProvider>
  );
}

function ActualHome(){
  const session = useSession();
  return(
    <div>
      {session.status === "authenticated" && <button onClick={()=>signOut()}>Logout</button>}
      {session.status === "unauthenticated" && <button onClick={()=>signIn()}>Sign In</button>}
      {JSON.stringify(session)}
    </div>
  )
}
