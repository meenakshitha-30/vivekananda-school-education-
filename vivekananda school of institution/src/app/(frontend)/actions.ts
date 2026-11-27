'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

export async function submitEnquiry(form: FormData): Promise<{ ok: boolean; message: string }> {
  const text = (key: string) => String(form.get(key) ?? '').trim()
  const kind = text('kind')
  const parentName = text('parentName')
  const studentName = text('studentName')
  const classApplying = text('classApplying')
  const phone = text('phone')
  const email = text('email')
  const message = text('message')
  if (text('website')) return { ok: false, message: 'Unable to send this enquiry.' }
  if (!['admission', 'contact'].includes(kind) || !parentName || parentName.length > 100 || studentName.length > 100 || !/^[+\d\s()-]{7,20}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length > 2000) {
    return { ok: false, message: 'Please check your name, phone number, email and message.' }
  }
  const classes = ['Pre-Primary', 'Primary', 'Middle School', 'Secondary'] as const
  if (kind === 'admission' && (!studentName || !classes.includes(classApplying as typeof classes[number]))) return { ok: false, message: 'Please enter the student’s name and select a class.' }
  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'enquiries',
      overrideAccess: false,
      data: {
        kind: kind as 'admission' | 'contact', parentName, studentName, phone, email, message,
        ...(kind === 'admission' ? { classApplying: classApplying as typeof classes[number] } : {}),
      },
    })
    return { ok: true, message: 'Thank you. Your enquiry has been received securely by the school office.' }
  } catch {
    return { ok: false, message: 'Your enquiry could not be saved. Please try again in a moment.' }
  }
}
