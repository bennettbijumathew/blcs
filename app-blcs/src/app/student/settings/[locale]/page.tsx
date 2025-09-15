import { getDictionary } from '../../../../components/common/dictionaries'
import StudentSettingsClient from './StudentSettingsClient'

interface PageProps {
  params: Promise<{ locale: 'en' | 'bn' }>
}

export default async function StudentSettingsPage({ params }: PageProps) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return <StudentSettingsClient dict={dict} locale={locale} />
}