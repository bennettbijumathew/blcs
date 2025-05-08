import Image from "next/image";
import Facebook from "../../../public/icons8-facebook-30.svg";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Home() {
  return (
    <div className=" content-end justify-items-center min-h-screen    ">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <header className=" w-screen bg-emerald-900">
          <nav
            aria-label="Global"
            className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
          >
            <div className="flex flex-1">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
              </a>
            </div>
            <div className="flex gap-x-12">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm/6 font-semibold text-white"
                >
                  {item.name}
                </a>
              ))}
            </div>
            <div className="flex flex-1 justify-end">
              <a href="#" className="text-sm/6 font-semibold text-gray-900">
                Log in <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </nav>
        </header>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vel
        risus nisl. Vestibulum interdum tempor hendrerit. Aliquam pellentesque
        feugiat tortor vitae rutrum. Donec laoreet malesuada tellus, non luctus
        elit volutpat vel. Pellentesque nec dui semper, cursus nisi et, dictum
        erat. Sed non elementum nunc, nec tempor lectus. Nulla gravida hendrerit
        neque vitae cursus. Proin luctus dictum mi sed ultricies. Donec
        tristique odio non ex rhoncus, sed euismod velit semper. Suspendisse
        vitae lectus enim. Nunc mattis sit amet ante at interdum. Proin
        pellentesque fermentum mi vel efficitur. Nam rhoncus efficitur elit, sit
        amet venenatis nisl posuere at. Donec maximus augue ut enim vestibulum
        sollicitudin. Integer sit amet tincidunt odio, a egestas ipsum. Ut vitae
        tincidunt magna, vitae tristique sapien. Donec eget orci laoreet,
        ultrices tellus at, eleifend nunc. Etiam quis augue quis orci pharetra
        vehicula. Sed at nisl massa. Proin commodo egestas mollis. Ut blandit ac
        nulla vel venenatis. Sed fermentum mollis feugiat. Fusce vitae tortor
        tellus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
        posuere cubilia curae; Duis vitae molestie dui. Nullam finibus, magna in
        vulputate vulputate, sem velit tempor dolor, vel fringilla sapien massa
        eu orci. Donec vehicula lacus sit amet porta posuere. Nam vulputate
        tortor a nunc faucibus, sed porttitor orci molestie. In hac habitasse
        platea dictumst. Suspendisse lacinia est vel ante tempus pellentesque.
        Sed feugiat a purus vel hendrerit. Vivamus sit amet quam tortor. Etiam
        vitae magna molestie, hendrerit turpis sit amet, blandit ligula. Vivamus
        tempus bibendum nisi ac consectetur. Sed facilisis efficitur leo, quis
        tincidunt magna blandit at. Aliquam pellentesque, sapien eget tincidunt
        pharetra, lectus elit pulvinar orci, nec finibus tortor mauris vitae
        est. Nunc non metus vestibulum, consequat dui at, efficitur libero.
      </main>
      <footer className="content-end w-screen row-start-3 flex gap-[24px] flex-wrap items-center justify-center  bg-emerald-900">
        <a className="block max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm ">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
            Bengali Language & Cultural School
          </h5>
          <p className="font-normal text-gray-900 ">
            Cultivating a vibrant and inclusive space where Bengali language and
            culture thrive in Melbourne.
          </p>
        </a>

        <a className="block max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm ">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
            Quick Links
          </h5>
          <p className="font-normal text-gray-900 "></p>
          <Image priority src={Facebook} alt="Follow us on Twitter" />
        </a>

        <a className="block max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm ">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
            Contact Us
          </h5>
          <p className="font-normal text-gray-900 ">0452 624 045</p>
          <p className="font-normal text-gray-900 ">
            88 Rosebank Ave, Clayton South Vic 3169
          </p>
          <p className="font-normal text-gray-900 ">blcsmelb@gmail.com</p>
        </a>
      </footer>
    </div>
  );
}
