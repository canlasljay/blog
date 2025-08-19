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
        <p>Hello, I'm Ljay Canlas, a 21-year-old from San Fernando, Pampanga. I'm currently studying Information Technology at the University of the Assumption because I hope to work in the field of game development in the future.</p>

<p>My hobbies usually include playing games, whether on my computer or mobile phone. I also work out in my free time, though I haven't done it much recently. I enjoy watching old movies, especially comedies, and I sometimes binge-watch anime. I don't particularly listen to music often, so I don't have a favorite song, but when I do, I listen to Travis Scott.</p>

<p>My favorite foods are sinigang na baboy, chicken tenders/nuggets, Italian-style spaghetti/pizza, and Mexican foods like tacos. In the future, I see myself already working in the IT field, perhaps as a game developer or a software developer for international companies. I would love to work from home and have a high salary if possible.</p>
          <p>(This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}