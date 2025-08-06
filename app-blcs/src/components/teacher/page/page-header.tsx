export default function PageHeader({children, title}: {children?: React.ReactNode, title: string}) {
    return (    
        <section className="flex flex-col sm:flex-row items-center justify-between h-fit sm:h-20 lg:h-22 p-4 border border-gray-400 rounded-lg">
            <h1 className="text-lg text-left font-bold">{title}</h1>
            
            {/* If the extra elements are avaliable, there are displayed here */}
            {children}
        </section>
    )   
}
