import Image from "next/image";
import Link from "next/link";

import { PatientForm } from "@/components/forms/PatientForm";
import { PasskeyModal } from "@/components/PasskeyModal";

const Home = ({ searchParams }: SearchParamProps) => {
  const isAdmin = searchParams?.admin === "true";

  return (
    <div className="flex h-screen max-h-screen">
      {isAdmin && <PasskeyModal />}

      <section className="container my-auto remove-scrollbar">
        <div className="sub-container max-w-[496px]">
          <div className="mb-12 flex items-center gap-2">
            <Image
              src="/assets/icons/logo-icon.svg"
              height={32}
              width={32}
              alt="logo"
              className="h-8 w-8"
            />
            <span className="text-24-bold">Doctorcare</span>
          </div>

          <PatientForm />

          <div className="mt-20 flex justify-between text-14-regular">
            <p className="text-right text-dark-600 xl:text-left">© 2024 Doctorcare</p>
            <Link href="/?admin=true" className="text-green-500">
              Admin
            </Link>
          </div>
        </div>
      </section>

      <Image
        src="/assets/images/onboarding-img.png"
        height={1000}
        width={1000}
        alt="patient"
        className="side-img max-w-[50%]"
      />
    </div>
  );
};

export default Home;
