import { ResumeDocument } from '@/lib/resume'
import { renderToBuffer } from '@react-pdf/renderer'

export const dynamic = 'force-static'

export async function GET() {
  const pdf = await renderToBuffer(<ResumeDocument />)

  return new Response(new Uint8Array(pdf), {
    headers: { 'Content-Type': 'application/pdf' },
  })
}
