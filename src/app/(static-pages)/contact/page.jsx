import contactImage from '/public/undraw_letter_ombg.svg'
import Image from 'next/image'
import Form from './Form'
export default function Contact() {
  return (
    <div>
      <h1 className='text-5xl my-10 text-center'>Let's Keep In Touch</h1>
      <div className='flex flex-col md:flex-row justify-center items-center my-10'>
        <div className='relative h-96 flex-1'>
        <Image src={contactImage} alt="letter-image"  className="object-contain animagtion-about" fill  />
        </div>
        <Form/>
      </div>
    </div>
  )
}
