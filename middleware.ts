export { default } from 'next-auth/middleware'

export const config = {
  matcher: ['/api/products/:path*', '/api/alerts/:path*', '/products/:path*'],
}


