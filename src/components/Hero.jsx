import { Image } from "react-bootstrap"

const Hero = () => {
    return(
        <div className="row">
        <div className="col-md-6">
        <h1 >Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum aliquam laudantium qui quia vero, aliquid molestiae temporibus odio voluptas voluptates a assumenda explicabo quaerat dolor. Impedit cum itaque non neque!</h1>
        </div>

        <div className="col-md-6">
        <Image src="https://media.magnific.com/home/relaunch/media/useCases/card-alltools-3-2x.webp?w=930&h=1090" width={200}></Image>
        </div>
    </div>
    )
    
}

export default Hero