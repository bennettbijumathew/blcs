import Image from "next/image";
import Facebook from "../../../../public/icons8-facebook-30.svg";

export default function Footer() {
    return (
        <footer className="bg-emerald-900 text-white py-8">
            <div className="w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* BLCS Info */}
                <div className="bg-lime-100 text-gray-900 p-6 rounded-lg">
                    <h5 className="text-2xl font-bold mb-2">Bengali Language & Cultural School</h5>
                    <p>Cultivating a vibrant and inclusive space where Bengali language and culture thrive in Melbourne.</p>
                </div>

                {/* Quick Links */}
                <div className="bg-lime-100 text-gray-900 p-6 rounded-lg">
                    <h5 className="text-2xl font-bold mb-2">Quick Links</h5>

                    <ul className="space-y-2">
                        <li>
                            <a href="https://www.facebook.com/share/g/1DFZWW8tx7/" className="flex items-center hover:underline">
                                <Image src={Facebook} alt="Facebook" width={24} height={24} />
                                <span className="ml-2">Facebook</span>
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contact Us */}
                <div className="bg-lime-100 text-gray-900 p-6 rounded-lg">
                    <h5 className="text-2xl font-bold mb-2">Contact Us</h5>
                    <p>📞 0452 624 045</p>
                    <p>📍 88 Rosebank Ave, Clayton South VIC 3169</p>
                    <p>✉️ blcsmelb@gmail.com</p>
                </div>
            </div>

            <div className="mt-8 text-center text-gray-300 text-sm">
                © 2025 Bengali Language & Cultural School. All rights reserved.
            </div>
        </footer>
    )
}
