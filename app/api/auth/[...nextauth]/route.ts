import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"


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
      const user = {username: credentials?.username , password: credentials?.password}
      console.log(user)
      if (user){
        return user
      }else{
        return null
        }
    }
  }),

  ]
})

export { handler as GET, handler as POST }