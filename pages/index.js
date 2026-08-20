import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi! I’m Janna Freesha Pineda Manansala, an IT student who enjoys learning about technology and exploring new things. During my free time, I like listening to music, watching movies or shows, playing games, and spending time with the people I care about. My favorite music is usually chill and relaxing songs, especially when I’m studying or just spending time alone. I also love eating Filipino food, especially fried chicken, pasta, and other comfort foods. In five years, I see myself as a successful IT professional with a stable career, continuously improving my skills, and achieving the goals I’ve set for myself.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}