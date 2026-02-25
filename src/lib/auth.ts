import NextAuth from 'next-auth';
import EmailProvider from 'next-auth/providers/email';
import Credentials from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from './prisma';

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    ...(process.env.SMTP_HOST ? [EmailProvider({
      server: {
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      },
      from: process.env.EMAIL_FROM
    })] : []),
    Credentials({
      name: 'Dev Login',
      credentials: { email: {} },
      async authorize(creds) {
        const email = String(creds.email || '').toLowerCase();
        if (!email) return null;
        let user = await prisma.user.findUnique({ where: { email } });
        if (!user) user = await prisma.user.create({ data: { email } });
        return { id: user.id, email: user.email, role: user.role ?? undefined };
      }
    })
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        const db = await prisma.user.findUnique({ where: { id: user.id as string } });
        token.role = db?.role ?? undefined;
        token.uid = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.uid as string;
        session.user.role = token.role as string | undefined;
      }
      return session;
    }
  },
  pages: { signIn: '/login' }
});
