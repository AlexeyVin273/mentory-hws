import { redirect } from 'next/navigation'

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function getReturnPath(value: string | string[] | undefined): string {
  if (typeof value !== 'string') return '/catalog'

  const [path = ''] = value.split(/[?#]/, 1)

  if (!path.startsWith('/') || path.includes('//') || /[\\\p{Cc}]/u.test(path)) {
    return '/catalog'
  }

  const { pathname, search, hash } = new URL(value, 'https://local.invalid')
  return `${pathname}${search}${hash}`
}

export default async function Courses({ searchParams }: Props) {
  const { returnTo } = await searchParams

  redirect(getReturnPath(returnTo))
}
