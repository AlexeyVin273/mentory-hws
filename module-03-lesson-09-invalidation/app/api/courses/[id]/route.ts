import { revalidateTag } from "next/cache"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const { title } = await request.json()

   const apiUrl = process.env.COURSE_API_URL

  if (!apiUrl) {
    return Response.json(
      { error: 'Server variable COURSE_API_URL is not set' },
      { status: 500 }
    )
  }

  const response = await fetch(new URL(`/courses/${encodeURIComponent(id)}`, apiUrl), {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ title })
  })

  if (!response.ok) {
    return Response.json(
      { error: `Стенд вернул HTTP ${response.status}` },
      { status: response.status }
    )
  }

  revalidateTag('courses', { expire: 0 })

  return Response.json({
    success: true,
    message: 'Course title has been updated and cache has been revalidated'
  })
}
