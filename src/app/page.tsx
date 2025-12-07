import Image from "next/image";
import Logo from "@/../public/logo.svg";
import Img1 from "@/../public/2.png";
import Img2 from "@/../public/3.png";
import Img3 from "@/../public/4.png";
import Img4 from "@/../public/5.png";
import Img5 from "@/../public/75.jpg";
import Instagram from "@/../public/instagram.svg";
import Framer from "@/../public/framer.svg";
import Microsoft from "@/../public/microsoft.svg";
import Huawei from "@/../public/huawei.svg";
import Walmart from "@/../public/walmart.svg";
import GroupImage from "@/../public/group-image-1.png";
import Link from "next/link";
import { FaStar, FaArrowRight, FaAddressBook } from "react-icons/fa6";
import { SiLinkedin, SiYoutube, SiDribbble, SiX } from "react-icons/si";
import { IoVideocamOutline } from "react-icons/io5";
import { FiZap } from "react-icons/fi";
import Features from "@/components/home/features";
import MarqueeComponent from "@/components/home/marquee";

const navbarLinks = [
  {
    text: "Home",
    path: "/#",
  },
  {
    text: "Features",
    path: "/#features",
  },
  {
    text: "Testimonials",
    path: "/#testimonials",
  },
  {
    text: "Contact",
    path: "/#contact",
  },
];

const heroFaces = [Img1, Img2, Img3, Img4, Img5];

