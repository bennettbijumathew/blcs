import { getDictionary } from './dictionaries'
 

interface PageProps {
    params: Promise<{ lang: 'en' | 'bn' }>,
    children: React.ReactNode
};

export default async function Page(props: PageProps) {
    const { lang } = await props.params
    const dict = await getDictionary(lang) // en

    return (
        <div>
            <button>{dict.settings.title}</button>

            {props.children}
        </div>
    )
}
