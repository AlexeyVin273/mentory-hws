import { revalidateTag } from "next/cache"

export async function POST(request: Request) {
  const secret = request.headers.get('x-revalidate-secret')
  const expectedSecret = process.env.REVALIDATE_SECRET

  if (!expectedSecret) {
    return Response.json(
      { error: 'Server variable REVALIDATE_SECRET is not set' },
      { status: 500 }
    )
  }

  if (secret !== expectedSecret) {
    return Response.json(
      { error: 'Server variable does not equal to expected value' },
      { status: 401 }
    )
  }

  revalidateTag('courses', { expire: 0 })

  return Response.json({
    success: true,
    message: 'Courses cache has been revalidated'
  })
}