const leadingBrands = [Instagram, Framer, Microsoft, Huawei, Walmart];

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-32">
      <div className="container flex flex-col gap-28">
        <div id="#" className="flex items-center justify-between py-4">
          <Image src={Logo} alt="Resume Builder Logo" width={140} />
          <div className="flex items-center gap-4">
            {navbarLinks.map((item, index) => {
              return (
                <Link href={item.path} key={index} className="text-gray-700">
                  {item.text}
                </Link>
              );
            })}
          </div>
          <div className="flex gap-2">
            <Link href="/auth/sign-up">
              <button className="py-2 px-6 rounded-full bg-green-500 text-white hover:bg-green-600 cursor-pointer transition">
                Get started
              </button>
            </Link>
            <Link href="/auth/login">
              <button className="py-2 px-6 rounded-full border border-gray-700 text-gray-700 hover:bg-gray-50 cursor-pointer transition">
                Login
              </button>
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-4">
            <div className="flex items-center">
              {heroFaces.map((item, index) => {
                return (
                  <Image
                    key={index}
                    src={item}
                    alt={`Image ${index + 1}`}
                    height={40}
                    width={40}
                    className="rounded-full border-2 border-white shadow-md -ml-3 first:ml-0 transition hover:-mt-1"
                  />
                );
              })}
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((item) => {
                  return (
                    <FaStar size={15} className="text-green-600" key={item} />
                  );
                })}
              </div>
              <p className="text-gray-600">Used by 10,000+ users</p>
            </div>
          </div>
          <h1 className="text-7xl font-semibold max-w-[900px] text-center">
            Land your dream job with{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-green-600 to-green-500">
              AI-powered
            </span>{" "}
            resumes.
          </h1>
          <p className="text-[20px] max-w-[475px] text-center">
            Create, edit and download professional resumes with AI-powered
            assistance.
          </p>
          <div className="flex gap-4">
            <Link href="/auth/sign-up">
              <button className="py-3 rounded-full px-10 bg-green-500 hover:bg-green-600 border-2 border-white ring-1 ring-green-500 text-white transition cursor-pointer flex items-center gap-2">
                Get started
                <FaArrowRight />
              </button>
            </Link>
            <button className="py-3 rounded-full px-10 hover:bg-green-50 transition cursor-pointer border border-gray-600 text-gray-600 flex items-center gap-2">
              <IoVideocamOutline size={20} />
              Try demo
            </button>
          </div>
          <div className="mt-20 space-y-10">
            <p className="text-gray-600 text-center">
              Trusting by leading brands, including
            </p>
            <div className="flex items-center gap-20 flex-wrap">
              {leadingBrands.map((item, index) => {
                return (
                  <Image
                    src={item}
                    alt={`${index + 1} brand image`}
                    key={index}
                    width={100}
                  />
                );
              })}
            </div>
          </div>
        </div>
        <div id="#features" className="flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-6">
            <div className="text-green-600 flex items-center gap-2 rounded-full py-1.5 px-8 bg-green-100">
              <FiZap />
              <p className="">Simple Process</p>
            </div>
            <h1 className="text-4xl font-medium text-center text-gray-600">
              Build your Resume
            </h1>
            <p className="text-gray-600 text-center max-w-[500px]">
              Our streamlined process helps you create a professional resume in
              minutes with intelligent AI-powered tools and features.
            </p>
          </div>
          <div className="grid grid-cols-2 w-full items-center">
            <Image src={GroupImage} alt="Group image" />
            <Features />
          </div>
        </div>
        <div id="#testimonials" className="flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-6">
            <div className="text-green-600 flex items-center gap-2 rounded-full py-1.5 px-8 bg-green-100">
              <FaAddressBook />
              <p className="">Testimonials</p>
            </div>
            <h1 className="text-4xl font-medium text-center text-gray-600">
              Don't just take our words
            </h1>
            <p className="text-gray-600 text-center max-w-[600px]">
              Hear what our users say about us. We're always looking for ways to
              improve. If you have a positive experience with us, leave a
              review.
            </p>
          </div>
          <MarqueeComponent />
        </div>
        <div
          id="#contact"
          className="border-y border-dashed border-slate-200 w-full max-w-5xl mx-auto px-10 sm:px-16 mt-28"
        >
          <div className="flex flex-col md:flex-row text-center md:text-left items-center justify-between gap-8 px-3 md:px-10 border-x border-dashed border-slate-200 py-16 sm:py-20 -mt-10 -mb-10 w-full">
            <p className="text-xl font-medium max-w-md text-slate-800">
              Build a Professional Resume That Helps You Stand Out and Get Hired
            </p>
            <Link
              href="/auth/login"
              className="flex items-center gap-2 rounded py-3 px-8 bg-green-600 hover:bg-green-700 transition text-white"
            >
              <span>Get Started</span>
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-linear-to-r via-green-100 flex justify-center w-full">
        <div className="container py-10 w-full flex items-start justify-between">
          <div className="flex gap-14 items-start">
            <Image src={Logo} alt="Resume builder logo" width={140} />
            <div className="flex flex-col gap-2">
              <h1 className="font-semibold">Product</h1>
              <Link href="/" className="text-gray-600 text-sm">
                Home
              </Link>
              <Link href="/" className="text-gray-600 text-sm">
                Support
              </Link>
              <Link href="/" className="text-gray-600 text-sm">
                Pricing
              </Link>
              <Link href="/" className="text-gray-600 text-sm">
                Affiliate
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="font-semibold">Resources</h1>
              <Link href="/" className="text-gray-600 text-sm">
                Company
              </Link>
              <Link href="/" className="text-gray-600 text-sm">
                Blogs
              </Link>
              <Link href="/" className="text-gray-600 text-sm">
                Community
              </Link>
              <Link
                href="/"
                className="text-gray-600 text-sm flex items-center gap-2"
              >
                Careers
                <p className="bg-green-600 text-white py-1 rounded-lg px-2 text-sm">
                  We're hiring!
                </p>
              </Link>
              <Link href="/" className="text-gray-600 text-sm">
                About
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="font-semibold">Legal</h1>
              <Link href="/" className="text-gray-600 text-sm">
                Privacy
              </Link>
              <Link href="/" className="text-gray-600 text-sm">
                Terms
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-end gap-6">
            <p className="max-w-60 text-right text-gray-600 text-sm">
              Making every customer feel valued—no matter the size of your
              audience.
            </p>
            <div className="text-gray-600 flex items-center gap-4">
              <Link
                href="https://dribbble.com/"
                className="hover:text-green-500"
              >
                <SiDribbble size={20} />
              </Link>
              <Link
                href="https://www.linkedin.com/company/"
                className="hover:text-green-500"
              >
                <SiLinkedin size={20} />
              </Link>
              <Link href="https://x.com/" className="hover:text-green-500">
                <SiX size={20} />
              </Link>
              <Link
                href="https://www.youtube.com/"
                className="hover:text-green-500"
              >
                <SiYoutube size={20} />
              </Link>
            </div>
            <p className="text-right text-gray-600 text-sm">
              © 2025 Resume Builder
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
