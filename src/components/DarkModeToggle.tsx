import { useEffect,useState } from "react";

export default function DarkModeToggle() {
const [theme,setTheme]=useState(
    localStorage.getItem("theme") || "light"
);

useEffect(()=>{
    if(theme=='dark'){
        document.documentElement.classList.add('dark');
    }else{
        document.documentElement.classList.remove('dark');
    }
    localStorage.setItem("theme",theme);
},[theme]);

    return (
        <button onClick={()=>setTheme(theme==='light'?'dark':'light')}
        className="px-4 py-2 rounded-md border border-primary bg-background dark:border-secondary dark:bg-darkbg hover:bg-accent/10 dark:hover:bg-accent/20 transition-colors">
            {theme==='light'?'dark Mode':'Light Mode'}
        </button>
    );
}

