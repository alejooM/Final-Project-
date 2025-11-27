import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Blog — CornerSec',
  description: 'Artículos sobre ethical hacking, seguridad informática y mejores prácticas en entornos controlados.',
  keywords: 'blog ethical hacking, seguridad informática, ciberseguridad',
}

const posts = [
  {
    id: 1,
    title: 'Por qué el pentesting debe ser autorizado',
    excerpt: 'La importancia de realizar pruebas de penetración solo con autorización expresa y dentro de un marco legal adecuado.',
    date: '2024-01-15',
    tags: ['Guías', 'Legal'],
    slug: 'por-que-el-pentesting-debe-ser-autorizado',
  },
  {
    id: 2,
    title: 'Configurando tu primer laboratorio de seguridad',
    excerpt: 'Guía paso a paso para crear un entorno controlado donde practicar ethical hacking de forma segura.',
    date: '2024-01-10',
    tags: ['Guías', 'Labs'],
    slug: 'configurando-primer-laboratorio',
  },
  {
    id: 3,
    title: 'Vulnerabilidades web más comunes en 2024',
    excerpt: 'Un repaso a las vulnerabilidades web más frecuentes y cómo prevenirlas en entornos controlados.',
    date: '2024-01-05',
    tags: ['Noticias', 'WebSec'],
    slug: 'vulnerabilidades-web-comunes-2024',
  },
]

export default function BlogPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Blog</h1>
        <p className={styles.subtitle}>
          Artículos sobre ethical hacking, seguridad informática y mejores prácticas
        </p>

        <div className={styles.postGrid}>
          {posts.map((post) => (
            <article key={post.id} className={styles.postCard}>
              <div className={styles.postHeader}>
                <div className={styles.tags}>
                  {post.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <time className={styles.date} dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
              
              <h2 className={styles.postTitle}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              
              <p className={styles.postExcerpt}>{post.excerpt}</p>
              
              <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                Leer más →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

