import { Swiper as SwiperType } from "swiper";


export default function slide (sliderRef : React.RefObject<HTMLDivElement | SwiperType | null> , direction : number){
    if (!sliderRef.current) return

    const slider = sliderRef.current

    if (slider instanceof HTMLDivElement){
        slider.scrollBy({
            left: direction * slider.clientWidth,
            behavior: "smooth"
        })
    }

    else if(slider instanceof SwiperType){
        if (direction === 1){
            slider.slideNext()
        }
        else {
            slider.slidePrev()
        }
    }

}