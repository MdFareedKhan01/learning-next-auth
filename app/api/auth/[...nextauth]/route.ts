import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
    name: "email",
    credentials: {
      username: { label: "Username", type: "text", placeholder: "Enter username" },
      password: { label: "Password", type: "password" }
    },
    //@ts-ignore
    async authorize(credentials, req) {
      const username = credentials?.username;
      const password = credentials?.password;
      const user = {username , password}
      console.log(user)
      if (user){
        return {
          name: "fareed",
          id: "2026",
          email: "fareed123@xyz.com"
        }
      }else{
        return null
        }
    }
  }),
    GoogleProvider({
        clientId: "abc123",
        clientSecret: "secret"
    })
  ],
  secret: process.env.NEXTAUTH_SECRET
})

export { handler as GET, handler as POST }