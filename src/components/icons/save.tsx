export default function SaveIcon({type , isSaved } : {type : string , isSaved? : boolean}) {
    let size = 32

    if (type === "") size = 20;

    else if(type === "cart") size = 12

    
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 hover:scale-110"
        >
            <defs>
                <linearGradient
                    id="loveGradient"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                >
                    <stop offset="0%" stopColor="#C9184A" />
                    <stop offset="50%" stopColor="#FF4D6D" />
                    <stop offset="100%" stopColor="#FFB3C6" />
                </linearGradient>
            </defs>

            {/* Black outlined heart */}
            <path
                d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"
                fill="none"
                stroke="black"
                strokeWidth="1.5"
                className={`${isSaved ? "opacity-0" : "opacity-100"} transition-opacity duration-300 group-hover:opacity-0`}
            />

            {/* Gradient filled heart */}
            <path
                d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"
                fill="url(#loveGradient)"
                className={`${isSaved ? "opacity-100" : "opacity-0"} transition-opacity duration-300 group-hover:opacity-100`}
            />
        </svg>
    );
}
