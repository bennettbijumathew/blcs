interface headerProps {
    children?: React.ReactNode, 
    title: string, 
    color?: string
};

export default function PageHeader(props: headerProps) {
    return (    
        <section className={`
            flex flex-col sm:flex-row items-center justify-between h-fit sm:h-20 lg:h-22 p-4 border border-gray-400 rounded-lg
            ${props.color}
        `}>
            <h1 className="text-lg text-left font-bold">{props.title}</h1>
            
            {/* If the extra elements are avaliable, there are displayed here */}
            {props.children}
        </section>
    );
};
